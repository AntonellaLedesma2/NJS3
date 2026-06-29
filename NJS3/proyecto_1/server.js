const express = require('express');
const path = require('path');
const app = express();

// Servir archivos estáticos de forma correcta desde la carpeta public
app.use(express.static(path.join(__dirname, 'public')));

// Ruta principal para servir la interfaz
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'views', 'index.html'));
});

// Configuración del puerto
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`\n==================================================`);
    console.log(`🧪 DOM_LAB listo en: http://localhost:${PORT}`);
    console.log(`==================================================\n`);
});