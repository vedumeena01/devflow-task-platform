# ⚡ DevFlow — Full-Stack Collaborative Project & Task Platform

[![DevFlow CI](https://github.com/vedumeena01/devflow-task-platform/actions/workflows/ci.yml/badge.svg)](https://github.com/vedumeena01/devflow-task-platform/actions)
[![Node.js](https://img.shields.io/badge/Backend-Node.js_18%2B-339933.svg?logo=node.js)](https://nodejs.org/)
[![Express](https://img.shields.io/badge/Server-Express.js_4.19-000000.svg)](https://expressjs.com/)
[![Database](https://img.shields.io/badge/Database-MongoDB%20Atlas-47A248.svg?logo=mongodb)](https://www.mongodb.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

A production-ready full-stack collaborative project and task management application featuring **JWT authentication**, role-based workspace permissions, RESTful API architecture, automated CI/CD pipelines, and an interactive Kanban board interface.

---

## ✨ Features

- 🔐 **Secure Authentication:** Stateless JWT (JSON Web Token) authentication with bearer authorization header verification.
- 📋 **Interactive Kanban Board:** Real-time drag-and-drop task status updates (`TODO`, `IN_PROGRESS`, `REVIEW`, `COMPLETED`).
- 🏷️ **Multi-Criteria Filtering & Search:** Filter tasks dynamically by priority (`LOW`, `MEDIUM`, `HIGH`, `CRITICAL`), status, and fuzzy title search.
- 🚀 **RESTful API Backend:** Modular Express.js backend with payload validation, in-memory fallback, and centralized error handling.
- 🧪 **Automated Testing & CI/CD:** Comprehensive integration test suite executed on Node 18, 20, and 22 via GitHub Actions.

---

## 🛠️ Tech Stack

- **Frontend:** React.js, Tailwind CSS, Lucide Icons, Fetch/Axios
- **Backend:** Node.js, Express.js, JWT (`jsonwebtoken`), CORS, Dotenv
- **Database:** MongoDB Atlas / Mongoose ORM (with in-memory persistence fallback)
- **CI / Testing:** GitHub Actions, Node.js Native Test Runner (`node:test`, `node:assert`)

---

## 📡 API Reference & Endpoints

| Method | Endpoint | Description | Auth Required |
| :--- | :--- | :--- | :---: |
| `POST` | `/api/auth/login` | Authenticate user & issue JWT Bearer token | No |
| `GET` | `/api/tasks` | Fetch tasks (Supports `?status=`, `?priority=`, `?search=`) | Optional |
| `POST` | `/api/tasks` | Create a new task with priority & category | Yes |
| `PATCH` | `/api/tasks/:id` | Update task status or priority (drag & drop) | Yes |
| `DELETE` | `/api/tasks/:id` | Remove task by ID | Yes |

---

## 🚀 Quickstart Guide

### 1. Clone the repository
```bash
git clone https://github.com/vedumeena01/devflow-task-platform.git
cd devflow-task-platform
```

### 2. Install dependencies
```bash
npm install
```

### 3. Setup Environment Variables
Copy `.env.example` to `.env`:
```bash
cp .env.example .env
```
Default config:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/devflow
JWT_SECRET=devflow_jwt_production_secret_key_change_in_prod
```

### 4. Run Automated Tests
```bash
npm test
```

### 5. Start the Application
```bash
# Start backend server
npm start

# Or with live reload
npm run dev
```

Visit `http://localhost:5000` in your browser!

---

## 👤 Author
- **Vedprakash Meena** ([@vedumeena01](https://github.com/vedumeena01))

## 📜 License
Distributed under the MIT License.
