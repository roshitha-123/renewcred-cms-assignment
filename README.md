# RenewCred CMS Assignment

## Project Overview

This project is a Content Management System (CMS) built for the RenewCred Frontend Engineering Assignment. It consists of:

- Admin Panel for managing website content
- Public website that fetches content dynamically from the backend
- JWT-based authentication
- MongoDB database
- Express.js REST APIs
- React frontend

---

## Technology Stack

### Frontend

- React (Vite)
- React Router DOM
- Axios

### Backend

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- bcryptjs

---

## Features

### Authentication

- Admin Login
- Admin Logout
- JWT Authentication

### Content Management

- Create Page
- View Pages
- Edit Page
- Delete Page

### Public Website

- Dynamic content loaded from MongoDB
- Block-based content rendering

---

## Project Structure

cms-assignment/
├── backend/
├── admin-frontend/
└── README.md

---

## Installation

### Backend

cd backend

npm install

npm run dev

### Frontend

cd admin-frontend

npm install

npm run dev

---

## Environment Variables

Create a `.env` file inside the backend folder.

Example:

PORT=5000

MONGO_URI=your_mongodb_connection_string

JWT_SECRET=your_secret_key

---

## Sample Credentials

Email:
admin@gmail.com
Password:
admin123

---
## Creating an Admin User

Since MongoDB data is not included in the repository, create an admin account by sending a POST request to:

POST http://localhost:5000/api/v1/auth/register

Request Body:

{
  "username": "Admin",
  "email": "admin@gmail.com",
  "password": "admin123"
}

## Architecture Overview

- MVC architecture for backend
- React component-based frontend
- MongoDB stores page content
- JWT protects admin APIs
- Axios handles API communication

---

## Assumptions

- Only authenticated administrators can create, edit, and delete pages.
- Public users can only view website content.
- MongoDB is used as the primary database.

---

## Future Improvements

- Redux Toolkit for global state management
- Rich text editor support
- Media upload support
- Responsive dashboard improvements
- Docker support
