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
  for (const rel of ["packaging/install-macos.command", "packaging/register-xkb.sh", "packaging/build_packages.py", "packaging/build_apk.py"]) {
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

test("изходните файлове на APK-то за AnySoftKeyboard са налице и съгласувани", () => {
  const kb = read("packaging/apk/res/xml/bulgarlatin_keyboards.xml");
  const manifest = read("packaging/apk/AndroidManifest.xml");
  const strings = read("packaging/apk/res/values/strings.xml");
  assert.match(kb, /id="[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}"/, "липсва GUID на подредбата");
  assert.ok(kb.includes('layoutResId="@xml/bulgar_latin_bgph"'), "описанието не сочи подредбата bulgar_latin_bgph");
  assert.ok(fs.existsSync(path.join(ROOT, "keyboard/android/anysoftkeyboard/bulgar_latin_bgph.xml")));
  for (const name of kb.match(/@string\/[a-z_]+/g)) assert.ok(strings.includes(`name="${name.slice(8)}"`), `липсва низът ${name}`);
  assert.ok(manifest.includes("com.menny.android.anysoftkeyboard.KEYBOARD") && manifest.includes("@xml/bulgarlatin_keyboards"));
  assert.ok(manifest.includes("__VERSION_CODE__") && manifest.includes("__VERSION_NAME__"), "манифестът трябва да е шаблон за версията");
  const layout = read("keyboard/android/anysoftkeyboard/bulgar_latin_bgph.xml");
  const integers = read("packaging/apk/res/values/integers.xml");
  for (const ref of new Set(layout.match(/@integer\/[a-z_]+/g) || [])) assert.ok(integers.includes(`name="${ref.slice(9)}"`), `липсва ${ref}`);
  for (const dpi of ["mdpi", "hdpi", "xhdpi", "xxhdpi", "xxxhdpi"]) {
    assert.ok(fs.existsSync(path.join(ROOT, `packaging/apk/res/drawable-${dpi}/ic_status_bulgarlatin.png`)), dpi);
    assert.ok(fs.existsSync(path.join(ROOT, `packaging/apk/res/mipmap-${dpi}/ic_launcher.png`)), dpi);
  }
});
