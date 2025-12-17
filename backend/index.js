const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');

const app = express();
const PORT = 3000;

// Permitir que el frontend se comunique con este backend
app.use(cors());
app.use(express.json());

// --- CONEXIÓN A BASE DE DATOS ---
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'root2025#', // <--- IMPORTANTE: Si pusiste otra contraseña al instalar, cámbiala aquí.
    database: 'tienda_manual'
});

db.connect(err => {
    if (err) {
        console.error('❌ Error conectando a MySQL:', err.message);
        return;
    }
    console.log('✅ Base de datos MySQL conectada exitosamente');
});

// --- RUTA DE PRUEBA (LOGIN) ---
app.post('/login', (req, res) => {
    const { username, password } = req.body;
    
    // Consulta simple (Nota: En producción usa encriptación, aquí es texto plano para probar)
    const sql = "SELECT * FROM usuarios WHERE username = ? AND password_hash = ?";
    
    db.query(sql, [username, password], (err, result) => {
        if (err) return res.status(500).json({ error: err.message });
        
        if (result.length > 0) {
            res.json({ success: true, message: "Login correcto", user: result[0] });
        } else {
            res.status(401).json({ success: false, message: "Usuario o contraseña incorrectos" });
        }
    });
});

// --- RUTA PARA REGISTRAR UN NUEVO EMPEÑO ---
app.post('/registro', (req, res) => {
    const { articulo, descripcion, monto, cliente } = req.body;

    const sql = "INSERT INTO prestamos (articulo, descripcion, monto, cliente) VALUES (?, ?, ?, ?)";
    
    db.query(sql, [articulo, descripcion, monto, cliente], (err, result) => {
        if (err) {
            console.error('Error al guardar:', err);
            return res.status(500).json({ success: false, message: 'Error en base de datos' });
        }
        res.json({ success: true, message: '¡Préstamo registrado exitosamente!' });
    });
});

// --- RUTA PARA LEER EL INVENTARIO ---
app.get('/inventario', (req, res) => {
    // Seleccionamos todos los préstamos ordenados por fecha (del más nuevo al más viejo)
    const sql = "SELECT * FROM prestamos ORDER BY fecha_creacion DESC";
    
    db.query(sql, (err, results) => {
        if (err) {
            console.error('Error leyendo inventario:', err);
            return res.status(500).json({ error: 'Error al obtener datos' });
        }
        res.json(results); // Enviamos la lista al frontend
    });
});


// --- INICIAR SERVIDOR ---
app.listen(PORT, () => {
    console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
});