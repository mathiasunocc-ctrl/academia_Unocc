const express = require('express');
const mysql = require('mysql2');
const path = require('path');

const app = express();

// Servir archivos estáticos desde la raíz del proyecto
app.use(express.static(__dirname));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

const conexion = mysql.createConnection({
    host: process.env.MYSQLHOST,
    port: process.env.MYSQLPORT,
    database: process.env.MYSQLDATABASE,
    user: process.env.MYSQLUSER,
    password: process.env.MYSQLPASSWORD
});

// 1. Ruta para guardar formulario de contactos (en contactos.html usa action="/contacto")
app.post('/contacto', (req, res) => {
    const { nombres, direction, correo, comentarios } = req.body;
    const sql = 'INSERT INTO datos (nombres, direction, correo, comentarios) VALUES (?, ?, ?, ?)';

    conexion.query(sql, [nombres, direction, correo, comentarios], (error) => {
        if (error) {
            console.error(error);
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

// 2. Ruta para guardar formulario de login/registro (en login.html usa action="/login")
app.post('/login', (req, res) => {
    const { usuario, password } = req.body;
    const sql = 'INSERT INTO academia (usuario, password) VALUES (?, ?)';

    conexion.query(sql, [usuario, password], (error) => {
        if (error) {
            console.error(error);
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

// Puerto dinámico obligatorio para Railway
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Servidor corriendo en el puerto ${PORT}`);
});