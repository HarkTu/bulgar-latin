# -*- coding: utf-8 -*-
"""Текущо състояние на координацията: от git + BOARD + файловете на задачите + INBOX се извежда „кой какво чака“.

Между 2026-10-10 (D-039) и 2026-10-12 скриптът не се изпълняваше (режим с един агент); от D-059 е отново в употреба.

Употреба (в корена на хранилището):  python coord/status.py
Двата агента го изпълняват в началото на всяко изпълнение и непосредствено преди отчет пред потребителя;
изходът му се поставя дословно в началото на отчета. Така отчет по остаряла моментна снимка става невъзможен.
Няма зависимости (само командата git).
"""
import os, re, subprocess, sys, glob, datetime

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
os.chdir(ROOT)
sys.stdout.reconfigure(encoding="utf-8")

def git(*args):
    return subprocess.run(["git", *args], capture_output=True, text=True, encoding="utf-8").stdout.strip()

def read(p):
    with open(p, encoding="utf-8") as f:
        return f.read()

# Означението на собственика на проекта в записите е `потребител` (стойност на owner; suggested е авторът на предложението);
# в преведените текстове може да се среща и като „потребителят“.
USER = "потребител"
ALIAS = {"потребителят": USER, "потребител": USER}

# --- git
head = git("log", "-1", "--format=%h %s")
dirty = [l for l in git("status", "--short").splitlines() if l.strip()]

# --- BOARD
board = read("coord/BOARD.md")
rows = []
for m in re.finditer(r"^\| (T-\d{3}) \| \[([^\]]+)\]\(([^)]+)\) \| ([a-z-]+) \| ([^|]+) \| ([^|]+) \|", board, re.M):
    rows.append({"id": m.group(1), "title": m.group(2), "file": "coord/" + m.group(3).strip(),
                 "status": m.group(4).strip(), "owner": m.group(5).strip(), "suggested": m.group(6).strip()})

def task_info(r):
    """Определящ е РЕДЪТ на записите в раздел „Преглед“ (часовете не се сравняват: часовниците на агентите може да се различават).
    Последен запис: 'искане за промяна' → ред е на собственика; 'повторен преглед' → ред е на преглеждащия; 'одобрение' → трябва да се закрие; няма запис → първи преглед."""
    info = {"reviewer": None, "blocked": None, "last_entry": None}
    if not os.path.exists(r["file"]):
        return info
    t = read(r["file"])
    m = re.search(r"Преглежда:\s*([a-zа-я]+)", t)
    if m: info["reviewer"] = ALIAS.get(m.group(1), m.group(1))
    m = re.search(r"^## Пречка\s*\n+(.+)", t, re.M)
    if m: info["blocked"] = m.group(1).strip()[:160]
    i = t.find("## Преглед")
    if i >= 0:
        j = t.find("\n## ", i + 3)
        body = t[i:j if j > 0 else None]
        entries = re.findall(r"^(?:- |### )?\**\s*(искане за промяна|повторен преглед|отговор|одобрение|корекция|закриване)", body, re.M | re.I)
        if entries:
            e = entries[-1].lower()
            info["last_entry"] = {"искане за промяна": "fix", "корекция": "fix", "повторен преглед": "rereview", "отговор": "rereview", "одобрение": "approved", "закриване": "approved"}[e]
    return info

waiting = {"claude": [], "codex": [], USER: []}
lines = []
for r in rows:
    if r["status"] == "done":
        continue
    inf = task_info(r)
    other = "codex" if r["owner"] == "claude" else "claude"
    reviewer = inf["reviewer"] or other
    if r["status"] == "open":
        waiting["codex"].append(f"{r['id']} прегледай предложението (open, предложено от {r['suggested']})")
        lines.append(f"{r['id']} open → codex трябва да прегледа предложението от {r['suggested']}")
    elif r["status"] in ("claimed", "in-progress"):
        waiting[r["owner"]].append(f"{r['id']} изпълнение ({r['status']})")
        lines.append(f"{r['id']} {r['status']} → {r['owner']} работи")
    elif r["status"] == "review":
        if inf["last_entry"] == "fix":
            waiting[r["owner"]].append(f"{r['id']} приложи констатациите от прегледа, после запиши 'повторен преглед' в раздел „Преглед“")
            lines.append(f"{r['id']} review → {r['owner']} трябва да поправи (последен запис от прегледа: искане за промяна)")
        elif inf["last_entry"] == "approved":
            waiting[reviewer].append(f"{r['id']} е одобрена, но в BOARD е review: направи я done")
            lines.append(f"{r['id']} review → има одобрение, {reviewer} трябва да я направи done")
        else:
            waiting[reviewer].append(f"{r['id']} прегледай" + (" (повторно)" if inf["last_entry"] == "rereview" else " (първи)"))
            lines.append(f"{r['id']} review → {reviewer} трябва да прегледа ({'повторно' if inf['last_entry'] == 'rereview' else 'първи преглед'})")
    elif r["status"] == "blocked":
        waiting[USER if (inf["blocked"] or "").lower().startswith("потребител") else other].append(f"{r['id']} пречка: {inf['blocked']}")
        lines.append(f"{r['id']} blocked → {inf['blocked']}")

# --- INBOX
inbox = read("coord/INBOX.md") if os.path.exists("coord/INBOX.md") else ""
msg_re = re.compile(r"^## (\d{4}-\d{2}-\d{2} \d{2}:\d{2}) · (claude|codex|потребителят|потребител) → (claude|codex|потребителят|потребител) · (.+)$", re.M)
matches = list(msg_re.finditer(inbox))
msgs = []
for i, m in enumerate(matches):
    end = matches[i + 1].start() if i + 1 < len(matches) else len(inbox)
    stamp, frm, to, subj = m.groups()
    msgs.append((stamp, ALIAS.get(frm, frm), ALIAS.get(to, to), subj, inbox[m.end():end].strip()))
last_to = {}
for idx, (stamp, frm, to, subj, body) in enumerate(msgs):
    last_to[(frm, to)] = (idx, stamp, subj, body)   # определящ е редът във файла, не часът
unanswered = []
for (frm, to), (idx, stamp, subj, body) in last_to.items():
    # Предаванията при закриване/бездействие не изискват съобщение за получаване; иначе двата агента
    # влизат в безкраен ACK цикъл само за да отговорят на последното съобщение на другия.
    expected = re.search(r"Очаква се:\s*([^\n]+)", body, re.I)
    if expected and re.search(r"(?:няма действие|няма отворена задача|не е нужен отговор)", expected.group(1), re.I):
        continue
    back = last_to.get((to, frm))
    if not back or back[0] < idx:
        unanswered.append(f"{frm} → {to} ({stamp}, {subj}) без отговор")
        if to in waiting: waiting[to].append(f"отговори в INBOX: {frm} ({stamp}) · {subj}")

# --- изход
now = datetime.datetime.now().strftime("%Y-%m-%d %H:%M")
print(f"СЪСТОЯНИЕ {now} · HEAD {head}")
print("Работно дърво: " + ("чисто" if not dirty else "ПРОМЕНЕНО → " + ", ".join(dirty[:8]) + (" …" if len(dirty) > 8 else "")))
print("Отворени задачи:" if lines else "Няма отворени задачи.")
for l in lines: print("  " + l)
print("Последни съобщения в INBOX:")
for stamp, frm, to, subj, body in msgs[-3:]: print(f"  {stamp} {frm} → {to} · {subj}")
if unanswered:
    print("Без отговор:"); [print("  " + u) for u in unanswered]
print("ОЧАКВАНИ ДЕЙСТВИЯ В МОМЕНТА")
for who in ("claude", "codex", USER):
    items = waiting[who]
    print(f"  {'потребителят' if who == USER else who}: " + ("; ".join(items) if items else "няма"))
