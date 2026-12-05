#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Пакети за Linux и macOS от готовите файлове на хранилището (D-068).

Изход (в release/):
  bulgar-latin_<версия>_all.deb        Debian/Ubuntu: шрифтове, подредба XKB, речник Hunspell
  bulgar-latin-<версия>-1.noarch.rpm   Fedora/openSUSE: същото съдържание
  BulgarLatin-<версия>.dmg             macOS: папка с шрифтовете, .keylayout, речника и скрипт install.command

Изпълнява се на Linux (или в WSL) от корена на хранилището: python3 packaging/build_packages.py
Нужни програми: dpkg-deb, fakeroot, rpmbuild, genisoimage. Версията се чете от package.json.
Файловете с текст се записват с край на реда LF, независимо от работното дърво.
Скриптът не променя нищо извън release/ и временната папка.
"""
import glob, json, os, re, shutil, subprocess, sys, tempfile

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PKG = os.path.join(ROOT, "packaging")
REL = os.path.join(ROOT, "release")
VERSION = json.load(open(os.path.join(ROOT, "package.json"), encoding="utf-8"))["version"]
NAME = "bulgar-latin"
HOMEPAGE = "https://github.com/HarkTu/bulgar-latin"
SUMMARY = "Латинска азбука за българския език: шрифтове Bulgar Latin, клавиатурна подредба и правописен речник"
DESCRIPTION = (
    "Шрифтовото семейство Bulgar Latin (12 стила, производни на DejaVu), клавиатурната подредба\n"
    "„Bulgarian (Bulgar Latin, phonetic)“ за XKB и правописният речник bg_Latn за Hunspell.\n"
    "Азбуката е предложение за латинска писменост на български език с 30 букви, обратима към кирилицата.\n"
    f"Разработката, преобразувателят и изходните файлове: {HOMEPAGE}")
FONTS = sorted(glob.glob(os.path.join(ROOT, "fonts", "BulgarLatin*.ttf")))
XKB = os.path.join(ROOT, "keyboard", "linux", "xkb", "bglatin")
KEYLAYOUT = os.path.join(ROOT, "keyboard", "macos", "Bulgar Latin - BG Phonetic.keylayout")
DIC = os.path.join(ROOT, "data", "bg_Latn", "hunspell", "bg_Latn.dic")
AFF = os.path.join(ROOT, "data", "bg_Latn", "hunspell", "bg_Latn.aff")
EVDEV_XML = """<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE xkbConfigRegistry SYSTEM "xkb.dtd">
<!-- Bulgar Latin: допълнение към регистъра на XKB за libxkbcommon/libxkbregistry 1.0+ (слива се със системния evdev.xml) -->
<xkbConfigRegistry version="1.1">
  <layoutList>
    <layout>
      <configItem>
        <name>bglatin</name>
        <shortDescription>bg</shortDescription>
        <description>Bulgarian (Bulgar Latin, phonetic)</description>
        <languageList><iso639Id>bul</iso639Id></languageList>
      </configItem>
    </layout>
  </layoutList>
</xkbConfigRegistry>
"""


def die(msg):
    print("грешка:", msg, file=sys.stderr)
    sys.exit(1)


def need(tool):
    if shutil.which(tool) is None:
        die(f"липсва програмата {tool}")


def put_text(src, dst, mode=0o644):
    """Копира текстов файл с край на реда LF."""
    os.makedirs(os.path.dirname(dst), exist_ok=True)
    data = open(src, "rb").read().replace(b"\r\n", b"\n")
    open(dst, "wb").write(data)
    os.chmod(dst, mode)


def put_bin(src, dst, mode=0o644):
    os.makedirs(os.path.dirname(dst), exist_ok=True)
    shutil.copyfile(src, dst)
    os.chmod(dst, mode)


def write(dst, text, mode=0o644):
    os.makedirs(os.path.dirname(dst), exist_ok=True)
    open(dst, "w", encoding="utf-8", newline="\n").write(text)
    os.chmod(dst, mode)


def run(cmd, **kw):
    print("+", " ".join(cmd))
    return subprocess.run(cmd, check=True, text=True, capture_output=True, **kw).stdout


def stage_linux(root, fontdir):
    """Общото съдържание на deb и rpm под коренa root; fontdir е пътят на шрифтовете спрямо /."""
    for f in FONTS:
        put_bin(f, os.path.join(root, fontdir, os.path.basename(f)))
    put_text(XKB, os.path.join(root, "usr/share/X11/xkb/symbols/bglatin"))
    write(os.path.join(root, "etc/xkb/rules/evdev.xml"), EVDEV_XML)
    put_text(DIC, os.path.join(root, "usr/share/hunspell/bg_Latn.dic"))
    put_text(AFF, os.path.join(root, "usr/share/hunspell/bg_Latn.aff"))
    put_text(os.path.join(PKG, "register-xkb.sh"), os.path.join(root, f"usr/share/{NAME}/register-xkb.sh"), 0o755)
    doc = os.path.join(root, f"usr/share/doc/{NAME}")
    put_text(os.path.join(PKG, "README-linux.txt"), os.path.join(doc, "README.txt"))
    put_text(os.path.join(ROOT, "LICENSE"), os.path.join(doc, "LICENSE"))
    put_text(os.path.join(ROOT, "fonts", "LICENSE-DejaVu.txt"), os.path.join(doc, "LICENSE-DejaVu.txt"))
    put_text(os.path.join(ROOT, "data", "bg_Latn", "COPYING"), os.path.join(doc, "COPYING-dictionary"))
    put_text(os.path.join(ROOT, "data", "bg_Latn", "SOURCE.md"), os.path.join(doc, "SOURCE-dictionary.md"))


def build_deb(tmp):
    need("dpkg-deb"); need("fakeroot")
    root = os.path.join(tmp, "deb")
    stage_linux(root, f"usr/share/fonts/truetype/{NAME}")
    desc = "\n".join(" " + (l if l else ".") for l in DESCRIPTION.splitlines())
    write(os.path.join(root, "DEBIAN/control"), (
        f"Package: {NAME}\nVersion: {VERSION}\nSection: fonts\nPriority: optional\nArchitecture: all\n"
        f"Maintainer: HarkTu ({HOMEPAGE})\nHomepage: {HOMEPAGE}\n"
        "Recommends: fontconfig, hunspell\n"
        f"Description: {SUMMARY}\n{desc}\n"))
    write(os.path.join(root, "DEBIAN/conffiles"), "/etc/xkb/rules/evdev.xml\n")
    write(os.path.join(root, "DEBIAN/postinst"),
          "#!/bin/sh\nset -e\nif command -v fc-cache >/dev/null 2>&1; then fc-cache -f >/dev/null 2>&1 || true; fi\nexit 0\n", 0o755)
    write(os.path.join(root, "DEBIAN/postrm"),
          "#!/bin/sh\nset -e\nif command -v fc-cache >/dev/null 2>&1; then fc-cache -f >/dev/null 2>&1 || true; fi\nexit 0\n", 0o755)
    write(os.path.join(root, f"usr/share/doc/{NAME}/copyright"), (
        "Format: https://www.debian.org/doc/packaging-manuals/copyright-format/1.0/\n"
        f"Upstream-Name: Bulgar Latin\nSource: {HOMEPAGE}\n\n"
        "Files: usr/share/fonts/*\nCopyright: 2003 Bitstream, Inc.; 2006 Tavmjong Bah; DejaVu fonts team; 2026 HarkTu\n"
        "License: Bitstream-Vera (виж LICENSE-DejaVu.txt)\n\n"
        "Files: usr/share/hunspell/*\nCopyright: 2026 HarkTu (производно на речника bg_BG)\nLicense: GPL-2 (виж COPYING-dictionary)\n\n"
        "Files: *\nCopyright: 2026 HarkTu\nLicense: MIT (виж LICENSE)\n"))
    out = os.path.join(REL, f"{NAME}_{VERSION}_all.deb")
    run(["fakeroot", "dpkg-deb", "--root-owner-group", "-Zxz", "-b", root, out])
    listing = run(["dpkg-deb", "-c", out])
    check_listing(listing, out)
    return out


def build_rpm(tmp):
    need("rpmbuild")
    top = os.path.join(tmp, "rpm")
    for d in ("BUILD", "BUILDROOT", "RPMS", "SOURCES", "SPECS", "SRPMS"):
        os.makedirs(os.path.join(top, d))
    root = os.path.join(top, "BUILDROOT", "root")
    stage_linux(root, f"usr/share/fonts/{NAME}")
    files = []
    for dp, _, fns in os.walk(root):
        for fn in fns:
            p = "/" + os.path.relpath(os.path.join(dp, fn), root)
            files.append(("%config(noreplace) " if p.startswith("/etc/") else "") + p.replace(" ", "?"))
    spec = (
        f"Name: {NAME}\nVersion: {VERSION}\nRelease: 1\nSummary: {SUMMARY}\n"
        "License: MIT AND GPL-2.0-only AND Bitstream-Vera\n"
        f"URL: {HOMEPAGE}\nBuildArch: noarch\nRecommends: fontconfig\nRecommends: hunspell\n"
        f"%description\n{DESCRIPTION}\n\n"
        "%install\ncp -a %{_sourcedir}/root/. %{buildroot}/\n\n"
        "%post\nif command -v fc-cache >/dev/null 2>&1; then fc-cache -f >/dev/null 2>&1 || :; fi\n\n"
        "%postun\nif command -v fc-cache >/dev/null 2>&1; then fc-cache -f >/dev/null 2>&1 || :; fi\n\n"
        "%files\n" + "\n".join(sorted(files)) + "\n")
    write(os.path.join(top, "SPECS", f"{NAME}.spec"), spec)
    shutil.copytree(root, os.path.join(top, "SOURCES", "root"))
    run(["rpmbuild", "--define", f"_topdir {top}", "--define", "_build_id_links none", "-bb",
         os.path.join(top, "SPECS", f"{NAME}.spec")])
    built = glob.glob(os.path.join(top, "RPMS", "noarch", "*.rpm"))
    if len(built) != 1:
        die(f"очакван един rpm, намерени {built}")
    out = os.path.join(REL, os.path.basename(built[0]))
    shutil.copyfile(built[0], out)
    listing = run(["rpm", "-qlp", out]) if shutil.which("rpm") else run(["rpm2cpio", out])
    check_listing(listing, out)
    return out


def build_dmg(tmp):
    need("genisoimage")
    root = os.path.join(tmp, "dmg")
    for f in FONTS:
        put_bin(f, os.path.join(root, "Fonts", os.path.basename(f)))
    put_text(os.path.join(ROOT, "fonts", "LICENSE-DejaVu.txt"), os.path.join(root, "Fonts", "LICENSE-DejaVu.txt"))
    put_text(KEYLAYOUT, os.path.join(root, "Keyboard Layouts", os.path.basename(KEYLAYOUT)))
    put_text(DIC, os.path.join(root, "Spelling", "bg_Latn.dic"))
    put_text(AFF, os.path.join(root, "Spelling", "bg_Latn.aff"))
    put_text(os.path.join(ROOT, "data", "bg_Latn", "COPYING"), os.path.join(root, "Spelling", "COPYING"))
    put_text(os.path.join(PKG, "install-macos.command"), os.path.join(root, "install.command"), 0o755)
    put_text(os.path.join(PKG, "README-macos.txt"), os.path.join(root, "README.txt"))
    put_text(os.path.join(ROOT, "LICENSE"), os.path.join(root, "LICENSE.txt"))
    out = os.path.join(REL, f"BulgarLatin-{VERSION}.dmg")
    # ISO 9660 с Rock Ridge и разширенията на Apple: macOS го монтира като образ на диск (неизпробвано на Mac).
    run(["genisoimage", "-quiet", "-D", "-r", "-apple", "-no-pad", "-V", f"Bulgar Latin {VERSION}", "-o", out, root])
    listing = run(["isoinfo", "-R", "-l", "-i", out]) if shutil.which("isoinfo") else ""
    if listing:
        check_listing(listing, out, xkb=False)
    return out


def check_listing(listing, out, xkb=True):
    ttf = len(re.findall(r"BulgarLatin[A-Za-z]*-[A-Za-z]+\.ttf", listing))
    if ttf != 12:
        die(f"{os.path.basename(out)}: {ttf} шрифта вместо 12")
    for needle in (["bglatin", "bg_Latn.dic", "bg_Latn.aff"] if xkb else [".keylayout", "bg_Latn.dic", "install.command"]):
        if needle not in listing:
            die(f"{os.path.basename(out)}: липсва {needle}")


def main():
    if len(FONTS) != 12:
        die(f"в fonts/ има {len(FONTS)} TTF файла вместо 12")
    for p in (XKB, KEYLAYOUT, DIC, AFF):
        if not os.path.exists(p):
            die(f"липсва {p}")
    os.makedirs(REL, exist_ok=True)
    tmp = tempfile.mkdtemp(prefix="bulgar-latin-pkg-")
    try:
        outs = [build_deb(tmp), build_rpm(tmp), build_dmg(tmp)]
    finally:
        shutil.rmtree(tmp, ignore_errors=True)
    for o in outs:
        print(f"{os.path.basename(o)}: {os.path.getsize(o)} байта")


if __name__ == "__main__":
    main()
