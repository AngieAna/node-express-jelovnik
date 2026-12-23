const express = require('express');
const router = express.Router();

const {
  getMenu,
  getItem,
  createItem,
  updateItem,
  deleteItem,
} = require('../controllers/menu');

const { validateCreate, validateUpdate } = require('../validators/menu');

router.get('/', getMenu);
router.get('/:id', getItem);
router.post('/', validateCreate, createItem);      // čuvar pa kontroler
router.put('/:id', validateUpdate, updateItem);    // čuvar pa kontroler
router.delete('/:id', deleteItem);

module.exports = router;