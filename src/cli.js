#!/usr/bin/env node
// Употреба: bglat [--cyr] [текст...]   (ако няма текст, се чете stdin)
//   по подразбиране: кирилица -> латиница;  --cyr: латиница -> кирилица;  --help: тази справка
// Код на изход: 0 при успех (и при предупреждения), 2 при непозната опция.
const { toLatin, toCyrillic } = require("./translit");

const USAGE = "Употреба: bglat [--cyr] [текст...]\n" +
  "  без опция   кирилица -> латиница\n" +
  "  --cyr       латиница -> кирилица\n" +
  "  --help      тази справка\n" +
  "Ако няма текст, се чете стандартният вход (UTF-8). В Windows PowerShell 5.1 задайте\n" +
  "  $OutputEncoding = [Console]::OutputEncoding = [Text.Encoding]::UTF8\n";

const args = process.argv.slice(2);
if (args.includes("--help") || args.includes("-h")) { process.stdout.write(USAGE); process.exit(0); }
const unknown = args.filter(a => /^--?[A-Za-z]/.test(a) && a !== "--cyr");
if (unknown.length) { process.stderr.write(`Непозната опция: ${unknown.join(" ")}\n` + USAGE); process.exit(2); }
const rev = args.includes("--cyr");
const words = args.filter(a => a !== "--cyr");

// Затворен канал на изхода (напр. `| head`) не е грешка.
process.stdout.on("error", e => { if (e.code === "EPIPE") process.exit(0); throw e; });

const run = t => process.stdout.write(rev ? toCyrillic(t) : toLatin(t, { warn: m => console.error("ПРЕДУПРЕЖДЕНИЕ:", m) }));
if (words.length) { run(words.join(" ")); process.stdout.write("\n"); }
else { let buf = ""; process.stdin.setEncoding("utf8"); process.stdin.on("data", d => (buf += d)); process.stdin.on("end", () => run(buf)); }
