const express = require('express');
const mysql = require('mysql2');
const bodyParser = require('body-parser');

const app = express();
app.use(bodyParser.json());

// Connect to MySQL
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'YourNewPassword',   // <-- use the password you set
    database: 'LibraryDB'
});

db.connect(err => {
    if (err) throw err;
    console.log('MySQL Connected...');
});

// CRUD for Members
app.get('/members', (req, res) => {
    db.query('SELECT * FROM Members', (err, results) => {
        if (err) throw err;
        res.json(results);
    });
});

app.post('/members', (req, res) => {
    const { name, email, join_date } = req.body;
    db.query('INSERT INTO Members (name, email, join_date) VALUES (?, ?, ?)', 
        [name, email, join_date], (err, results) => {
            if (err) throw err;
            res.json({ message: 'Member added', id: results.insertId });
    });
});

app.put('/members/:id', (req, res) => {
    const { name, email, join_date } = req.body;
    const { id } = req.params;
    db.query('UPDATE Members SET name=?, email=?, join_date=? WHERE member_id=?',
        [name, email, join_date, id], (err) => {
            if (err) throw err;
            res.json({ message: 'Member updated' });
    });
});

app.delete('/members/:id', (req, res) => {
    const { id } = req.params;
    db.query('DELETE FROM Members WHERE member_id=?', [id], (err) => {
        if (err) throw err;
        res.json({ message: 'Member deleted' });
    });
});


// ------------------ Books CRUD ------------------
app.get('/books', (req, res) => {
    db.query('SELECT * FROM Books', (err, results) => {
        if (err) throw err;
        res.json(results);
    });
});

app.post('/books', (req, res) => {
    const { title, author, isbn, published_year } = req.body;
    db.query(
        'INSERT INTO Books (title, author, isbn, published_year) VALUES (?, ?, ?, ?)',
        [title, author, isbn, published_year],
        (err, results) => {
            if (err) {
                if (err.code === 'ER_DUP_ENTRY') {
                    return res.status(400).json({ error: 'ISBN already exists' });
                }
                throw err;
            }
            res.json({ message: 'Book added', id: results.insertId });
        }
    );
});

app.put('/books/:id', (req, res) => {
    const { title, author, isbn, published_year } = req.body;
    const { id } = req.params;
    db.query(
        'UPDATE Books SET title=?, author=?, isbn=?, published_year=? WHERE book_id=?',
        [title, author, isbn, published_year, id],
        (err) => {
            if (err) throw err;
            res.json({ message: 'Book updated' });
        }
    );
});

app.delete('/books/:id', (req, res) => {
    const { id } = req.params;
    db.query('DELETE FROM Books WHERE book_id=?', [id], (err) => {
        if (err) throw err;
        res.json({ message: 'Book deleted' });
    });
});


// Start server
app.listen(3000, () => console.log('Server running on port 3000'));
