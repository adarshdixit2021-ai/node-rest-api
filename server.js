const express = require('express');
const app = express();

// Middleware to parse JSON data
app.use(express.json());

// Dummy database (an array to hold our users)
let users = [];

// GET: Fetch all users
app.get('/users', (req, res) => {
    res.json(users);
});

// POST: Create a new user
app.post('/users', (req, res) => {
    const newUser = { id: Date.now(), name: req.body.name };
    users.push(newUser);
    res.status(201).json(newUser);
});

// PUT: Update a user by ID
app.put('/users/:id', (req, res) => {
    const userId = parseInt(req.params.id);
    const user = users.find(u => u.id === userId);
    
    if (user) {
        user.name = req.body.name;
        res.json(user);
    } else {
        res.status(404).send('User not found');
    }
});

// DELETE: Delete a user by ID
app.delete('/users/:id', (req, res) => {
    const userId = parseInt(req.params.id);
    users = users.filter(u => u.id !== userId);
    res.send('User deleted');
});

// Start the server
app.listen(3000, () => {
    console.log('Server is running on http://localhost:3000');
});