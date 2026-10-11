// Bulgarca Hunspell sözlüğünün (data/bg_BG/bg_BG.dic) sözcük listesini Bulgar Latin alfabesine çevirir.
// Çıktı: data/bg_Latn/bg_Latn.tsv  (Latin <sekme> Kiril; kaynak sırasıyla)
//        data/bg_Latn/bg_Latn.txt  (yalnız Latin biçimler, satır başına bir sözcük)
// Kullanım: npm run build:wordlist
// Not: yalnız sözlük birimleri çevrilir; Hunspell ek bayrakları ve çekim kuralları aktarılmaz,
// bu yüzden çıktı bir yazım denetimi sözlüğü değildir. Lisans: kaynakla aynı (GNU GPL v2).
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
  if (toCyrillic(lat) !== w) throw new Error(`gidiş-dönüş bozuk: ${w} -> ${lat} -> ${toCyrillic(lat)}`);
  if (seen.has(lat) && seen.get(lat) !== w) throw new Error(`çakışma: ${seen.get(lat)} / ${w} -> ${lat}`);
  if (!seen.has(lat)) rows.push([lat, w]);
  seen.set(lat, w);
}

fs.mkdirSync(OUT, { recursive: true });
fs.writeFileSync(path.join(OUT, "bg_Latn.tsv"), rows.map(r => r.join("\t")).join("\n") + "\n", "utf8");
fs.writeFileSync(path.join(OUT, "bg_Latn.txt"), rows.map(r => r[0]).join("\n") + "\n", "utf8");
console.log(`${words.length} sözlük satırı, ${rows.length} farklı sözcük data/bg_Latn/ altına yazıldı`);
