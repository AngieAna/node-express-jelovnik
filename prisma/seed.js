// Seed – puni bazu početnim jelima iz data.js
// Pokreće se sa: node prisma/seed.js

const { PrismaClient } = require('@prisma/client');
const { menu } = require('../data');

const prisma = new PrismaClient();

async function main() {
  // isprazni tabelu i vrati brojač id-a na 1 (da seed može više puta)
  await prisma.$executeRaw`TRUNCATE TABLE "Menu" RESTART IDENTITY`;

  // upiši jela – bez id-a, baza ga sama dodeljuje
  const result = await prisma.menu.createMany({
    data: menu.map(({ name, price, category }) => ({ name, price, category })),
  });

  console.log(`✅ Upisano jela: ${result.count}`);
}

main()
  .catch((error) => {
    console.error('❌ Greška u seed-u:', error);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });