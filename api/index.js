// Vercel Serverless Function: butun Express backend shu yerda ishlaydi.
// Build paytida backend TypeScript'dan backend/dist ga kompilyatsiya qilinadi.
// vercel.json dagi rewrite barcha /api/* so'rovlarini shu funksiyaga yo'naltiradi,
// Express esa asl yo'lni (masalan /api/auth/login) ko'rib, kerakli route'ga uzatadi.
const app = require('../backend/dist/app.js').default;

module.exports = app;
