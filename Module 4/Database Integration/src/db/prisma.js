const { PrismaClient } = require('@prisma/client');

// One connection pool owner for this Node.js process.
const prisma = new PrismaClient();

module.exports = prisma;
