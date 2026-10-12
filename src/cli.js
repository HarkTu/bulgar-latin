#!/usr/bin/env node
// Употреба: bglat [--cyr] [--keep-latin] [--mark] [--] [текст...]   (ако няма текст, се чете stdin)
//   по подразбиране: кирилица -> латиница;  --cyr: латиница -> кирилица;  --help: тази справка
//   --mark: латинските думи в кирилския текст, които при връщане биха се прочели като български, се ограждат с ⟦ ⟧
//   --: край на опциите; всичко след него е текст, дори да започва с тире (bglat --cyr -- -ta)
// Код на изход: 0 при успех (и при предупреждения), 2 при непозната опция, 3 при вход, който не е UTF-8.
const { toLatin, toCyrillic } = require("./translit");

const USAGE = "Употреба: bglat [--cyr] [--keep-latin] [--mark] [--] [текст...]\n" +
  "  без опция   кирилица -> латиница\n" +
  "  --cyr       латиница -> кирилица (оградените с ⟦ ⟧ части остават на латиница)\n" +
  "  --keep-latin  с --cyr: пази и честите латински думи и римските II, III, IV, VII, VIII (евристика:\n" +
  "              кирилска дума със същия латински вид също остава на латиница)\n" +
  "  --mark      при кирилица -> латиница: огражда с ⟦ ⟧ латинските думи от входа (km, IT),\n" +
  "              които при връщане биха се прочели като български; така връщането е пълно\n" +
  "  --          край на опциите: следващите аргументи са текст, дори да започват с тире\n" +
  "  --help      тази справка\n" +
  "Ако няма текст, се чете стандартният вход (само UTF-8; друго кодиране е грешка с код 3).\n" +
  "В Windows PowerShell 5.1 задайте\n" +
  "  $OutputEncoding = [Console]::OutputEncoding = [Text.UTF8Encoding]::new($false)\n";

const args = process.argv.slice(2);
const sep = args.indexOf("--");
const options = sep < 0 ? args : args.slice(0, sep);        // само тук се търсят опции
const text = sep < 0 ? [] : args.slice(sep + 1);            // след "--" всичко е текст
if (options.includes("--help") || options.includes("-h")) { process.stdout.write(USAGE); process.exit(0); }
const unknown = options.filter(a => /^--?[A-Za-z]/.test(a) && a !== "--cyr" && a !== "--mark" && a !== "--keep-latin");
if (unknown.length) { process.stderr.write(`Непозната опция: ${unknown.join(" ")}\n` + USAGE); process.exit(2); }
const rev = options.includes("--cyr"), mark = options.includes("--mark");
const words = options.filter(a => a !== "--cyr" && a !== "--mark" && a !== "--keep-latin").concat(text);
const keep = options.includes("--keep-latin");

// Затворен канал на изхода (напр. `| head`) не е грешка.
process.stdout.on("error", e => { if (e.code === "EPIPE") process.exit(0); throw e; });

const run = t => process.stdout.write(rev ? toCyrillic(t, keep ? { keepLatin: "extended" } : {}) : toLatin(t, { markLatin: mark, warn: m => console.error("ПРЕДУПРЕЖДЕНИЕ:", m) }));
if (words.length) { run(words.join(" ")); process.stdout.write("\n"); }
// Знакът за начало на файл (BOM, U+FEFF), който някои обвивки добавят пред входа, не е част от текста.
else {
  const chunks = [];
  process.stdin.on("data", d => chunks.push(d));
  process.stdin.on("end", () => {
    let buf;
    try { buf = new TextDecoder("utf-8", { fatal: true }).decode(Buffer.concat(chunks)); }
    catch (e) { process.stderr.write("Входът не е UTF-8 (напр. Windows-1251 или UTF-16); преобразувайте го в UTF-8.\n"); process.exit(3); }
    run(buf.replace(/^﻿+/, ""));
  });
}
