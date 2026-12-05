const express = require('express');
let books = require("./booksdb.js");
let isValid = require("./auth_users.js").isValid;
let users = require("./auth_users.js").users;
const public_users = express.Router();


public_users.post("/register", (req, res) => {
    const username = req.body.username;
    const password = req.body.password;

    if (username && password) {
        if (!isValid(username)) {
            users.push({
                username: username,
                password: password
            });

            return res.status(200).json({
                message: "User successfully registered. Now you can login"
            });
        } else {
            return res.status(409).json({
                message: "User already exists!"
            });
        }
    }

    return res.status(400).json({
        message: "Username and password are required."
    });
});


// Get the book list available in the shop
public_users.get('/', function (req, res) {
    res.send(JSON.stringify(books, null, 4));
});


// Get book details based on ISBN
public_users.get('/isbn/:isbn', function (req, res) {
    const isbn = req.params.isbn;
    res.send(books[isbn]);
});


// Get book details based on author
public_users.get('/author/:author', function (req, res) {
    const author = req.params.author;
    const keys = Object.keys(books);
    let filtered_books = [];

    keys.forEach((key) => {
        if (books[key].author === author) {
            filtered_books.push(books[key]);
        }
    });

    return res.send(filtered_books);
});


// Get all books based on title
public_users.get('/title/:title', function (req, res) {
    const title = req.params.title;
    const keys = Object.keys(books);
    let filtered_books = [];

    keys.forEach((key) => {
        if (books[key].title === title) {
            filtered_books.push(books[key]);
        }
    });

    return res.send(filtered_books);
});


// Get book review
public_users.get('/review/:isbn', function (req, res) {
    const isbn = req.params.isbn;
    const book = books[isbn];

    if (book) {
        return res.send(book.reviews);
    } else {
        return res.status(404).send("Book not found");
    }
});


module.exports.general = public_users;