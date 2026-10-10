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
import argparse, csv, hashlib, io, json, os, sys, tarfile, datetime
from collections import Counter

BG = "абвгдежзийклмнопрстуфхцчшщъьюя"
BG_SET = set(BG) | {"ѝ"}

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

def count_file(path):
    c = Counter(); other = Counter(); sentences = 0
    for line in iter_sentences(path):
        parts = line.rstrip("\n").split("\t", 1)
        text = parts[1] if len(parts) == 2 else parts[0]
        sentences += 1
        for ch in text.lower():
            if ch in BG_SET:
                c[ch] += 1
            elif "Ѐ" <= ch <= "ӿ":
                other[ch] += 1
    return c, other, sentences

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
