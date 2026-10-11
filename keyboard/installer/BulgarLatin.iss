; Bulgar Latin: fontlar + Windows klavye düzeni + yazım denetimi sözlüğü, tek kurulum dosyası (Inno Setup 6).
; Derleme: "C:\...\Inno Setup 6\ISCC.exe" keyboard\installer\BulgarLatin.iss
; Çıktı: release\BulgarLatin-Setup-<sürüm>.exe (imzasız)

#define AppName "Bulgar Latin"
#define AppVersion "0.3"
#define KbdProductCode "{{A2FD4C9F-23E2-416A-876C-371B9EC240DF}"
; 0.1 sürümünün (ş harfli eski düzen) MSI ürün kodu: yükseltmede önce kaldırılır.
#define OldKbdProductCode "{{9F53282A-A775-4CAD-A66B-BE57FB5869B9}"

[Setup]
AppId={{B7C3D1E0-5A2F-4C7E-9B1D-2F0E6A8C4D11}
AppName={#AppName}
AppVersion={#AppVersion}
AppPublisher=Bulgar Latin
AppPublisherURL=https://github.com/HarkTu/bulgar-latin-font
DefaultDirName={autopf}\Bulgar Latin
DisableProgramGroupPage=yes
DisableDirPage=yes
PrivilegesRequired=admin
ArchitecturesInstallIn64BitMode=x64compatible
OutputDir=..\..\release
OutputBaseFilename=BulgarLatin-Setup-{#AppVersion}
Compression=lzma2
SolidCompression=yes
WizardStyle=modern
UninstallDisplayName={#AppName} (fontlar, klavye ve sözlük)
UninstallDisplayIcon={sys}\BLBGPH.dll
LicenseFile=..\..\fonts\LICENSE-DejaVu.txt

[Languages]
Name: "tr"; MessagesFile: "compiler:Languages\Turkish.isl"
Name: "bg"; MessagesFile: "compiler:Languages\Bulgarian.isl"
Name: "en"; MessagesFile: "compiler:Default.isl"

[Messages]
tr.FinishedLabel=Kurulum tamamlandı. 12 Bulgar Latin fontu kuruldu ve "Bulgar Latin - BG Phonetic" klavye düzeni (30 harf) Bulgarca dilinin altına eklendi. Yazım denetimi sözlüğü C:\ProgramData\BulgarLatin\hunspell klasörüne kopyalandı; nasıl kullanılacağı oradaki OKU.txt dosyasında yazıyor.%n%nKlavye düzeninin Ayarlar'da adıyla görünmesi için oturumu kapatıp yeniden açın; sonra Win+Boşluk ile seçebilirsiniz.
bg.FinishedLabel=Инсталацията завърши. Инсталирани са 12 шрифта Bulgar Latin и клавиатурната подредба „Bulgar Latin - BG Phonetic“ е добавена към българския език. Правописният речник е копиран в C:\ProgramData\BulgarLatin\hunspell; указанията са във файла OKU.txt там.%n%nЗа да се покаже името ѝ в Настройки, излезте от профила си и влезте отново; след това я изберете с Win+Space.
en.FinishedLabel=Setup is complete. The 12 Bulgar Latin fonts are installed and the "Bulgar Latin - BG Phonetic" keyboard layout has been added under Bulgarian. The spell-checking dictionary was copied to C:\ProgramData\BulgarLatin\hunspell; see OKU.txt there for how to enable it.%n%nSign out and back in so the layout shows its name in Settings; then pick it with Win+Space.

[Files]
; Fontlar (sistem geneli). Kaldırırken bırakılır: kullanımdaki font silinemez, Inno kuralı.
Source: "..\..\fonts\BulgarLatin-Regular.ttf";          DestDir: "{autofonts}"; FontInstall: "Bulgar Latin";                    Flags: onlyifdoesntexist uninsneveruninstall
Source: "..\..\fonts\BulgarLatin-Bold.ttf";             DestDir: "{autofonts}"; FontInstall: "Bulgar Latin Bold";               Flags: onlyifdoesntexist uninsneveruninstall
Source: "..\..\fonts\BulgarLatin-Oblique.ttf";          DestDir: "{autofonts}"; FontInstall: "Bulgar Latin Oblique";            Flags: onlyifdoesntexist uninsneveruninstall
Source: "..\..\fonts\BulgarLatin-BoldOblique.ttf";      DestDir: "{autofonts}"; FontInstall: "Bulgar Latin Bold Oblique";       Flags: onlyifdoesntexist uninsneveruninstall
Source: "..\..\fonts\BulgarLatinSerif-Regular.ttf";     DestDir: "{autofonts}"; FontInstall: "Bulgar Latin Serif";              Flags: onlyifdoesntexist uninsneveruninstall
Source: "..\..\fonts\BulgarLatinSerif-Bold.ttf";        DestDir: "{autofonts}"; FontInstall: "Bulgar Latin Serif Bold";         Flags: onlyifdoesntexist uninsneveruninstall
Source: "..\..\fonts\BulgarLatinSerif-Italic.ttf";      DestDir: "{autofonts}"; FontInstall: "Bulgar Latin Serif Italic";       Flags: onlyifdoesntexist uninsneveruninstall
Source: "..\..\fonts\BulgarLatinSerif-BoldItalic.ttf";  DestDir: "{autofonts}"; FontInstall: "Bulgar Latin Serif Bold Italic";  Flags: onlyifdoesntexist uninsneveruninstall
Source: "..\..\fonts\BulgarLatinMono-Regular.ttf";      DestDir: "{autofonts}"; FontInstall: "Bulgar Latin Mono";               Flags: onlyifdoesntexist uninsneveruninstall
Source: "..\..\fonts\BulgarLatinMono-Bold.ttf";         DestDir: "{autofonts}"; FontInstall: "Bulgar Latin Mono Bold";          Flags: onlyifdoesntexist uninsneveruninstall
Source: "..\..\fonts\BulgarLatinMono-Oblique.ttf";      DestDir: "{autofonts}"; FontInstall: "Bulgar Latin Mono Oblique";       Flags: onlyifdoesntexist uninsneveruninstall
Source: "..\..\fonts\BulgarLatinMono-BoldOblique.ttf";  DestDir: "{autofonts}"; FontInstall: "Bulgar Latin Mono Bold Oblique";  Flags: onlyifdoesntexist uninsneveruninstall
Source: "..\..\fonts\LICENSE-DejaVu.txt";               DestDir: "{app}";       Flags: ignoreversion
; MSKLC klavye paketi: MSI'ler DLL'leri yanlarındaki mimari klasörlerinden okur, yapı korunur.
Source: "..\dist\bulgar-latin-bgph\*"; DestDir: "{app}\keyboard"; Excludes: "README.md,SHA256SUMS.txt"; Flags: recursesubdirs ignoreversion
; Yazım denetimi sözlüğü (Hunspell, GPL v2). Yalnız dosyalar kopyalanır; hiçbir programın ayarı değiştirilmez.
; Dosya adları Firefox tabanlı tarayıcıların beklediği dil etiketiyle (bg-Latn) yazılır.
Source: "..\..\data\bg_Latn\hunspell\bg_Latn.dic"; DestDir: "{commonappdata}\BulgarLatin\hunspell"; DestName: "bg-Latn.dic"; Flags: ignoreversion
Source: "..\..\data\bg_Latn\hunspell\bg_Latn.aff"; DestDir: "{commonappdata}\BulgarLatin\hunspell"; DestName: "bg-Latn.aff"; Flags: ignoreversion
Source: "..\..\data\bg_Latn\COPYING";               DestDir: "{commonappdata}\BulgarLatin\hunspell"; Flags: ignoreversion
Source: "sozluk-OKU.txt";                                DestDir: "{commonappdata}\BulgarLatin\hunspell"; DestName: "OKU.txt"; Flags: ignoreversion

[Run]
Filename: "msiexec.exe"; Parameters: "/x {#OldKbdProductCode} /qn /norestart"; StatusMsg: "Eski klavye düzeni kaldırılıyor..."; Flags: waituntilterminated
Filename: "msiexec.exe"; Parameters: "/i ""{app}\keyboard\BLBGPH_amd64.msi"" /qn /norestart"; StatusMsg: "Klavye düzeni kuruluyor (64 bit)..."; Flags: waituntilterminated; Check: Is64BitInstallMode
Filename: "msiexec.exe"; Parameters: "/i ""{app}\keyboard\BLBGPH_i386.msi"" /qn /norestart";  StatusMsg: "Klavye düzeni kuruluyor (32 bit)..."; Flags: waituntilterminated; Check: not Is64BitInstallMode

[UninstallRun]
Filename: "msiexec.exe"; Parameters: "/x {#KbdProductCode} /qn /norestart"; Flags: waituntilterminated; RunOnceId: "BLBGPHUninstall"
