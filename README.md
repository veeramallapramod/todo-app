# TaskFlow — MERN To-Do App

A full-stack To-Do application built with **MongoDB, Express, React, and Node.js**.

## Features
- ✅ Add, edit, delete, and complete tasks
- 🔍 Filter tasks: All / Active / Completed
- 🗑️ Clear all completed tasks at once
- 💾 Persistent storage via MongoDB
- ⚡ Real-time UI updates without page reloads
- ✏️ Double-click any task to edit it inline

## Project Structure

```
todo-app/
├── backend/
│   ├── models/Task.js       # Mongoose schema
│   ├── routes/tasks.js      # REST API routes
│   ├── server.js            # Express server
│   ├── .env.example         # Environment variables template
│   └── package.json
└── frontend/
    ├── public/index.html
    ├── src/
    │   ├── components/
    │   │   ├── TaskItem.js  # Single task row
    │   │   └── TaskItem.css
    │   ├── App.js           # Main app component
    │   ├── App.css
    │   ├── api.js           # Axios API calls
    │   └── index.js
    └── package.json
```

## Setup & Run

### Prerequisites
- Node.js v18+
- MongoDB (local or [MongoDB Atlas](https://www.mongodb.com/atlas))

### 1. Backend

```bash
cd backend
npm install
cp .env.example .env       # Edit MONGO_URI if needed
npm run dev                # Starts on http://localhost:5000
```

### 2. Frontend

```bash
cd frontend
npm install
npm start                  # Starts on http://localhost:3000
```

The frontend proxies `/api` requests to `localhost:5000` automatically.

## API Reference

| Method | Endpoint          | Description                  |
|--------|-------------------|------------------------------|
| GET    | /api/tasks        | Get all tasks                |
| GET    | /api/tasks?filter=active | Get active tasks      |
| GET    | /api/tasks?filter=completed | Get completed tasks |
| POST   | /api/tasks        | Create a task                |
| PUT    | /api/tasks/:id    | Update title / completed     |
| DELETE | /api/tasks/:id    | Delete a task                |
| DELETE | /api/tasks        | Delete all completed tasks   |
