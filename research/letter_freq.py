# -*- coding: utf-8 -*-
"""Преброяване на честотата на кирилските букви в архивите на Leipzig Corpora Collection (T-028).

Употреба:
  python -I research/letter_freq.py <архив.tar.gz|...-sentences.txt> [...] \
      --out research/letter_freq.json --report research/letter_freq_report.txt

Вход: формат на Leipzig (*-sentences.txt: "ID<TAB>изречение"). Архивите само се четат, нищо
не се изпълнява. Преброяване: текстът на изречението се превръща в малки букви и се броят буквите а–я и ѝ
(небългарските кирилски букви ы, э, ё, і, є и др. се пазят в отделен брояч „друга кирилица“ и
не влизат в процентите). Думите с поредиците шт, йа и йу се изброяват с оригиналния регистър (bigram_words). Изходният JSON е за генерирането на разработката (gen_thesis.js), отчетът е за читател човек.
Колона за сравнение: research/trifonov2010_table1.csv (Trifonov, Georgieva-Trifonova 2010).
"""
import argparse, csv, hashlib, io, json, os, re, sys, tarfile, datetime
from collections import Counter

BG = "абвгдежзийклмнопрстуфхцчшщъьюя"
BG_SET = set(BG) | {"ѝ"}
# Същото като D-003 / BOUNDARY_RE и DJ_STEMS в src/translit.js: на тази граница дж става d+ž, а не ď, освен в корените от DJ_STEMS.
# Изразите и списъците тук повтарят тези в src/translit.js буква по буква; test/generated.test.js ги сравнява.
BOUNDARY_RE = re.compile(r"^((?:не|пре|по|за|из|раз|без|въз)*(?:над|под|пред))(ж)(?=ив|ън|анр)")
DJ_STEMS = ()
# Формалното условие отпреди D-057 (над-/под-/пред- + ж, без оглед на корена): думите, които го изпълняват, но не са
# под правилото, се изброяват за преглед (имена, глаголи с на-/по-/пре- + дж-).
FORMAL_DJ_RE = re.compile(r"^((?:не|пре|по|за|из|раз|без|въз)*(?:над|под|пред))(ж)")
# Корен изключение важи и след външните представки, които приема самото правило (напредял).
OUTER_DJ = r"(?:не|пре|по|за|из|раз|без|въз)*"
OUTER_JA = r"(?:не|пре|по|за|до|на|при|про|след)*"
WORD_RE = re.compile(r"[\u0400-\u04ff]+")

def sha256(path):
    h = hashlib.sha256()
    with open(path, "rb") as f:
        for chunk in iter(lambda: f.read(1 << 20), b""):
            h.update(chunk)
    return h.hexdigest()

def iter_sentences(path):
    """Дава редовете на файла с изречения; от tar.gz се чете само *-sentences.txt."""
    if path.endswith(".tar.gz") or path.endswith(".tgz"):
        with tarfile.open(path, "r:gz") as tf:
            members = [m for m in tf.getmembers() if m.isfile() and m.name.endswith("-sentences.txt")]
            if not members:
                raise SystemExit(f"{path}: не е намерен *-sentences.txt")
            m = members[0]
            with tf.extractfile(m) as fh:
                for line in io.TextIOWrapper(fh, encoding="utf-8", errors="strict"):
                    yield line
    else:
        with open(path, encoding="utf-8") as fh:
            for line in fh:
                yield line

# Същото като D-049 / CONSONANTS в src/translit.js: след тези букви я/ю стават една буква (ä/ü: гласна + мекост); иначе се пишат ja/ju.
CONSONANTS = set("бвгджзклмнпрстфхцчшщ")
VOWELS = set("аъоуеиюяѝ")
# Същото като D-050 / JA_BOUNDARY_RE в src/translit.js: след представка я/ю в началото на корена се пишат ja/ju.
JA_BOUNDARY_RE = re.compile(r"^((?:не|пре|по|за|до|на|при|про|след)*(?:(?:об|из|пред|от)(?=яв)|(?:об|из|раз)(?=ясн)|(?:об|из|раз|под|над|пред|от|без)(?=яд|яж|ям$|ял(?:а|и|о|ата|ия|ият|ите|ото)?$)|(?:об|из|раз|под)(?=язд|яжд)|(?:об|раз|из)(?=юзд)|из(?=ящ|юд)|пред(?=яст)|раз(?=яр)|об(?=ят)))([яю])")
# Същото като JA_BOUNDARY_STEMS в src/translit.js: причастия на -ял, които не са представка + ям.
JA_BOUNDARY_STEMS = ("предял", "заразял", "поразял")
DJ_STEM_RE = re.compile("^" + OUTER_DJ + "(?:" + "|".join(DJ_STEMS) + ")") if DJ_STEMS else None
JA_STEM_RE = re.compile("^" + OUTER_JA + "(?:" + "|".join(JA_BOUNDARY_STEMS) + ")")
# Същото като D-062 в src/translit.js: втората съставка на сложна дума се смята за начало на дума. Първата съставка
# е поне три букви и завършва на -о/-е или е една от изброените; остатъкът сам попада под правилото за граница.
COMPOUND_VOWELS = "ое"
COMPOUND_FIRSTS = ("полу", "гала")

def boundary_cut(w):
    """Мястото на разреза след представката (0, ако няма граница) и кое правило е: 'дж', 'яю' или None."""
    def at(start):
        rest = w[start:]
        if not (DJ_STEM_RE and DJ_STEM_RE.match(rest)):
            m = BOUNDARY_RE.match(rest)
            if m: return start + m.end(1), "дж"
        if not JA_STEM_RE.match(rest):
            m = JA_BOUNDARY_RE.match(rest)
            if m: return start + m.end(1), "яю"
        return 0, None
    cut, kind = at(0)
    i = 3
    while not cut and i <= len(w) - 3:
        first = w[:i]
        if first[-1] in COMPOUND_VOWELS or first in COMPOUND_FIRSTS:
            cut, kind = at(i)
        i += 1
    return cut, kind
POS_KEYS = ["я_boundary", "ю_boundary", "я_initial", "я_after_vowel", "я_after_consonant", "я_other", "ю_initial", "ю_after_vowel", "ю_after_consonant", "ю_other", "йа", "йу"]

def count_file(path):
    c = Counter(); other = Counter(); sentences = 0
    bg = Counter()  # дж, ьо (в латиницата една буква: ď, ö)
    ex = {k: Counter() for k in ("шт", "йа", "йу")}  # думите с тези поредици, в оригиналния регистър (разработката, раздели 8 и 12)
    bw = {"дж": Counter(), "дж_formal": Counter(), "яю": Counter()}   # думите, при които се прилага правилото за граница (за преглед)
    for line in iter_sentences(path):
        parts = line.rstrip("\n").split("\t", 1)
        text = parts[1] if len(parts) == 2 else parts[0]
        sentences += 1
        low = text.lower(); bg['дж'] += low.count('дж'); bg['ьо'] += low.count('ьо'); bg['шт'] += low.count('шт')
        bg['йа'] += low.count('йа'); bg['йу'] += low.count('йу')
        for orig in WORD_RE.findall(text):
            w = orig.lower()
            for k in ex:
                if k in w: ex[k][orig] += w.count(k)
            cut, kind = boundary_cut(w) if ('дж' in w or 'я' in w or 'ю' in w) else (0, None)
            if kind == "дж":
                bg['дж_boundary'] += 1; bw["дж"][orig] += 1
            elif 'дж' in w and FORMAL_DJ_RE.match(w):
                bw["дж_formal"][orig] += 1
            if 'я' in w or 'ю' in w:
                jb = kind == "яю"
                cut = cut if jb else -1
                if jb: bw["яю"][w] += 1
                for i, ch in enumerate(w):
                    if i == cut:
                        bg[ch + '_boundary'] += 1
                    elif ch == 'я' or ch == 'ю':
                        p = w[i - 1] if i else ''
                        bg[ch + ('_initial' if not p else '_after_consonant' if p in CONSONANTS else '_after_vowel' if p in VOWELS else '_other')] += 1
        for ch in low:
            if ch in BG_SET:
                c[ch] += 1
            elif "Ѐ" <= ch <= "ӿ":
                other[ch] += 1
    c['дж'] = bg['дж']; c['ьо'] = bg['ьо']; c['дж_boundary'] = bg['дж_boundary']; c['шт'] = bg['шт']
    for k in POS_KEYS: c[k] = bg[k]
    for k in ex:
        assert sum(ex[k].values()) == bg[k], (k, sum(ex[k].values()), bg[k])
    assert sum(bw["дж"].values()) == bg['дж_boundary'] and sum(bw["яю"].values()) == bg['я_boundary'] + bg['ю_boundary']
    return c, other, sentences, ex, bw

def diacritic_shares(c):
    """Дял на буквите извън основната латиница в латинския текст (ä ü č š ž ö ď ì; всички са с диакритичен знак).
    D-042: щ → š+t (две букви; само š е с диакритичен знак). D-049: я/ю стават ä/ü само след съгласна; в останалите позиции са
    ja/ju (две основни латински букви). Останалите правила: дж → ď (без границата по D-003), ьо → ö, ѝ → ì.
    Брой латински букви = кирилски букви − (дж, което става ď) − ьо + щ + (я/ю, които стават ja/ju).
    Втора стойност: ако и ъ получеше буква извън основната латиница (сценарият й = y). Трета: брой латински букви.
    Четвърта: делът по правилото отпреди D-049 (я/ю във всяка позиция са ä/ü); за сравнение."""
    dj_eff = c.get('дж', 0) - c.get('дж_boundary', 0); yo = c.get('ьо', 0); sht = c.get('щ', 0)
    soft = c.get('я_after_consonant', 0) + c.get('ю_after_consonant', 0)   # тези на граница между представка и корен (я_boundary) не се броят тук: те са ja/ju
    two = c['я'] + c['ю'] - soft
    rest = c['ч'] + c['ш'] + sht + (c['ж'] - dj_eff) + yo + dj_eff + c.get('ѝ', 0)
    base_total = sum(c[ch] for ch in BG) + c.get('ѝ', 0) - dj_eff - yo + sht
    latin_total = base_total + two
    cur = 100.0 * (soft + rest) / latin_total
    alt = 100.0 * (soft + rest + c['ъ']) / latin_total
    old = 100.0 * (c['я'] + c['ю'] + rest) / base_total
    return round(cur, 2), round(alt, 2), latin_total, round(old, 2)

def pct_table(c):
    total = sum(c[ch] for ch in BG) + c.get("ѝ", 0)
    return total, {ch: (100.0 * c.get(ch, 0) / total if total else 0.0) for ch in BG + "ѝ"}

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("inputs", nargs="+")
    ap.add_argument("--out", default="research/letter_freq.json")
    ap.add_argument("--report", default="research/letter_freq_report.txt")
    ap.add_argument("--date", default=datetime.date.today().isoformat())
    ap.add_argument("--trifonov", default="research/trifonov2010_table1.csv")
    a = ap.parse_args()

    corpora = []; combined = Counter(); combined_other = Counter(); combined_sent = 0
    combined_ex = {k: Counter() for k in ("шт", "йа", "йу")}
    combined_bw = {"дж": Counter(), "дж_formal": Counter(), "яю": Counter()}
    for p in a.inputs:
        c, other, s, ex, bw = count_file(p)
        for k in ex: combined_ex[k].update(ex[k])
        for k in bw: combined_bw[k].update(bw[k])
        total, pct = pct_table(c)
        corpora.append({
            "id": os.path.basename(p).replace(".tar.gz", ""), "file": os.path.basename(p),
            "bytes": os.path.getsize(p), "sha256": sha256(p), "sentences": s,
            "letters": total, "counts": {ch: c.get(ch, 0) for ch in BG + "ѝ"},
            "percent": {ch: round(v, 3) for ch, v in pct.items()},
            "other_cyrillic": dict(other.most_common(10)),
        })
        combined.update(c); combined_other.update(other); combined_sent += s
    total, pct = pct_table(combined)
    out = {
        "generated": a.date, "script": "research/letter_freq.py",
        "source": "Leipzig Corpora Collection, wortschatz-leipzig.de/en/download/bul, CC BY",
        "corpora": corpora,
        "combined": {"sentences": combined_sent, "letters": total,
                      "counts": {ch: combined.get(ch, 0) for ch in BG + "ѝ"},
                      "percent": {ch: round(v, 3) for ch, v in pct.items()},
                      "ratio_y_to_j": round(combined["ъ"] / combined["й"], 2) if combined["й"] else None,
                      "bigrams": {"дж": combined.get("дж", 0), "дж_prefix_boundary": combined.get("дж_boundary", 0), "ьо": combined.get("ьо", 0), "шт": combined.get("шт", 0)},
                      "bigram_words": {k: dict(v.most_common()) for k, v in combined_ex.items()},
                      "boundary_words": {"дж": dict(combined_bw["дж"].most_common()), "дж_formal_only": dict(combined_bw["дж_formal"].most_common()), "яю_top": dict(combined_bw["яю"].most_common(40))},
                      "non_basic_latin_share_percent": diacritic_shares(combined)[0],
                      "non_basic_latin_share_if_y_for_j_percent": diacritic_shares(combined)[1],
                      "latin_letters": diacritic_shares(combined)[2],
                      "non_basic_latin_share_all_positions_percent": diacritic_shares(combined)[3],
                      "ja_ju": {"я": {"initial": combined.get("я_initial", 0), "after_vowel": combined.get("я_after_vowel", 0), "after_consonant": combined.get("я_after_consonant", 0), "other": combined.get("я_other", 0), "prefix_boundary": combined.get("я_boundary", 0)},
                                "ю": {"initial": combined.get("ю_initial", 0), "after_vowel": combined.get("ю_after_vowel", 0), "after_consonant": combined.get("ю_after_consonant", 0), "other": combined.get("ю_other", 0), "prefix_boundary": combined.get("ю_boundary", 0)},
                                "йа": combined.get("йа", 0), "йу": combined.get("йу", 0)},
                      "other_cyrillic": dict(combined_other.most_common(10))},
    }
    os.makedirs(os.path.dirname(a.out) or ".", exist_ok=True)
    with open(a.out, "w", encoding="utf-8") as f:
        json.dump(out, f, ensure_ascii=False, indent=1)

    tri = {}
    if os.path.exists(a.trifonov):
        with open(a.trifonov, encoding="utf-8") as f:
            for row in csv.DictReader(f):
                tri[row["letter"]] = float(row["percent"])
    fmt = lambda n: f"{n:,}".replace(",", " ")
    lines = [f"Честота на кирилските букви (Leipzig Corpora Collection, CC BY), генерирано: {a.date}", ""]
    for cp in corpora:
        lines.append(f"{cp['id']}: {fmt(cp['sentences'])} изречения, {fmt(cp['letters'])} букви, sha256 {cp['sha256']}, {fmt(cp['bytes'])} байта")
    lines.append(f"обединено: {fmt(combined_sent)} изречения, {fmt(total)} букви; отношение ъ/й {out['combined']['ratio_y_to_j']}")
    cur, alt, lt, old = diacritic_shares(combined)
    lines.append(f"дж {fmt(combined.get('дж',0))} (на граница между представка и корен по D-003, d+ž: {fmt(combined.get('дж_boundary',0))}) · ьо {fmt(combined.get('ьо',0))} · брой латински букви {fmt(lt)}")
    lines.append(f"Дял на буквите извън основната латиница в латинския текст (ä ü č š ž ö ď ì; щ = št; я/ю стават ä/ü само след съгласна): {cur} % · ако и ъ получеше буква извън основната латиница (ă/ŭ/ı; й = y): {alt} %")
    lines.append(f"Дял по правилото отпреди D-049 (я/ю във всяка позиция са ä/ü): {old} %")
    for ch in "яю":
        lines.append(f"{ch}: в началото на думата {fmt(combined.get(ch+'_initial',0))} · след гласна {fmt(combined.get(ch+'_after_vowel',0))} · след съгласна {fmt(combined.get(ch+'_after_consonant',0))} · други (след й, ь) {fmt(combined.get(ch+'_other',0))} · на граница между представка и корен (ja/ju) {fmt(combined.get(ch+'_boundary',0))}")
    lines.append(f"йа {combined.get('йа',0)} · йу {combined.get('йу',0)} (поредици, които в обратната посока се смесват с ja/ju)")
    for k, v in combined_ex.items():
        lines.append(f"думи с {k} ({sum(v.values())} употреби, {len(v)} различни): " + ", ".join(f"{w} {n}" for w, n in v.most_common(12)))
    lines.append(f"думи с дж на граница, d+ž ({sum(combined_bw['дж'].values())} употреби): " + ", ".join(f"{w} {n}" for w, n in combined_bw["дж"].most_common()))
    lines.append(f"думи с над-/под-/пред- + ж извън списъка от корени, ď ({sum(combined_bw['дж_formal'].values())} употреби): " + ", ".join(f"{w} {n}" for w, n in combined_bw["дж_formal"].most_common()))
    lines.append(f"най-чести думи с я/ю на граница, ja/ju ({fmt(sum(combined_bw['яю'].values()))} употреби, {len(combined_bw['яю'])} различни): " + ", ".join(f"{w} {n}" for w, n in combined_bw["яю"].most_common(12)))
    lines.append("")
    head = "буква | " + " | ".join(cp["id"] for cp in corpora) + " | обединено | Trifonov 2010"
    lines.append(head); lines.append("-" * len(head))
    for ch in BG + "ѝ":
        cols = [f"{cp['percent'][ch]:6.3f}" for cp in corpora]
        t = f"{tri[ch]:6.3f}" if ch in tri else "   —  "
        lines.append(f"{ch}     | " + " | ".join(cols) + f" | {pct[ch]:6.3f} | {t}")
    if combined_other:
        lines.append("")
        lines.append("Небългарска кирилица (не влиза в процентите): " + ", ".join(f"{k} {v}" for k, v in combined_other.most_common(10)))
    with open(a.report, "w", encoding="utf-8") as f:
        f.write("\n".join(l.rstrip() for l in lines) + "\n")
    sys.stdout.reconfigure(encoding="utf-8")
    print("\n".join(lines))

if __name__ == "__main__":
    main()
