// Вписва списъка на латинските думи, които се пазят при връщане към кирилица (D-064), в src/translit.js.
// Източник: research/latin_keep.json (поражда се от research/latin_keep.py върху Лайпцигската извадка).
// Употреба: node gen_latin_keep.js
const fs = require("fs");
const path = require("path");

const data = JSON.parse(fs.readFileSync(path.join(__dirname, "research", "latin_keep.json"), "utf8"));
const file = path.join(__dirname, "src", "translit.js");
const src = fs.readFileSync(file, "utf8");
const BEGIN = "  // <latin-keep: поражда се от gen_latin_keep.js, не се редактира на ръка>";
const END = "  // </latin-keep>";
const a = src.indexOf(BEGIN), b = src.indexOf(END);
if (a < 0 || b < a) throw new Error("маркерите latin-keep липсват в src/translit.js");
const eol = src.includes("\r\n") ? "\r\n" : "\n";
const words = [...data.words].sort();
for (const w of words) if (!/^[a-z]+$/.test(w)) throw new Error("неочаквана дума в списъка: " + w);
const body = BEGIN + eol + "  const LATIN_KEEP = new Set(\"" + words.join(" ") + "\".split(\" \"));" + eol;
fs.writeFileSync(file, src.slice(0, a) + body + src.slice(b));
console.log(`src/translit.js: ${words.length} думи в LATIN_KEEP`);
