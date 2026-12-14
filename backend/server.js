const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 3000;

// Middleware: HARUS di atas route
app.use(cors());
app.use(express.json());

// Data sementara (hilang kalau server restart, itu normal)
let todos = [
  { id: 1, text: 'Belajar Express.js', completed: false },
  { id: 2, text: 'Membuat REST API', completed: false },
  { id: 3, text: 'Testing dengan Postman', completed: true }
];

// GET: ambil semua to-do
app.get('/api/todos', (req, res) => {
  res.json({
    success: true,
    message: 'Data to-do berhasil diambil',
    data: todos
  });
});

// POST: tambah to-do baru
app.post('/api/todos', (req, res) => {
  const { text } = req.body;

  // Nilai tambah: validasi text kosong
  if (!text || text.trim() === '') {
    return res.status(400).json({
      success: false,
      message: 'Text to-do tidak boleh kosong'
    });
  }

  const newTodo = {
    id: todos.length > 0 ? todos[todos.length - 1].id + 1 : 1,
    text: text,
    completed: false
  };

  todos.push(newTodo);

  res.json({
    success: true,
    message: 'To-do berhasil ditambahkan',
    data: newTodo
  });
});

app.listen(PORT, () => {
  console.log(`Server aktif di http://localhost:${PORT}`);
});