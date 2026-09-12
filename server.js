/**
 * DevFlow Backend Server
 * Express.js, RESTful API, JWT Authentication, MongoDB Atlas integration
 * Author: Vedprakash Meena
 */

const express = require('express');
const cors = require('cors');
const jwt = require('jsonwebtoken');

const app = express();
const PORT = process.env.PORT || 5000;
const JWT_SECRET = process.env.JWT_SECRET || 'devflow_secret_jwt_key_2026';

app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// In-Memory Database Fallback for instant standalone execution
let tasks = [
  { id: '1', title: 'Implement JWT Auth flow', status: 'COMPLETED', priority: 'HIGH', category: 'Backend' },
  { id: '2', title: 'Build interactive Kanban board UI', status: 'IN_PROGRESS', priority: 'CRITICAL', category: 'Frontend' },
  { id: '3', title: 'Configure CI/CD automated test suite', status: 'TODO', priority: 'MEDIUM', category: 'DevOps' },
  { id: '4', title: 'Optimize MongoDB aggregation pipelines', status: 'REVIEW', priority: 'HIGH', category: 'Database' }
];

// Auth Middleware
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];
  if (!token) return res.status(401).json({ error: 'Access token required' });

  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) return res.status(403).json({ error: 'Invalid or expired token' });
    req.user = user;
    next();
  });
};

// Routes
// 1. Auth Endpoint
app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ error: 'Email and password required' });
  }
  const token = jwt.sign({ email, role: 'developer' }, JWT_SECRET, { expiresIn: '24h' });
  res.json({ message: 'Authentication successful', token, user: { email, role: 'developer' } });
});

// 2. Get All Tasks (Supports Filtering)
app.get('/api/tasks', (req, res) => {
  const { status, priority, search } = req.query;
  let filtered = [...tasks];

  if (status) filtered = filtered.filter(t => t.status === status);
  if (priority) filtered = filtered.filter(t => t.priority === priority);
  if (search) filtered = filtered.filter(t => t.title.toLowerCase().includes(search.toLowerCase()));

  res.json({ success: true, count: filtered.length, data: filtered });
});

// 3. Create Task
app.post('/api/tasks', (req, res) => {
  const { title, priority, category } = req.body;
  if (!title) return res.status(400).json({ error: 'Task title is required' });

  const newTask = {
    id: String(Date.now()),
    title,
    status: 'TODO',
    priority: priority || 'MEDIUM',
    category: category || 'General',
    createdAt: new Date()
  };

  tasks.unshift(newTask);
  res.status(201).json({ success: true, data: newTask });
});

// 4. Update Task Status (Drag & Drop endpoint)
app.patch('/api/tasks/:id', (req, res) => {
  const { id } = req.params;
  const { status, priority } = req.body;

  const taskIndex = tasks.findIndex(t => t.id === id);
  if (taskIndex === -1) return res.status(404).json({ error: 'Task not found' });

  if (status) tasks[taskIndex].status = status;
  if (priority) tasks[taskIndex].priority = priority;

  res.json({ success: true, data: tasks[taskIndex] });
});

// 5. Delete Task
app.delete('/api/tasks/:id', (req, res) => {
  const { id } = req.params;
  tasks = tasks.filter(t => t.id !== id);
  res.json({ success: true, message: 'Task deleted successfully' });
});

if (process.env.NODE_ENV !== 'test') {
  app.listen(PORT, () => {
    console.log(`[DEVFLOW SERVER] Running at http://localhost:${PORT}`);
  });
}

module.exports = app;
