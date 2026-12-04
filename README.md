# Store Rating App

## Overview

Store Rating App is a full-stack web application that allows users to explore registered stores and submit ratings from 1 to 5. The platform supports three types of users: System Administrator, Normal User, and Store Owner. Each role has access to specific functionalities through a single login system with role-based authentication and authorization.

## Features

### Authentication

- User Registration
- User Login
- JWT Authentication
- Role-Based Access Control
- Protected Routes
- Logout Functionality

### Admin Dashboard

- Total Users Count
- Total Stores Count
- Total Submitted Ratings
- Add New Users
- Add New Stores
- View Registered Users
- View Registered Stores
- View User Roles and Store Ratings

### Normal User Dashboard

- View All Registered Stores
- Search Stores by Name and Address
- View Overall Store Ratings
- Submit Ratings from 1 to 5
- View Previously Submitted Ratings
- Modify Submitted Ratings
- View Rating History

### Store Owner Dashboard

- Dedicated Store Owner Dashboard
- View Store Performance
- View Average Store Rating
- View Users Who Submitted Ratings for Their Store

### Rating Management

- Submit Ratings Between 1 and 5
- Update Existing Ratings
- Calculate Average Store Ratings
- Maintain User Rating History

### Form Validation

- Name Validation (20–60 Characters)
- Address Validation (Maximum 400 Characters)
- Email Validation
- Password Validation (8–16 Characters)
- Password Must Include At Least One Uppercase Letter and One Special Character

## Tech Stack

### Frontend

- React.js
- React Router DOM
- Axios
- CSS

### Backend

- Node.js
- Express.js
- REST APIs

### Database

- MySQL

### Authentication

- JSON Web Token (JWT)
- bcrypt

## Project Structure

```text
store-rating-app/
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.js
│   │   └── index.js
│   └── package.json
│
├── backend/
│   ├── controllers/
│   ├── routes/
│   ├── models/
│   ├── middleware/
│   ├── config/
│   ├── server.js
│   └── package.json
│
└── README.md
```

## Getting Started

### Prerequisites

- Node.js and npm
- MySQL Server
- Git

### Installation

1. Clone the repository:

```bash
git clone https://github.com/jadhavvrushali360-png/store-rating-app.git
```

2. Navigate to the project directory:

```bash
cd store-rating-app
```

3. Install backend dependencies:

```bash
cd backend
npm install
```

4. Configure the environment variables in the backend `.env` file:

```env
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=store_rating
JWT_SECRET=your_secret_key
```

5. Create the MySQL database and import or execute the required database schema:

```sql
CREATE DATABASE store_rating;
```

6. Start the backend using the script configured in `backend/package.json`:

```bash
npm start
```

7. Open another terminal and install frontend dependencies:

```bash
cd frontend
npm install
```

8. Start the frontend using the script configured in `frontend/package.json`:

```bash
npm start
```

## Security

- JWT-based authentication.
- Role-based authorization.
- Password hashing using bcrypt.
- Protected backend API routes.
- Environment variables for sensitive credentials.
- `.env` files excluded from version control.

## GitHub Repository

[Store Rating App](https://github.com/jadhavvrushali360-png/store-rating-app)

## Author

**Vrushali Jadhav**

Developed as part of the Full Stack Intern Coding Challenge.

## License

This project is intended for educational and portfolio purposes.
