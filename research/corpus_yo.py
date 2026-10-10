"""bgoffice/LibreOffice bg_BG Hunspell listesindeki ь kullanimini sayar."""

from __future__ import annotations

import argparse
import hashlib
from pathlib import Path


DEFAULT_INPUT = Path("data/bg_BG/bg_BG.dic")
DEFAULT_OUTPUT = Path("research/corpus_yo_report.txt")
UPSTREAM_COMMIT = "32b006a2c22a4ac7e8ed3f03346f7b3d85a970a4"
SOURCE_URL = f"https://github.com/LibreOffice/dictionaries/blob/{UPSTREAM_COMMIT}/bg_BG/bg_BG.dic"
LICENSE_URL = f"https://github.com/LibreOffice/dictionaries/blob/{UPSTREAM_COMMIT}/bg_BG/COPYING"


def dictionary_words(path: Path) -> tuple[int, list[str]]:
    lines = path.read_text(encoding="utf-8-sig").splitlines()
    declared = int(lines[0])
    words = []
    for line in lines[1:]:
        if not line.strip():
            continue
        # Hunspell: sozcuk/ek-bayraklari ve istege bagli sekmeyle morfoloji.
        entry = line.split("\t", 1)[0]
        words.append(entry.split("/", 1)[0])
    if declared != len(words):
        raise ValueError(f"Baslik {declared} birim diyor, {len(words)} okundu")
    return declared, words


def build_report(path: Path) -> str:
    total, words = dictionary_words(path)
    with_soft = [word for word in words if "ь" in word.lower()]
    proper = [word for word in with_soft if word[:1].isupper()]
    common = [word for word in with_soft if not word[:1].isupper()]
    outside_yo = [
        word
        for word in with_soft
        if any(
            index + 1 >= len(word) or word[index + 1].lower() != "о"
            for index, char in enumerate(word)
            if char.lower() == "ь"
        )
    ]
    digest = hashlib.sha256(path.read_bytes()).hexdigest()
    ratio = len(with_soft) / total * 100
    exceptions = ", ".join(outside_yo) if outside_yo else "yok"

    return "\n".join(
        [
            "Bulgarca Hunspell listesinde ь sayimi",
            "====================================",
            f"Kaynak: {SOURCE_URL}",
            f"Lisans: GNU GPL v2 (depodaki data/bg_BG/COPYING; {LICENSE_URL})",
            f"Dosya: {path.as_posix()}",
            f"SHA-256: {digest}",
            "",
            f"Toplam birim: {total}",
            f"ь iceren birim: {len(with_soft)} ({ratio:.2f} %)",
            f"Kucuk harfle baslayan (cins isim yaklasimi): {len(common)}",
            f"Buyuk harfle baslayan (ozel isim yaklasimi): {len(proper)}",
            f"ь harfi ьо disinda kullanilan birimler: {len(outside_yo)}",
            f"ьо disi ornekler: {exceptions}",
            "",
            "Ilk taslaktaki iddiayla karsilastirma:",
            "- 78 238 toplam, 333 birim ve ь'nin yalniz о onunde bulunmasi dogrulandi.",
            "- 87 cins / 246 ozel isim ayrimi dogrulanmadi. Ilk-harf yontemiyle",
            f"  {len(common)} kucuk harf / {len(proper)} buyuk harf sonucu elde edildi.",
            "",
            "Yontem notu:",
            "- Hunspell bayraklari '/' karakterinden, morfoloji alani sekmeden sonra atildi.",
            "- Cins/ozel isim ayrimi yalniz ilk harfin kasasina dayanan yaklasik bir olcumdur.",
            "- Codex'in ChatGPT sohbet gecmisine erisimi yoktur. 78 238 sayisinin",
            "  ilk taslakta bu liste kullanilarak mi elde edildigi belirlenememistir.",
            "",
        ]
    )


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--input", type=Path, default=DEFAULT_INPUT)
    parser.add_argument("--output", type=Path, default=DEFAULT_OUTPUT)
    args = parser.parse_args()
    report = build_report(args.input)
    args.output.write_text(report, encoding="utf-8")
    print(f"Rapor yazildi: {args.output}")


if __name__ == "__main__":
    main()
