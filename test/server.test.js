const test = require('node:test');
const assert = require('node:assert/strict');
const http = require('node:http');

process.env.NODE_ENV = 'test';
const app = require('../server');

let server;
let baseUrl;

test.before(async () => {
  await new Promise((resolve) => {
    server = http.createServer(app);
    server.listen(0, '127.0.0.1', () => {
      const port = server.address().port;
      baseUrl = `http://127.0.0.1:${port}`;
      server.unref();
      resolve();
    });
  });
});

test.after(async () => {
  await new Promise((resolve) => {
    if (server.closeAllConnections) server.closeAllConnections();
    server.close(resolve);
  });
});

test('Auth API - should reject login without credentials', async () => {
  const res = await fetch(`${baseUrl}/api/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'Connection': 'close' },
    body: JSON.stringify({})
  });
  assert.equal(res.status, 400);
  const data = await res.json();
  assert.equal(data.error, 'Email and password required');
});

test('Auth API - should authenticate valid user credentials', async () => {
  const res = await fetch(`${baseUrl}/api/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'Connection': 'close' },
    body: JSON.stringify({ email: 'developer@example.com', password: 'password123' })
  });
  assert.equal(res.status, 200);
  const data = await res.json();
  assert.ok(data.token, 'Should return JWT token');
  assert.equal(data.user.email, 'developer@example.com');
});

test('Tasks API - should list all existing tasks', async () => {
  const res = await fetch(`${baseUrl}/api/tasks`, {
    headers: { 'Connection': 'close' }
  });
  assert.equal(res.status, 200);
  const data = await res.json();
  assert.equal(data.success, true);
  assert.ok(Array.isArray(data.data), 'Tasks data should be an array');
  assert.ok(data.count >= 1);
});

test('Tasks API - should create a new task successfully', async () => {
  const payload = {
    title: 'Deploy microservice to cluster',
    priority: 'HIGH',
    category: 'DevOps'
  };
  const res = await fetch(`${baseUrl}/api/tasks`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'Connection': 'close' },
    body: JSON.stringify(payload)
  });
  assert.equal(res.status, 201);
  const body = await res.json();
  assert.equal(body.success, true);
  assert.equal(body.data.title, payload.title);
  assert.equal(body.data.status, 'TODO');
});

test('Tasks API - should update task status on drag & drop transition', async () => {
  const res = await fetch(`${baseUrl}/api/tasks/1`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json', 'Connection': 'close' },
    body: JSON.stringify({ status: 'REVIEW' })
  });
  assert.equal(res.status, 200);
  const body = await res.json();
  assert.equal(body.success, true);
  assert.equal(body.data.status, 'REVIEW');
});

test('Tasks API - should delete task by ID', async () => {
  const res = await fetch(`${baseUrl}/api/tasks/1`, {
    method: 'DELETE',
    headers: { 'Connection': 'close' }
  });
  assert.equal(res.status, 200);
  const body = await res.json();
  assert.equal(body.success, true);
});
