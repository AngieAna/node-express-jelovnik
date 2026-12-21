# 🍳 Jelovnik – REST API (Node.js + Express)

REST API za jelovnik napisan u Node.js-u i Express-u. Server vraća isključivo **JSON** podatke, a izgled aplikacije pravi poseban React frontend.

🔗 Frontend (React): [jelovnik-react](https://github.com/AngieAna/jelovnik-react)

## Tehnologije

- Node.js
- Express 5
- nodemon (automatski restart servera tokom razvoja)

## Pokretanje

```
npm install
npm run dev
```

Server radi na:

```
http://localhost:5000/
```

Na početnoj adresi prikazuje se spisak svih ruta.

## Rute

| Metod | Ruta | Opis |
|---|---|---|
| GET | `/api/menu` | sva jela |
| GET | `/api/menu/:id` | jedno jelo (404 ako ne postoji) |
| POST | `/api/menu` | dodavanje jela (400 ako nema naziva) |
| PUT | `/api/menu/:id` | izmena jela (menjaju se samo poslata polja) |
| DELETE | `/api/menu/:id` | brisanje jela |
| GET | `/api/menu-names` | samo id i naziv jela |
| GET | `/api/v1/query?search=&category=&limit=` | pretraga i filter |
| GET | `/api/admin?user=ana` | zaštićena ruta (401 bez pristupa) |
| GET | `/about` | podaci o API-ju |

Nepostojeća ruta vraća `404` i poruku `Ruta ne postoji`.

### Primer tela za POST i PUT

```json
{
  "name": "Sarma",
  "price": 380,
  "category": "glavno jelo"
}
```

## Struktura

```
express-app.js        glavni server: middleware, rute, 404
routes/menu.js        rute za /api/menu (Router)
controllers/menu.js   logika za CRUD nad jelima
data.js               podaci o jelima (u memoriji)
logger.js             middleware koji beleži svaki zahtev
authorize.js          middleware koji štiti /api/admin
```

Ostali `.js` fajlovi i folder `content` su vežbe iz Node.js osnova (moduli, `path`, `fs`, `os`, `http`).

## Napomena

Podaci se čuvaju u memoriji servera, pa se posle restarta vraćaju na početno stanje. Sledeći korak je PostgreSQL baza.

## Naučeno

- Node.js osnove: moduli, `fs`, `path`, `os`, `http`
- npm i `package.json`, nodemon
- Express: rute, `req.params`, `req.query`, `req.body`
- middleware (logger, authorize, `express.json`)
- REST API i CRUD (GET, POST, PUT, DELETE)
- status kodovi (200, 201, 400, 401, 404)
- podela na routes i controllers
- testiranje u Postman-u

## Autor

Ana Tanasijević 