// Globalni error handler – hvata SVE greške u aplikaciji
// Prepoznaje se po 4 parametra: (err, req, res, next)

const errorHandler = (err, req, res, next) => {
  // zapiši grešku u terminal, za programera
  console.error('❌ Greška:', err.message)

  // loš JSON u telu zahteva (npr. zaboravljen navodnik u Postman-u)
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ message: 'Neispravan JSON u zahtevu' })
  }

  // sve ostale greške – greška na serveru
  const status = err.status || 500

  res.status(status).json({
    message: status === 500 ? 'Došlo je do greške na serveru' : err.message,
  })
}

module.exports = errorHandler