const express = require('express');
const path = require('path');

const server = express();

server.use(express.static('public'));

// rutas
server.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'views', 'index.html'));
});

server.get('/tiempo', (req, res) => {
    res.sendFile(path.join(__dirname, 'views', 'tiempo.html'));
});

server.get('/suma', (req, res) => {
    res.sendFile(path.join(__dirname, 'views', 'suma.html'));
});

server.get('/saludo', (req, res) => {
    res.sendFile(path.join(__dirname, 'views', 'saludo.html'));
});

server.get('/color', (req, res) => {
    res.sendFile(path.join(__dirname, 'views', 'color.html'));
});

server.get('/contador', (req, res) => {
    res.sendFile(path.join(__dirname, 'views', 'contador.html'));
});

// ⭐ NUEVA RUTA
server.get('/hijos', (req, res) => {
    res.sendFile(path.join(__dirname, 'views', 'hijos.html'));
});

server.listen(3001, () => {
    console.log('Servidor en http://localhost:3001');
});