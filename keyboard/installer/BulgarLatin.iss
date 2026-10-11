; Bulgar Latin: шрифтове + клавиатурна подредба за Windows + правописен речник, единен инсталационен файл (Inno Setup 6).
; Компилиране: "C:\...\Inno Setup 6\ISCC.exe" keyboard\installer\BulgarLatin.iss
; Резултат: release\BulgarLatin-Setup-<версия>.exe (неподписан)

#define AppName "Bulgar Latin"
#define AppVersion "0.3.2"
#define KbdProductCode "{{A2FD4C9F-23E2-416A-876C-371B9EC240DF}"
; Продуктов код на MSI пакета на версия 0.1 (стара подредба с буквата ş): при надграждане се премахва първо.
#define OldKbdProductCode "{{9F53282A-A775-4CAD-A66B-BE57FB5869B9}"

[Setup]
AppId={{B7C3D1E0-5A2F-4C7E-9B1D-2F0E6A8C4D11}
AppName={#AppName}
AppVersion={#AppVersion}
AppPublisher=Bulgar Latin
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
UninstallDisplayName={#AppName} ({cm:Components})
UninstallDisplayIcon={sys}\BLBGPH.dll
LicenseFile=..\..\fonts\LICENSE-DejaVu.txt

[Languages]
Name: "bg"; MessagesFile: "compiler:Languages\Bulgarian.isl"
Name: "en"; MessagesFile: "compiler:Default.isl"

[Messages]
bg.FinishedLabel=Инсталацията завърши. Инсталирани са 12 шрифта Bulgar Latin и клавиатурната подредба „Bulgar Latin - BG Phonetic“ е добавена към българския език. Правописният речник е копиран в C:\ProgramData\BulgarLatin\hunspell; указанията са във файла README.txt там.%n%nЗа да се покаже името на подредбата в Настройки, излезте от профила си и влезте отново; след това я изберете с Win+интервал.
en.FinishedLabel=Setup is complete. The 12 Bulgar Latin fonts are installed and the "Bulgar Latin - BG Phonetic" keyboard layout has been added under Bulgarian. The spell-checking dictionary was copied to C:\ProgramData\BulgarLatin\hunspell; see README.txt there for how to enable it.%n%nSign out and back in so the layout shows its name in Settings; then pick it with Win+Space.

[CustomMessages]
bg.Components=шрифтове, клавиатура и речник
en.Components=fonts, keyboard and dictionary
bg.RemoveOld=Премахване на старата клавиатурна подредба...
en.RemoveOld=Removing the old keyboard layout...
bg.InstallKbd64=Инсталиране на клавиатурната подредба (64 бита)...
en.InstallKbd64=Installing the keyboard layout (64-bit)...
bg.InstallKbd32=Инсталиране на клавиатурната подредба (32 бита)...
en.InstallKbd32=Installing the keyboard layout (32-bit)...

[Files]
; Шрифтове (за цялата система). При премахване се оставят: шрифт в употреба не може да се изтрие, правило на Inno.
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
; Клавиатурен пакет на MSKLC: MSI файловете четат DLL файловете от папките по архитектура до тях, структурата се запазва.
Source: "..\dist\bulgar-latin-bgph\*"; DestDir: "{app}\keyboard"; Excludes: "README.md,README.lat.md,SHA256SUMS.txt"; Flags: recursesubdirs ignoreversion
; Правописен речник (Hunspell, GPL v2). Само се копират файлове; не се променят настройките на никоя програма.
; Имената на файловете се изписват с езиковия етикет (bg-Latn), който очакват браузърите на основата на Firefox.
Source: "..\..\data\bg_Latn\hunspell\bg_Latn.dic"; DestDir: "{commonappdata}\BulgarLatin\hunspell"; DestName: "bg-Latn.dic"; Flags: ignoreversion
Source: "..\..\data\bg_Latn\hunspell\bg_Latn.aff"; DestDir: "{commonappdata}\BulgarLatin\hunspell"; DestName: "bg-Latn.aff"; Flags: ignoreversion
Source: "..\..\data\bg_Latn\COPYING";               DestDir: "{commonappdata}\BulgarLatin\hunspell"; Flags: ignoreversion
Source: "dictionary-README.txt";                                DestDir: "{commonappdata}\BulgarLatin\hunspell"; DestName: "README.txt"; Flags: ignoreversion

[Run]
Filename: "msiexec.exe"; Parameters: "/x {#OldKbdProductCode} /qn /norestart"; StatusMsg: "{cm:RemoveOld}"; Flags: waituntilterminated
Filename: "msiexec.exe"; Parameters: "/i ""{app}\keyboard\BLBGPH_amd64.msi"" /qn /norestart"; StatusMsg: "{cm:InstallKbd64}"; Flags: waituntilterminated; Check: Is64BitInstallMode
Filename: "msiexec.exe"; Parameters: "/i ""{app}\keyboard\BLBGPH_i386.msi"" /qn /norestart";  StatusMsg: "{cm:InstallKbd32}"; Flags: waituntilterminated; Check: not Is64BitInstallMode

[UninstallRun]
Filename: "msiexec.exe"; Parameters: "/x {#KbdProductCode} /qn /norestart"; Flags: waituntilterminated; RunOnceId: "BLBGPHUninstall"
