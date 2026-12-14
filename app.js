const ime = "Ana";
console.log(`Zdravo, ${ime}! Ovo je moj prvi Node fajl 🚀`);

console.log(typeof document);

// 📥 uvozim ono što je names.js izvezao
const names = require('./names');

console.log(names);
console.log(`Zdravo, ${names.john}!`);
console.log(`Zdravo, ${names.peter}!`);
console.log(names.secret);   // 🤔 šta će ovde pisati?