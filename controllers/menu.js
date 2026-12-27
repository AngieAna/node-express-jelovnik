// Kontroler za jelovnik – radi sa PostgreSQL bazom preko Prisme
const prisma = require('../db');

// pretvara :id iz adrese u broj (ako nije broj, vraća null)
const toId = (value) => {
  const id = Number(value);
  return Number.isInteger(id) ? id : null;
};

// GET /api/menu – sva jela
const getMenu = async (req, res) => {
  const menu = await prisma.menu.findMany({ orderBy: { id: 'asc' } });
  res.json(menu);
};

// GET /api/menu/:id – jedno jelo
const getItem = async (req, res) => {
  const id = toId(req.params.id);
  const item = id && (await prisma.menu.findUnique({ where: { id } }));

  if (!item) {
    return res.status(404).json({ message: 'Jelo ne postoji' });
  }
  res.json(item);
};

// POST /api/menu – novo jelo (validacija je već prošla)
const createItem = async (req, res) => {
  const { name, price, category } = req.body;

  const item = await prisma.menu.create({
    data: { name, price, category },
  });

  res.status(201).json({ message: 'Jelo je dodato', item });
};

// PUT /api/menu/:id – izmena (menjaju se samo poslata polja)
const updateItem = async (req, res) => {
  const id = toId(req.params.id);
  const exists = id && (await prisma.menu.findUnique({ where: { id } }));

  if (!exists) {
    return res.status(404).json({ message: 'Jelo ne postoji' });
  }

  const { name, price, category } = req.body;
  const item = await prisma.menu.update({
    where: { id },
    data: { name, price, category },
  });

  res.json({ message: 'Jelo je izmenjeno', item });
};

// DELETE /api/menu/:id – brisanje
const deleteItem = async (req, res) => {
  const id = toId(req.params.id);
  const exists = id && (await prisma.menu.findUnique({ where: { id } }));

  if (!exists) {
    return res.status(404).json({ message: 'Jelo ne postoji' });
  }

  await prisma.menu.delete({ where: { id } });
  res.json({ message: 'Jelo je obrisano' });
};

module.exports = { getMenu, getItem, createItem, updateItem, deleteItem };