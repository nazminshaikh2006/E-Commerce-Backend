E-Commerce Backend – Database Schema

1. Database Overview

The project uses MongoDB with Mongoose to store application data.

Database Name: e-commerce

The database contains seven main collections:

1. Users
2. Products
3. Categories
4. Carts
5. Orders
6. Addresses
7. Wishlist

2. Users Collection

Stores registered user information.

Field| Data Type| Description
name| String| User's name (required)
email| String| User's email (required, unique)
password| String| User's password (required)
role| String| customer or admin (default: customer)

3. Products Collection

Stores product details.

Field| Data Type| Description
name| String| Product name (required)
description| String| Product description (required)
price| Number| Product price (required)
category| ObjectId| Reference to Category
stock| Number| Available stock (default: 0)
variants| Array| Product variants containing name and value

4. Categories Collection

Stores product categories.

Field| Data Type| Description
name| String| Category name (required, unique)
description| String| Category description

5. Carts Collection

Stores products added to a user's cart.

Field| Data Type| Description
user| ObjectId| Reference to User (required)
items| Array| Products and quantities
items.product| ObjectId| Reference to Product (required)
items.quantity| Number| Product quantity (default: 1, minimum: 1)

6. Orders Collection

Stores customer order information.

Field| Data Type| Description
user| ObjectId| Reference to User (required)
items| Array| Ordered products
items.product| ObjectId| Reference to Product
items.quantity| Number| Ordered quantity (required)
items.price| Number| Product price (required)
address| ObjectId| Reference to Address (required)
totalAmount| Number| Total order amount (required)
status| String| Order status (default: Pending)

Order status values: Pending, Processing, Shipped, Delivered, Cancelled.

7. Addresses Collection

Stores customer delivery addresses.

Field| Data Type| Description
user| ObjectId| Reference to User (required)
fullName| String| Customer's full name (required)
phone| String| Phone number (required)
street| String| Street address (required)
city| String| City (required)
state| String| State
postalCode| String| Postal code (required)
country| String| Country (required)

8. Wishlist Collection

Stores products saved by users.

Field| Data Type| Description
user| ObjectId| Reference to User (required)
products| Array| References to Product

9. Relationships Between Collections

- A User can have a Cart.
- A User can place multiple Orders.
- A User can save multiple Addresses.
- A User can maintain a Wishlist.
- A Product belongs to a Category.
- A Cart contains multiple Products.
- An Order contains multiple Products.
- Orders refer to an Address.
- A Wishlist contains references to Products.

10. Timestamps

All seven schemas use Mongoose timestamps.

The following fields are automatically maintained:

- createdAt
- updatedAt

11. Database Technology

- Database: MongoDB
- ODM: Mongoose
- Data format: BSON
- Relationships: MongoDB ObjectId referencesE-Commerce Backend – Database Schema

1. Database Overview

The project uses MongoDB with Mongoose to store application data.

Database Name: e-commerce

The database contains seven main collections:

1. Users
2. Products
3. Categories
4. Carts
5. Orders
6. Addresses
7. Wishlist

2. Users Collection

Stores registered user information.

Field| Data Type| Description
name| String| User's name (required)
email| String| User's email (required, unique)
password| String| User's password (required)
role| String| customer or admin (default: customer)

3. Products Collection

Stores product details.

Field| Data Type| Description
name| String| Product name (required)
description| String| Product description (required)
price| Number| Product price (required)
category| ObjectId| Reference to Category
stock| Number| Available stock (default: 0)
variants| Array| Product variants containing name and value

4. Categories Collection

Stores product categories.

Field| Data Type| Description
name| String| Category name (required, unique)
description| String| Category description

5. Carts Collection

Stores products added to a user's cart.

Field| Data Type| Description
user| ObjectId| Reference to User (required)
items| Array| Products and quantities
items.product| ObjectId| Reference to Product (required)
items.quantity| Number| Product quantity (default: 1, minimum: 1)

6. Orders Collection

Stores customer order information.

Field| Data Type| Description
user| ObjectId| Reference to User (required)
items| Array| Ordered products
items.product| ObjectId| Reference to Product
items.quantity| Number| Ordered quantity (required)
items.price| Number| Product price (required)
address| ObjectId| Reference to Address (required)
totalAmount| Number| Total order amount (required)
status| String| Order status (default: Pending)

Order status values: Pending, Processing, Shipped, Delivered, Cancelled.

7. Addresses Collection

Stores customer delivery addresses.

Field| Data Type| Description
user| ObjectId| Reference to User (required)
fullName| String| Customer's full name (required)
phone| String| Phone number (required)
street| String| Street address (required)
city| String| City (required)
state| String| State
postalCode| String| Postal code (required)
country| String| Country (required)

8. Wishlist Collection

Stores products saved by users.

Field| Data Type| Description
user| ObjectId| Reference to User (required)
products| Array| References to Product

9. Relationships Between Collections

- A User can have a Cart.
- A User can place multiple Orders.
- A User can save multiple Addresses.
- A User can maintain a Wishlist.
- A Product belongs to a Category.
- A Cart contains multiple Products.
- An Order contains multiple Products.
- Orders refer to an Address.
- A Wishlist contains references to Products.

10. Timestamps

All seven schemas use Mongoose timestamps.

The following fields are automatically maintained:

- createdAt
- updatedAt

11. Database Technology

- Database: MongoDB
- ODM: Mongoose
- Data format: BSON
- Relationships: MongoDB ObjectId references