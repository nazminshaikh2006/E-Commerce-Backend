E-Commerce Backend APIs

Project Overview

This project is an E-Commerce Backend API developed using Node.js, Express.js and MongoDB. It provides backend functionality for managing users, products, categories, shopping carts, orders, addresses and wishlists.

Technologies Used

- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Token (JWT)

Features

- User registration and login
- JWT-based authentication
- Customer and admin roles
- Product management (CRUD operations)
- Category management
- Product search and filtering
- Product variants
- Shopping cart management
- Order creation and order history
- Order status management
- Inventory tracking
- Address management
- Wishlist management
- Input validation and error handling

Project Structure

E-Commerce-Backend/
│
├── config/
├── controllers/
├── middleware/
├── models/
├── routes/
├── .env
├── .gitignore
├── package.json
├── package-lock.json
├── server.js
└── README.md

Installation and Setup

1. Clone the repository:

git clone https://github.com/nazminshaikh2006/E-Commerce-Backend.git

2. Open the project folder:

cd E-Commerce-Backend

3. Install dependencies:

npm install

4. Create a ".env" file in the project folder and add your configuration:

PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret

Replace the placeholder values with your own configuration. Do not upload your actual ".env" file or secrets to GitHub.

5. Start the server:

node server.js

Base URL

http://localhost:5000

API Modules

Module| Functionality
Authentication| Register and login
Users| User profile
Products| Product management
Categories| Category management
Cart| Add, view and remove cart items
Orders| Create orders and manage order status
Addresses| Manage delivery addresses
Wishlist| Add, view and remove wishlist items

Authentication

Protected APIs require a JWT token.

Admin-only APIs require an account with the admin role.

In Postman, select Authorization → Bearer Token and enter the JWT token.

Database

MongoDB is used to store application data.

Main collections:

- Users
- Products
- Categories
- Carts
- Orders
- Addresses
- Wishlist

API Documentation

Detailed API endpoints and descriptions are provided in "API_DOCUMENTATION.md".

Database Schema

Database collection details and relationships are documented in "DATABASE_SCHEMA.md".

Server Status

When the backend server starts successfully, it displays:

E-Commerce Backend API is running!

GitHub Repository

https://github.com/nazminshaikh2006/E-Commerce-Backend