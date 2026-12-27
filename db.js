// Jedan Prisma Client za celu aplikaciju
const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

module.exports = prisma;