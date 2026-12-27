# 🍳 Jelovnik – REST API (Node.js + Express + PostgreSQL)

REST API za jelovnik napisan u Node.js-u i Express-u. Podaci se trajno čuvaju u **PostgreSQL** bazi, kojoj se pristupa preko **Prisma ORM**-a. Server vraća isključivo **JSON**, a izgled aplikacije pravi poseban React frontend.

🔗 Frontend (React): [jelovnik-react](https://github.com/AngieAna/jelovnik-react)

## Tehnologije

- Node.js
- Express 5
- PostgreSQL 18
- Prisma ORM 6
- nodemon (automatski restart servera tokom razvoja)

## Pokretanje

**1. Instalirati pakete**

```
npm install
```

**2. Napraviti bazu**

U PostgreSQL-u (npr. preko pgAdmin-a) napraviti praznu bazu `jelovnik`.

**3. Napraviti fajl `.env`** u korenu projekta:

```
DATABASE_URL="postgresql://postgres:LOZINKA@localhost:5432/jelovnik?schema=public"
```

`LOZINKA` zameniti lozinkom za PostgreSQL. Fajl `.env` se ne šalje na GitHub.

**4. Napraviti tabele i ubaciti početna jela**

```
npx prisma migrate dev
node prisma/seed.js
```

**5. Pokrenuti server**

```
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
| POST | `/api/menu` | dodavanje jela |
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

## Validacija i greške

- **Validacija** (`validators/menu.js`): naziv i kategorija su obavezni, a cena mora biti broj veći od 0. Neispravni podaci vraćaju `400` i poruku.
- **Globalni error handler** (`errorHandler.js`): hvata sve neočekivane greške (npr. prekid veze sa bazom) i vraća `500` sa porukom `Došlo je do greške na serveru`.

## Struktura

```
express-app.js          glavni server: middleware, rute, 404, error handler
routes/menu.js          rute za /api/menu (Router)
controllers/menu.js     CRUD nad jelima preko Prisme
validators/menu.js      provera podataka za POST i PUT
errorHandler.js         globalno hvatanje grešaka
db.js                   jedan Prisma Client za celu aplikaciju
prisma/schema.prisma    opis tabele Menu
prisma/migrations/      SQL migracije
prisma/seed.js          početna jela (iz data.js)
logger.js               middleware koji beleži svaki zahtev
authorize.js            middleware koji štiti /api/admin
```

Ostali `.js` fajlovi i folder `content` su vežbe iz Node.js osnova (moduli, `path`, `fs`, `os`, `http`).

## Naučeno

- Node.js osnove: moduli, `fs`, `path`, `os`, `http`
- npm i `package.json`, nodemon
- Express: rute, `req.params`, `req.query`, `req.body`
- middleware (logger, authorize, validacija, error handler)
- REST API i CRUD (GET, POST, PUT, DELETE)
- status kodovi (200, 201, 400, 401, 404, 500)
- podela na routes, controllers i validators
- PostgreSQL, pgAdmin i SQL upiti
- Prisma ORM: šema, migracije, seed, Prisma Client
- testiranje u Postman-u

## Sledeći koraci

- prelazak na TypeScript
- prijava korisnika i uloge (admin / običan korisnik)

## Autor

Ana Tanasijević