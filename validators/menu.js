// Čuvari za podatke o jelu – proveravaju req.body pre kontrolera

const isEmpty = (value) => typeof value !== 'string' || value.trim() === ''

const isBadPrice = (value) =>
  typeof value !== 'number' || Number.isNaN(value) || value <= 0

// POST – novo jelo: sva polja su obavezna
const validateCreate = (req, res, next) => {
  const { name, price, category } = req.body

  if (isEmpty(name)) {
    return res.status(400).json({ message: 'Naziv jela je obavezan' })
  }
  if (isBadPrice(price)) {
    return res.status(400).json({ message: 'Cena mora biti broj veći od 0' })
  }
  if (isEmpty(category)) {
    return res.status(400).json({ message: 'Kategorija je obavezna' })
  }

  next()
}

// PUT – izmena: proveravaju se samo poslata polja
const validateUpdate = (req, res, next) => {
  const { name, price, category } = req.body

  if (name !== undefined && isEmpty(name)) {
    return res.status(400).json({ message: 'Naziv jela ne sme biti prazan' })
  }
  if (price !== undefined && isBadPrice(price)) {
    return res.status(400).json({ message: 'Cena mora biti broj veći od 0' })
  }
  if (category !== undefined && isEmpty(category)) {
    return res.status(400).json({ message: 'Kategorija ne sme biti prazna' })
  }

  next()
}

module.exports = { validateCreate, validateUpdate }