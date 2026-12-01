const express = require('express');
const mysql = require('mysql2');
const path = require('path');

const app = express();

// Servir archivos estáticos desde la raíz del proyecto
app.use(express.static(__dirname));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// Usar Pool en lugar de Connection evita que la app se caiga si MySQL tarda en responder
const conexion = mysql.createPool({
    host: process.env.MYSQLHOST,
    port: process.env.MYSQLPORT || 3306,
    database: process.env.MYSQLDATABASE,
    user: process.env.MYSQLUSER,
    password: process.env.MYSQLPASSWORD,
    waitForConnections: true,
    connectionLimit: 10
});

// Ruta principal explícita
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// 1. Ruta para guardar formulario de contactos
app.post('/contacto', (req, res) => {
    const { nombres, direction, correo, comentarios } = req.body;
    const sql = 'INSERT INTO datos (nombres, direction, correo, comentarios) VALUES (?, ?, ?, ?)';

    conexion.query(sql, [nombres, direction, correo, comentarios], (error) => {
        if (error) {
            console.error('Error en /contacto:', error);
            return res.status(500).send('Error al guardar los datos de contacto');
        }
        res.send(`
            <script>
                alert("Datos enviados correctamente");
                window.location.href = "/contactos.html";
            </script>
        `);
    });
});

// 2. Ruta para guardar formulario de login/registro
app.post('/login', (req, res) => {
    const { usuario, password } = req.body;
    const sql = 'INSERT INTO academia (usuario, password) VALUES (?, ?)';

    conexion.query(sql, [usuario, password], (error) => {
        if (error) {
            console.error('Error en /login:', error);
            return res.status(500).send('Error al guardar el usuario');
        }
        res.send(`
            <script>
                alert("Usuario registrado correctamente");
                window.location.href = "/login.html";
            </script>
        `);
    });
});

// Puerto dinámico y host 0.0.0.0 requeridos por Railway
const PORT = process.env.PORT || 3000;
app.listen(PORT, '0.0.0.0', () => {
    console.log(`Servidor corriendo en el puerto ${PORT}`);
});
// Puerto dinámico obligatorio para Railway
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Servidor corriendo en el puerto ${PORT}`);
});
