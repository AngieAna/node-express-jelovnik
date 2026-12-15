 # 🍽️ Jelovnik API — Node.js & Express

Backend projekat napravljen tokom učenja Node.js-a i Express-a
(kurs: *Node.js and Express.js – Full Course*, freeCodeCamp / John Smilga).

Aplikacija je mali REST API za jelovnik: omogućava pregled, pretragu, dodavanje,
izmenu i brisanje jela. Na početnoj strani nalazi se jednostavan frontend koji
koristi API preko `fetch`-a.

## Korišćene tehnologije
- Node.js
- Express 5
- nodemon (za razvoj)
- Postman (za testiranje)

## Pokretanje projekta
```bash
npm install
npm run dev
```
Zatim otvoriti u browseru: **http://localhost:5000**

## API rute

| Metod  | Ruta                          | Opis                              |
|--------|-------------------------------|-----------------------------------|
| GET    | `/api/menu`                   | sva jela                          |
| GET    | `/api/menu/:id`               | jedno jelo                        |
| POST   | `/api/menu`                   | dodavanje jela (`name`, `price`, `category`) |
| PUT    | `/api/menu/:id`               | izmena jela                       |
| DELETE | `/api/menu/:id`               | brisanje jela                     |
| GET    | `/api/menu-names`             | samo nazivi jela                  |
| GET    | `/api/v1/query?search=p&category=dezert&limit=2` | pretraga i filteri |
| GET    | `/api/admin?user=ana`         | zaštićena ruta (middleware `authorize`) |

Rute za POST, PUT i DELETE testirati u Postman-u (Body → raw → JSON).

## Struktura
```
public/        → frontend (HTML, CSS, JS)
routes/        → spisak ruta (Express Router)
controllers/   → logika za svaku rutu
data.js        → podaci (jelovnik)
logger.js      → middleware koji beleži svaki zahtev
authorize.js   → middleware za zaštićenu rutu
express-app.js → glavni fajl servera
```

## Napomene
- Podaci se čuvaju u memoriji, pa se posle restarta servera vraćaju na početne.
  Sledeći korak: prava baza podataka.
- Ostali `.js` fajlovi (`fs-sync.js`, `http-server.js`...) su vežbe iz
  Node.js osnova (moduli, `fs`, `http`).