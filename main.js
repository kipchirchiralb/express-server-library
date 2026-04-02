// main javascript file/code
const express = require("express"); // require coomjs way of doing import
const mysql = require("mysql2"); // import mysql2 module/package/library/framework

const server = express(); // creating a http server -- get, post ,patch, put, delete
const dbConnection = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "tendamema",
  database: "eldohub_library",
});

server.use(express.urlencoded({ extended: true })); /// decode url

//  routes -- endpoints -- urls -- api -- http://localhost:3003/ , http://localhost:3003/dashboard, http://localhost:3003/authors -- SERVER SIDE RENDERING -- EJS

server.get("/", (req, res) => {
  // root route -- http://localhost:3003/ -- home page/route
  res.render("index.ejs");
});

server.get("/newauthor", (req, res) => {
  // processs incoming data from the form -- req.body
  res.render("newauthor.ejs");
});

server.post(
  "/newauthor",
  express.urlencoded({ extended: true }),
  (req, res) => {
    const { name, country } = req.body; // from request body -- form data

    dbConnection.query(
      `INSERT INTO authors(author_name,nationality) VALUES('${name}', '${country}')`,
      (err) => {
        if (err) {
          console.log(err);
          return res.status(500).send("Database error occured");
        } else {
          res.redirect("/authors");
        }
      },
    );
  },
);

//  Read on encoding in computers and url encoding
// implement /newstaff - wiht  a form and a page to see all staff members

server.get("/announcements", (req, res) => {
  res.render("announcements.ejs");
});

server.get("/dashboard", (req, res) => {
  // get data from db
  dbConnection.query("SELECT * FROM borrowings", function (error, data) {
    if (error) {
      console.log(error);
      res.status(500).send("Databaase error occured");
    } else {
      res.json(data); // api
    }
  });
});

server.get("/authors", (req, res) => {
  dbConnection.query("SELECT * FROM authors", function (error, data) {
    if (error) {
      console.log(error);
      res.status(500).send("Databaase error occured");
    } else {
      // res.json(data); // api
      res.render("authors.ejs", { data });
    }
  });
});

server.get("/book", (req, res) => {
  const isbn = req.query.isbn;
  const user = req.query.user;
  console.log(isbn);
  dbConnection.query(
    `SELECT * from book_details WHERE isbn=${isbn}`,
    (err, bookData) => {
      if (err) {
        return res.send(err);
      }
      console.log(bookData);
      res.render("book.ejs", { bookData }); // html -- ejs templating language
    },
  );
});
// 9781101870334
// create a route for every table in eldohub library -- localhost:3003/books -- data all books - on the browser
// http://localhost:3003/author?id=4 --- all author 4 books

/// start the server -- telling node - access the network ,and waith for incoming http requests
server.listen(3003, () => console.log("server started. running"));
// http://localhost:3003/dashboard
