const express = require('express');
const app = express();

const prisma = require('./db');                    // konobar za bazu (Prisma)
const logger = require('./logger');                // beleži porudžbine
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

// samo nazivi jela (iz baze)
app.get('/api/menu-names', async (req, res) => {
  const names = await prisma.menu.findMany({
    select: { id: true, name: true },
    orderBy: { id: 'asc' },
  });
  res.json(names);
});

// pretraga i filter (query string) – iz baze
app.get('/api/v1/query', async (req, res) => {
  const { search, category, limit } = req.query;

  const where = {};
  if (search) {
    where.name = { startsWith: search, mode: 'insensitive' };
  }
  if (category) {
    where.category = category;
  }

  const result = await prisma.menu.findMany({
    where,
    orderBy: { id: 'asc' },
    take: limit ? Number(limit) : undefined,
  });

  res.json(result);
});

// TAJNA RUTA – čuvar (authorize) stoji samo ovde
app.get('/api/admin', authorize, async (req, res) => {
  const brojJela = await prisma.menu.count();
  res.json({
    message: `Dobrodošla, ${req.user.name}!`,
    role: req.user.role,
    brojJela,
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