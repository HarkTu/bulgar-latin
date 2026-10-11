// Преобразува списъка с думи на българския Hunspell речник (data/bg_BG/bg_BG.dic) в азбуката Bulgar Latin.
// Изход: data/bg_Latn/bg_Latn.tsv  (латиница <табулация> кирилица; в реда на изходния файл)
//        data/bg_Latn/bg_Latn.txt  (само латинските форми, по една дума на ред)
// Употреба: npm run build:wordlist
// Бележка: преобразуват се само речниковите единици; афиксните флагове и правилата за словоизменение на Hunspell
// не се пренасят, затова изходът не е правописен речник. Лиценз: същият като на източника (GNU GPL v2).
const fs = require("fs");
const path = require("path");
const { toLatin, toCyrillic } = require("./src/translit");

const SRC = path.join(__dirname, "data", "bg_BG", "bg_BG.dic");
const OUT = path.join(__dirname, "data", "bg_Latn");

const lines = fs.readFileSync(SRC, "utf8").normalize("NFC").split(/\r?\n/);
const words = lines.slice(1).map(l => l.split("/")[0].trim()).filter(Boolean);

const seen = new Map();
const rows = [];
for (const w of words) {
  const lat = toLatin(w);
  if (toCyrillic(lat) !== w) throw new Error(`двупосочното преобразуване е нарушено: ${w} -> ${lat} -> ${toCyrillic(lat)}`);
  if (seen.has(lat) && seen.get(lat) !== w) throw new Error(`колизия: ${seen.get(lat)} / ${w} -> ${lat}`);
  if (!seen.has(lat)) rows.push([lat, w]);
  seen.set(lat, w);
}

fs.mkdirSync(OUT, { recursive: true });
fs.writeFileSync(path.join(OUT, "bg_Latn.tsv"), rows.map(r => r.join("\t")).join("\n") + "\n", "utf8");
fs.writeFileSync(path.join(OUT, "bg_Latn.txt"), rows.map(r => r[0]).join("\n") + "\n", "utf8");
console.log(`${words.length} речникови реда, ${rows.length} различни думи са записани в data/bg_Latn/`);
