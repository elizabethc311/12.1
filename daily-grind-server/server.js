// import libraries
const express = require('express');
const path = require('path');

// make the server
const myServer = express();
const port = 3000;

// route for home page
myServer.get('/', (req, res) => {
res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// route for contact page
myServer.get('/contact', (req, res) => {
res.sendFile(path.join(__dirname, 'public', 'contact.html'));
});

// start the server
myServer.listen(port, () => {
console.log('Server is running on port ' + port);
});
