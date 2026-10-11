#!/usr/bin/env node
// Употреба: bglat [--cyr] [текст...]   (ако няма текст, се чете stdin)
//   по подразбиране: кирилица -> латиница;  --cyr: латиница -> кирилица
const { toLatin, toCyrillic } = require("./translit");
const args = process.argv.slice(2);
const rev = args.includes("--cyr");
const words = args.filter(a => a !== "--cyr");
const run = t => process.stdout.write(rev ? toCyrillic(t) : toLatin(t, { warn: m => console.error("ПРЕДУПРЕЖДЕНИЕ:", m) }));
if (words.length) { run(words.join(" ")); process.stdout.write("\n"); }
else { let buf = ""; process.stdin.setEncoding("utf8"); process.stdin.on("data", d => (buf += d)); process.stdin.on("end", () => run(buf)); }
