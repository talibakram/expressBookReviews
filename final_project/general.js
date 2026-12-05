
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


// Function calls
getAllBooks();
getBookByISBN(1);
