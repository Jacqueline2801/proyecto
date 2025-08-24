const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
app.use(express.json());
const dataPath = path.join(__dirname, 'db', 'data.json');
let usuarios = [];

try {
  const rawData = fs.readFileSync(dataPath);
  usuarios = JSON.parse(rawData);
} catch (err) {
  console.error('Error al leer el archivo JSON:', err.message);
}
app.get('/', (req, res) => {
  res.status(200).send('<h1>Bienvenido al servidor Express</h1>');
});

app.get('/usuarios', (req, res) => {
  res.status(200).json(usuarios);
});

app.get('/usuarios/:id', (req, res) => {
  const usuario = usuarios.find(u => u.id === parseInt(req.params.id));
  if (!usuario) {
    return res.status(404).json({ error: 'Usuario no encontrado' });
  }
  res.status(200).json(usuario);
});

app.post('/usuarios', (req, res) => {
  const { nombre } = req.body;
  if (!nombre) {
    return res.status(400).json({ error: 'El nombre es requerido' });
  }
  const nuevoUsuario = {
    id: usuarios.length + 1,
    nombre
  };
  usuarios.push(nuevoUsuario);
  res.status(201).json(nuevoUsuario);
});

app.put('/usuarios/:id', (req, res) => {
  const usuario = usuarios.find(u => u.id === parseInt(req.params.id));
  if (!usuario) {
    return res.status(404).json({ error: 'Usuario no encontrado' });
  }
  const { nombre } = req.body;
  if (!nombre) {
    return res.status(400).json({ error: 'El nombre es requerido' });
  }
  usuario.nombre = nombre;
  res.status(200).json(usuario);
});

app.delete('/usuarios/:id', (req, res) => {
  const index = usuarios.findIndex(u => u.id === parseInt(req.params.id));
  if (index === -1) {
    return res.status(404).json({ error: 'Usuario no encontrado' });
  }
  usuarios.splice(index, 1);
  res.status(204).send();
});

app.get('/error', (req, res) => {
  try {
    throw new Error('Error interno simulado');
  } catch (err) {
    res.status(500).json({ error: 'Error interno del servidor' });
  }
});
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Servidor Express escuchando en http://localhost:${PORT}`);
});