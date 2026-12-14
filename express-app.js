 const express = require('express');
const app = express();

const { menu } = require('./data');            // ostava
const logger = require('./logger');            // konobar na ulazu
const authorize = require('./authorize');      // čuvar na vratima
const menuRouter = require('./routes/menu');   // stanica za jelovnik

// middleware za sve rute
app.use(logger);
app.use(express.static('./public'));
app.use(express.urlencoded({ extended: false })); // čita podatke iz HTML forme
app.use(express.json());                          // čita JSON (JS forma, Postman)

// sve što počinje sa /api/menu ide u routes/menu.js
app.use('/api/menu', menuRouter);

// samo nazivi jela
app.get('/api/menu-names', (req, res) => {
  const names = menu.map((item) => {
    const { id, name } = item;
    return { id, name };
  });
  res.json(names);
});

// pretraga i filter (query string)
app.get('/api/v1/query', (req, res) => {
  const { search, category, limit } = req.query;
  let result = [...menu];

  if (search) {
    result = result.filter((jelo) =>
      jelo.name.toLowerCase().startsWith(search.toLowerCase())
    );
  }

  if (category) {
    result = result.filter((jelo) => jelo.category === category);
  }

  if (limit) {
    result = result.slice(0, Number(limit));
  }

  res.json(result);
});

// TAJNA RUTA — čuvar (authorize) stoji samo ovde
app.get('/api/admin', authorize, (req, res) => {
  res.json({
    message: `Dobrodošla, ${req.user.name}!`,
    role: req.user.role,
    brojJela: menu.length,
  });
});

app.get('/about', (req, res) => {
  res.send('<h1>O nama</h1><a href="/">Nazad na početnu</a>');
});

// 404 — uvek na kraju
app.use((req, res) => {
  res.status(404).send('<h1>404 - Ova stranica ne postoji</h1>');
});

app.listen(5000, () => {
  console.log('Express server radi na http://localhost:5000');
});