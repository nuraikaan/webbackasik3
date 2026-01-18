Assignment 3 – Products CRUD API with MongoDB

This project evolves the backend from a local JSON-based storage (Assignment 1) to a MongoDB database. It implements a full CRUD API for managing products, including validation, error handling, and a simple front-end interface to interact with the API.

- Tech Stack

Backend: Node.js, Express
Database: MongoDB (local or Atlas)
Frontend: HTML, JavaScript (fetch API)
Middleware: cors, express.json(), dotenv
Testing: Postman

- Setup & Installation
Clone or download the project.
cd /path/to/webbackasik3

Install dependencies:
npm install -y

Create a .env file in the root directory with:
PORT=5000
MONGO_URI=your_mongodb_connection_string

Start the server:
nodemon server.js

- Front-End Interface
public/index.html contains a simple HTML page to:
1. View all products in a table
2. Add new products via a form
3. Delete products with a button
4. Uses fetch API to interact with backend API.

- Error Handling & Validation
All API routes include try-catch blocks to handle server errors.
Returns proper HTTP status codes:
1. 200 → Success
2. 201 → Created
3. 400 → Bad Request (validation error)
4. 404 → Not Found
5. 500 → Internal Server Error

Validation ensures name, price, and category are provided for POST and PUT requests.


- Testing
API endpoints tested using Postman:
  - POST, GET, PUT, DELETE requests verified.

- Summary 

A simple HTML allows users to view, add, and delete products, interacting directly with the API. All endpoints are tested with Postman to ensure proper database integration and functionality. The project demonstrates clean code organization, modular routes, and a functional full-stack interface.