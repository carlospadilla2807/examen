const express = require('express');
const os = require('os');
const app = express();
const PORT = 3000;

app.get('/api/v1/saludo', (req, res) => {
    res.json({
        menssage: "¡hola desde js",
        atendido_por_contenedor: os.hostname(),
        timestamp: new Date().toISOString()
    });
});

app.listen(PORT, () => {
    console.log(`servidor corriendo en el puerto ${PORT}`);
});