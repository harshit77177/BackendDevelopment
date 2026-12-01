const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;
const HOST = '0.0.0.0';
const DATA_DIR = process.env.DATA_DIR || path.join(__dirname, 'docker-data');
const DATA_FILE = path.join(DATA_DIR, 'todos.json');

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Ensure data directory and JSON file exist
function ensureDataFile() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(DATA_FILE)) {
    fs.writeFileSync(DATA_FILE, JSON.stringify([], null, 2), 'utf-8');
  }
}

function readTodos() {
  ensureDataFile();
  const raw = fs.readFileSync(DATA_FILE, 'utf-8');
  return JSON.parse(raw || '[]');
}

function writeTodos(todos) {
  ensureDataFile();
  fs.writeFileSync(DATA_FILE, JSON.stringify(todos, null, 2), 'utf-8');
}

// View all todos
app.get('/api/todos', (req, res) => {
  try {
    const todos = readTodos();
    res.json(todos);
  } catch (err) {
    res.status(500).json({ error: 'Failed to read todos' });
  }
});

// Create a new todo
app.post('/api/todos', (req, res) => {
  const { title } = req.body;
  if (!title || !title.trim()) {
    return res.status(400).json({ error: 'Task title is required' });
  }

  const todos = readTodos();
  const newTodo = {
    id: Date.now(),
    title: title.trim(),
    completed: false,
    createdAt: new Date().toISOString()
  };

  todos.push(newTodo);
  writeTodos(todos);
  res.status(201).json(newTodo);
});

// Update a todo (title and/or completed status)
app.put('/api/todos/:id', (req, res) => {
  const id = Number(req.params.id);
  const todos = readTodos();
  const todo = todos.find((t) => t.id === id);

  if (!todo) {
    return res.status(404).json({ error: 'Todo not found' });
  }

  if (typeof req.body.title === 'string' && req.body.title.trim()) {
    todo.title = req.body.title.trim();
  }
  if (typeof req.body.completed === 'boolean') {
    todo.completed = req.body.completed;
  }

  writeTodos(todos);
  res.json(todo);
});

// Delete a todo
app.delete('/api/todos/:id', (req, res) => {
  const id = Number(req.params.id);
  const todos = readTodos();
  const filtered = todos.filter((t) => t.id !== id);

  if (filtered.length === todos.length) {
    return res.status(404).json({ error: 'Todo not found' });
  }

  writeTodos(filtered);
  res.json({ message: 'Todo deleted' });
});

ensureDataFile();

app.listen(PORT, HOST, () => {
  console.log(`Todo app listening on http://${HOST}:${PORT}`);
  console.log(`Data file path: ${DATA_FILE}`);
});
