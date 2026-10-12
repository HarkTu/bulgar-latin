# -*- coding: utf-8 -*-
"""Списък на латинските думи, които преобразувателят пази при връщане към кирилица (D-064).

Употреба:
  python -I research/latin_keep.py <архив.tar.gz> [...] --out research/latin_keep.json
  node gen_latin_keep.js        (вписва списъка в src/translit.js)

Вход: архивите на Leipzig Corpora Collection (същите като за research/letter_freq.py). Архивите само се четат.

Метод. От изреченията с кирилица се вземат латинските думи (A–Z, a–z) и кирилските думи. Латинска дума влиза в
списъка, когато:
  1) се среща поне MIN_COUNT пъти в извадката;
  2) не е сигурно латинска по общите правила (буква q, w или x; римско число с X) и не е II, III, IV, VII, VIII;
  3) кирилският ѝ прочит (toCyrillic без списъка) не се среща нито веднъж като кирилска дума в извадката,
     без оглед на регистъра, и не е словоформа от речника (data/bg_BG, разгърнат с афиксните правила).
Условие 3 намалява, но не изключва съвпаденията с кирилски думи: в списъка не влиза нищо, което се среща като
българска дума или съкращение (IT ~ ИТ, TV ~ ТВ, km ~ км, NATO ~ НАТО), но отсъствието от извадката и от речника
не значи, че думата е невъзможна (Целсиус ~ Celsius). Затова списъкът се прилага само в разширения режим на
преобразувателя (keepLatin: "extended"), а по подразбиране важат само сигурните правила.
"""
import argparse, collections, json, os, re, subprocess, sys, tarfile

MIN_COUNT = 10
LAT = re.compile(r"[A-Za-z]+")
CYR_WORD = re.compile(r"[Ѐ-ӿ]+")
HAS_CYR = re.compile(r"[а-яА-Я]")
ALPHA = set("abcdefghijklmnoprstuvyz")   # основните латински букви на азбуката (без q, w, x)
ROMAN = re.compile(r"^M{0,3}(CM|CD|D?C{0,3})(XC|XL|L?X{0,3})(IX|IV|V?I{0,3})$")
ROMAN_SAFE = {"II", "III", "IV", "VII", "VIII"}


def sentences(path):
    with tarfile.open(path) as tf:
        members = [m for m in tf.getmembers() if m.isfile() and m.name.endswith("-sentences.txt")]
        if not members:
            raise SystemExit(f"{path}: не е намерен *-sentences.txt")
        for line in tf.extractfile(members[0]):
            yield line.decode("utf-8", "replace").split("\t", 1)[-1]


def dictionary_forms():
    """Всички словоформи на речника bg_BG (малки букви): основите и формите по афиксните правила."""
    base = os.path.join("data", "bg_BG")
    rules = collections.defaultdict(list)
    for line in open(os.path.join(base, "bg_BG.aff"), encoding="utf-8"):
        p = line.split()
        if len(p) < 5 or p[0] != "SFX":
            continue
        strip, add = ("" if p[2] == "0" else p[2]), ("" if p[3] == "0" else p[3])
        rules[p[1]].append((strip, add, re.compile(("" if p[4] == "." else p[4]) + "$")))
    forms = set()
    lines = open(os.path.join(base, "bg_BG.dic"), encoding="utf-8").read().splitlines()[1:]
    for line in lines:
        if not line.strip():
            continue
        word, _, flags = line.strip().partition("/")
        forms.add(word.lower())
        for f in flags:
            for strip, add, cond in rules.get(f, ()):
                if (not strip or word.endswith(strip)) and cond.search(word):
                    forms.add((word[:len(word) - len(strip)] + add).lower())
    return forms


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("inputs", nargs="+")
    ap.add_argument("--out", default=os.path.join("research", "latin_keep.json"))
    ap.add_argument("--date", default=None)
    a = ap.parse_args()

    lat, cyr_low, with_latin, total = collections.Counter(), collections.Counter(), [], 0
    for path in a.inputs:
        for s in sentences(path):
            total += 1
            if not HAS_CYR.search(s):
                continue
            for w in CYR_WORD.findall(s):
                cyr_low[w.lower()] += 1
            toks = LAT.findall(s)
            if toks:
                with_latin.append(toks)
                lat.update(toks)

    sure = lambda t: not set(t.lower()) <= ALPHA or (bool(ROMAN.match(t)) and "X" in t)
    covered = lambda t: sure(t) or t in ROMAN_SAFE
    low = collections.Counter()
    for t, c in lat.items():
        if not covered(t):
            low[t.lower()] += c
    cand = sorted(t for t, c in low.items() if c >= MIN_COUNT)
    js = ("const T=require('./src/translit');const w=JSON.parse(require('fs').readFileSync(0,'utf8'));"
          "console.log(JSON.stringify(w.map(x=>T.toCyrillic(x,{keepLatin:false}))))")
    back = json.loads(subprocess.run(["node", "-e", js], input=json.dumps(cand), capture_output=True,
                                     text=True, encoding="utf-8", check=True).stdout)
    forms = dictionary_forms()
    keep = [t for t, b in zip(cand, back) if cyr_low.get(b.lower(), 0) == 0 and b.lower() not in forms]
    keep_set = set(keep)

    ok = lambda t: covered(t) or t.lower() in keep_set
    restored = sum(1 for toks in with_latin if all(ok(t) for t in toks))
    rules_only = sum(1 for toks in with_latin if all(sure(t) for t in toks))
    out = {
        "generated": a.date or "",
        "script": "research/latin_keep.py",
        "source": "Leipzig Corpora Collection, wortschatz-leipzig.de/en/download/bul, CC BY",
        "corpora": [os.path.basename(p) for p in a.inputs],
        "min_count": MIN_COUNT,
        "sentences": total,
        "sentences_with_latin": len(with_latin),
        "restored_by_sure_rules": rules_only,
        "restored_in_extended_mode": restored,
        "candidates": len(cand),
        "excluded_as_possible_bulgarian": len(cand) - len(keep),
        "words": keep,
    }
    with open(a.out, "w", encoding="utf-8", newline="\n") as fh:
        json.dump(out, fh, ensure_ascii=False, indent=1)
        fh.write("\n")
    print(f"изречения {total}; с латиница {len(with_latin)}; само със сигурните правила се връщат {rules_only}; "
          f"в разширения режим {restored}; думи в списъка {len(keep)} (отпаднали {len(cand) - len(keep)})")


if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8")
    main()
