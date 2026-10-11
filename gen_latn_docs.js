// Генерира копия на латиница (азбуката Bulgar Latin) на всички Markdown документи в хранилището.
// За всеки файл X.md се записва X.lat.md до него, а за specimen.html – specimen.lat.html. Копията не се редактират на ръка.
// Употреба: npm run build:lat
//
// Какво се преобразува: българският текст на кирилица. Какво остава непроменено:
//  - блокове с код (``` … ```), кодови фрагменти (`…`, ``…``; по правилото на CommonMark – затваря ги низ от същия брой
//    обратни кавички), URL адреси, целите на връзките, HTML етикети и коментари;
//  - кирилски примери пред стрелка (обява → objava), когато латинската страна е точно преобразуването на примера;
//  - самостоятелни букви и съчетания, споменати като знаци (щ, ь, дж, ьо, шт …), и редици от единични букви (клавиатурни
//    подредби); я и ѝ са и думи (местоимения), затова се пазят само в контекст на буква (буквата я, я/ю, ä → я, за я, я и ю,
//    клетка на таблица), а иначе се преобразуват;
//  - текстове на други езици: небългарските кирилски букви не се пипат, а чужд текст на кирилица (руско заглавие,
//    номер на закон) се огражда в изходния файл с <span lang="ru">…</span> и остава както е;
//  - адреси без http:// (ibl.bas.bg/rbe/…); примери в кавички от двете страни на стрелка ("Джоб" → "Ďob");
//  - в предната част (YAML) се преобразува само стойността на title:, останалите полета остават както са.
// Връзките към други .md файлове се пренасочват към техните .lat.md копия. Копие без изходен файл се изтрива.
// Без копия остават keyboard/dist/ (съдържанието на инсталационния пакет) и coord/tasks/_TEMPLATE.md.
const fs = require("fs");
const path = require("path");
const { execFileSync } = require("child_process");
const { toLatin } = require("./src/translit");

const ROOT = __dirname;
const SKIP = /^(node_modules\/|dejavu-fonts|fonts\/|docs\/|keyboard\/dist\/)|\.lat\.md$|\/_TEMPLATE\.md$/;
const allMd = execFileSync("git", ["ls-files", "-co", "--exclude-standard", "-z", "*.md"], { cwd: ROOT, encoding: "utf8" })
  .split("\0").filter(f => f && fs.existsSync(path.join(ROOT, f)));
const files = allMd.filter(f => !SKIP.test(f));
const fileSet = new Set(files);

// Знаци, споменавани като букви, а не като думи (нито един не е самостоятелна дума в текста).
const LETTER_TOKENS = new Set(["щ", "ш", "ж", "ч", "ц", "й", "ъ", "ь", "ю", "дж", "ьо", "шт", "йа", "йу", "йо", "тс", "иа",
  "Щ", "Ш", "Ж", "Ч", "Ц", "Й", "Ъ", "Ь", "Ю", "Дж", "ДЖ", "ЬО", "Ьо"]);
// Двусмислени: буква или дума (я, ѝ са и местоимения). Пазят се само когато контекстът показва буква.
const AMBIGUOUS = new Set(["я", "Я", "ѝ", "Ѝ"]);
const TOKEN_RE = String.raw`(?:${[...LETTER_TOKENS].join("|")})`;                      // само еднозначните букви са съседи в списък (я и я са местоимения)
const BEFORE_ADJ = /[\/→=„«(⟦]\s*$/u;                                                    // я/ю, ä → я, (я), ⟦я⟧
const AFTER_ADJ = /^\s*(?:[\/→=“»)⟧:]|->)/u;
// Клетка на таблица, в която стои само една буква (| я | Q |, | а | A |) или „фонетично“/„буква“ + буква, е знак, не дума.
// Двубуквена клетка е знак само ако е в LETTER_TOKENS (дж, ьо); така „да“ и „не“ в таблица остават думи.
const CELL_LETTER_RE = /^(\s*(?:(?:фонетично|фонетичното|буква|буквата)\s+)?)([\p{Script=Cyrillic}]{1,2})(\s*)$/u;
const BEFORE_RULES = [
  /(?:^|[^\p{L}])(?:от|за|на|при|с|със|в|във|между|пред|след|до|по|към|без|върху|освен|срещу|чрез)\s+$/iu, // предлог: местоимението я/ѝ не стои след предлог
  new RegExp(String.raw`(?<![\p{L}])${TOKEN_RE}\s*(?:,|\s+и|\s+или)\s+$`, "u"),          // ю и я; ь, я
  /(?:буква|букви|знак|съчетани|поредиц|графем)[а-я]*\s+(?:\S+\s+)?$/iu,                // буквата я; знакът ѝ; буквите кирилски я
];
const AFTER_RULES = [
  /^\s+\d+(?:[.,]\d+)?\s*%/u,                                                           // я 1,957 % (честота на буква)
  new RegExp(String.raw`^\s*(?:,|и|или)\s+${TOKEN_RE}(?![\p{L}])`, "u"),                // я и ю; я, ю
  /^\s+(?:след\s+(?:съгласна|гласна)|в\s+началото|се\s+(?:пише|пишат|чете|предава|среща|заменя)|бележи|означава|получава|стои)(?![\p{L}])/iu,
];
function isLetterMention(str, idx, len) {
  const before = str.slice(0, idx), after = str.slice(idx + len);
  if (/\*$/.test(before) && /^\*/.test(after)) return true;                              // *я*
  return BEFORE_ADJ.test(before) || AFTER_ADJ.test(after)
    || BEFORE_RULES.some(r => r.test(before)) || AFTER_RULES.some(r => r.test(after));
}

function convertProse(s) {
  const keep = [];
  const hold = x => { keep.push(x); return `\u0000${keep.length - 1}\u0000`; };
  // редица от поне четири единични кирилски букви (клавиатурна подредба, списък на букви) остава изцяло
  s = s.replace(/(?<![\p{L}])(?:[\p{Script=Cyrillic}](?:\s+\/\s+|\s+)){3,}[\p{Script=Cyrillic}](?![\p{L}])/gu, hold);
  // букви, свързани с + или ~ (ш+т, й+а, т~щ), и буква пред „= /звук/“ (ъ = /ɤ/) са знаци
  s = s.replace(/(?<![\p{L}\u0000\u0001])[\p{Script=Cyrillic}]{1,2}\s*[+~]\s*-?[\p{Script=Cyrillic}]{1,2}(?![\p{L}])/gu, hold);
  s = s.replace(/(?<![\p{L}\u0000\u0001])[\p{Script=Cyrillic}](?=\s*=\s*\/)/gu, hold);
  // самостоятелни букви и съчетания остават на кирилица (буква след точка в съкращение – мн.ч. – не е знак)
  s = s.replace(/(?<![\p{L}\u0000\u0001]|\p{L}\.)[\p{Script=Cyrillic}]{1,2}(?![\p{L}])/gu, (m, idx, str) =>
    (LETTER_TOKENS.has(m) || (AMBIGUOUS.has(m) && isLetterMention(str, idx, m.length)) ? hold(m) : m));
  s = toLatin(s);
  return s.replace(/\u0000(\d+)\u0000/g, (_, i) => keep[Number(i)]);
}

// Кирилски пример пред стрелка остава, когато латинската страна (с или без кодови кавички) е точно неговото преобразуване:
// "обява → objava", "над живея → `nad živeja`". Думите пред примера, които не влизат в съответствието, се преобразуват.
const ARROW_RE = /((?:[\p{Script=Cyrillic}][\p{Script=Cyrillic}\-]*\s+){0,2}[\p{Script=Cyrillic}][\p{Script=Cyrillic}\-]*)(\s*(?:→|->)\s*`?)([A-Za-zÀ-ž][A-Za-zÀ-ž\-]*(?:\s+[A-Za-zÀ-ž][A-Za-zÀ-ž\-]*){0,2})/gu;
// Пример в кавички от двете страни на стрелка: "Щастие, нощ" → "Štastie, nošt" или "Ďuďe" → "Джудже".
// Кирилската страна остава, когато другата страна е точно нейното преобразуване.
const QUOTED_ARROW_RE = /(["„«])([^"“”»\n]{1,120})(["“”»])(\s*(?:→|->)\s*)(["„«])([^"“”»\n]{1,120})(["“”»])/gu;
function protectArrows(line, keep) {
  const held = x => { keep.push(x); return `\u0001${keep.length - 1}\u0001`; };
  line = line.replace(QUOTED_ARROW_RE, (m, q1, a, q2, arrow, q3, b, q4) => {
    if (/\p{Script=Cyrillic}/u.test(a) && toLatin(a) === b) return q1 + held(a) + q2 + arrow + q3 + b + q4;
    if (/\p{Script=Cyrillic}/u.test(b) && toLatin(b) === a) return q1 + a + q2 + arrow + q3 + held(b) + q4;
    return m;
  });
  return line.replace(ARROW_RE, (m, cyr, arrow, lat) => {
    const cw = cyr.split(/\s+/), lw = lat.split(/\s+/);
    for (let k = 0; k < cw.length; k++) {
      const rest = cw.slice(k);
      if (toLatin(rest.join(" ")) === lw.slice(0, rest.length).join(" ")) {
        keep.push(rest.join(" "));
        return cw.slice(0, k).join(" ") + (k ? " " : "") + `\u0001${keep.length - 1}\u0001` + arrow + lat;
      }
    }
    return m;
  });
}

// Кодови фрагменти по правилото на CommonMark: низ от n обратни кавички се затваря от следващия низ от точно n кавички;
// без затварящ низ кавичките са обикновен текст. Връща редуване: проза, код, проза, код …
function splitCodeSpans(line) {
  const parts = []; let prose = "", i = 0;
  while (i < line.length) {
    if (line[i] !== "`") { prose += line[i++]; continue; }
    let n = 0; while (line[i + n] === "`") n++;
    let j = i + n, close = -1;
    while (j < line.length) {
      const k = line.indexOf("`", j);
      if (k < 0) break;
      let m = 0; while (line[k + m] === "`") m++;
      if (m === n) { close = k; break; }
      j = k + m;
    }
    if (close < 0) { prose += line.slice(i, i + n); i += n; continue; }
    parts.push(prose, line.slice(i, close + n)); prose = ""; i = close + n;
  }
  parts.push(prose);
  return parts;
}

function convertLine(line, file) {
  const keep = [];
  const held = x => { keep.push(x); return `\u0001${keep.length - 1}\u0001`; };
  // чужд текст на кирилица, ограден в изходния файл: остава както е, заедно с етикета
  line = line.replace(/<span lang="(?!bg")[A-Za-z-]+">.*?<\/span>/g, held);
  line = protectArrows(line, keep);
  // ред на таблица: клетка, в която стои само буква
  if (/^\s*\|/.test(line)) {
    line = line.split("|").map(cell => cell.replace(CELL_LETTER_RE, (m, pre, letter, post) =>
      ([...letter].length === 1 || LETTER_TOKENS.has(letter) ? pre + held(letter) + post : m))).join("|");
  }
  const out = splitCodeSpans(line).map((seg, c) => {
    if (c % 2) return seg;   // кодов фрагмент
    // защитени: връзки (целта), HTML коментари, голи URL, HTML етикети
    return seg.split(/(\]\([^)]*\)|<!--.*?-->|<https?:[^>]*>|https?:\/\/[^\s)>\]]+|(?<![\p{L}\p{N}@.\/-])(?:[a-z0-9-]+\.)+[a-z]{2,}\/[^\s)>\]“"]*|<\/?[A-Za-z][^>]*>)/u).map((part, i) => {
      if (i % 2 === 0) return convertProse(part);
      if (part.startsWith("](")) {
        // връзка към друг .md документ -> неговото копие на латиница; котвата следва преобразуваното заглавие
        const m = part.match(/^\]\(([^)#\s]*)(#[^)]*)?\)$/);
        if (m && !/^[a-z]+:/i.test(m[1])) {
          if (!m[1]) return `](${toLatinAnchor(m[2] || "")})`;
          const target = path.posix.normalize(path.posix.join(path.posix.dirname(file), m[1]));
          if (/\.md$/.test(m[1]) && fileSet.has(target)) return `](${m[1].replace(/\.md$/, ".lat.md")}${m[2] ? toLatinAnchor(m[2]) : ""})`;
        }
      }
      return part;
    }).join("");
  }).join("");
  return out.replace(/\u0001(\d+)\u0001/g, (_, i) => keep[Number(i)]);
}
// Котвите на заглавията следват текста на заглавието, който в копието е на латиница (същото преобразуване като на заглавието).
const toLatinAnchor = a => "#" + convertProse(a.slice(1));

let count = 0;
for (const file of files) {
  const src = fs.readFileSync(path.join(ROOT, file), "utf8");
  const eol = src.includes("\r\n") ? "\r\n" : "\n";
  const lines = src.split(/\r?\n/);
  const out = [];
  let fence = null, comment = false, frontMatter = lines[0] === "---";
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (frontMatter) {
      // YAML: преобразува се само стойността на title
      if (i > 0 && line === "---") frontMatter = false;
      out.push(/^title:/.test(line) ? "title:" + convertLine(line.slice(6), file) : line);
      continue;
    }
    // блок с код: затваря се само същият знак с поне същата дължина
    const f = line.match(/^ {0,3}(`{3,}|~{3,})/);
    if (f && !comment) {
      if (!fence) { fence = { ch: f[1][0], len: f[1].length }; out.push(line); continue; }
      if (f[1][0] === fence.ch && f[1].length >= fence.len && /^ {0,3}(`{3,}|~{3,})\s*$/.test(line)) { fence = null; out.push(line); continue; }
    }
    if (fence) { out.push(line); continue; }
    // HTML коментар на няколко реда
    if (comment) { out.push(line); if (line.includes("-->")) comment = false; continue; }
    if (/<!--/.test(line) && !/-->/.test(line)) { comment = true; out.push(line); continue; }
    out.push(convertLine(line, file));
  }
  const note = "<!-- Генерирано копие на латиница (Bulgar Latin) от " + path.posix.basename(file) + "; не редактирай на ръка: npm run build:lat -->";
  const body = out.join(eol);
  const withNote = lines[0] === "---"
    ? body.replace(/^(---[\s\S]*?\r?\n---\r?\n)/, `$1${eol}${note}${eol}`)
    : note + eol + eol + body;
  fs.writeFileSync(path.join(ROOT, file.replace(/\.md$/, ".lat.md")), withNote, "utf8");
  count++;
}

// Копия без изходен файл (изтрит, преименуван или вече без копие) се изтриват.
const expected = new Set(files.map(f => f.replace(/\.md$/, ".lat.md")));
let removed = 0;
for (const f of allMd.filter(f => /\.lat\.md$/.test(f) && !expected.has(f))) {
  fs.unlinkSync(path.join(ROOT, f));
  console.log("изтрито копие без изходен файл:", f);
  removed++;
}

// ---- HTML: мострената страница. Преобразува се текстът на интерфейса; остават непроменени
// елементите с lang="bg" (кирилски примери), съдържанието на <em> (думи примери), стиловете,
// а в скрипта – клетките с кирилски букви на таблицата (една или две букви).
function convertHtml(src) {
  const VOID = new Set(["area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta", "param", "source", "track", "wbr"]);
  const stack = []; // {name, keep}
  const keeping = () => stack.some(x => x.keep);
  const convertScript = js => js
    .replace(/"((?:[^"\\\n]|\\.)*)"/g, (m, body) =>
      (/[\p{Script=Cyrillic}]/u.test(body) && !/^[\p{Script=Cyrillic}]{1,2}(?: [\p{Script=Cyrillic}]{1,2})?$/u.test(body)) ? `"${convertProse(body)}"` : m)
    .replace(/(^|\s)(\/\/[^\n]*)/g, (m, pre, c) => pre + convertProse(c));
  return src.split(/(<!--[\s\S]*?-->|<script\b[\s\S]*?<\/script>|<style\b[\s\S]*?<\/style>|<[^>]+>)/).map((part, i) => {
    if (i % 2 === 0) return keeping() ? part : convertProse(part);
    if (part.startsWith("<!--") || /^<style\b/i.test(part)) return part;
    if (/^<script\b/i.test(part)) {
      const m = part.match(/^(<script\b[^>]*>)([\s\S]*)(<\/script>)$/i);
      return m[1] + convertScript(m[2]) + m[3];
    }
    const close = part.match(/^<\/([A-Za-z0-9]+)/);
    if (close) {
      const name = close[1].toLowerCase();
      for (let k = stack.length - 1; k >= 0; k--) if (stack[k].name === name) { stack.length = k; break; }
      return part;
    }
    const open = part.match(/^<([A-Za-z0-9]+)/);
    if (!open) return part;
    const name = open[1].toLowerCase();
    let tag = part;
    if (name === "html") tag = tag.replace(/lang=["']bg["']/, 'lang="bg-Latn"');
    if (name === "a" && /id="script-switch"/.test(tag)) tag = '<a id="script-switch" href="specimen.html" lang="bg" data-switch="1">';
    tag = tag.replace(/\b(aria-label|alt|title|placeholder)="([^"]*)"/g, (m, k, v) => `${k}="${convertProse(v)}"`);
    if (!VOID.has(name) && !/\/>$/.test(part)) stack.push({ name, keep: name === "em" || /\blang=["']bg["']/.test(tag) });
    return tag;
  }).join("").replace(/(<a id="script-switch" href="specimen\.html" lang="bg" data-switch="1">)[^<]*(<\/a>)/, '<a id="script-switch" href="specimen.html" lang="bg">Кирилица</a>');
}
{
  const srcHtml = fs.readFileSync(path.join(ROOT, "specimen.html"), "utf8");
  const eol = srcHtml.includes("\r\n") ? "\r\n" : "\n";
  const note = "<!-- Генерирано копие на латиница (Bulgar Latin) от specimen.html; не редактирай на ръка: npm run build:lat -->";
  fs.writeFileSync(path.join(ROOT, "specimen.lat.html"), convertHtml(srcHtml).replace(/^(<!doctype html>\r?\n)?/i, m => m + note + eol), "utf8");
}
console.log(`${count} документа и мострената страница са преобразувани в копия на латиница (*.lat.md, specimen.lat.html)` + (removed ? `; изтрити копия: ${removed}` : ""));
