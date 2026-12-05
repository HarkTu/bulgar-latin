// Файловете, които влизат в пакетите за Linux и macOS (packaging/), трябва да са в съгласие с хранилището:
// скриптовете за Unix са с край на реда LF и без BOM, генераторът изброява същите входни файлове,
// а версията на пакетите е тази на package.json.
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const ROOT = path.join(__dirname, "..");
const read = rel => fs.readFileSync(path.join(ROOT, rel), "utf8");

test("скриптовете за Unix в packaging/ са с LF и започват с shebang", () => {
  for (const rel of ["packaging/install-macos.command", "packaging/register-xkb.sh", "packaging/build_packages.py"]) {
    const s = read(rel);
    assert.ok(!s.includes("\r"), `${rel}: има CR`);
    assert.ok(!s.startsWith("﻿"), `${rel}: има BOM`);
    assert.ok(s.startsWith("#!"), `${rel}: няма shebang`);
  }
});

test("генераторът на пакетите чете същите входни файлове, които хранилището съдържа", () => {
  const py = read("packaging/build_packages.py");
  for (const rel of ["keyboard/linux/xkb/bglatin", "keyboard/macos/Bulgar Latin - BG Phonetic.keylayout",
                     "data/bg_Latn/hunspell/bg_Latn.dic", "data/bg_Latn/hunspell/bg_Latn.aff", "fonts/LICENSE-DejaVu.txt",
                     "packaging/README-linux.txt", "packaging/README-macos.txt", "packaging/install-macos.command", "packaging/register-xkb.sh"]) {
    assert.ok(fs.existsSync(path.join(ROOT, rel)), `липсва ${rel}`);
    assert.ok(py.includes(path.basename(rel)), `build_packages.py не споменава ${path.basename(rel)}`);
  }
  const ttf = fs.readdirSync(path.join(ROOT, "fonts")).filter(f => /^BulgarLatin.*\.ttf$/.test(f));
  assert.equal(ttf.length, 12);
});

test("ръководствата в пакетите сочат версията на package.json", () => {
  const version = JSON.parse(read("package.json")).version;
  assert.ok(read("packaging/README-macos.txt").includes(`Bulgar Latin ${version}`), "README-macos.txt: друга версия в пътя на образа");
  assert.ok(read("packaging/install-macos.command").includes(`Bulgar Latin ${version}`), "install-macos.command: друга версия в пътя на образа");
});
