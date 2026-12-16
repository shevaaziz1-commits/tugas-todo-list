
const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 3000;

// Middleware: HARUS di atas route
app.use(cors());
app.use(express.json());

// Data sementara (hilang kalau server restart)
let todos = [
    { id: 1, text: 'Belajar Express.js', completed: false },
     { id: 2, text: 'Membuat REST API', completed: false },
    { id: 3, text: 'Testing dengan Postman', completed: true }
];

// =====================================
// GET: Mengambil semua data to-do
// =====================================
app.get('/api/todos', (req, res) => {

    res.json({
        success: true,
        message: 'Data to-do berhasil diambil',
        data: todos
    });

});

// =====================================
// POST: Menambahkan to-do baru
// =====================================
app.post('/api/todos', (req, res) => {

    const { text } = req.body;

    // Validasi text kosong
    if (typeof text !== 'string' || text.trim() === '') {
        return res.status(400).json({
            success: false,
            message: 'Text to-do tidak boleh kosong'
        });
    }

    const newTodo = {
        id: todos.length > 0
            ? Math.max(...todos.map(todo => todo.id)) + 1
            : 1,
        text: text.trim(),
        completed: false
    };

    todos.push(newTodo);

    res.status(201).json({
        success: true,
        message: 'To-do berhasil ditambahkan',
        data: newTodo
    });

});

// =====================================
// PUT: Mengubah status to-do
// =====================================
app.put('/api/todos/:id', (req, res) => {

    const id = Number(req.params.id);
    const { completed } = req.body;

    // Validasi ID
    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({
            success: false,
            message: 'ID to-do tidak valid'
        });
    }

    // Validasi status completed
    if (typeof completed !== 'boolean') {
        return res.status(400).json({
            success: false,
            message: 'Status completed harus berupa boolean'
        });
    }

    // Mencari tugas berdasarkan ID
    const todo = todos.find(todo => todo.id === id);

    // Jika tugas tidak ditemukan
    if (!todo) {
        return res.status(404).json({
            success: false,
            message: 'To-do tidak ditemukan'
        });
    }

    // Mengubah status tugas
    todo.completed = completed;

    res.json({
        success: true,
        message: 'Status to-do berhasil diperbarui',
        data: todo
    });

});

// =====================================
// DELETE: Menghapus to-do berdasarkan ID
// =====================================
app.delete('/api/todos/:id', (req, res) => {

    const id = Number(req.params.id);

    const index = todos.findIndex(
        todo => todo.id === id
    );

    // Jika tugas tidak ditemukan
    if (index === -1) {
        return res.status(404).json({
            success: false,
            message: 'To-do tidak ditemukan'
        });
    }

    todos.splice(index, 1);

    res.json({
        success: true,
        message: 'To-do berhasil dihapus'
    });

});

// =====================================
// Menjalankan server
// =====================================
app.listen(PORT, () => {

    console.log(`Server aktif di http://localhost:${PORT}`);

});
