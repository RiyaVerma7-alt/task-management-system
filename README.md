# Task Management System

A modern full-stack **Task Management System** that allows users to create, view, update, delete, and manage tasks with different statuses, priorities, and due dates.

The application is built with **Next.js, TypeScript, Tailwind CSS, NestJS, and REST APIs**, with the frontend deployed on Vercel and the backend deployed on Render.

## 🚀 Live Demo

* **Frontend:** https://task-management-system-ylid.vercel.app
* **Backend:** https://task-management-system-wa9h.onrender.com
* **GitHub:** https://github.com/RiyaVerma7-alt/task-management-system

> If your Vercel URL is different, replace the frontend URL above with your actual live Vercel URL.

## ✨ Features

* Guest login
* Responsive dashboard
* Create new tasks
* View all tasks
* Edit existing tasks
* Delete tasks
* Change task status
* Set task priority
* Set task due date
* Task statistics dashboard
* Light/Dark theme
* Refresh task data
* REST API integration
* Responsive UI for desktop and mobile
* Production deployment with Vercel and Render

## 🛠️ Tech Stack

### Frontend

* Next.js 16
* React
* TypeScript
* Tailwind CSS
* App Router
* Fetch API
* LocalStorage

### Backend

* NestJS
* TypeScript
* Node.js
* REST API
* Express

### Development Tools

* Git
* GitHub
* VS Code
* npm
* Vercel
* Render

## 📁 Project Structure

```text
task-management-system/
│
├── backend/
│   ├── src/
│   │   ├── app.controller.ts
│   │   ├── app.module.ts
│   │   ├── app.service.ts
│   │   └── main.ts
│   │
│   ├── test/
│   ├── package.json
│   ├── tsconfig.json
│   └── nest-cli.json
│
├── frontend/
│   ├── app/
│   │   ├── dashboard/
│   │   │   └── page.tsx
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx
│   │
│   ├── components/
│   │   └── ThemeToggle.tsx
│   │
│   ├── public/
│   ├── package.json
│   ├── next.config.ts
│   └── tsconfig.json
│
└── README.md
```

## 🔌 API Endpoints

The backend exposes the following REST API endpoints:

| Method | Endpoint     | Description          |
| ------ | ------------ | -------------------- |
| GET    | `/`          | Check backend status |
| GET    | `/tasks`     | Get all tasks        |
| POST   | `/tasks`     | Create a new task    |
| PATCH  | `/tasks/:id` | Update a task        |
| DELETE | `/tasks/:id` | Delete a task        |

### Example Task

```json
{
  "title": "Complete project",
  "description": "Finish the task management system",
  "status": "Pending",
  "priority": "High",
  "dueDate": "2026-08-30"
}
```

## 💻 Run Locally

### 1. Clone the repository

```bash
git clone https://github.com/RiyaVerma7-alt/task-management-system.git
cd task-management-system
```

### 2. Run the Backend

```bash
cd backend
npm install
npm run start:dev
```

Backend will run on:

```text
http://localhost:3001
```

### 3. Run the Frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Frontend will run on:

```text
http://localhost:3000
```

Open the frontend in your browser:

```text
http://localhost:3000
```

## 🏗️ Production Build

### Frontend

```bash
cd frontend
npm run build
```

### Backend

```bash
cd backend
npm run build
```

Both frontend and backend production builds have been tested successfully.

## 🌐 Deployment

### Frontend — Vercel

The Next.js frontend is deployed on Vercel.

The production frontend communicates with the deployed NestJS backend using:

```text
https://task-management-system-wa9h.onrender.com
```

### Backend — Render

The NestJS backend is deployed on Render.

Production backend:

```text
https://task-management-system-wa9h.onrender.com
```

## 🔄 Application Flow

```text
User
  │
  ▼
Next.js Frontend
  │
  │ REST API
  ▼
NestJS Backend
  │
  ├── GET /tasks
  ├── POST /tasks
  ├── PATCH /tasks/:id
  └── DELETE /tasks/:id
```

## 📱 Responsive Design

The dashboard is designed to work across:

* Desktop
* Laptop
* Tablet
* Mobile devices

The interface uses responsive Tailwind CSS utilities to adapt the layout to different screen sizes.

## 🎨 UI Features

* Clean modern dashboard
* Minimal interface
* Task status badges
* Priority badges
* Task statistics
* Dark mode
* Responsive task cards
* Create/Edit task form
* Interactive status controls
* Confirmation before deleting tasks

## 🧪 Testing

Before deployment, the following functionality was tested:

* [x] Frontend production build
* [x] Backend production build
* [x] Guest login
* [x] Dashboard loading
* [x] Fetch tasks
* [x] Create task
* [x] Update task
* [x] Delete task
* [x] Change task status
* [x] Frontend/Backend API communication
* [x] Vercel deployment
* [x] Render deployment

## 🔐 CORS

The NestJS backend is configured to allow requests from the frontend application so that the deployed Next.js frontend can communicate with the REST API.

## 📌 Future Improvements

The following features can be added in future versions:

* User authentication
* User registration
* JWT authentication
* Database integration
* User-specific tasks
* Task search and filtering
* Task sorting
* Pagination
* Email notifications
* Task categories
* Drag-and-drop task management
* Admin dashboard

## 👩‍💻 Author

**Riya Verma**

Computer Science Engineering Diploma Student
Full-Stack / Frontend Developer

### Skills

* HTML
* CSS
* JavaScript
* TypeScript
* React
* Next.js
* Tailwind CSS
* Node.js
* Nest.JS
* Java
* MySQL
* Git & GitHub

## 📄 License

This project is created for learning, assessment, and portfolio purposes.
