const express = require('express');
const userRoutes = require('./routes/userRoutes');

const app = express();

app.use(express.urlencoded({ extended: false }));
app.use(express.json());

app.use((req, res, next) => {
    console.log(`Incoming request: ${req.method} ${req.url}`);
    next();
});

app.use('/', userRoutes);

app.use((req, res) => {
    res.status(404).json({ error: 'Route not found' });
});

app.use((err, req, res, next) => {
    console.error(err);

    if (err.name === 'ValidationError') {
        return res.status(400).json({ error: err.message });
    }

    if (err.code === 11000) {
        return res.status(409).json({ error: 'A user with this email already exists' });
    }

    return res.status(500).json({ error: 'Internal server error' });
});

module.exports = app;
