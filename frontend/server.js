const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

// --- CONEXIÓN A LA BASE DE DATOS ---
// Nota: Aunque no usemos el panel de XAMPP, el servicio de MySQL 
// debe estar encendido en segundo plano para que esto funcione.
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'empenos_sanbran'
});

db.connect(err => {
    if (err) {
        console.log('⚠️ Error de conexión: Asegúrate de que MySQL esté activo.');
        console.log('Detalle:', err.message);
        return;
    }
    console.log('✅ ¡Conectado a la Base de Datos MySQL!');
});

// --- RUTA LOGIN ---
app.post('/api/login', (req, res) => {
    const { username, password } = req.body;
    // Consulta SQL
    const sql = "SELECT * FROM usuarios WHERE username = ? AND password_hash = ?";
    
    db.query(sql, [username, password], (err, result) => {
        if (err) return res.status(500).json(err);
        
        if (result.length > 0) {
            res.json({ success: true, message: "Login correcto" });
        } else {
            res.status(401).json({ success: false, message: "Datos incorrectos" });
        }j
    });
});

app.listen(PORT, () => {
    console.log(`🚀 Servidor listo en: http://localhost:${PORT}`);
});