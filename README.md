# User_Management_System_Using_MERN (RBAC)
A full-stack Role Based Access Control (RBAC) User Management System built with React, Node.js, Express.js and MongoDB.

# Features
- Admin Login
- User Login
- JWT Authentication
- Access Token
- Refresh Token
- Role Based Authentication
- Protected Routes
- First Login Password Change
- Change Password
- Admin Dashboard
- User Dashboard
- Profile Page
- Add User
- Edit User
- User List
- Cloudinary Image Upload
- Welcome Email
- Password Reset Email
- MongoDB Database

#Tech Stack

## Frontend
- React JS
- React Router DOM
- Axios
- Bootstrap

## Backend
- Node JS
- Express JS
- MongoDB
- Mongoose
- JWT
- bcrypt
- Nodemailer
- Cookie Parser
- dotenv

## Installation

# Clone Repository
git clone https://github.com/YourUserName/user-management-system.git

# Backend
cd BACKEND
npm install
npm run dev

# Frontend
cd FRONTEND
npm install
npm run dev

# Environment Variables
Create a .env file
PORT=3005
MONGODB_URL=
JWT_ACCESS_SECRET=
JWT_ACCESS_EXPIRE=15m
JWT_REFRESH_SECRET=
JWT_REFRESH_EXPIRE=7d
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=
EMAIL_PASS=
CLIENT_URL=http://localhost:5173
CLOUD_NAME=
API_KEY=
API_SECRET=
# API
# Authentication
POST /api/auth/login
POST /api/auth/logout
POST /api/auth/refresh-token
# User
PUT /api/users/update-password
GET /api/users/profile
PUT /api/users/profile
# Admin
GET /api/admin/users
POST /api/admin/create-user
PUT /api/admin/update-user/:id
DELETE /api/admin/delete-user/:id
