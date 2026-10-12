// Инструментът за командния ред: аргументи, stdin, кодове на изход.
const test = require("node:test");
const assert = require("node:assert/strict");
const path = require("node:path");
const { spawnSync } = require("node:child_process");

const CLI = path.join(__dirname, "..", "src", "cli.js");
const run = (args, input) => spawnSync(process.execPath, [CLI, ...args], { input, encoding: "utf8" });

test("текст от аргументите се преобразува в двете посоки", () => {
  const a = run(["Джоб", "ябълка"]);
  assert.equal(a.status, 0); assert.equal(a.stdout, "Ďob jabylka\n");
  const b = run(["--cyr", "Ďob", "jabylka"]);
  assert.equal(b.status, 0); assert.equal(b.stdout, "Джоб ябълка\n");
});

test("вход, който не е UTF-8, е грешка с код 3", () => {
  // байтовете на „ябълка“ в Windows-1251
  const r = spawnSync(process.execPath, [CLI], { input: Buffer.from([0xff, 0xe1, 0xfa, 0xeb, 0xea, 0xe0, 0x0a]) });
  assert.equal(r.status, 3);
  assert.equal(r.stdout.length, 0);
  assert.match(r.stderr.toString("utf8"), /не е UTF-8/);
});

test("stdin се чете като UTF-8 и предупреждението отива в stderr", () => {
  const r = run([], "конь\n");
  assert.equal(r.status, 0);
  assert.equal(r.stdout, "konь\n");
  assert.match(r.stderr, /ПРЕДУПРЕЖДЕНИЕ/);
});

test("--help дава справка с код 0, непозната опция – код 2", () => {
  assert.equal(run(["--help"]).status, 0);
  assert.match(run(["--help"]).stdout, /Употреба/);
  const bad = run(["--latin", "Джоб"]);
  assert.equal(bad.status, 2);
  assert.match(bad.stderr, /Непозната опция/);
  assert.equal(bad.stdout, "");
});

test("знакът BOM в началото на stdin не попада в изхода", () => {
  // Windows PowerShell 5.1 добавя U+FEFF пред входа, подаден през канал
  const r = run([], "﻿﻿ябълка\n");
  assert.equal(r.status, 0);
  assert.equal(r.stdout, "jabylka\n");
});

test("--mark огражда вмъкнатата латиница и връщането е пълно (D-064)", () => {
  const a = run(["--mark", "5 km по TV през XXI век"]);
  assert.equal(a.status, 0); assert.equal(a.stdout, "5 ⟦km⟧ po ⟦TV⟧ prez XXI vek\n");
  const b = run(["--cyr", a.stdout.trim()]);
  assert.equal(b.status, 0); assert.equal(b.stdout, "5 km по TV през XXI век\n");
  // --keep-latin: разширеният режим при връщане
  const d = run(["--cyr", "--keep-latin", "Boris III i YouTube"]);
  assert.equal(d.status, 0); assert.equal(d.stdout, "Борис III и YouTube\n");
  const e = run(["--cyr", "Boris III i IV"]);
  assert.equal(e.status, 0); assert.equal(e.stdout, "Борис ИИИ и ИВ\n");
});

test("след -- всичко е текст, дори да започва с тире", () => {
  const a = run(["--cyr", "--", "-ta", "--help"]);
  assert.equal(a.status, 0); assert.equal(a.stdout, "-та --хелп\n");
  const b = run(["--cyr", "-ta"]);
  assert.equal(b.status, 2);
});
