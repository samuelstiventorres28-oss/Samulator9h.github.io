const express = require('express');
const mysql = require('mysql2');
const path = require('path');

const app = express();

// 1. Configuración obligatoria para leer los datos del formulario HTML
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// 2. Conexión a la base de datos
const conexion = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '123456789', // Tu contraseña de MySQL
  database: 'expertlens_db'        // Tu base de datos actual
});
conexion.connect((err) => {
    if (err) {
        console.log(err);
        return;
    }
    console.log("Conectado a MySQL");
});

// Ruta principal
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'primer.html'));
});

// Ruta para registrar
app.post('/registrar', (req, res) => {

    const {
        nombrecompleto,
        correoelectronico,
        telefono,
        contraseña,
        opcion,
        documento,
        para_la_camara
    } = req.body;

    const sql = `
        INSERT INTO usuario
        (nombre, correo, telefono, contraseña, opcion, documento, para_la_camara)
        VALUES (?, ?, ?, ?, ?, ?, ?)
    `;

    conexion.query(
        sql,
        [
            nombrecompleto,
            correoelectronico,
            telefono,
            contraseña,
            opcion,
            documento,
            para_la_camara
        ],
        (error, resultado) => {

            if (error) {
                console.error(error);
                return res.status(500).send(error.message);
            }

            console.log("Usuario registrado correctamente");

            res.redirect("/Creadalacuenta.html");
        }
    );

});

// Archivos estáticos
app.use(express.static(__dirname));

app.listen(3000, () => {
    console.log("Servidor en http://localhost:3000");
});
