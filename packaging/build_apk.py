#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""APK на езиковия пакет за AnySoftKeyboard с подредбата „Bulgar Latin - BG Phonetic“ (D-069).

Изход: release/BulgarLatin-AnySoftKeyboard-<версия>.apk

Изпълнява се на Linux (или в WSL) от корена на хранилището: python3 packaging/build_apk.py
Нужни програми: aapt2, zipalign, apksigner, javac, java, keytool (Debian/Ubuntu: apt install aapt zipalign apksigner
default-jdk-headless) и android.jar на платформата + d8.jar от build-tools на Android SDK (пътят се задава с
ANDROID_SDK_ROOT или се търси в /mnt/c/Users/*/AppData/Local/Android/Sdk). В WSL със SDK на Windows се ползва
aapt2.exe от build-tools (aapt2 на Debian не чете android.jar на новите платформи). Без Gradle и без Android Studio.

Сглобяване: aapt2 compile + link (манифест и ресурси; подредбата се взема от keyboard/android/anysoftkeyboard/),
javac + d8 (приемникът, по който AnySoftKeyboard открива пакета), zipalign, apksigner.
Ключът за подписване е самоподписан, извън хранилището: ~/.config/bulgar-latin/apk-signing.jks (създава се при
първото сглобяване с keytool; паролата е в apk-signing.pass до него). Същият ключ трябва да подписва и следващите
версии, иначе Android отказва надграждане. Версията се чете от package.json: versionName = версията,
versionCode = major*10000 + minor*100 + patch.
"""
import glob, json, os, re, secrets, shutil, subprocess, sys, tempfile, zipfile

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PKG = os.path.join(ROOT, "packaging", "apk")
REL = os.path.join(ROOT, "release")
VERSION = json.load(open(os.path.join(ROOT, "package.json"), encoding="utf-8"))["version"]
MAJ, MIN, PAT = (int(x) for x in VERSION.split("."))
VERSION_CODE = MAJ * 10000 + MIN * 100 + PAT
LAYOUT = os.path.join(ROOT, "keyboard", "android", "anysoftkeyboard", "bulgar_latin_bgph.xml")
OUT = os.path.join(REL, f"BulgarLatin-AnySoftKeyboard-{VERSION}.apk")
KEYDIR = os.path.join(os.path.expanduser("~"), ".config", "bulgar-latin")
KEYSTORE = os.path.join(KEYDIR, "apk-signing.jks")
KEYPASS = os.path.join(KEYDIR, "apk-signing.pass")
ALIAS = "bulgar-latin"


def die(msg):
    print("грешка:", msg, file=sys.stderr)
    sys.exit(1)


def need(tool):
    if shutil.which(tool) is None:
        die(f"липсва програмата {tool}")


def run(cmd, **kw):
    # паролите не се печатат
    shown = [os.path.basename(c) if i == 0 else ("pass:***" if c.startswith("pass:") else c) for i, c in enumerate(cmd)]
    for i, c in enumerate(shown):
        if c in ("-storepass", "-keypass") and i + 1 < len(shown):
            shown[i + 1] = "***"
    print("+", " ".join(shown))
    r = subprocess.run(cmd, text=True, capture_output=True, **kw)
    if r.returncode != 0:
        die(f"{cmd[0]} излезе с {r.returncode}\n{r.stdout}\n{r.stderr}")
    return r.stdout


def sdk():
    cands = [os.environ.get("ANDROID_SDK_ROOT"), os.environ.get("ANDROID_HOME")]
    cands += glob.glob("/mnt/c/Users/*/AppData/Local/Android/Sdk")
    for c in cands:
        if c and os.path.isdir(os.path.join(c, "platforms")):
            platforms = sorted(glob.glob(os.path.join(c, "platforms", "android-*")), key=lambda p: int(re.sub(r"\D", "", p[-3:]) or 0))
            tools = sorted(glob.glob(os.path.join(c, "build-tools", "*", "lib", "d8.jar")))
            if platforms and tools:
                return os.path.join(platforms[-1], "android.jar"), tools[-1]
    die("не е намерен Android SDK с platforms/android-*/android.jar и build-tools/*/lib/d8.jar (задай ANDROID_SDK_ROOT)")


# В WSL aapt2 от Debian (2.19) не чете android.jar на новите платформи (android-36); тогава се ползва aapt2.exe
# от build-tools на SDK през interop, с пътища на Windows (wslpath -w). Временната папка трябва да е на /mnt/c.
AAPT2 = ["aapt2"]
WIN = False
TMPBASE = ""


def W(path):
    """Път за aapt2: на Windows при aapt2.exe, иначе непроменен."""
    return subprocess.run(["wslpath", "-w", path], text=True, capture_output=True).stdout.strip() if WIN else path


def pick_aapt2(d8_jar):
    global AAPT2, WIN
    exe = os.path.join(os.path.dirname(os.path.dirname(d8_jar)), "aapt2.exe")
    if d8_jar.startswith("/mnt/") and os.path.exists(exe) and shutil.which("wslpath"):
        global TMPBASE
        AAPT2, WIN = [exe], True
        TMPBASE = d8_jar.split("/AppData/")[0] + "/AppData/Local/Temp"
    else:
        need("aapt2")


def tmpdir():
    if WIN:
        base = TMPBASE if os.path.isdir(TMPBASE) else None   # папката Temp на същия потребител на Windows
        return tempfile.mkdtemp(prefix="bulgar-latin-apk-", dir=base)
    return tempfile.mkdtemp(prefix="bulgar-latin-apk-")


def keystore():
    if os.path.exists(KEYSTORE) and os.path.exists(KEYPASS):
        return open(KEYPASS, encoding="utf-8").read().strip()
    os.makedirs(KEYDIR, exist_ok=True)
    pw = secrets.token_urlsafe(24)
    run(["keytool", "-genkeypair", "-keystore", KEYSTORE, "-storepass", pw, "-keypass", pw, "-alias", ALIAS,
         "-keyalg", "RSA", "-keysize", "2048", "-validity", "10000", "-dname", "CN=Bulgar Latin, O=HarkTu"])
    with open(KEYPASS, "w", encoding="utf-8") as fh:
        fh.write(pw + "\n")
    os.chmod(KEYPASS, 0o600)
    os.chmod(KEYSTORE, 0o600)
    print(f"създаден е нов ключ за подписване: {KEYSTORE} (пази го; следващите версии се подписват със същия)")
    return pw


def main():
    for t in ("zipalign", "apksigner", "javac", "java", "keytool"):
        need(t)
    android_jar, d8_jar = sdk()
    pick_aapt2(d8_jar)
    if not os.path.exists(LAYOUT):
        die(f"липсва {LAYOUT}")
    os.makedirs(REL, exist_ok=True)
    tmp = tmpdir()
    try:
        # ресурси: копие на res/ от packaging/apk + подредбата от keyboard/android/anysoftkeyboard/
        res = os.path.join(tmp, "res")
        shutil.copytree(os.path.join(PKG, "res"), res)
        os.makedirs(os.path.join(res, "xml"), exist_ok=True)
        with open(os.path.join(res, "xml", "bulgar_latin_bgph.xml"), "wb") as fh:
            fh.write(open(LAYOUT, "rb").read().replace(b"\r\n", b"\n"))
        for p in glob.glob(os.path.join(res, "**", "*.xml"), recursive=True):
            data = open(p, "rb").read().replace(b"\r\n", b"\n")
            open(p, "wb").write(data)
        manifest = os.path.join(tmp, "AndroidManifest.xml")
        with open(manifest, "w", encoding="utf-8", newline="\n") as fh:
            fh.write(open(os.path.join(PKG, "AndroidManifest.xml"), encoding="utf-8").read()
                     .replace("__VERSION_CODE__", str(VERSION_CODE)).replace("__VERSION_NAME__", VERSION))
        compiled = os.path.join(tmp, "res.zip")
        run(AAPT2 + ["compile", "--dir", W(res), "-o", W(compiled)])
        unsigned = os.path.join(tmp, "unsigned.apk")
        run(AAPT2 + ["link", "-I", W(android_jar), "--manifest", W(manifest), "-o", W(unsigned),
             "--min-sdk-version", "21", "--target-sdk-version", "35", W(compiled)])

        # код: приемникът
        classes = os.path.join(tmp, "classes")
        os.makedirs(classes)
        srcs = glob.glob(os.path.join(PKG, "src", "**", "*.java"), recursive=True)
        run(["javac", "--release", "11", "-cp", android_jar, "-d", classes] + srcs)
        dexdir = os.path.join(tmp, "dex")
        os.makedirs(dexdir)
        run(["java", "-cp", d8_jar, "com.android.tools.r8.D8", "--release", "--min-api", "21", "--lib", android_jar,
             "--output", dexdir] + glob.glob(os.path.join(classes, "**", "*.class"), recursive=True))
        with zipfile.ZipFile(unsigned, "a", zipfile.ZIP_DEFLATED) as z:
            z.write(os.path.join(dexdir, "classes.dex"), "classes.dex")

        aligned = os.path.join(tmp, "aligned.apk")
        run(["zipalign", "-f", "-p", "4", unsigned, aligned])
        pw = keystore()
        run(["apksigner", "sign", "--ks", KEYSTORE, "--ks-key-alias", ALIAS, "--ks-pass", "pass:" + pw,
             "--key-pass", "pass:" + pw, "--min-sdk-version", "21", "--v4-signing-enabled", "false", "--out", OUT, aligned])

        # проверка
        print(run(["apksigner", "verify", "--print-certs", "-v", OUT]).strip().splitlines()[0])
        badging = run(AAPT2 + ["dump", "badging", W(OUT)])
        pkg = re.search(r"package: name='([^']+)' versionCode='(\d+)' versionName='([^']+)'", badging)
        if not pkg or pkg.group(1) != "com.anysoftkeyboard.languagepack.bulgarlatin" or pkg.group(3) != VERSION:
            die("badging: неочакван пакет или версия\n" + badging[:500])
        names = zipfile.ZipFile(OUT).namelist()
        for needle in ("classes.dex", "res/xml/bulgar_latin_bgph.xml", "res/xml/bulgarlatin_keyboards.xml", "resources.arsc",
                       "META-INF/", "res/mipmap-xxxhdpi"):
            if not any(n.startswith(needle) or n == needle for n in names):
                die(f"в APK липсва {needle}")
        tree = run(AAPT2 + ["dump", "xmltree", "--file", "AndroidManifest.xml", W(OUT)])
        if "com.menny.android.anysoftkeyboard.KEYBOARD" not in tree or "com.menny.android.anysoftkeyboard.keyboards" not in tree:
            die("манифестът не обявява приемника за AnySoftKeyboard")
        table = run(AAPT2 + ["dump", "resources", W(OUT)])
        for needle in ("xml/bulgarlatin_keyboards", "xml/bulgar_latin_bgph", "string/bulgarlatin_keyboard", "integer/key_normal_height",
                       "drawable/ic_status_bulgarlatin", "mipmap/ic_launcher"):
            if needle not in table:
                die(f"в таблицата на ресурсите липсва {needle}")
    finally:
        shutil.rmtree(tmp, ignore_errors=True)
    print(f"{os.path.basename(OUT)}: {os.path.getsize(OUT)} байта; пакет {pkg.group(1)} {pkg.group(3)} ({pkg.group(2)})")


if __name__ == "__main__":
    main()
