 const http = require('http');
const { readFileSync } = require('fs');

// čita se JEDNOM, kad se server pokrene
const homePage = readFileSync('./index.html', 'utf8');
const homeStyles = readFileSync('./styles.css', 'utf8');

const server = http.createServer((req, res) => {
  console.log('Gost traži:', req.method, req.url);

  if (req.url === '/') {
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(homePage);
    return;
  }

  if (req.url === '/about') {
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end('<h1>O nama</h1><a href="/">Nazad na početnu</a>');
    return;
  }

   if (req.url === '/styles.css') {
    res.writeHead(200, { 'Content-Type': 'text/css' });
    res.end(homeStyles);
    return;
  } 

  res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
  res.end('<h1>404 - Ova stranica ne postoji</h1><a href="/">Nazad na početnu</a>');
});

server.listen(5000, () => {
  console.log('Server radi na http://localhost:5000');
});