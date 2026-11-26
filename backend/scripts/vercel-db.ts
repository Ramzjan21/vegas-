// Vercel build paytida ishlaydi: bazadagi jadvallarni sxemaga moslaydi
// va baza bo'sh bo'lsa demo ma'lumotlarni (admin, ofitsiant1, ...) qo'shadi.
// Neon bergan DATABASE_URL_UNPOOLED (to'g'ridan-to'g'ri ulanish) bo'lsa, shuni ishlatadi.
import { execSync } from 'child_process';

const directUrl = process.env.DATABASE_URL_UNPOOLED || process.env.DATABASE_URL;
if (!directUrl) {
  console.error('❌ DATABASE_URL topilmadi. Vercel → Storage orqali Neon bazasini ulang.');
  process.exit(1);
}
process.env.DATABASE_URL = directUrl;

console.log('🔄 [Vercel DB] Prisma sxemasi bazaga yuklanmoqda...');
execSync('npx prisma db push --skip-generate', { stdio: 'inherit', env: process.env });

(async () => {
  const { default: prisma } = await import('../src/config/db');
  const { seedInitialData } = await import('../src/utils/seedData');
  const userCount = await prisma.user.count();
  if (userCount === 0) {
    console.log('🌱 [Vercel DB] Baza bo\'sh — demo ma\'lumotlar qo\'shilmoqda...');
    await seedInitialData();
  } else {
    console.log(`✨ [Vercel DB] Bazada ${userCount} ta foydalanuvchi bor, seed shart emas.`);
  }
  await prisma.$disconnect();
})().catch((err) => {
  console.error('❌ [Vercel DB] Xatolik:', err);
  process.exit(1);
});
