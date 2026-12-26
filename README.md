# DevFlow: Kanban Task Board and REST API

[![Node.js](https://img.shields.io/badge/Node.js-18%2B-339933.svg?logo=node.js)](https://nodejs.org/)
[![Express](https://img.shields.io/badge/Express-4.19-000000.svg)](https://expressjs.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

A learning project with two parts: a Kanban board page and an Express REST API for tasks, with JWT issuing and automated API tests.

## Features

- **Kanban board:** four columns (`TODO`, `IN_PROGRESS`, `REVIEW`, `COMPLETED`). Add, move and delete tasks from the page.
- **REST API:** create, list, update and delete tasks.
- **Filtering:** by status, priority and title search through query parameters.
- **JWT demo login:** returns a signed token that expires in 24 hours.
- **Tests:** 6 API tests using the Node.js built-in test runner.

## Tech stack

- **Frontend:** HTML, vanilla JavaScript, Tailwind CSS (CDN)
- **Backend:** Node.js, Express, `jsonwebtoken`, CORS
- **Storage:** in memory, so tasks reset when the server restarts
- **Tests:** `node:test`, `node:assert`

## API

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `POST` | `/api/auth/login` | Issue a demo JWT |
| `GET` | `/api/tasks` | List tasks (`?status=`, `?priority=`, `?search=`) |
| `POST` | `/api/tasks` | Create a task |
| `PATCH` | `/api/tasks/:id` | Update status or priority |
| `DELETE` | `/api/tasks/:id` | Delete a task |

## Run locally

```bash
git clone https://github.com/vedumeena01/devflow-task-platform.git
cd devflow-task-platform
npm install
npm test
npm start
```

Open `http://localhost:5000`.

## Current limitations

This is a demo and is not ready for production:

- Login accepts any email and password. There are no user accounts yet.
- The task endpoints do not check the token yet.
- The board page keeps its own sample data and is not connected to the API yet.
- There is no database yet.

## Author

**Vedprakash Meena** ([@vedumeena01](https://github.com/vedumeena01))

## License

[MIT](LICENSE)
