const express = require('express');

const app = express();

app.get('/', (req, res) => {
    res.send('<h1>Employee Management App</h1>');
});

app.get('/health', (req, res) => {
    res.send('Application Running');
});

app.listen(3000, () => {
    console.log('Server running on port 3000');
});