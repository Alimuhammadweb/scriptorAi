#!/usr/bin/env node
/**
 * Backend (NestJS, :4000) va frontend (Next.js, :3000) serverlarini
 * BITTA terminal oynasida, bir vaqtning o'zida ishga tushiradi.
 *
 * Bular ikkita mustaqil server bo'lgani uchun bitta faylga "birlashtirib"
 * bo'lmaydi — lekin shu skript orqali bitta buyruq bilan birga ishlatish mumkin:
 *
 *   npm run dev
 */
const { spawn } = require("child_process");
const path = require("path");

const ROOT = path.join(__dirname, "..");

const COLORS = {
  backend: "\x1b[34m", // ko'k
  frontend: "\x1b[32m", // yashil
  reset: "\x1b[0m",
};

function prefixLines(name, color, chunk) {
  const text = chunk.toString();
  const lines = text.split(/\r?\n/).filter((line) => line.length > 0);
  for (const line of lines) {
    console.log(`${color}[${name}]${COLORS.reset} ${line}`);
  }
}

function startProcess(name, color, cwd, npmScript) {
  const proc = spawn("npm", ["run", npmScript], {
    cwd,
    shell: true,
  });

  proc.stdout.on("data", (chunk) => prefixLines(name, color, chunk));
  proc.stderr.on("data", (chunk) => prefixLines(name, color, chunk));

  proc.on("error", (err) => {
    console.error(`${color}[${name}]${COLORS.reset} ishga tushmadi: ${err.message}`);
  });

  return proc;
}

console.log("Backend (:4000) va Frontend (:3000) ishga tushirilyapti — to'xtatish uchun Ctrl+C\n");

const backend = startProcess("BACKEND", COLORS.backend, path.join(ROOT, "backend"), "start:dev");
const frontend = startProcess("FRONTEND", COLORS.frontend, path.join(ROOT, "frontend"), "dev");

let shuttingDown = false;
function shutdown() {
  if (shuttingDown) return;
  shuttingDown = true;
  console.log("\nTo'xtatilyapti...");
  backend.kill();
  frontend.kill();
  process.exit(0);
}

process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);

for (const [name, proc] of [
  ["BACKEND", backend],
  ["FRONTEND", frontend],
]) {
  proc.on("exit", (code) => {
    if (!shuttingDown) {
      console.log(`${name} to'xtadi (kod: ${code}). Boshqa server ham to'xtatilyapti...`);
      shutdown();
    }
  });
}
