// Генерира копия на латиница (азбуката Bulgar Latin) на всички Markdown документи в хранилището.
// За всеки файл X.md се записва X.lat.md до него. Копията не се редактират на ръка.
// Употреба: npm run build:lat
//
// Какво се преобразува: българският текст на кирилица. Какво остава непроменено:
//  - блокове с код (``` … ```), кодови фрагменти (`…`), URL адреси, целите на връзките, HTML етикети;
//  - кирилски примери пред стрелка (обява → objava) и самостоятелни букви и съчетания,
//    споменати като знаци (щ, я, ю, ь, дж, ьо, шт …);
//  - текстове на други езици (преобразувателят не пипа небългарски кирилски букви).
// Връзките към други .md файлове се пренасочват към техните .lat.md копия.
const fs = require("fs");
const path = require("path");
const { execFileSync } = require("child_process");
const { toLatin } = require("./src/translit");

const ROOT = __dirname;
const SKIP = /^(node_modules\/|dejavu-fonts|fonts\/|docs\/)|\.lat\.md$/;
const files = execFileSync("git", ["ls-files", "-co", "--exclude-standard", "-z", "*.md"], { cwd: ROOT, encoding: "utf8" })
  .split("\0").filter(f => f && !SKIP.test(f) && fs.existsSync(path.join(ROOT, f)));
const fileSet = new Set(files);

// Знаци, споменавани като букви, а не като думи.
const LETTER_TOKENS = new Set(["щ", "ш", "ж", "ч", "ц", "й", "ъ", "ь", "ю", "я", "дж", "ьо", "шт", "йа", "йу", "йо", "тс", "иа", "ѝ",
  "Щ", "Ш", "Ж", "Ч", "Ц", "Й", "Ъ", "Ь", "Ю", "Я", "Дж", "ДЖ", "ЬО", "Ьо"]);

function convertProse(s) {
  // 1) кирилски пример пред стрелка остава: "обява → objava", "щастие -> štastie"
  const keep = [];
  const hold = x => { keep.push(x); return `\u0000${keep.length - 1}\u0000`; };
  s = s.replace(/[\p{Script=Cyrillic}][\p{Script=Cyrillic}\-]*(?=\s*(?:→|->)\s*[A-Za-zÀ-ž])/gu, hold);
  // 2) самостоятелни букви и съчетания
  s = s.replace(/(?<![\p{L}\u0000])[\p{Script=Cyrillic}]{1,2}(?![\p{L}])/gu, m => (LETTER_TOKENS.has(m) ? hold(m) : m));
  s = toLatin(s);
  return s.replace(/\u0000(\d+)\u0000/g, (_, i) => keep[Number(i)]);
}

function convertLine(line, file) {
  // защитени: кодови фрагменти, връзки (целта), голи URL, HTML етикети
  const parts = line.split(/(``[^`]*``|`[^`]*`|\]\([^)]*\)|<https?:[^>]*>|https?:\/\/[^\s)>\]]+|<\/?[A-Za-z][^>]*>)/);
  return parts.map((part, i) => {
    if (i % 2 === 0) return convertProse(part);
    if (part.startsWith("](")) {
      // връзка към друг .md документ -> неговото копие на латиница
      const m = part.match(/^\]\(([^)#\s]+\.md)(#[^)]*)?\)$/);
      if (m && !/^[a-z]+:/i.test(m[1])) {
        const target = path.posix.normalize(path.posix.join(path.posix.dirname(file), m[1]));
        if (fileSet.has(target)) return `](${m[1].replace(/\.md$/, ".lat.md")}${m[2] ? toLatinAnchor(m[2]) : ""})`;
      }
    }
    return part;
  }).join("");
}
// Котвите на заглавията следват текста на заглавието, който в копието е на латиница.
const toLatinAnchor = a => toLatin(a);

let count = 0;
for (const file of files) {
  const src = fs.readFileSync(path.join(ROOT, file), "utf8");
  const eol = src.includes("\r\n") ? "\r\n" : "\n";
  const lines = src.split(/\r?\n/);
  const out = [];
  let fence = null, frontMatter = lines[0] === "---";
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (frontMatter) {
      // YAML: преобразува се само стойността на title
      if (i > 0 && line === "---") frontMatter = false;
      out.push(/^title:/.test(line) ? "title:" + convertProse(line.slice(6)) : line);
      continue;
    }
    const f = line.match(/^\s*(```+|~~~+)/);
    if (f) { if (!fence) fence = f[1][0]; else if (f[1][0] === fence) fence = null; out.push(line); continue; }
    out.push(fence ? line : convertLine(line, file));
  }
  const note = "<!-- Генерирано копие на латиница (Bulgar Latin) от " + path.posix.basename(file) + "; не редактирай на ръка: npm run build:lat -->";
  const body = out.join(eol);
  const withNote = lines[0] === "---"
    ? body.replace(/^(---[\s\S]*?\r?\n---\r?\n)/, `$1${eol}${note}${eol}`)
    : note + eol + eol + body;
  fs.writeFileSync(path.join(ROOT, file.replace(/\.md$/, ".lat.md")), withNote, "utf8");
  count++;
}
console.log(`${count} документа са преобразувани в копия на латиница (*.lat.md)`);
