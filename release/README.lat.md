<!-- Генерирано копие на латиница (Bulgar Latin) от README.md; не редактирай на ръка: npm run build:lat -->

# Versii na Bulgar Latin

Izdanijata sa publikuvani i na https://github.com/HarkTu/bulgar-latin/releases.

| Fajl | Versija | Sydyržanie |
|---|---|---|
| `BulgarLatin-Setup-0.3.4.exe` | 0.3.4 (2026-10-12) | **Aktualna.** Sprämo 0.3.3: šriftovete sa versija 1.1 – hačekyt na `ď` veče se pobira vyv visočinata na šrifta i ne se podräzva v programi, koito režat po reda; pri nadgraždane instaliranite šriftove se podmenät (predi ostavaha starite). Pravopisnijat rečnik sledva praviloto za složnite dumi (`samoizjava`, `samoobjavä`, `poluizjam`; D-062). 12 šrifta + klaviaturna podredba za Windows (64 i 32 bita) + pravopisen rečnik (Hunspell; kopira se v `C:\ProgramData\BulgarLatin\hunspell\`, za upotrebata vž. `README.txt` tam). Azbukata e s 30 bukvi; я/ю spored pozicijata sa `ja`/`ju` i `ä`/`ü`. |

Instalirane: startirajte fajla i dajte administratorsko potvyrždenie. Tyj kato paketyt ne e podpisan, SmartScreen
može da pokaže „Windows zaštiti vašija kompütyr“: „Poveče informacija → Izpylni vypreki tova“. Za celostta sravnete
sys `SHA256SUMS.txt`. Sled instaliraneto **izlezte ot profila si i vlezte otnovo**; klaviaturnata podredba se pokazva s imeto si v Nastrojki → Ezik → Bylgarski →
Klaviaturi i se izbira s Win+interval. Ako e instalirana vyrhu stara versija, novoto povedenie na klavišite
syšto se aktivira edva sled povtorno vlizane v profila.

Fajlovete na rečnika se razprostranävat s GNU GPL v2 (`COPYING` do instaliranija rečnik v `C:\ProgramData\BulgarLatin\hunspell\`; v hranilišteto: `data/bg_Latn/COPYING`); instaliraneto ne promenä nastrojkite na nikoja programa.

Premahvane: „Programi i komponenti“ → „Bulgar Latin (šriftove, klaviatura i rečnik)“ (pri anglijski interfejs na Windows: „Bulgar Latin (fonts, keyboard and dictionary)“). Klaviaturnata podredba i fajlovete na rečnika se premahvat;
šriftovete se ostavät na mästo po pravilo na Windows (šrift v upotreba ne može da se iztrie), pri želanie
se premahvat ot Nastrojki → Šriftove.

Izhoden fajl: `keyboard/installer/BulgarLatin.iss` (Inno Setup 6). Za povtorno generirane:

```
ISCC.exe keyboard\installer\BulgarLatin.iss
```
