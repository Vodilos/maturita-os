window.QUIZ = window.QUIZ || [];

/* ===================== 11 ===================== */
window.QUIZ.push({
  qid: 11,
  items: [
    {
      id: "11-01",
      typ: "abcd",
      otazka: "Která klávesová zkratka otevře přímo `Správce úloh` (`taskmgr.exe`) bez mezikroku přes bezpečnostní obrazovku?",
      moznosti: [
        "`Ctrl+Shift+Esc`",
        "`Ctrl+Alt+Del`",
        "`Win+Shift+S`",
        "`Ctrl+Win+Q`"
      ],
      spravne: 0,
      vysvetleni: "Zkratka `Ctrl+Shift+Esc` spouští `Správce úloh` okamžitě. `Ctrl+Alt+Del` zobrazí bezpečnostní obrazovku a `Ctrl+Win+Q` otevírá `Rychlého pomocníka`.",
      blok: 1
    },
    {
      id: "11-02",
      typ: "abcd",
      otazka: "K čemu slouží `Režim efektivity` (`Efficiency mode`) označený ikonou zeleného listu na kartě `Procesy` ve `Správci úloh`?",
      moznosti: [
        "Zvyšuje prioritu procesu na `Reálný čas` pro maximální výkon",
        "Snižuje prioritu procesu na nízkou a aplikuje profil `EcoQoS` pro úsporu energie a ztišení chlazení",
        "Vytvoří živý výpis paměti jádra bez vyvolání `BSOD`",
        "Spustí aplikaci v izolovaném `Nouzovém režimu` bez síťových ovladačů"
      ],
      spravne: 1,
      vysvetleni: "`Režim efektivity` snižuje prioritu vybraného procesu a nasazuje profil `EcoQoS` (typicky u karet prohlížeče). Nelze jej použít u kritických systémových procesů jádra.",
      blok: 1
    },
    {
      id: "11-03",
      typ: "abcd",
      otazka: "Co v nástroji `Sledování prostředků` (`resmon.exe`) na kartě `Paměť` označuje kategorie `Pohotovostní` (`Standby`)?",
      moznosti: [
        "Paměť trvale vyhrazenou pro `BIOS` a integrovanou grafiku",
        "Data čekající na zápis na disk před uvolněním stránky",
        "Nacachovaná data v `RAM` připravená k okamžitému uvolnění podle potřeby",
        "Virtuální paměť uloženou výhradně v souboru `pagefile.sys`"
      ],
      spravne: 2,
      vysvetleni: "Kategorie `Pohotovostní` (`Standby`) drží nacachovaná data pro rychlé znovunačtení, ale při potřebě jiného procesu se okamžitě uvolní. Trvalou rezervaci pro hardware ukazuje `Hardwarově rezervováno`.",
      blok: 2
    },
    {
      id: "11-04",
      typ: "abcd",
      otazka: "Který příkaz spustí v `Sledování výkonu` 60sekundovou komplexní diagnostiku hardwaru, ovladačů a konfigurace OS?",
      moznosti: [
        "`perfmon /rel`",
        "`perfmon /res`",
        "`resmon /baseline`",
        "`perfmon /report`"
      ],
      spravne: 3,
      vysvetleni: "Příkaz `perfmon /report` vygeneruje po 60 sekundách souhrnnou zprávu o stavu systému. `perfmon /rel` otevírá `Sledování spolehlivosti` a `perfmon /res` spouští `resmon.exe`.",
      blok: 2
    },
    {
      id: "11-05",
      typ: "abcd",
      otazka: "Jaká je doba platnosti jednorázového šestimístného bezpečnostního kódu v aplikaci `Rychlý pomocník` (`Quick Assist`)?",
      moznosti: [
        "10 minut",
        "30 minut",
        "60 minut",
        "24 hodin"
      ],
      spravne: 0,
      vysvetleni: "Bezpečnostní kód vygenerovaný přihlášeným podporujícím technikem platí `10 minut`. Po jeho vypršení je nutné vygenerovat nový kód.",
      blok: 3
    },
    {
      id: "11-06",
      typ: "abcd",
      otazka: "Jaký výstupní soubor vytváří `Záznam postupu při potížích` (`psr.exe`) a jaký je jeho výchozí limit počtu snímků?",
      moznosti: [
        "Video `.mp4` s limitem 60 sekund",
        "Archiv `.zip` se souborem `.mht` a výchozím limitem `25` snímků",
        "Textový protokol `.txt` s limitem 100 řádků",
        "Statický snímek `.png` bez omezení počtu kroků"
      ],
      spravne: 1,
      vysvetleni: "`psr.exe` ukládá archiv `.zip` obsahující jeden soubor `.mht` spojující HTML report a snímky obrazovky. Výchozí limit je posledních `25` snímků (v nastavení lze zvýšit až na `100`).",
      blok: 4
    },
    {
      id: "11-07",
      typ: "abcd",
      otazka: "Která volba v nabídce `Nastavení spouštění` (`Startup Settings`) zakáže automatické restartování po selhání (`BSOD`), aby šlo přečíst chybový kód?",
      moznosti: [
        "Klávesa `4` / `F4`",
        "Klávesa `5` / `F5`",
        "Klávesa `7` / `F7`",
        "Klávesa `9` / `F9`"
      ],
      spravne: 3,
      vysvetleni: "Volba `9/F9` zakáže automatický restart po pádu systému (`BSOD`). Klávesy `F4` a `F5` spouštějí varianty `Nouzového režimu` a `F7` vypíná vynucení podpisu ovladačů.",
      blok: 5
    },
    {
      id: "11-08",
      typ: "abcd",
      otazka: "Který příkaz okamžitě restartuje běžící Windows 11 přímo do opravného prostředí `Windows RE`?",
      moznosti: [
        "`bcdedit /set {current} safeboot minimal`",
        "`reagentc /info`",
        "`shutdown /r /o /t 0`",
        "`msconfig /bootre`"
      ],
      spravne: 2,
      vysvetleni: "Přepínač `/o` u příkazu `shutdown /r /o /t 0` vynutí restart přímo do nabídky upřesněného spuštění `WinRE`. Příkaz `reagentc /info` pouze ověřuje stav `WinRE`.",
      blok: 5
    },
    {
      id: "11-09",
      typ: "pn",
      otazka: "`Režim efektivity` (`Efficiency mode`) ve `Správci úloh` nelze aktivovat pro kritické systémové procesy jádra.",
      spravne: true,
      vysvetleni: "U kritických procesů jádra je tato volba z důvodu stability systému zablokována. Používá se především u běžných aplikací a karet prohlížečů.",
      blok: 1
    },
    {
      id: "11-10",
      typ: "pn",
      otazka: "V `Rychlém pomocníkovi` (`Quick Assist`) se musí účtem Microsoft nebo `Microsoft Entra ID` přihlásit jak poskytovatel podpory, tak i příjemce pomoci.",
      spravne: false,
      vysvetleni: "Přihlásit se musí pouze osoba poskytující podporu (`Pomoci někomu`). Příjemce pomoci (`Získat pomoc`) žádný účet nepotřebuje a zadává jen šestimístný kód.",
      blok: 3
    },
    {
      id: "11-11",
      typ: "pn",
      otazka: "Pokud je `psr.exe` spuštěno pod běžným uživatelským oprávněním, nezachytí z bezpečnostních důvodů akce v oknech spuštěných jako správce ani výzvy `UAC`.",
      spravne: true,
      vysvetleni: "Pro záznam správcovských nástrojů je nutné `psr.exe` spustit přes `Spustit jako správce`. Běžné spuštění navíc neukládá text psaný do heslových polí.",
      blok: 4
    },
    {
      id: "11-12",
      typ: "karta",
      otazka: "Jak v `resmon.exe` (karta `Procesor`) najdete proces zamykající soubor na disku a jak analyzujete zamrzlou aplikaci?",
      odpoved: "Pole `Přidružené popisovače` odhalí `PID` procesu držícího soubor; pro zamrzlou aplikaci slouží v kontextovém menu `Analyzovat řetěz čekání`.",
      blok: 2
    },
    {
      id: "11-13",
      typ: "karta",
      otazka: "Co se stane v `Rychlém pomocníkovi` při zobrazení výzvy `UAC` na straně příjemce a jaký síťový port aplikace využívá?",
      odpoved: "Obrazovka pomáhajícího na zabezpečené ploše (`Secure Desktop`) zčerná a ovládání se zablokuje (výzvu musí potvrdit příjemce lokálně); přenos běží přes `HTTPS (TCP 443)`.",
      blok: 3
    },
    {
      id: "11-14",
      typ: "karta",
      otazka: "Jaký obraz tvoří `Windows RE`, kde leží a co si vyžádá před spuštěním příkazového řádku na šifrovaném disku?",
      odpoved: "Obraz `winre.wim` uložený v oddílu obnovení (`Recovery partition`); při šifrování `BitLocker` vyžádá 48místný obnovovací klíč.",
      blok: 5
    }
  ]
});

/* ===================== 12 ===================== */
window.QUIZ.push({
  qid: 12,
  items: [
    {
      id: "12-01",
      typ: "abcd",
      otazka: "Co se stalo s vestavěným editorem formátovaného textu `WordPad` počínaje verzí `Windows 11 24H2`?",
      moznosti: [
        "Byl ze systému natrvalo odstraněn",
        "Byl přejmenován na `Poznámkový blok Pro` s podporou `.docx`",
        "Zůstal dostupný výhradně v edicích `Enterprise` a `Education`",
        "Byl integrován přímo do aplikace `Microsoft Edge`"
      ],
      spravne: 0,
      vysvetleni: "Od verze `Windows 11 24H2` byl `WordPad` natrvalo odstraněn. Pro formátované dokumenty (`.rtf`, `.docx`) slouží `Microsoft Word`, webový `Office pro web` nebo `LibreOffice Writer`.",
      blok: 1
    },
    {
      id: "12-02",
      typ: "abcd",
      otazka: "Kolik položek uchovává `Historie schránky` (`Win+V`) ve Windows 11?",
      moznosti: [
        "Až `10` položek",
        "Až `25` textů a obrázků",
        "Až `50` textových řetězců bez obrázků",
        "Neomezený počet položek za posledních 24 hodin"
      ],
      spravne: 1,
      vysvetleni: "`Historie schránky` vyvolaná zkratkou `Win+V` uchovává až `25` textových a obrazových položek. Umožňuje je připnout i synchronizovat přes cloud.",
      blok: 1
    },
    {
      id: "12-03",
      typ: "abcd",
      otazka: "Které dvě platformy nebo služby Microsoft oficiálně ukončil v březnu a květnu 2025?",
      moznosti: [
        "`Nový Outlook` a `OneDrive`",
        "`Microsoft Teams` a `Propojení s telefonem`",
        "`Windows Subsystem for Android` (`WSA`) a `Skype`",
        "`Microsoft Edge` a `SmartScreen`"
      ],
      spravne: 2,
      vysvetleni: "Podpora `WSA` (Android aplikace přes `Amazon Appstore`) skončila v březnu 2025 a tradiční `Skype` byl ukončen v květnu 2025 s přechodem na `Teams Free`.",
      blok: 2
    },
    {
      id: "12-04",
      typ: "abcd",
      otazka: "Jaký formát mají definice knihoven v `%AppData%\\Microsoft\\Windows\\Libraries` a co se stane se soubory při smazání celé knihovny?",
      moznosti: [
        "Zástupci `.lnk`; smazání knihovny přesune všechny soubory do Koše",
        "Databáze `.db`; smazání knihovny trvale vymaže cílové složky",
        "Skripty `.cmd`; knihovny nelze smazat bez práv `SYSTEM`",
        "XML soubory `.library-ms`; smazání samotné knihovny ponechá data v původních složkách nedotčena"
      ],
      spravne: 3,
      vysvetleni: "Knihovna je pouze virtuální pohled uložený jako XML soubor `.library-ms`. Její odstranění smaže jen tento pohled, nikoli data v připojených složkách.",
      blok: 3
    },
    {
      id: "12-05",
      typ: "abcd",
      otazka: "Jaké jsou hlavní limity partiční tabulky `MBR` oproti `GPT` (při 512B sektorech)?",
      moznosti: [
        "`MBR` končí u `2 TB` a dovoluje max. `4` primární oddíly; `GPT` využívá 64bitové `LBA` a ve Windows podporuje standardně až `128` primárních oddílů",
        "`MBR` podporuje až `128` oddílů do `64 TB`; `GPT` dovoluje max. `4` oddíly do `2 TB`",
        "`MBR` vyžaduje `UEFI` a `Secure Boot`; `GPT` funguje jen v `Legacy BIOS`",
        "`MBR` podporuje jen `FAT32`; `GPT` umožňuje výhradně souborový systém `ReFS`"
      ],
      spravne: 0,
      vysvetleni: "`MBR` používá 32bitové adresování `LBA` (limit `2 TB`, až 4 primární oddíly), zatímco `GPT` pro `UEFI` využívá 64bitové `LBA` a ve Windows podporuje až `128` primárních oddílů.",
      blok: 4
    },
    {
      id: "12-06",
      typ: "abcd",
      otazka: "Který příkaz převede systémový disk z `MBR` na `GPT` bez smazání dat před přepnutím firmwaru na `UEFI`?",
      moznosti: [
        "`diskpart /convert gpt`",
        "`chkdsk C: /gpt`",
        "`mbr2gpt /convert /allowFullOS`",
        "`dfrgui /convert`"
      ],
      spravne: 2,
      vysvetleni: "Nástroj `mbr2gpt.exe` (nejprve `/validate`, poté `mbr2gpt /convert /allowFullOS`) převede systémový disk na `GPT` beze ztráty dat. Poté je nutné v nastavení firmwaru přepnout na `UEFI`.",
      blok: 4
    },
    {
      id: "12-07",
      typ: "abcd",
      otazka: "Proč nástroj `Optimalizovat jednotky` (`dfrgui.exe`) u `SSD` neprovádí klasickou defragmentaci, ale spouští příkaz `TRIM`?",
      moznosti: [
        "`SSD` nemá žádnou alokační tabulku ani řadič",
        "Klasická defragmentace by `SSD` zbytečně opotřebovávala, zatímco `TRIM` oznámí řadiči uvolněné stránky",
        "Defragmentace na `SSD` funguje pouze nad souborovým systémem `FAT32`",
        "Příkaz `TRIM` šifruje uvolněné sektory pomocí `BitLockeru`"
      ],
      spravne: 1,
      vysvetleni: "U `SSD` nezáleží na fyzické poloze bloků a přesouvání dat by zkracovalo životnost buněk. Příkaz `TRIM` předá řadiči informaci o smazaných datech pro udržení rychlosti zápisu.",
      blok: 5
    },
    {
      id: "12-08",
      typ: "abcd",
      otazka: "Která klávesová zkratka ve Windows 11 vytvoří novou virtuální plochu a ihned na ni přepne?",
      moznosti: [
        "`Win+Tab`",
        "`Win+Ctrl+F4`",
        "`Win+Z`",
        "`Win+Ctrl+D`"
      ],
      spravne: 3,
      vysvetleni: "Zkratka `Win+Ctrl+D` vytvoří novou virtuální plochu a okamžitě ji zobrazí. `Win+Tab` otevírá `Zobrazení úloh`, `Win+Ctrl+F4` plochu zavře a `Win+Z` otevírá `Snap Layouts`.",
      blok: 6
    },
    {
      id: "12-09",
      typ: "pn",
      otazka: "Smazání konkrétního souboru uvnitř zobrazené `Knihovny` tento soubor skutečně smaže z disku, na rozdíl od smazání samotné knihovny.",
      spravne: true,
      vysvetleni: "Knihovna agreguje odkazy na reálná umístění, takže smazání jednotlivého souboru v ní provede reálnou operaci nad diskem. Smazání celé knihovny odstraní jen soubor `.library-ms`.",
      blok: 3
    },
    {
      id: "12-10",
      typ: "pn",
      otazka: "Volba `Rozšířit svazek` v konzole `Správa disků` (`diskmgmt.msc`) dokáže připojit nepřidělené místo kdekoli na disku, i když mezi ním a svazkem leží jiný oddíl.",
      spravne: false,
      vysvetleni: "`Rozšířit svazek` v `diskmgmt.msc` funguje pouze do bezprostředně sousedícího nepřiděleného místa vpravo. Pokud je mezi nimi jiný oddíl (třeba `WinRE`), volba zůstane neaktivní.",
      blok: 4
    },
    {
      id: "12-11",
      typ: "pn",
      otazka: "Souborový systém `exFAT` odstraňuje limit `4 GB - 1 B` na velikost jednoho souboru známý z `FAT32`, ale oproti `NTFS` postrádá žurnálování a přístupová oprávnění `ACL`.",
      spravne: true,
      vysvetleni: "`exFAT` je navržen pro flash disky a SD karty a podporuje velké soubory nad `4 GB`. Nemá však pokročilé funkce `NTFS`, jako je žurnálování `$LogFile`, `ACL`, `EFS` či `VSS`.",
      blok: 5
    },
    {
      id: "12-12",
      typ: "karta",
      otazka: "Jaké čtyři oddíly automaticky vytváří Windows 11 na systémovém `GPT` disku?",
      odpoved: "Systémový oddíl `EFI` (`ESP`, `FAT32`, cca `100`–`260 MB`), skrytý `MSR` (`16 MB`), hlavní datový oddíl `NTFS` (`C:`) a oddíl obnovení (`WinRE`) na konci disku.",
      blok: 4
    },
    {
      id: "12-13",
      typ: "karta",
      otazka: "Jak se liší plnohodnotný `BitLocker` v edici `Pro` od `Šifrování zařízení` v edici `Home`?",
      odpoved: "`BitLocker` (`Pro`+) nabízí správu přes `manage-bde`, PIN i `BitLocker To Go` pro externí USB disky; `Šifrování zařízení` (`Home`) je automatické s `TPM 2.0` a zálohuje 48místný klíč do účtu Microsoft.",
      blok: 5
    },
    {
      id: "12-14",
      typ: "karta",
      otazka: "Jaké klávesové zkratky slouží k přepínání mezi virtuálními plochami a k zavření aktuální plochy?",
      odpoved: "Přepínání zajišťuje `Win+Ctrl+←` / `Win+Ctrl+→` (případně gesto čtyřmi prsty na touchpadu), zavření aktuální plochy pak `Win+Ctrl+F4`.",
      blok: 6
    }
  ]
});

/* ===================== 13 ===================== */
window.QUIZ.push({
  qid: 13,
  items: [
    {
      id: "13-01",
      typ: "abcd",
      otazka: "Co znamená chybový `Kód 28` u zařízení ve `Správci zařízení` (`devmgmt.msc`) a jak neznámý hardware přesně identifikujeme?",
      moznosti: [
        "Zařízení je zakázáno; identifikuje se příkazem `chkdsk`",
        "Zařízení bylo odpojeno; identifikuje se v `Prohlížeči událostí` pod `ID 41`",
        "Chybí ovladač; identifikuje se na kartě `Podrobnosti → ID hardwaru` (např. `VEN`/`DEV` nebo `VID`/`PID`)",
        "Ovladač má neplatný podpis; identifikuje se příkazem `winver`"
      ],
      spravne: 2,
      vysvetleni: "`Kód 28` znamená chybějící ovladač (`Kód 52` je neplatný podpis, `Kód 45` odpojené zařízení). Řetězec `ID hardwaru` (`PCI\\VEN_...&DEV_...` nebo `USB\\VID_...&PID_...`) jednoznačně určí výrobce i čip.",
      blok: 1
    },
    {
      id: "13-02",
      typ: "abcd",
      otazka: "V jakém režimu běží jaderné ovladače (`KMDF`) oproti uživatelským (`UMDF`) a jaké soubory tvoří instalační balíček?",
      moznosti: [
        "`KMDF` běží v `Ring 3` a `UMDF` v `Ring 0`; balíček tvoří `.exe` a `.xml`",
        "`KMDF` běží v privilegovaném `Ring 0` (chyba vyvolá `BSOD`) a `UMDF` izolovaně v `Ring 3`; balíček tvoří `.sys`/`.dll`, `.inf` a `.cat`",
        "Oba typy běží v `Ring 0`; balíček tvoří `.evtx` a `.msc`",
        "`KMDF` vyžaduje emulátor `Prism`; balíček tvoří `.msu` a `.cab`"
      ],
      spravne: 1,
      vysvetleni: "Jaderné ovladače (`KMDF`) pracují v `Ring 0` s přímým přístupem k jádru, kdežto `UMDF` jsou izolovány v `Ring 3`. Instalační balíček obsahuje binární soubory (`.sys`, `.dll`), předpis `.inf` a podpisový katalog `.cat`.",
      blok: 2
    },
    {
      id: "13-03",
      typ: "abcd",
      otazka: "Který příkaz vyexportuje všechny nainstalované ovladače třetích stran z úložiště `DriverStore` do záložní složky?",
      moznosti: [
        "`pnputil /export-driver * D:\\ZalohaOvladace`",
        "`driverquery /backup D:\\ZalohaOvladace`",
        "`sigverif /export D:\\ZalohaOvladace`",
        "`verifier /save D:\\ZalohaOvladace`"
      ],
      spravne: 0,
      vysvetleni: "Nástroj `pnputil` spravuje úložiště `DriverStore` a přepínač `/export-driver *` hromadně zazálohuje všechny přidané balíčky ovladačů.",
      blok: 2
    },
    {
      id: "13-04",
      typ: "abcd",
      otazka: "Jak dlouho trvá podpora každé roční `Aktualizace funkcí` Windows 11 v edicích `Home`/`Pro` oproti `Enterprise`/`Education`?",
      moznosti: [
        "`12 měsíců` pro `Home`/`Pro` a `24 měsíců` pro `Enterprise`/`Education`",
        "`36 měsíců` pro `Home`/`Pro` a `60 měsíců` pro `Enterprise`/`Education`",
        "`18 měsíců` jednotně pro všechny edice",
        "`24 měsíců` pro `Home`/`Pro` a `36 měsíců` pro `Enterprise`/`Education`"
      ],
      spravne: 3,
      vysvetleni: "Roční aktualizace funkcí (např. `25H2`, `26H2`) mají životní cyklus `24 měsíců` u `Home`/`Pro` a `36 měsíců` u firemních a školních edic `Enterprise`/`Education`.",
      blok: 3
    },
    {
      id: "13-05",
      typ: "abcd",
      otazka: "Kolik dní po instalaci velké roční `Aktualizace funkcí` uchovává Windows 11 složku `Windows.old` pro možnost návratu?",
      moznosti: [
        "3 dny",
        "10 dní",
        "30 dní",
        "60 dní"
      ],
      spravne: 1,
      vysvetleni: "Složka `Windows.old` zůstává zachována prvních `10 dní`, během nichž lze vrátit předchozí verzi v `Nastavení → Systém → Obnovení → Vrátit se zpět`.",
      blok: 3
    },
    {
      id: "13-06",
      typ: "abcd",
      otazka: "Jaký je rozdíl při obnově z `Rozdílové` (`Differential`) oproti `Přírůstkové` (`Incremental`) zálohy?",
      moznosti: [
        "`Rozdílová` vyžaduje plnou zálohu + jen poslední rozdílovou; `Přírůstková` vyžaduje plnou + celý nepřerušený řetězec přírůstkových záloh",
        "`Rozdílová` se ukládá výhradně do `OneDrive`; `Přírůstková` pouze na externí USB disk",
        "`Přírůstková` stačí k obnově zcela samostatně bez plné zálohy; `Rozdílová` potřebuje všechny předchozí sady",
        "Obě ukládají při každém spuštění kompletní kopii všech souborů bez rozdílu"
      ],
      spravne: 0,
      vysvetleni: "`Rozdílová` záloha uchovává všechny změny od poslední plné zálohy (rychlejší obnova ze dvou sad, ale roste). `Přírůstková` ukládá jen změny od minulé zálohy (nejrychlejší zápis, ale obnova vyžaduje kompletní řetězec).",
      blok: 4
    },
    {
      id: "13-07",
      typ: "abcd",
      otazka: "Jaké je správné pořadí příkazů při opravě poškozených systémových souborů a zdrojového úložiště `WinSxS`?",
      moznosti: [
        "Nejprve `sfc /scannow`, poté `DISM /Online /Cleanup-Image /RestoreHealth`",
        "Nejprve `rstrui.exe`, poté `format C:`",
        "Nejprve `DISM /Online /Cleanup-Image /RestoreHealth`, poté `sfc /scannow`",
        "Nejprve `verifier /reset`, poté `driverquery /v`"
      ],
      spravne: 2,
      vysvetleni: "`DISM /Online /Cleanup-Image /RestoreHealth` nejprve opraví zdravý zdrojový obraz v úložišti komponent `WinSxS`. Následně `sfc /scannow` podle něj zkontroluje a opraví chráněné systémové soubory.",
      blok: 5
    },
    {
      id: "13-08",
      typ: "abcd",
      otazka: "Čím se liší funkce `Opravit problémy pomocí služby Windows Update` od `Obnovit tento počítač` (`Zachovat mé soubory`)?",
      moznosti: [
        "Oprava přes `Windows Update` smaže všechny aplikace i data; `Reset PC` zachová nainstalované programy",
        "Obě funkce lze spustit výhradně z bootovacího USB mimo běžící systém",
        "`Reset PC` funguje pouze v edici `Home`, zatímco oprava přes `Windows Update` jen v `Pro`",
        "Oprava přes `Windows Update` provede šetrnou přeinstalaci jádra bez ztráty dat, aplikací i nastavení; `Reset PC` (`Zachovat mé soubory`) aplikace a nastavení smaže"
      ],
      spravne: 3,
      vysvetleni: "Oprava pomocí služby `Windows Update` provádí `in-place repair`, který ponechá osobní soubory, aplikace i nastavení. `Obnovit tento počítač` i s volbou `Zachovat mé soubory` odstraní nainstalované aplikace a systémová nastavení.",
      blok: 5
    },
    {
      id: "13-09",
      typ: "pn",
      otazka: "64bitové Windows 11 (`x64` i `ARM64`) vyžadují u všech jaderných ovladačů platný digitální podpis (`WHQL` / attestation signing) a kontrolu lze dočasně vypnout jen přes `WinRE → Nastavení spouštění → F7`.",
      spravne: true,
      vysvetleni: "Povinné podepisování jaderných ovladačů chrání systém před rootkity. Dočasné vypnutí přes `F7` v `WinRE` platí jen do dalšího restartu.",
      blok: 2
    },
    {
      id: "13-10",
      typ: "pn",
      otazka: "Podpora `Windows 10` skončila `14. října 2025` a pravidelné bezpečnostní `Kvalitativní aktualizace` Windows 11 vycházejí každé druhé úterý v měsíci (`Patch Tuesday`).",
      spravne: true,
      vysvetleni: "Kumulativní bezpečnostní záplaty přicházejí v tzv. `týdnu B` (`Patch Tuesday`), zatímco ve čtvrtém týdnu (`týden D`) vycházejí volitelné náhledové opravy bez zabezpečení.",
      blok: 3
    },
    {
      id: "13-11",
      typ: "pn",
      otazka: "Samotná cloudová synchronizace složek do `OneDrive` plně splňuje zálohovací pravidlo `3-2-1`, protože brání přenosu smazání či zašifrování ransomwaru do cloudu.",
      spravne: false,
      vysvetleni: "Synchronizace `OneDrive` není oddělená historická záloha – smazání či zašifrování souborů na stanici se okamžitě přenese do cloudu. Pravidlo `3-2-1` vyžaduje skutečnou nezávislou zálohu.",
      blok: 4
    },
    {
      id: "13-12",
      typ: "karta",
      otazka: "Co znamená zkratka `DCH` u moderních ovladačů Windows 11?",
      odpoved: "`Declarative`, `Componentized`, `Hardware Support Apps` – odděluje jádrový ovladač v `DriverStore` od ovládací aplikace (např. `NVIDIA Control Panel`), která se aktualizuje přes `Microsoft Store`.",
      blok: 2
    },
    {
      id: "13-13",
      typ: "karta",
      otazka: "Co předepisuje pravidlo `3-2-1` a co znamenají metriky `RPO` a `RTO` v zálohovací strategii?",
      odpoved: "Pravidlo `3-2-1`: `3` kopie dat na `2` různých médiích, `1` mimo lokalitu (ideálně `1` offline); `RPO` určuje maximální přijatelnou ztrátu dat v čase a `RTO` maximální dobu obnovy.",
      blok: 4
    },
    {
      id: "13-14",
      typ: "karta",
      otazka: "Co vrátí zpět `Obnovení systému` (`rstrui.exe`) a čeho se naopak nedotkne?",
      odpoved: "Vrátí systémové soubory, registr, systémová nastavení a ovladače do zvoleného `bodu obnovení` (novější programy a ovladače odebere), aniž by zasáhlo do osobních dokumentů a fotek.",
      blok: 5
    }
  ]
});

/* ===================== 14 ===================== */
window.QUIZ.push({
  qid: 14,
  items: [
    {
      id: "14-01",
      typ: "abcd",
      otazka: "Proč Microsoft vyřadil starý diagnostický framework `msdt.exe` (`.diagcab`) ve prospěch aplikace `Získat pomoc` (`Get Help`)?",
      moznosti: [
        "Kvůli nekompatibilitě s grafickými kartami `DirectX 12`",
        "Mimo jiné kvůli kritické zranitelnosti `Follina` (`CVE-2022-30190`)",
        "Protože `MSDT` uměl testovat výhradně síťové tiskárny",
        "Protože jeho používání vyžadovalo placenou licenci `Microsoft 365`"
      ],
      spravne: 1,
      vysvetleni: "Zastaralý `msdt.exe` a lokální balíčky `.diagcab` byly vyřazeny mimo jiné kvůli závažné zranitelnosti `Follina` (`CVE-2022-30190`). Nahradily je aktualizované toky v aplikaci `Získat pomoc`.",
      blok: 1
    },
    {
      id: "14-02",
      typ: "abcd",
      otazka: "Který vestavěný nástroj otestuje operační paměť `RAM` při restartu před startem OS a kam zapíše výsledek?",
      moznosti: [
        "`memtest.msc`; výsledek uloží na plochu jako `ram.txt`",
        "`dxdiag.exe`; výsledek zobrazí v panelu `Rychlé nastavení`",
        "`wsreset.exe`; výsledek uloží do složky `Windows.old`",
        "`mdsched.exe` (`Diagnostika paměti Windows`); výsledek zapíše do `Prohlížeče událostí` pod zdrojem `MemoryDiagnostics-Results`"
      ],
      spravne: 3,
      vysvetleni: "Nástroj `mdsched.exe` provede základní, standardní či rozšířený test `RAM` před startem Windows. Po naběhnutí systému výsledek najdeme v `eventvwr.msc` pod zdrojem `MemoryDiagnostics-Results`.",
      blok: 1
    },
    {
      id: "14-03",
      typ: "abcd",
      otazka: "Jaká moderní alternativa nahradila odstraněný příkaz `wmic.exe` ve Windows 11?",
      moznosti: [
        "`PowerShell` cmdlety `Get-ComputerInfo` a `Get-CimInstance`",
        "Nástroj `psr.exe` v příkazovém řádku",
        "Konzoly `secpol.msc` a `gpedit.msc`",
        "Příkaz `sc query` v `CMD`"
      ],
      spravne: 0,
      vysvetleni: "Po odstranění `wmic.exe` slouží ke zjišťování detailů o systému a hardwaru `PowerShell` cmdlety `Get-ComputerInfo` a `Get-CimInstance` (např. `Win32_BIOS`), které vracejí strukturované objekty.",
      blok: 2
    },
    {
      id: "14-04",
      typ: "abcd",
      otazka: "Který příkaz vytvoří HTML přehled kapacity, opotřebení a nabíjecích cyklů baterie notebooku?",
      moznosti: [
        "`msinfo32 /battery`",
        "`dxdiag /energy`",
        "`powercfg /batteryreport`",
        "`systeminfo /power`"
      ],
      spravne: 2,
      vysvetleni: "`powercfg /batteryreport` vygeneruje HTML zprávu srovnávající `DESIGN CAPACITY` proti `FULL CHARGE CAPACITY`. Pro analýzu vybíjení v `Modern Standby` slouží `powercfg /sleepstudy`.",
      blok: 2
    },
    {
      id: "14-05",
      typ: "abcd",
      otazka: "Které tři konzoly `.msc` jsou omezeny pouze na edice `Pro`, `Enterprise` a `Education` (chybí ve Windows 11 `Home`)?",
      moznosti: [
        "`devmgmt.msc`, `diskmgmt.msc` a `services.msc`",
        "`lusrmgr.msc`, `gpedit.msc` a `secpol.msc`",
        "`compmgmt.msc`, `eventvwr.msc` a `taskschd.msc`",
        "`perfmon.msc`, `wf.msc` a `tpm.msc`"
      ],
      spravne: 1,
      vysvetleni: "`Místní uživatelé a skupiny` (`lusrmgr.msc`), `Editor místních zásad skupiny` (`gpedit.msc`) a `Místní zásady zabezpečení` (`secpol.msc`) jsou vyhrazeny edicím `Pro` a vyšším.",
      blok: 3
    },
    {
      id: "14-06",
      typ: "abcd",
      otazka: "Co v `Prohlížeči událostí` (`eventvwr.msc`) označují `ID 41` (`Kernel-Power`) v protokolu `Systém` a `ID 4625` v protokolu `Zabezpečení`?",
      moznosti: [
        "`ID 41` je aktualizace ovladače; `ID 4625` je restart tiskové fronty",
        "`ID 41` je připojení USB disku; `ID 4625` je přidělení adresy `DHCP`",
        "`ID 41` je pád prohlížeče; `ID 4625` je chyba povrchu pevného disku",
        "`ID 41` je neočekávané vypnutí systému; `ID 4625` je neúspěšné přihlášení účtu"
      ],
      spravne: 3,
      vysvetleni: "`ID 41` (`Kernel-Power`) zaznamenává neočekávané vypnutí či restart bez řádného ukončení OS. `ID 4625` signalizuje selhaný pokus o přihlášení (`4624` je úspěšné přihlášení).",
      blok: 4
    },
    {
      id: "14-07",
      typ: "abcd",
      otazka: "Který speciální servisní účet pro běh služeb v `services.msc` má na lokálním počítači nejvyšší oprávnění?",
      moznosti: [
        "`LocalService`",
        "`NetworkService`",
        "`LocalSystem`",
        "`Guest`"
      ],
      spravne: 2,
      vysvetleni: "Účet `LocalSystem` disponuje nejvyššími právy na místním stroji. `LocalService` má omezená lokální práva a `NetworkService` vystupuje v síti pod identitou počítače.",
      blok: 4
    },
    {
      id: "14-08",
      typ: "abcd",
      otazka: "Co znamenají návratové kódy `Last Run Result` v `Plánovači úloh` (`taskschd.msc`) s hodnotami `0x41301` a `0x80070005`?",
      moznosti: [
        "`0x41301` znamená, že úloha právě běží; `0x80070005` znamená přístup odepřen",
        "`0x41301` znamená soubor nenalezen; `0x80070005` znamená úspěšné dokončení",
        "`0x41301` znamená, že úloha zatím neběžela; `0x80070005` znamená zmeškané spuštění",
        "Oba kódy označují syntaktickou chybu v názvu spouštěče"
      ],
      spravne: 0,
      vysvetleni: "Kód `0x41301` indikuje aktuálně běžící úlohu (`0x41303` = zatím neběžela) a `0x80070005` znamená chybu oprávnění (`přístup odepřen`). Úspěšné dokončení má kód `0x0`.",
      blok: 5
    },
    {
      id: "14-09",
      typ: "pn",
      otazka: "Nástroj `msinfo32.exe` umožňuje z příkazové řádky vyexportovat profil systému jak do souboru `.nfo` (`/nfo`), tak jako čitelný textový výpis (`/report`).",
      spravne: true,
      vysvetleni: "Formát `.nfo` (`msinfo32 /nfo zprava.nfo`) lze znovu otevřít ve stromovém rozhraní na jiném PC, zatímco `/report` vytvoří prostý textový dokument.",
      blok: 2
    },
    {
      id: "14-10",
      typ: "pn",
      otazka: "Konzola `mmc.exe` v režimu `Uživatelský režim – omezený přístup, jedno okno` dovoluje uživateli kdykoli přidávat nové moduly `snap-in` přes `Ctrl+M`.",
      spravne: false,
      vysvetleni: "Omezený uživatelský režim úpravy sestavy i přidávání modulů zablokuje a hodí se pro delegování práce technikům. Přidávat moduly lze jen v `Režimu autora`.",
      blok: 3
    },
    {
      id: "14-11",
      typ: "pn",
      otazka: "V `Plánovači úloh` (`taskschd.msc`) je záložka `Historie` ve výchozím stavu zapnutá automaticky pro všechny úlohy.",
      spravne: false,
      vysvetleni: "Záložka `Historie` je výchoze vypnutá. Pro zaznamenávání průběhu a chyb je nutné v pravém panelu kliknout na `Povolit historii všech úloh`.",
      blok: 5
    },
    {
      id: "14-12",
      typ: "karta",
      otazka: "Jaký je rozdíl mezi konzolami `certmgr.msc` a `certlm.msc`?",
      odpoved: "`certmgr.msc` spravuje certifikáty aktuálně přihlášeného uživatele, zatímco `certlm.msc` spravuje certifikáty celého počítače.",
      blok: 3
    },
    {
      id: "14-13",
      typ: "karta",
      otazka: "Jaké hlavní sekce najdeme v `Prohlížeči událostí` (`eventvwr.msc`) pod `Protokoly systému Windows` a jaká je jejich výchozí velikost?",
      odpoved: "`Aplikace`, `Zabezpečení`, `Instalace`, `Systém` a `Předané události`; výchozí maximální velikost protokolu `.evtx` je `20 MB`.",
      blok: 4
    },
    {
      id: "14-14",
      typ: "karta",
      otazka: "Jak se v `Plánovači úloh` liší volba `Spustit jen tehdy, když je uživatel přihlášen` od `Spustit bez ohledu na přihlášení`?",
      odpoved: "První volba umožní zobrazení okna přihlášenému uživateli; druhá běží skrytě na pozadí i bez přihlášení (varianta `S4U` neukládá heslo, ale ztrácí přístup k síťovým cestám `UNC`).",
      blok: 5
    }
  ]
});

/* ===================== 15 ===================== */
window.QUIZ.push({
  qid: 15,
  items: [
    {
      id: "15-01",
      typ: "abcd",
      otazka: "Která z uvedených položek představuje multimediální `kontejner` (nikoli kompresní `kodek`)?",
      moznosti: [
        "`H.265/HEVC`",
        "`FLAC`",
        "Matroska (`.mkv`)",
        "`AV1`"
      ],
      spravne: 2,
      vysvetleni: "`Kontejner` (`.mp4`, `.mkv`, `.webm`, `.avi`) sdružuje obraz, zvuk a titulky do jednoho souboru. `H.265/HEVC`, `AV1` a `FLAC` jsou kompresní `kodeky`.",
      blok: 1
    },
    {
      id: "15-02",
      typ: "abcd",
      otazka: "Která klávesová zkratka rychle přepíná režimy zobrazení pro více monitorů (`Duplikovat`, `Rozšířit`) a která zapíná `Živé titulky`?",
      moznosti: [
        "`Win+K` pro monitory a `Win+V` pro titulky",
        "`Win+P` pro režimy monitorů a `Win+Ctrl+L` pro `Živé titulky`",
        "`Win+Ctrl+V` pro monitory a `Win+L` pro titulky",
        "`Win+Tab` pro monitory a `Win+H` pro titulky"
      ],
      spravne: 1,
      vysvetleni: "Zkratka `Win+P` přepíná výstup na více obrazovek či projektor a `Win+Ctrl+L` spouští `Živé titulky`. `Win+K` otevírá bezdrátový `Miracast` a `Win+Ctrl+V` `Směšovač hlasitosti`.",
      blok: 1
    },
    {
      id: "15-03",
      typ: "abcd",
      otazka: "Jak pracuje mechanismus `Split Token` v `Řízení uživatelských účtů` (`UAC`)?",
      moznosti: [
        "Rozdělí heslo mezi lokální databázi `SAM` a `OneDrive`",
        "Povolí aplikacím tichý zápis do registru bez potvrzení uživatelem",
        "Automaticky uzamkne počítač při vzdálení spárovaného telefonu",
        "I přihlášený správce pracuje běžně se sníženým oprávněním a plná práva obdrží až po potvrzení dialogu `UAC` na izolované ploše `Secure Desktop`"
      ],
      spravne: 3,
      vysvetleni: "`Split Token` chrání systém před tichým spuštěním škodlivého kódu se správcovskými právy. Plná práva se aktivují teprve po vědomém potvrzení na izolované `Secure Desktop`.",
      blok: 2
    },
    {
      id: "15-04",
      typ: "abcd",
      otazka: "Co indikuje `IPv4` adresa z rozsahu `169.254.x.x` (`APIPA`) zjištěná příkazem `ipconfig`?",
      moznosti: [
        "Počítač neobdržel odpověď od serveru `DHCP` a přidělil si lokální náhradní adresu",
        "Počítač je připojen přímo k veřejnému internetu bez `NAT`",
        "Na adaptéru je vynuceno šifrované `DNS over HTTPS` (`DoH`)",
        "Rozhraní používá smyčkovou adresu `loopback`"
      ],
      spravne: 0,
      vysvetleni: "Pokud selže proces `DHCP` (`DORA`), systém Windows si automaticky přiřadí adresu `APIPA` z rozsahu `169.254.x.x` bez výchozí brány. Smyčková adresa `loopback` je `127.0.0.1`.",
      blok: 3
    },
    {
      id: "15-05",
      typ: "abcd",
      otazka: "Které tři rozsahy `IPv4` adres jsou podle `RFC 1918` vyhrazeny pro privátní sítě?",
      moznosti: [
        "`127.0.0.0/8`, `169.254.0.0/16` a `224.0.0.0/4`",
        "`192.0.2.0/24`, `172.32.0.0/16` a `100.64.0.0/10`",
        "`10.0.0.0/8`, `172.16.0.0/12` a `192.168.0.0/16`",
        "`11.0.0.0/8`, `172.16.0.0/16` a `192.168.1.0/24`"
      ],
      spravne: 2,
      vysvetleni: "Privátní adresy podle `RFC 1918` (`10.0.0.0/8`, `172.16.0.0/12` a `192.168.0.0/16`) nejsou směrovatelné ve veřejném internetu a router je překládá pomocí `NAT`.",
      blok: 3
    },
    {
      id: "15-06",
      typ: "abcd",
      otazka: "Které pořadí příkazů odpovídá správné postupné diagnostice výpadku internetu od rozhraní po `DNS`?",
      moznosti: [
        "`nslookup` → `ping 8.8.8.8` → `ipconfig /all` → `ping` brány",
        "`ipconfig /all` → `ping` výchozí brány → `ping 8.8.8.8` → `nslookup`",
        "`netstat -ano` → `tracert` → `arp -a` → `ipconfig /release`",
        "`netsh winsock reset` → `getmac` → `ping 127.0.0.1`"
      ],
      spravne: 1,
      vysvetleni: "Nejprve ověříme IP a bránu (`ipconfig /all`), pak spojení s routerem (`ping` brány), dále konektivitu do internetu mimo `DNS` (`ping 8.8.8.8`) a nakonec překlad jmen (`nslookup`).",
      blok: 4
    },
    {
      id: "15-07",
      typ: "abcd",
      otazka: "Má-li uživatel na sdílené složce oprávnění `Sdílení: Úplné řízení` a v kartě `Zabezpečení (NTFS)` pouze `Čtení`, jaká práva bude mít přes síť a jaká lokálně?",
      moznosti: [
        "Přes síť i lokálně bude mít `Úplné řízení`",
        "Přes síť bude mít `Úplné řízení`, lokálně pouze `Čtení`",
        "Přes síť bude přístup odepřen, lokálně bude mít `Úplné řízení`",
        "Přes síť i lokálně bude mít pouze `Čtení`"
      ],
      spravne: 3,
      vysvetleni: "Přes síť se oprávnění `Sdílení` a `NTFS` protnou a platí vždy přísnější omezení (zde `Čtení`). Lokálně na počítači se uplatňuje výhradně `NTFS`, tedy opět pouze `Čtení`.",
      blok: 5
    },
    {
      id: "15-08",
      typ: "abcd",
      otazka: "Která verze protokolu `SMB` je ve Windows 11 z bezpečnostních důvodů vypnutá a na jakém portu `SMB` komunikuje?",
      moznosti: [
        "Vypnutý je `SMBv1`; `SMB` komunikuje na portu `TCP 445`",
        "Vypnutý je `SMB 3.1.1`; `SMB` komunikuje na portu `TCP 3389`",
        "Vypnutý je `SMBv2`; `SMB` komunikuje na portu `UDP 53`",
        "Vypnutý je `HomeGroup`; `SMB` komunikuje na portu `TCP 80`"
      ],
      spravne: 0,
      vysvetleni: "Zranitelný `SMBv1` je vypnutý a Windows 11 používá šifrovaný a podepisovaný `SMB 3.1.1` na portu `TCP 445`. Port `3389` patří vzdálené ploše `RDP`.",
      blok: 5
    },
    {
      id: "15-09",
      typ: "pn",
      otazka: "`PIN` v `Windows Hello` je kryptograficky vázaný na čip `TPM` konkrétního počítače a nikdy neopouští zařízení po síti.",
      spravne: true,
      vysvetleni: "Na rozdíl od běžného hesla je `PIN` lokálně svázán s čipem `TPM` daného zařízení. Útočník z jiného počítače jej tedy nemůže použít ani po odposlechu.",
      blok: 2
    },
    {
      id: "15-10",
      typ: "pn",
      otazka: "Pokud na cizí síti ponecháme profil `Veřejná síť`, Windows 11 počítač v síti skryje a zablokuje sdílení souborů a tiskáren.",
      spravne: true,
      vysvetleni: "Profil `Veřejná síť` je výchozí ochranné nastavení pro neznámé sítě. Zjišťování sítě a sdílení souborů povolujeme pouze u profilu `Soukromá síť` či v doméně.",
      blok: 3
    },
    {
      id: "15-11",
      typ: "pn",
      otazka: "Hostitelem příchozí relace `Vzdálené plochy` (`RDP`, port `3389`) může být jak edice Windows 11 `Home`, tak i `Pro`.",
      spravne: false,
      vysvetleni: "Hostitelem `RDP` může být pouze edice `Pro` a vyšší (ideálně se zapnutým `NLA`). Edice `Home` může fungovat pouze jako klient přes `mstsc.exe`.",
      blok: 5
    },
    {
      id: "15-12",
      typ: "karta",
      otazka: "K čemu slouží příkazy `netsh wlan show profile name=\"NazevSite\" key=clear` a `netsh wlan show wlanreport`?",
      odpoved: "První zobrazí parametry uloženého Wi-Fi profilu včetně hesla (`Obsah klíče`), druhý vytvoří HTML zprávu o připojováních a odpojování bezdrátové sítě.",
      blok: 4
    },
    {
      id: "15-13",
      typ: "karta",
      otazka: "Jaké jsou čtyři fáze přidělení IP adresy přes `DHCP` (`DORA`) a k čemu slouží soubor `C:\\Windows\\System32\\drivers\\etc\\hosts`?",
      odpoved: "Fáze `DORA` jsou `Discover → Offer → Request → Acknowledge`; soubor `hosts` zajišťuje lokální statický překlad jmen na IP adresy doplňující `DNS`.",
      blok: 3
    },
    {
      id: "15-14",
      typ: "karta",
      otazka: "Jak vypadá `UNC` cesta sdílení a co zobrazuje konzola `fsmgmt.msc` (včetně skrytých sdílení)?",
      odpoved: "`UNC` cesta má tvar `\\\\NAZEVPC\\SdilenaSlozka`; konzola `fsmgmt.msc` ukazuje všechna sdílení (včetně skrytých `C$`, `ADMIN$`, `IPC$`), aktivní relace a otevřené soubory.",
      blok: 5
    }
  ]
});
