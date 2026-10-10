# -*- coding: utf-8 -*-
"""Canlı koordinasyon durumu: git + BOARD + görev dosyaları + INBOX'tan "kim neyi bekliyor".

Kullanım (depo kökünde):  python coord/durum.py
Her iki ajan bunu her turun başında ve kullanıcıya rapor vermeden hemen önce çalıştırır;
çıktısı raporun başına aynen konur. Bayat anlık görüntüyle rapor vermek böylece imkânsızlaşır.
Bağımlılık yok (yalnız git komutu).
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
    info = {"reviewer": None, "blocked": None, "last_review": None, "last_handover": None}
    if not os.path.exists(r["file"]):
        return info
    t = read(r["file"])
    m = re.search(r"İnceleyen:\s*([a-zçğıöşü]+)", t)
    if m: info["reviewer"] = m.group(1)
    m = re.search(r"^## Engel\s*\n+(.+)", t, re.M)
    if m: info["blocked"] = m.group(1).strip()[:160]
    # son inceleme ve son devir notu zaman damgaları (YYYY-MM-DD HH:MM)
    for key, sec in (("last_review", "## İnceleme"), ("last_handover", "## Devir notu")):
        i = t.find(sec)
        if i >= 0:
            j = t.find("\n## ", i + 3)
            body = t[i:j if j > 0 else None]
            stamps = re.findall(r"(\d{4}-\d{2}-\d{2} \d{2}:\d{2})", body)
            if stamps: info[key] = max(stamps)
    return info

waiting = {"claude": [], "codex": [], "kullanıcı": []}
lines = []
for r in rows:
    if r["status"] == "done":
        continue
    inf = task_info(r)
    other = "codex" if r["owner"] == "claude" else "claude"
    reviewer = inf["reviewer"] or other
    if r["status"] == "open":
        who = r["suggested"] if r["suggested"] in waiting else "codex"
        waiting[who].append(f"{r['id']} üstlen (open, önerilen {r['suggested']})")
        lines.append(f"{r['id']} open → {who} üstlenmeli")
    elif r["status"] in ("claimed", "in-progress"):
        waiting[r["owner"]].append(f"{r['id']} uygulama ({r['status']})")
        lines.append(f"{r['id']} {r['status']} → {r['owner']} çalışıyor")
    elif r["status"] == "review":
        # Devir notu incelemeden yeniyse inceleyenin sırası; incelemesi yeniyse sahibin sırası
        if inf["last_review"] and inf["last_handover"] and inf["last_review"] > inf["last_handover"]:
            waiting[r["owner"]].append(f"{r['id']} inceleme bulgularını uygula (inceleme {inf['last_review']})")
            lines.append(f"{r['id']} review → {r['owner']} düzeltmeli (son inceleme {inf['last_review']} > son devir {inf['last_handover']})")
        else:
            waiting[reviewer].append(f"{r['id']} incele (devir {inf['last_handover'] or '?'})")
            lines.append(f"{r['id']} review → {reviewer} incelemeli (son devir {inf['last_handover'] or '?'}, son inceleme {inf['last_review'] or 'yok'})")
    elif r["status"] == "blocked":
        waiting["kullanıcı" if (inf["blocked"] or "").lower().startswith("kullan") else other].append(f"{r['id']} engel: {inf['blocked']}")
        lines.append(f"{r['id']} blocked → {inf['blocked']}")

# --- INBOX
inbox = read("coord/INBOX.md") if os.path.exists("coord/INBOX.md") else ""
msgs = re.findall(r"^## (\d{4}-\d{2}-\d{2} \d{2}:\d{2}) · (claude|codex|kullanıcı) → (claude|codex|kullanıcı) · (.+)$", inbox, re.M)
last_to = {}
for stamp, frm, to, subj in msgs:
    last_to[(frm, to)] = (stamp, subj)
unanswered = []
for (frm, to), (stamp, subj) in last_to.items():
    back = last_to.get((to, frm))
    if not back or back[0] < stamp:
        unanswered.append(f"{frm} → {to} ({stamp}, {subj}) yanıtsız")
        if to in waiting: waiting[to].append(f"INBOX yanıtla: {frm} ({stamp}) · {subj}")

# --- çıktı
now = datetime.datetime.now().strftime("%Y-%m-%d %H:%M")
print(f"DURUM {now} · HEAD {head}")
print("Çalışma ağacı: " + ("temiz" if not dirty else "KİRLİ → " + ", ".join(dirty[:8]) + (" …" if len(dirty) > 8 else "")))
print("Açık görevler:" if lines else "Açık görev yok.")
for l in lines: print("  " + l)
print("Son INBOX mesajları:")
for stamp, frm, to, subj in msgs[-3:]: print(f"  {stamp} {frm} → {to} · {subj}")
if unanswered:
    print("Yanıtsız:"); [print("  " + u) for u in unanswered]
print("ŞU AN BEKLENEN EYLEMLER")
for who in ("claude", "codex", "kullanıcı"):
    items = waiting[who]
    print(f"  {who}: " + ("; ".join(items) if items else "yok"))
