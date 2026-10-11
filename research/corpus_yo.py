"""Преброява употребата на ь в Hunspell списъка bg_BG на bgoffice/LibreOffice."""

from __future__ import annotations

import argparse
import hashlib
import sys
from pathlib import Path

if hasattr(sys.stdout, "reconfigure"):
    sys.stdout.reconfigure(encoding="utf-8")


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
        # Hunspell: дума/флагове-за-афикси и по избор морфология след табулация.
        entry = line.split("\t", 1)[0]
        words.append(entry.split("/", 1)[0])
    if declared != len(words):
        raise ValueError(f"Заглавният ред посочва {declared} единици, прочетени са {len(words)}")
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
    exceptions = ", ".join(outside_yo) if outside_yo else "няма"

    return "\n".join(
        [
            "Преброяване на ь в българския Hunspell списък",
            "=============================================",
            f"Източник: {SOURCE_URL}",
            f"Лиценз: GNU GPL v2 (data/bg_BG/COPYING в хранилището; {LICENSE_URL})",
            f"Файл: {path.as_posix()}",
            f"SHA-256: {digest}",
            "",
            f"Общо единици: {total}",
            f"Единици, съдържащи ь: {len(with_soft)} ({ratio:.2f} %)",
            f"Започващи с малка буква (приближение за нарицателни имена): {len(common)}",
            f"Започващи с главна буква (приближение за собствени имена): {len(proper)}",
            f"Единици, в които буквата ь се употребява извън ьо: {len(outside_yo)}",
            f"Примери извън ьо: {exceptions}",
            "",
            "Сравнение с твърдението в първата чернова:",
            ("- Проверено и потвърдено: 78 238 общо, 333 единици и това, че ь се среща само пред о."
             if (total, len(with_soft), len(outside_yo)) == (78238, 333, 0) else
             f"- НЕ съвпада с числата от първата чернова (78 238 / 333 / само пред о): {total} / {len(with_soft)} / извън ьо {len(outside_yo)}."),
            "- Разделянето на 87 нарицателни / 246 собствени имена не се потвърди при проверката. По метода на първата буква",
            f"  се получи резултат {len(common)} с малка буква / {len(proper)} с главна буква.",
            "",
            "Бележка за метода:",
            "- Hunspell флаговете са отрязани след знака '/', а морфологичното поле – след табулацията.",
            "- Разделянето на нарицателни/собствени имена е приблизително измерване, основано само на регистъра на първата буква.",
            "- Codex няма достъп до историята на разговорите в ChatGPT. Не можа да се установи дали числото 78 238",
            "  в първата чернова е получено с помощта на този списък.",
            "",
        ]
    )


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--input", type=Path, default=DEFAULT_INPUT)
    parser.add_argument("--output", type=Path, default=DEFAULT_OUTPUT)
    args = parser.parse_args()
    report = build_report(args.input)
    args.output.write_text("\n".join(l.rstrip() for l in report.split("\n")), encoding="utf-8")
    print(f"Отчетът е записан: {args.output}")


if __name__ == "__main__":
    main()
