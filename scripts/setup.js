#!/usr/bin/env node
/**
 * Bitta buyruq bilan butun loyihani ishga tayyorlaydi:
 *   1) backend/  ichida  npm install
 *   2) frontend/ ichida  npm install
 *   3) .env va .env.local fayllarni namunalardan yaratadi (agar mavjud bo'lmasa)
 *
 * Ishlatish:  npm run setup   (loyiha tub papkasidan)
 */
const { spawnSync } = require("child_process");
const fs = require("fs");
const path = require("path");

const ROOT = path.join(__dirname, "..");

function log(msg) {
  console.log(msg);
}

function installDeps(folderName) {
  const cwd = path.join(ROOT, folderName);
  log(`\n▶ ${folderName}/ ichida "npm install" ishga tushirilyapti...`);
  const result = spawnSync("npm", ["install"], {
    cwd,
    stdio: "inherit",
    shell: true,
  });
  if (result.status !== 0) {
    console.error(`\n✗ "${folderName}" papkasida "npm install" muvaffaqiyatsiz tugadi.`);
    console.error(`  Node.js o'rnatilganini tekshiring (tavsiya: 20-versiya yoki undan yuqori) va qaytadan urinib ko'ring.`);
    process.exit(result.status ?? 1);
  }
  log(`✓ ${folderName}/ paketlari o'rnatildi`);
}

function copyEnvIfMissing(exampleRel, targetRel) {
  const examplePath = path.join(ROOT, exampleRel);
  const targetPath = path.join(ROOT, targetRel);

  if (!fs.existsSync(examplePath)) {
    log(`⚠ ${exampleRel} topilmadi, bu qadam o'tkazib yuborildi`);
    return;
  }
  if (fs.existsSync(targetPath)) {
    log(`✓ ${targetRel} allaqachon mavjud — o'zgartirilmadi`);
    return;
  }
  fs.copyFileSync(examplePath, targetPath);
  log(`✓ ${targetRel} yaratildi (${exampleRel} namunasidan)`);
}

log("=== Scriptor AI — o'rnatish boshlandi ===");

installDeps("backend");
installDeps("frontend");

log("\n▶ .env fayllar tayyorlanyapti...");
copyEnvIfMissing("backend/.env.example", "backend/.env");
copyEnvIfMissing("frontend/.env.local.example", "frontend/.env.local");

log(`
✅ O'rnatish tugadi. Endi quyidagilarni bajaring:

  1. "backend/.env" faylini oching va quyidagilarni to'ldiring/o'zgartiring:
       - JWT_ACCESS_SECRET va JWT_REFRESH_SECRET (istalgan tasodifiy matn)
       - GEMINI_API_KEY (AI yozish funksiyalari ishlashi uchun kerak)

  2. MongoDB ishga tushirilganiga ishonch hosil qiling. Eng oson yo'li:
       docker run -d -p 27017:27017 --name scriptor-mongo mongo:7

  3. Backend va frontendni birga ishga tushiring:
       npm run dev

     Frontend:  http://localhost:3000
     Backend:   http://localhost:4000/api
     API docs:  http://localhost:4000/api/docs
`);
