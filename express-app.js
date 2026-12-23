const express = require('express');
const app = express();

const { menu } = require('./data');                // ostava (podaci)
const logger = require('./logger');                // konobar koji beleži porudžbine
const authorize = require('./authorize');          // čuvar na vratima
const menuRouter = require('./routes/menu');       // stanica za jelovnik
const errorHandler = require('./errorHandler');    // aparat za gašenje požara

// middleware za sve rute
app.use(logger);
app.use(express.json()); // čita JSON iz tela zahteva

// početna adresa – spisak ruta (samo JSON)
app.get('/', (req, res) => {
  res.json({
    name: 'Jelovnik API',
    routes: [
      'GET    /api/menu',
      'GET    /api/menu/:id',
      'POST   /api/menu',
      'PUT    /api/menu/:id',
      'DELETE /api/menu/:id',
      'GET    /api/menu-names',
      'GET    /api/v1/query?search=&category=&limit=',
      'GET    /api/admin?user=ana',
      'GET    /about',
    ],
  });
});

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

// TAJNA RUTA – čuvar (authorize) stoji samo ovde
app.get('/api/admin', authorize, (req, res) => {
  res.json({
    message: `Dobrodošla, ${req.user.name}!`,
    role: req.user.role,
    brojJela: menu.length,
  });
});

// o aplikaciji (samo JSON)
app.get('/about', (req, res) => {
  res.json({
    name: 'Jelovnik API',
    description: 'REST API za jelovnik u Node.js i Express-u',
    version: '1.0.0',
    frontend: 'https://github.com/AngieAna/jelovnik-react',
  });
});


// 404 – nepostojeća ruta (samo JSON)
app.use((req, res) => {
  res.status(404).json({ message: 'Ruta ne postoji' });
});

// globalni error handler – UVEK poslednji
app.use(errorHandler);

app.listen(5000, () => {
  console.log('Express server radi na http://localhost:5000');
});