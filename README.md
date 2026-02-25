# 🛒 MERN E-Commerce Admin System

A full-stack e-commerce web application built using the MERN stack (MongoDB, Express, React, Node.js).  
This project includes user authentication, cart management, checkout system, admin dashboard, order tracking, PDF invoice generation, and export features.

---

## 🚀 Features

### 👤 User Features
- User Registration & Login (JWT Authentication)
- Secure Password Hashing (bcrypt)
- Add Products to Cart
- Update Cart Quantity
- Checkout System
- Order History
- Download Order Invoice (PDF)

### 🛠 Admin Features
- View All Orders
- Update Order Status (Processing / Shipped / Delivered / Cancelled)
- Delete Orders
- Dashboard Statistics (Revenue, Users, Products)
- Export Orders (CSV)
- Download Orders as Structured PDF
- View Customer Details

---

## 🧰 Tech Stack

### Backend
- Node.js
- Express.js
- MongoDB (Mongoose)
- JWT Authentication
- bcrypt
- json2csv
- dotenv

### Frontend
- React (Vite)
- TailwindCSS
- Axios
- jsPDF (PDF generation)
- React Context API

---

## 📂 Project Structure

```
config/
controllers/
frontend/
middleware/
models/
routes/
utils/
server.js
package.json
```

---

## ⚙️ Installation

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/mern-ecommerce-admin.git
cd mern-ecommerce-admin
```

---

### 2️⃣ Install Backend Dependencies

```bash
npm install
```

---

### 3️⃣ Install Frontend Dependencies

```bash
cd frontend
npm install
```

---

## 🔐 Environment Variables

Create a `.env` file in the root folder and add:

```
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
EMAIL_USER=your_email
EMAIL_PASS=your_email_password
```

⚠️ Do NOT upload `.env` to GitHub.

---

## ▶️ Running The Project

### Start Backend

```bash
npm run dev
```

### Start Frontend

```bash
cd frontend
npm run dev
```

Frontend runs on:
```
http://localhost:5173
```

Backend runs on:
```
http://localhost:5000
```

---

## 📊 Admin Access

To access admin routes:

1. Register a user
2. Manually update the user role to `"admin"` in MongoDB
3. Login as admin
4. Visit:

```
/admin/orders
```

---

## 📦 API Endpoints

### 🔐 Auth
- POST `/api/auth/register`
- POST `/api/auth/login`

### 📦 Products
- GET `/api/products`
- POST `/api/products` (Admin only)

### 🛒 Cart
- GET `/api/cart`
- POST `/api/cart/add`
- PUT `/api/cart/update`

### 📄 Orders
- POST `/api/orders/checkout`
- GET `/api/orders`
- GET `/api/orders/admin` (Admin)
- PUT `/api/orders/admin/:id/status`
- DELETE `/api/orders/admin/:id`
- GET `/api/orders/admin/export`

---

## 🖼 Screenshots (Add Later)

You can improve this README by adding screenshots of:
- Home Page
- Cart Page
- Checkout Page
- Admin Dashboard
- PDF Invoice

---

## 🚀 Future Improvements

- Stripe Payment Integration
- Live Deployment (Render + Vercel)
- Revenue Charts Dashboard
- Product Image Upload
- Pagination
- Search & Filtering
- Role-based UI Permissions
- Order Tracking Timeline
- Email Notifications
