// server.js

// Import required packages
const express = require('express');
const cors = require('cors');

// Create an Express application
const app = express();

// Middleware
app.use(express.json()); // Enable JSON body parsing
app.use(cors()); // Enable Cross-Origin Resource Sharing

// In-memory "database" for todos
let todos = [
  { id: 1, text: 'Learn React' },
  { id: 2, text: 'Build a server with Express' },
  { id: 3, text: 'Connect frontend and backend' },
];

// --- API Routes ---

// GET /api/todos - Get all todos
app.get('/api/todos', (req, res) => {
  res.json(todos);
});

// POST /api/todos - Add a new todo
app.post('/api/todos', (req, res) => {
  const newTodo = {
    id: Date.now(), // A simple way to generate a unique ID
    text: req.body.text,
  };
  todos.push(newTodo);
  res.status(201).json(newTodo);
});

// DELETE /api/todos/:id - Delete a todo by ID
app.delete('/api/todos/:id', (req, res) => {
  const { id } = req.params;
  todos = todos.filter(todo => todo.id !== parseInt(id));
  res.status(204).send(); // No content to send back
});

// Start the server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});