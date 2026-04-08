const express = require('express');
const app = express();
const port = 9000; // El puerto que pide el laboratorio 

// Middleware para entender JSON (útil para la tarea de base de datos)
app.use(express.json());

// Ruta principal (Paso Adicional 7) [cite: 53]
app.get('/', (req, res) => {
  res.send('<h1>Servidor funcionando en Docker</h1><p>Prueba /clientes o /productos</p>');
});

// Ruta para Clientes [cite: 54]
app.get('/clientes', (req, res) => {
  // Aquí es donde luego conectarás tu DB para la TAREA [cite: 59]
  res.json([
    { id: 1, nombre: "Cliente Aleatorio 1" },
    { id: 2, nombre: "Cliente Aleatorio 2" }
  ]);
});

// Ruta para Productos [cite: 55]
app.get('/productos', (req, res) => {
  // Aquí es donde luego conectarás tu DB para la TAREA [cite: 59]
  res.json([
    { id: 101, producto: "Laptop", precio: 1500 },
    { id: 102, producto: "Mouse", precio: 25 }
  ]);
});

// Iniciar el servidor
app.listen(port, () => {
  console.log(`Aplicación ejecutándose en http://localhost:${port}`);
});