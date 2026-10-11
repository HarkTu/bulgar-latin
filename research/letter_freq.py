# -*- coding: utf-8 -*-
"""Kiril harf sıklığı sayımı: Leipzig Corpora Collection arşivlerinden (T-028).

Kullanım:
  python -I research/letter_freq.py <arsiv.tar.gz|...-sentences.txt> [...] \
      --out research/letter_freq.json --report research/letter_freq_report.txt

Girdi: Leipzig biçimi (*-sentences.txt: "ID<TAB>cümle"). Arşivler yalnız okunur, hiçbir
şey çalıştırılmaz. Sayım: cümle metni küçük harfe çevrilir, а–я ve ѝ harfleri sayılır
(Bulgarca dışı Kiril harfler ы, э, ё, і, є vb. ayrı "diğer Kiril" sayacında tutulur ve
yüzdelere girmez). Çıktı JSON tez üretimi için (gen_thesis.js), rapor insan okuru için.
Karşılaştırma sütunu: research/trifonov2010_table1.csv (Trifonov, Georgieva-Trifonova 2010).
"""
import argparse, csv, hashlib, io, json, os, re, sys, tarfile, datetime
from collections import Counter

BG = "абвгдежзийклмнопрстуфхцчшщъьюя"
BG_SET = set(BG) | {"ѝ"}
# D-003 / src/translit.js BOUNDARY_RE ile aynı: bu sınırdaki дж d+ž olur, ď olmaz (DJ_STEMS boş).
BOUNDARY_RE = re.compile(r"^((?:не|пре|по|за|из|раз|без|въз)*(?:над|под|пред))(ж)")
WORD_RE = re.compile(r"[\u0400-\u04ff]+")

def sha256(path):
    h = hashlib.sha256()
    with open(path, "rb") as f:
        for chunk in iter(lambda: f.read(1 << 20), b""):
            h.update(chunk)
    return h.hexdigest()

def iter_sentences(path):
    """(kaynak_adı, satır_iteratörü) verir; tar.gz içinden yalnız *-sentences.txt okunur."""
    if path.endswith(".tar.gz") or path.endswith(".tgz"):
        with tarfile.open(path, "r:gz") as tf:
            members = [m for m in tf.getmembers() if m.isfile() and m.name.endswith("-sentences.txt")]
            if not members:
                raise SystemExit(f"{path}: *-sentences.txt bulunamadı")
            m = members[0]
            with tf.extractfile(m) as fh:
                for line in io.TextIOWrapper(fh, encoding="utf-8", errors="strict"):
                    yield line
    else:
        with open(path, encoding="utf-8") as fh:
            for line in fh:
                yield line

# D-049 / src/translit.js CONSONANTS ile aynı: bu harflerden sonra я/ю tek ünlüdür (ä/ü); aksi hâlde iki ses (ja/ju).
CONSONANTS = set("бвгджзклмнпрстфхцчшщ")
VOWELS = set("аъоуеиюяѝ")
# D-050 / src/translit.js JA_BOUNDARY_RE ile aynı: ön ekten sonra kök başındaki я/ю iki sestir (ja/ju).
JA_BOUNDARY_RE = re.compile(r"^((?:не|пре|по|за|до|на|при|про)*(?:(?:об|из|пред|от)(?=яв)|(?:об|из|раз|над|пред)(?=ясн)|(?:об|из|раз|под|над|пред|от|без)(?=яд|яж|ям$|ял[аио]?$|яли$)|(?:об|из|раз|под)(?=язд|яжд)|(?:об|раз|из)(?=юзд)|из(?=ящ)|пред(?=яст)|раз(?=яр)|об(?=ят)))([яю])")
POS_KEYS = ["я_sınır", "ю_sınır", "я_baş", "я_ünlü", "я_ünsüz", "я_diğer", "ю_baş", "ю_ünlü", "ю_ünsüz", "ю_diğer", "йа", "йу"]

def count_file(path):
    c = Counter(); other = Counter(); sentences = 0
    bg = Counter()  # дж, ьо (Latin'de tek harf: ď, ö)
    for line in iter_sentences(path):
        parts = line.rstrip("\n").split("\t", 1)
        text = parts[1] if len(parts) == 2 else parts[0]
        sentences += 1
        low = text.lower(); bg['дж'] += low.count('дж'); bg['ьо'] += low.count('ьо'); bg['шт'] += low.count('шт')
        bg['йа'] += low.count('йа'); bg['йу'] += low.count('йу')
        for w in WORD_RE.findall(low):
            if 'дж' in w and BOUNDARY_RE.match(w): bg['дж_sınır'] += 1
            if 'я' in w or 'ю' in w:
                jb = JA_BOUNDARY_RE.match(w)
                cut = jb.end(1) if jb else -1
                for i, ch in enumerate(w):
                    if i == cut:
                        bg[ch + '_sınır'] += 1
                    elif ch == 'я' or ch == 'ю':
                        p = w[i - 1] if i else ''
                        bg[ch + ('_baş' if not p else '_ünsüz' if p in CONSONANTS else '_ünlü' if p in VOWELS else '_diğer')] += 1
        for ch in low:
            if ch in BG_SET:
                c[ch] += 1
            elif "Ѐ" <= ch <= "ӿ":
                other[ch] += 1
    c['дж'] = bg['дж']; c['ьо'] = bg['ьо']; c['дж_sınır'] = bg['дж_sınır']; c['шт'] = bg['шт']
    for k in POS_KEYS: c[k] = bg[k]
    return c, other, sentences

def diacritic_shares(c):
    """Latin metinde temel Latin dışındaki harflerin payı (ä ü č š ž ö ď ì; hepsi diakritikli).
    D-042: щ → š+t (iki harf; yalnız š diakritikli). D-049: я/ю yalnız ünsüzden sonra ä/ü olur; öteki konumlarda
    ja/ju (iki temel Latin harf). Öteki kurallar: дж → ď (D-003 sınırı hariç), ьо → ö, ѝ → ì.
    Latin harf sayısı = Kiril harf − (ď olan дж) − ьо + щ + (ja/ju olan я/ю).
    İkinci değer: ъ da temel Latin dışı bir harf alsaydı (й = y senaryosu). Üçüncü: Latin harf sayısı.
    Dördüncü: D-049 öncesi kuralla (я/ю her konumda ä/ü) pay; karşılaştırma için."""
    dj_eff = c.get('дж', 0) - c.get('дж_sınır', 0); yo = c.get('ьо', 0); sht = c.get('щ', 0)
    soft = c.get('я_ünsüz', 0) + c.get('ю_ünsüz', 0)   # ön ek sınırındakiler (я_sınır) burada sayılmaz: onlar ja/ju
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
    for p in a.inputs:
        c, other, s = count_file(p)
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
                      "bigrams": {"дж": combined.get("дж", 0), "дж_prefix_boundary": combined.get("дж_sınır", 0), "ьо": combined.get("ьо", 0), "шт": combined.get("шт", 0)},
                      "non_basic_latin_share_percent": diacritic_shares(combined)[0],
                      "non_basic_latin_share_if_y_for_j_percent": diacritic_shares(combined)[1],
                      "latin_letters": diacritic_shares(combined)[2],
                      "non_basic_latin_share_all_positions_percent": diacritic_shares(combined)[3],
                      "ja_ju": {"я": {"initial": combined.get("я_baş", 0), "after_vowel": combined.get("я_ünlü", 0), "after_consonant": combined.get("я_ünsüz", 0), "other": combined.get("я_diğer", 0), "prefix_boundary": combined.get("я_sınır", 0)},
                                "ю": {"initial": combined.get("ю_baş", 0), "after_vowel": combined.get("ю_ünlü", 0), "after_consonant": combined.get("ю_ünsüz", 0), "other": combined.get("ю_diğer", 0), "prefix_boundary": combined.get("ю_sınır", 0)},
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
    lines = [f"Kiril harf sıklığı (Leipzig Corpora Collection, CC BY), üretim: {a.date}", ""]
    for cp in corpora:
        lines.append(f"{cp['id']}: {fmt(cp['sentences'])} cümle, {fmt(cp['letters'])} harf, sha256 {cp['sha256']}, {fmt(cp['bytes'])} bayt")
    lines.append(f"birleşik: {fmt(combined_sent)} cümle, {fmt(total)} harf; ъ/й oranı {out['combined']['ratio_y_to_j']}")
    cur, alt, lt, old = diacritic_shares(combined)
    lines.append(f"дж {combined.get('дж',0):,} (D-003 ön ek sınırında, d+ž: {combined.get('дж_sınır',0):,}) · ьо {combined.get('ьо',0):,} · Latin harf sayısı {lt:,}".replace(",", " "))
    lines.append(f"Latin metinde temel Latin dışı harf payı (ä ü č š ž ö ď ì; щ = št; я/ю yalnız ünsüzden sonra ä/ü): {cur} % · ъ da temel Latin dışı harf alsaydı (ă/ŭ/ı; й = y): {alt} %")
    lines.append(f"D-049 öncesi kuralla (я/ю her konumda ä/ü) pay: {old} %")
    for ch in "яю":
        lines.append(f"{ch}: sözcük başı {combined.get(ch+'_baş',0):,} · ünlüden sonra {combined.get(ch+'_ünlü',0):,} · ünsüzden sonra {combined.get(ch+'_ünsüz',0):,} · öteki (й, ь sonrası) {combined.get(ch+'_diğer',0):,} · ön ek sınırında (ja/ju) {combined.get(ch+'_sınır',0):,}".replace(",", " "))
    lines.append(f"йа {combined.get('йа',0)} · йу {combined.get('йу',0)} (ters yönde ja/ju ile karışan diziler)")
    lines.append("")
    head = "harf | " + " | ".join(cp["id"] for cp in corpora) + " | birleşik | Trifonov 2010"
    lines.append(head); lines.append("-" * len(head))
    for ch in BG + "ѝ":
        cols = [f"{cp['percent'][ch]:6.3f}" for cp in corpora]
        t = f"{tri[ch]:6.3f}" if ch in tri else "   —  "
        lines.append(f"{ch}    | " + " | ".join(cols) + f" | {pct[ch]:6.3f} | {t}")
    if combined_other:
        lines.append("")
        lines.append("Bulgarca dışı Kiril (yüzdelere girmez): " + ", ".join(f"{k} {v}" for k, v in combined_other.most_common(10)))
    with open(a.report, "w", encoding="utf-8") as f:
        f.write("\n".join(lines) + "\n")
    sys.stdout.reconfigure(encoding="utf-8")
    print("\n".join(lines))

if __name__ == "__main__":
    main()
