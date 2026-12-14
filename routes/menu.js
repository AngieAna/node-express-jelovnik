 const express = require('express');
const router = express.Router();

const {
  getMenu,
  getItem,
  createItem,
  updateItem,
  deleteItem,
} = require('../controllers/menu');

// jelovnik na zidu — samo spisak: koja adresa → koji recept
router.get('/', getMenu);
router.get('/:id', getItem);
router.post('/', createItem);
router.put('/:id', updateItem);
router.delete('/:id', deleteItem);

module.exports = router;