const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// In-memory dummy data
let todos = [
  { id: 1, title: 'Learn Docker', done: false },
  { id: 2, title: 'Deploy on ECS', done: false },
  { id: 3, title: 'Setup ALB', done: false }
];
let nextId = 4;

// GET all todos
app.get('/todos', (req, res) => {
  res.json({ success: true, data: todos });
});

// GET single todo
app.get('/todos/:id', (req, res) => {
  const todo = todos.find(t => t.id === parseInt(req.params.id));
  if (!todo) return res.status(404).json({ error: 'Not found' });
  res.json({ success: true, data: todo });
});

// POST create todo
app.post('/todos', (req, res) => {
  const { title } = req.body;
  if (!title) return res.status(400).json({ error: 'Title required' });
  const todo = { id: nextId++, title, done: false };
  todos.push(todo);
  res.status(201).json({ success: true, data: todo });
});

// PUT update todo
app.put('/todos/:id', (req, res) => {
  const todo = todos.find(t => t.id === parseInt(req.params.id));
  if (!todo) return res.status(404).json({ error: 'Not found' });
  if (req.body.title !== undefined) todo.title = req.body.title;
  if (req.body.done !== undefined) todo.done = req.body.done;
  res.json({ success: true, data: todo });
});

// DELETE todo
app.delete('/todos/:id', (req, res) => {
  todos = todos.filter(t => t.id !== parseInt(req.params.id));
  res.json({ success: true, message: 'Deleted' });
});

// ⚠️ Health check — ECS ke liye ZAROORI hai yeh!
app.get('/health', (req, res) => {
  res.json({ status: 'healthy', timestamp: new Date().toISOString() });
});

app.listen(PORT, () => {
  console.log(`🚀 Todo API v2 running on port ${PORT}`);
});
