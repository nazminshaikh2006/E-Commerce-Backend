E-Commerce Backend API Documentation

1. Project Overview

This project provides backend APIs for an E-Commerce platform.

Technology Stack:

- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Token (JWT)

2. Base URL

"http://localhost:5000"

3. Authentication APIs

Method| Endpoint| Description
POST| /api/auth/register| Register a new user
POST| /api/auth/login| Login user
GET| /api/users/profile| Get user profile

4. Product APIs

Method| Endpoint| Description
GET| /api/products| Get all products
POST| /api/products| Create product (Admin)
PUT| /api/products/:id| Update product (Admin)
DELETE| /api/products/:id| Delete product (Admin)

5. Category APIs

Method| Endpoint| Description
GET| /api/categories| Get all categories
POST| /api/categories| Create category (Admin)
DELETE| /api/categories/:id| Delete category (Admin)

6. Cart APIs

Method| Endpoint| Description
POST| /api/cart/add| Add product to cart
GET| /api/cart| View cart
DELETE| /api/cart/:productId| Remove product from cart

7. Order APIs

Method| Endpoint| Description
POST| /api/orders| Create order
GET| /api/orders/history| View order history
PUT| /api/orders/:id/status| Update order status

8. Address APIs

Method| Endpoint| Description
POST| /api/addresses| Add address
GET| /api/addresses| Get saved addresses
PUT| /api/addresses/:id| Update address
DELETE| /api/addresses/:id| Delete address

9. Wishlist APIs

Method| Endpoint| Description
POST| /api/wishlist/add| Add product to wishlist
GET| /api/wishlist| View wishlist
DELETE| /api/wishlist/:productId| Remove product from wishlist

10. Authentication

Protected APIs require a JWT token.

In Postman, select:

Authorization → Bearer Token → Enter JWT token.

Admin-only APIs require an account with the admin role.

11. Validation and Error Handling

The APIs include validation for:

- Required fields
- Valid email addresses
- Password length
- Product price
- Product stock
- Address information
- Order information

Invalid requests return error responses with relevant messages.

12. Database

MongoDB is used to store application data.

Main collections include:

- Users
- Products
- Categories
- Addresses
- Carts
- Orders
- Wishlist

13. Server

The backend server runs on port 5000.

Success message:

"E-Commerce Backend API is running!"
