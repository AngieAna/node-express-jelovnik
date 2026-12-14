// 📥 uvozim ugrađeni modul (bez ./)
const os = require('os');

// 👤 ko je korisnik
console.log(os.userInfo().username);

// 💻 koji je operativni sistem
console.log(`Sistem: ${os.type()} ${os.release()}`);

// ⏱️ koliko dugo je računar upaljen (u satima)
console.log(`Računar radi: ${(os.uptime() / 3600).toFixed(1)} h`);

// 🧠 memorija u GB
console.log(`Ukupna memorija: ${(os.totalmem() / 1024 ** 3).toFixed(1)} GB`);
console.log(`Slobodna memorija: ${(os.freemem() / 1024 ** 3).toFixed(1)} GB`);