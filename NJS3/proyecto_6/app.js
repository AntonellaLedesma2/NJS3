const express = require('express');
const app = express();
const path = require('path');
const PORT = 4000; 

app.use(express.static(path.join(__dirname, 'public')));

app.listen(PORT, () => {
    console.log(`Proyecto 6 (Registro) en: http://localhost:${PORT}`);
});