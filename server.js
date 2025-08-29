const express = require('express');
const app = express();
const PORT = 3000;

// Middleware para parsear JSON
app.use(express.json());

// Array en memoria que simula una "base de datos"
let items = [
  { id: 1, name: 'Item 1' },
  { id: 2, name: 'Item 2' }
];

/**
 * CREATE - Crear un nuevo item
 */
app.post('/items', (req, res) => {
  const newItem = {
    id: items.length > 0 ? items[items.length - 1].id + 1 : 1, // autoincremental
    name: req.body.name
  };
  items.push(newItem);
  res.status(201).json(newItem);
});

/**
 * READ - Obtener todos los items
 */
app.get('/items', (req, res) => {
  res.json(items);
});

/**
 * READ - Obtener un item por ID
 */
app.get('/items/:id', (req, res) => {
  const item = items.find(i => i.id === parseInt(req.params.id));
  if (!item) {
    return res.status(404).json({ message: 'Item no encontrado' });
  }
  res.json(item);
});

/**
 * UPDATE - Actualizar un item por ID
 */
app.put('/items/:id', (req, res) => {
  const item = items.find(i => i.id === parseInt(req.params.id));
  if (!item) {
    return res.status(404).json({ message: 'Item no encontrado' });
  }

  item.name = req.body.name; // actualizar propiedad
  res.json(item);
});

/**
 * DELETE - Eliminar un item por ID
 */
app.delete('/items/:id', (req, res) => {
  const index = items.findIndex(i => i.id === parseInt(req.params.id));
  if (index === -1) {
    return res.status(404).json({ message: 'Item no encontrado' });
  }

  const deletedItem = items.splice(index, 1);
  res.json(deletedItem[0]);
});

/**
 * Iniciar el servidor
 */
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});