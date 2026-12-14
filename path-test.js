const path = require('path');

// 1. Koji znak za razdvajanje koristi moj sistem?
console.log(path.sep);

// 2. Spoji delove putanje u jednu
const filePath = path.join('/content', 'subfolder', 'test.txt');
console.log(filePath);

// 3. Samo ime fajla
const base = path.basename(filePath);
console.log(base);

// 4. Pun put od diska do fajla
const absolute = path.resolve(__dirname, 'content', 'subfolder', 'test.txt');
console.log(absolute);

// 5. Gde se nalazi ovaj fajl?
console.log(__dirname);