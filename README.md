# TechStore – Full Stack E-Commerce Application

## Overview

TechStore is a modern full-stack e-commerce web application developed using HTML, CSS, JavaScript, Node.js, Express.js, and MongoDB. The application allows users to browse products, manage a shopping cart, place orders, and securely authenticate using JWT.

---

## Features

- User Registration
- User Login
- JWT Authentication
- Product Listing
- Product Search
- Product Details Page
- Shopping Cart
- Order Placement
- Order History
- Responsive User Interface
- MongoDB Atlas Integration
- Modern UI with Lucide Icons
- Dynamic Product Count
- Logout & Session Management

---

## Tech Stack

### Frontend

- HTML5
- CSS3
- JavaScript (ES6)

### Backend

- Node.js
- Express.js

### Database

- MongoDB Atlas
- Mongoose

### Authentication

- JSON Web Token (JWT)

---

## Project Structure

```text
TechStore/
│
├── backend/
│   ├── config/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── package.json
│   ├── package-lock.json
│   ├── seedProducts.js
│   └── server.js
│
├── frontend/
│   ├── index.html
│   ├── login.html
│   ├── register.html
│   ├── product.html
│   ├── cart.html
│   ├── orders.html
│   └── app.js
│
├── .gitignore
└── README.md
```

---

## Installation

### 1. Clone the Repository

```bash
git clone https://github.com/atharv-44/techstore.git
```

### 2. Navigate to the Backend

```bash
cd backend
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env` file inside the `backend` folder.

```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

### 5. Seed Sample Products

```bash
npm run seed
```

### 6. Start the Backend Server

```bash
npm start
```

### 7. Run the Frontend

Open the `frontend` folder using **VS Code Live Server**.

---

## Screens

- Home Page
- Product Details
- Shopping Cart
- Orders Page
- Login & Registration

---

## Future Improvements

- Online Payment Integration
- Wishlist Feature
- Product Categories
- Admin Dashboard
- Product Reviews & Ratings
- User Profile Management
- Dark Mode
- Email Notifications

---

## Author

**Atharv Shirwadkar**

Computer Engineering Student  
Don Bosco Institute of Technology, Mumbai

GitHub: https://github.com/atharv-44

---

## License

This project is created for learning, portfolio, and educational purposes.