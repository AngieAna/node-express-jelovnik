# 🍽️ Jelovnik API — Node.js & Express

Moj prvi backend projekat. Napravila sam ga dok sam učila Node.js i Express
(kurs: *Node.js and Express.js – Full Course*, freeCodeCamp / John Smilga).

Aplikacija je mali REST API za jelovnik: možeš da pregledaš jela, tražiš ih,
dodaješ, menjaš i brišeš. Na početnoj strani je i jednostavan frontend koji
koristi API preko `fetch`-a.

## Šta sam koristila
- Node.js
- Express 5
- nodemon (za razvoj)
- Postman (za testiranje)

## Kako da pokreneš projekat
```bash
npm install
npm run dev
```
Zatim otvori u browseru: **http://localhost:5000**

## API rute

| Metod  | Ruta                          | Opis                              |
|--------|-------------------------------|-----------------------------------|
| GET    | `/api/menu`                   | sva jela                          |
| GET    | `/api/menu/:id`               | jedno jelo                        |
| POST   | `/api/menu`                   | dodaj jelo (`name`, `price`, `category`) |
| PUT    | `/api/menu/:id`               | izmeni jelo                       |
| DELETE | `/api/menu/:id`               | obriši jelo                       |
| GET    | `/api/menu-names`             | samo nazivi jela                  |
| GET    | `/api/v1/query?search=p&category=dezert&limit=2` | pretraga i filteri |
| GET    | `/api/admin?user=ana`         | zaštićena ruta (middleware `authorize`) |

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
  Sledeći korak mi je prava baza podataka.
- Ostali `.js` fajlovi (`fs-sync.js`, `http-server.js`...) su moje vežbe iz
  Node.js osnova (moduli, `fs`, `http`).

— Ana 🙂  

