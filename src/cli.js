#!/usr/bin/env node
// Kullanim: bglat [--cyr] [metin...]   (metin yoksa stdin okunur)
//   varsayilan: Kiril -> Latin;  --cyr: Latin -> Kiril
const { toLatin, toCyrillic } = require("./translit");
const args = process.argv.slice(2);
const rev = args.includes("--cyr");
const words = args.filter(a => a !== "--cyr");
const run = t => process.stdout.write(rev ? toCyrillic(t) : toLatin(t, { warn: m => console.error("UYARI:", m) }));
if (words.length) { run(words.join(" ")); process.stdout.write("\n"); }
else { let buf = ""; process.stdin.setEncoding("utf8"); process.stdin.on("data", d => (buf += d)); process.stdin.on("end", () => run(buf)); }
