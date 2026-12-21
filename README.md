# Task Management Application

## Thiranex EduTech LLP – Internship Task 2

A full-stack Task Management Application developed using React.js, Node.js, Express.js, and MongoDB.

## Project Overview

This application helps users manage their daily tasks. Users can register, log in, create tasks, update task details, change task status, search tasks, and delete tasks.

## Technologies Used

**Frontend**
- React.js
- Vite
- Axios
- React Router DOM
- CSS

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- bcryptjs

## Features

- User Registration
- User Login
- Secure Authentication
- Add New Tasks
- View All Tasks
- Edit Task Details
- Update Task Status
- Delete Tasks
- Search Tasks
- Task Statistics Dashboard

## Project Structure

```text
task-management-app/
├── frontend/
│   ├── src/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   └── index.css
│   └── package.json
├── backend/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   └── package.json
└── .gitignore
```

## How to Run the Project

### 1. Clone the Repository

```bash
git clone https://github.com/laharithamminini-stack/Thiranex-Task-Management-App.git
cd Thiranex-Task-Management-App
```

### 2. Start the Backend

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/taskmanagement
JWT_SECRET=your_secret_key
```

Start the backend:

```bash
npm run dev
```

### 3. Start the Frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL displayed in the terminal, usually:

```text
http://localhost:5173
```

## Database

MongoDB is used to store user accounts and task information.

## Internship

Developed as part of the Full Stack Development Internship at Thiranex EduTech LLP.

## Author

Lahari Thamminini

## GitHub Repository

https://github.com/laharithamminini-stack/Thiranex-Task-Management-App