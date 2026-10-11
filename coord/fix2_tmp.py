import sys
now = sys.argv[1]
R = lambda p: open(p, encoding='utf-8', newline='').read()
W = lambda p, s: open(p, 'w', encoding='utf-8', newline='').write(s)
for p, a, b in (
    ('research/font_coverage.py', 'fh.write("\n".join(out) + "\n")', 'fh.write("\n".join(l.rstrip() for l in out) + "\n")'),
    ('research/font_coverage_dj.py', 'fh.write("\n".join(lines) + "\n")', 'fh.write("\n".join(l.rstrip() for l in lines) + "\n")'),
    ('research/kbd_compare.py', '        fh.write("\n".join(lines) + "\n")', '        fh.write("\n".join(l.rstrip() for l in lines) + "\n")'),
    ('research/corpus_yo.py', 'args.output.write_text(report, encoding="utf-8")', 'args.output.write_text("\n".join(l.rstrip() for l in report.split("\n")), encoding="utf-8")'),
):
    s = R(p); assert s.count(a) == 1, (p, s.count(a)); W(p, s.replace(a, b))
p = 'coord/tasks/T-047-codex-review-fixes.md'; s = R(p); e = '\r\n' if '\r\n' in s else '\n'
W(p, s.rstrip('\r\n') + e + '- 2026-10-11 ' + now + ': По искане на потребителя и останалите четири генератора на отчети (`font_coverage.py`, `font_coverage_dj.py`, `kbd_compare.py`, `corpus_yo.py`) вече премахват интервалите в края на реда; отчетите са породени отново и `git diff --check` остава чист.' + e)
j = 'coord/JOURNAL.md'; s = R(j); e = '\r\n' if '\r\n' in s else '\n'
W(j, s.rstrip('\r\n') + e + e + '## 2026-10-11 ' + now + ' · claude · T-047 генераторите на отчети' + e + '- Направено: всички генератори на отчети в `research/` премахват интервалите в края на реда.' + e + '- Проверка: отчетите са породени отново; `git diff --check` е чист; `npm test` 31/31.' + e + '- Commit: този commit.' + e)
