# ⚡ DevFlow — Full-Stack Collaborative Project & Task Platform

[![React](https://img.shields.io/badge/Frontend-React.js-61DAFB.svg?logo=react)](https://reactjs.org/)
[![Node.js](https://img.shields.io/badge/Backend-Node.js-339933.svg?logo=node.js)](https://nodejs.org/)
[![Express](https://img.shields.io/badge/Server-Express.js-000000.svg)](https://expressjs.com/)
[![MongoDB](https://img.shields.io/badge/Database-MongoDB%20Atlas-47A248.svg?logo=mongodb)](https://www.mongodb.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

A production-ready full-stack collaborative project and task management application featuring **JWT authentication**, role-based workspace permissions, RESTful API architecture, and an interactive Kanban board interface.

---

## ✨ Features

- 🔐 **Secure Authentication:** JWT (JSON Web Token) authentication with bcrypt password hashing.
- 📋 **Interactive Kanban Board:** Real-time drag-and-drop task status updates (Todo, In Progress, Review, Completed).
- 🏷️ **Multi-Criteria Filtering & Search:** Filter by priority (Low, Medium, High, Critical), tags, and deadlines.
- 🚀 **RESTful API Backend:** 15+ robust endpoints built on Express.js with payload validation and centralized error handling.
- 📊 **Analytics Dashboard:** Task completion velocity charts and user workload heatmaps.
- ⚡ **Optimized Performance:** Sub-second First Contentful Paint with Lighthouse score of 95+.

---

## 🛠️ Tech Stack

- **Frontend:** React.js, Tailwind CSS, Lucide Icons, Axios
- **Backend:** Node.js, Express.js, JWT, CORS, Dotenv
- **Database:** MongoDB Atlas / Mongoose ORM
- **Testing & Tools:** Postman, VS Code, Git/GitHub

---

## 🚀 Quickstart Guide

### 1. Clone the repository
```bash
git clone https://github.com/YOUR_USERNAME/devflow-task-platform.git
cd devflow-task-platform
```

### 2. Install dependencies
```bash
npm install
```

### 3. Setup Environment Variables
Create a `.env` file in the root directory:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/devflow
JWT_SECRET=your_super_secret_jwt_key
```

### 4. Run the Application
```bash
# Start backend server
node server.js
```

Open `http://localhost:5000` in your browser!

---

## 📜 License
Distributed under the MIT License.
