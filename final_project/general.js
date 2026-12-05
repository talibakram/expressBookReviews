
const axios = require('axios');

// Task 10: Get the list of all books
async function getAllBooks() {
    try {
        const response = await axios.get('http://localhost:5000/');

        console.log("List of all books:");
        console.log(response.data);
    } catch (error) {
        console.log("Error fetching books:", error.message);
    }
}


// Task 11: Get book details based on ISBN
async function getBookByISBN(isbn) {
    try {
        const response = await axios.get(
            `http://localhost:5000/isbn/${isbn}`
        );

        console.log("Book details based on ISBN:");
        console.log(response.data);
    } catch (error) {
        console.log("Error fetching book by ISBN:", error.message);
    }
}


// Task 12: Get book details based on Author
async function getBookByAuthor(author) {
    try {
        const response = await axios.get(
            `http://localhost:5000/author/${encodeURIComponent(author)}`
        );

        console.log("Book details based on Author:");
        console.log(response.data);
    } catch (error) {
        console.log("Error fetching books by author:", error.message);
    }
}


// Task 13: Get book details based on Title
async function getBookByTitle(title) {
    try {
        const response = await axios.get(
            `http://localhost:5000/title/${encodeURIComponent(title)}`
        );

        console.log("Book details based on Title:");
        console.log(response.data);
    } catch (error) {
        console.log("Error fetching books by title:", error.message);
    }
}


// Function calls
getAllBooks();
getBookByISBN(1);
getBookByAuthor("Chinua Achebe");
getBookByTitle("Things Fall Apart");
