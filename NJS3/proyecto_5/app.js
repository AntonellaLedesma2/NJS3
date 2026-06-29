const express = require('express');
const app = express();
const path = require('path');
const PORT = 3000;

// Servir de forma automática los archivos de la interfaz (HTML, CSS, JS)
app.use(express.static(path.join(__dirname, 'public')));

app.listen(PORT, () => {
    console.log(`Servidor iniciado en http://localhost:${PORT}`);
    console.log(`Abre tu navegador e ingresa a: http://localhost:${PORT}`);
});