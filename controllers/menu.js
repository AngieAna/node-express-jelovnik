const { menu } = require('../data');

// sva jela
const getMenu = (req, res) => {
  res.json(menu);
};

// jedno jelo
const getItem = (req, res) => {
  const id = Number(req.params.id);
  const item = menu.find((jelo) => jelo.id === id);

  if (!item) {
    return res.status(404).json({ message: 'Jelo ne postoji' });
  }

  res.json(item);
};

// dodaj jelo
const createItem = (req, res) => {
  const { name, price, category } = req.body;

  if (!name) {
    return res.status(400).json({ message: 'Naziv jela je obavezan' });
  }

  const newId = menu.length ? Math.max(...menu.map((j) => j.id)) + 1 : 1;
  const newItem = { id: newId, name, price: Number(price), category };

  menu.push(newItem);
  res.status(201).json({ message: 'Jelo je dodato', jelo: newItem });
};

// izmeni jelo
const updateItem = (req, res) => {
  const id = Number(req.params.id);
  const item = menu.find((jelo) => jelo.id === id);

  if (!item) {
    return res.status(404).json({ message: 'Jelo ne postoji' });
  }

  const { name, price, category } = req.body;
  if (name) item.name = name;
  if (price) item.price = Number(price);
  if (category) item.category = category;

  res.json({ message: 'Jelo je izmenjeno', jelo: item });
};

// obriši jelo
const deleteItem = (req, res) => {
  const id = Number(req.params.id);
  const index = menu.findIndex((jelo) => jelo.id === id);

  if (index === -1) {
    return res.status(404).json({ message: 'Jelo ne postoji' });
  }

  const [obrisano] = menu.splice(index, 1);
  res.json({ message: 'Jelo je obrisano', jelo: obrisano });
};

module.exports = { getMenu, getItem, createItem, updateItem, deleteItem };