
const axios = require('axios');

// Get the list of all books using Async-Await
async function getAllBooks() {
    try {
        const response = await axios.get('http://localhost:5000/');

        console.log("List of all books:");
        console.log(response.data);
    } catch (error) {
        console.log("Error fetching books:", error.message);
    }
}

// Call the function
getAllBooks();
