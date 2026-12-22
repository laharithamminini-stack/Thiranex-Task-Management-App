
# Task Management Application

## Thiranex EduTech LLP – Full Stack Development Internship

A full-stack Task Management Application developed using React.js, Node.js, Express.js, and MongoDB.

## Project Overview

The Task Management Application helps users organize and manage their daily tasks efficiently.

Users can register, log in, create tasks, view tasks, edit task details, update task status, search tasks, and delete tasks.

## Technologies Used

### Frontend
- React.js
- Vite
- Axios
- React Router DOM
- CSS

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- bcryptjs

## Features

- User Registration
- User Login
- JWT Authentication
- Add New Tasks
- View All Tasks
- Edit Task Details
- Update Task Status
- Delete Tasks
- Search Tasks
- Task Statistics Dashboard
- MongoDB Database Integration

## Project Structure

```text
task-management-app/
│
├── frontend/
│   ├── src/
│   │   ├── pages/
│   │   │   ├── Dashboard.jsx
│   │   │   ├── Login.jsx
│   │   │   └── Register.jsx
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── App.jsx
│   │   └── index.css
│   └── package.json
│
├── backend/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   └── package.json
│
├── .gitignore
└── README.md
```

## Installation and Setup

### 1. Clone Repository

```bash
git clone https://github.com/laharithamminini-stack/Thiranex-Task-Management-App.git

cd Thiranex-Task-Management-App
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Start the backend:

```bash
npm start
```

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL displayed in the terminal.

## Live Project Links

### Live Application
https://thiranex-task-management.vercel.app

### Backend API
https://thiranex-task-management-app.onrender.com

### GitHub Repository
https://github.com/laharithamminini-stack/Thiranex-Task-Management-App

## Deployment

- Frontend: Vercel
- Backend: Render
- Database: MongoDB Atlas

## Database

MongoDB Atlas is used to store user accounts and task information.

## Internship Details

**Organization:** Thiranex EduTech LLP

**Internship Domain:** Full Stack Development

**Project:** Task Management Application

**Task:** Internship Task 2

## Author

Lahari Thamminini
