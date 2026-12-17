require('dotenv').config();
const express = require('express');
const app = express();
const port = process.env.PORT || 3000;

app.get('/', (req, res) => {
    res.send('Hello, World!');
});

 app.get('/login', (req, res) => {
    res.send( 'Welcome to the API' );
});

app.get('/register', (req, res) => {
    res.send('Register endpoint');
});

app.listen(process.env.PORT, () => {
    console.log(`Server is running on http://localhost:${port}`);
});


