window.QUESTIONS = window.QUESTIONS || [];

/* ===================== 11 ===================== */
window.QUESTIONS.push({
  id: 11,
  skupina: "Windows",
  nazev: "Windows 11. Sledování prostředků, rychlý pomocník, záznam postupu při potížích, spuštění systému s upřesněným nastavením.",
  bloky: [
    {
      nadpis: "Úvod: proč sledovat prostředky a diagnostika obecně",
      minuty: 1.5,
      body: [
        "Operační systém spravuje čtyři základní prostředky počítače: procesor (CPU), operační paměť (RAM), disk a síť; někdy se přidává i grafická karta (GPU). Když je systém pomalý, musíme zjistit, který prostředek je úzkým hrdlem.",
        "Windows 11 pro to nabízí nástroje různé hloubky: Správce úloh (rychlý přehled), Sledování prostředků (resmon), Sledování výkonu (perfmon) a Prohlížeč událostí (historie chyb).",
        "Téma má čtyři části: sledování prostředků, Rychlý pomocník (Quick Assist), Záznam postupu při potížích (Steps Recorder) a spuštění s upřesněným nastavením (Windows RE, nouzový režim).",
        "Společný cíl všech čtyř částí je stejný: zjistit příčinu problému, předat ji člověku, který pomůže, a v nejhorším případě systém nastartovat v opravném režimu."
      ],
      priklady: [
        "Počítač se zasekává: otevřu Správce úloh (Ctrl+Shift+Esc) a podívám se, zda je plná paměť, disk na 100 % nebo procesor."
      ]
    },
    {
      nadpis: "Správce úloh (Task Manager)",
      minuty: 3,
      body: [
        "Spouští se Ctrl+Shift+Esc, klikem pravým tlačítkem na tlačítko Start nebo hlavní panel, případně Ctrl+Alt+Del a volba Správce úloh; soubor je taskmgr.exe. Ve Windows 11 (od verze 22H2) má nové rozhraní s levým navigačním panelem a světlým i tmavým motivem.",
        "Karta Procesy ukazuje aplikace, procesy na pozadí a procesy Windows s využitím CPU, paměti, disku, sítě a GPU; sloupce se barevně zvýrazňují podle zátěže. Proces lze ukončit (Ukončit úlohu), a pokud je to strom procesů, ukončí se celý.",
        "Režim efektivity (Efficiency mode) sníží prioritu procesu a jeho spotřebu energie; hodí se pro procesy na pozadí, třeba prohlížeč, který zbytečně zatěžuje CPU. Vedle procesu se zobrazí ikona listu.",
        "Karta Výkon zobrazuje grafy CPU (jádra, logické procesory, frekvence, doba provozu), paměti (využití, rychlost, sloty, vyrovnávací paměť), disků (doba aktivity, rychlost čtení a zápisu, typ SSD/HDD), Ethernet/Wi-Fi a GPU. Odtud se dá otevřít Sledování prostředků.",
        "Další karty: Historie aplikací (kumulativní využití zdrojů aplikacemi z Microsoft Store), Aplikace po spuštění (zapnutí/vypnutí automatického startu a odhad dopadu na start systému), Uživatelé (zátěž podle přihlášených účtů), Podrobnosti (PID, priorita, afinita procesoru, stav) a Služby (spuštění, zastavení, přechod na services.msc)."
      ],
      priklady: [
        "Ctrl+Shift+Esc → karta Aplikace po spuštění → zakážu zbytečné programy s vysokým dopadem, systém nastartuje rychleji.",
        "Podrobnosti → pravé tlačítko na proces → Nastavit prioritu (Nízká, Normální, Vysoká) nebo Nastavit spřažení."
      ]
    },
    {
      nadpis: "Sledování prostředků (resmon) a Sledování výkonu (perfmon)",
      minuty: 3,
      body: [
        "Sledování prostředků (Resource Monitor, resmon.exe) je podrobnější než Správce úloh. Má karty Přehled, Procesor, Paměť, Disk a Síť a ukazuje, který proces právě co čte, zapisuje nebo odesílá, které soubory má otevřené a na jaké porty komunikuje.",
        "Na kartě Procesor vidíme přidružené popisovače a moduly; na kartě Paměť rozdělení na Používáno, Změněno, Pohotovostní a Volné (Hardware reserved, In use, Modified, Standby, Free); na kartě Disk délku fronty disku a odezvu; na kartě Síť TCP připojení a naslouchající porty.",
        "Užitečná funkce: Analýza řetězu čekání (Analyze Wait Chain) u zamrzlé aplikace, která ukáže, na čem proces čeká. Pomocí „Přidružené popisovače“ zjistíme, který proces drží zamčený soubor.",
        "Sledování výkonu (Performance Monitor, perfmon.exe nebo perfmon.msc) pracuje s čítači výkonu (counters), například Procesor – % času procesoru, Paměť – Dostupné MB, Fyzický disk – Průměrná délka fronty disku. Zobrazuje živý graf a umožňuje srovnávat více čítačů.",
        "Sady kolekcí dat (Data Collector Sets) zaznamenávají čítače do souboru v čase, takže můžeme vytvořit základní linii (baseline) a později ji porovnat s problémovým stavem. Kromě toho tu je zpráva o stavu systému (System Diagnostics) vygenerovaná příkazem perfmon /report.",
        "Souvisejí s tím také Prohlížeč událostí (eventvwr.msc) a Spolehlivost (perfmon /rel), který zobrazí časovou osu pádů aplikací a Windows."
      ],
      priklady: [
        "resmon → Disk → seřadím podle Celkem B/s a zjistím, který proces zatěžuje disk na 100 %.",
        "perfmon /report – spustí 60sekundový sběr dat a vytvoří zprávu o diagnostice systému."
      ]
    },
    {
      nadpis: "Rychlý pomocník (Quick Assist)",
      minuty: 2,
      body: [
        "Rychlý pomocník je vestavěná aplikace pro vzdálenou pomoc přes internet. Pomáhající osoba vidí obrazovku uživatele a po jeho souhlasu může převzít ovládání myši a klávesnice. Ve Windows 11 se spouští klávesovou zkratkou Ctrl+Win+Q nebo vyhledáním ve Startu; aplikace je dostupná i z Microsoft Store.",
        "Postup: pomáhající otevře aplikaci, zvolí „Pomoci někomu“, přihlásí se účtem Microsoft (nebo pracovním účtem Entra ID) a dostane šestimístný bezpečnostní kód s omezenou platností. Kód sdělí telefonem či zprávou osobě, která pomoc potřebuje.",
        "Potřebující zvolí „Získat pomoc“, zadá kód a potvrdí sdílení obrazovky. Pomáhající nejprve jen vidí obrazovku (režim zobrazení) a o převzetí kontroly musí požádat; potřebující ji musí výslovně povolit. Kdykoliv lze relaci ukončit.",
        "K dispozici jsou také anotace (kreslení na obrazovku), laserové ukazovátko, chat a přepínání monitorů. Při zvýšených oprávněních (UAC) je třeba, aby potřebující zadání potvrdil sám.",
        "Bezpečnostní riziko: podvodníci se vydávají za „technickou podporu“ a pomocí Rychlého pomocníka získají přístup k počítači. Kód proto sdělujeme jen lidem, které osobně známe. Nástroj neslouží k trvalému přístupu bez dozoru, k tomu se používá Vzdálená plocha (RDP) nebo nástroje správce."
      ],
      priklady: [
        "Ctrl+Win+Q → Pomoci někomu → přihlášení → kód 123456 → babička jej zadá a povolí sdílení obrazovky."
      ]
    },
    {
      nadpis: "Záznam postupu při potížích (Steps Recorder)",
      minuty: 2,
      body: [
        "Záznam postupu při potížích (Steps Recorder, dříve Problem Steps Recorder, psr.exe) je nástroj z Windows 7, který zachytí kroky uživatele: při každém kliknutí uloží snímek obrazovky a textový popis akce (např. „Uživatel klikl levým tlačítkem na Start“).",
        "Používání: Start → psr nebo Win+R → psr.exe; tlačítko Spustit záznam, popřípadě Pozastavit záznam, Zastavit záznam a Přidat komentář (zvýrazní oblast a připojí poznámku). Výsledek se uloží do souboru ZIP, v němž je MHT (webový archiv) s kroky a snímky obrazovky.",
        "Typické použití: uživatel zaznamená, jak vznikla chyba, a ZIP pošle správci či podpoře, který přesně vidí, co dělal. Vhodné také pro tvorbu návodů a dokumentace.",
        "Důležité: Microsoft nástroj od listopadu 2023 označil za zastaralý (deprecated). Nepřijímá aktualizace, ve Windows 11 se v něm zobrazuje upozornění a bude odstraněn v budoucí verzi. Jako náhradu doporučuje Nástroj pro výstřižky (záznam videa), Xbox Game Bar nebo Clipchamp. Na většině současných instalací ale psr stále funguje.",
        "Související nástroje pro diagnostiku: Nástroj pro výstřižky (Win+Shift+S) pro snímky a video, Spolehlivost systému a Centrum zpětné vazby (Win+F)."
      ],
      priklady: [
        "psr.exe → Spustit záznam → zopakuji chybu → Zastavit → uložím chyba.zip a pošlu správci.",
        "Moderní alternativa: Win+Shift+S → záznam obrazovky v Nástroji pro výstřižky."
      ]
    },
    {
      nadpis: "Spuštění systému s upřesněným nastavením (WinRE a nastavení spouštění)",
      minuty: 3,
      body: [
        "Když systém nenastartuje nebo se chová nestabilně, použijeme Prostředí pro obnovení Windows (Windows RE, WinRE). Je to malý samostatný systém uložený v oddílu obnovení (Recovery partition, soubor winre.wim). Při dvou až třech neúspěšných startech za sebou se k němu Windows dostanou automaticky.",
        "Ručně: Nastavení → Systém → Obnovení → Upřesněné spuštění → Restartovat nyní; nebo podržet Shift a kliknout na Restartovat; nebo příkaz shutdown /r /o /t 0. Po restartu se zobrazí modrá nabídka: Pokračovat, Poradce při potížích (Troubleshoot), Vypnout počítač.",
        "Poradce při potížích → Obnovit tento počítač (Reset this PC) a Upřesnit možnosti: Oprava spouštění (Startup Repair), Nastavení spouštění (Startup Settings), Obnovení systému (System Restore), Obnovení image systému (System Image Recovery), Příkazový řádek, Odinstalovat aktualizace a Nastavení firmwaru UEFI.",
        "Nastavení spouštění (Startup Settings) po restartu nabízí volby číslicemi nebo klávesami F1–F9: 1 Povolit ladění, 2 Povolit protokolování spouštění (ntbtlog.txt), 3 Povolit video s nízkým rozlišením, 4 Povolit nouzový režim, 5 Nouzový režim se sítí, 6 Nouzový režim s příkazovým řádkem, 7 Zakázat vynucení podpisu ovladačů, 8 Zakázat ochranu proti malwaru při spuštění (ELAM), 9 Zakázat automatické restartování po selhání.",
        "Nouzový režim (Safe Mode) načte jen minimum ovladačů a služeb s nízkým rozlišením, takže lze odstranit problémový ovladač, program nebo malware; v rozích plochy je označen nápisem Nouzový režim. Alternativně jej lze zapnout v nástroji msconfig (karta Zavádění → Bezpečné spuštění) nebo příkazem bcdedit – po opravě je ale nutné volbu v msconfig zase odškrtnout.",
        "Pokud je systémový disk zašifrovaný nástrojem BitLocker nebo Šifrováním zařízení, může Windows RE před zpřístupněním příkazového řádku či opravných nástrojů vyžadovat 48místný obnovovací klíč."
      ],
      priklady: [
        "Shift + Restartovat → Poradce při potížích → Upřesnit možnosti → Nastavení spouštění → Restartovat → klávesa 4 (nouzový režim).",
        "msconfig → Zavádění → zaškrtnout Bezpečné spuštění → po opravě zase odškrtnout."
      ]
    },
    {
      nadpis: "Závěr",
      minuty: 0.5,
      body: [
        "Při řešení potíží postupujeme od nejjednoduššího: nejprve Správce úloh, poté Sledování prostředků a Sledování výkonu, a pokud problém vyžaduje spolupráci, využijeme Rychlého pomocníka nebo Záznam postupu.",
        "Když operační systém nenastartuje ani do grafického rozhraní, zachrání nás Windows RE, Nastavení spouštění a nouzový režim.",
        "Vždy je důležité přesně popsat, kdy a po jaké změně chyba nastala, a před zásahy do systému mít zálohovaná data."
      ],
      priklady: []
    }
  ],
  doplnujici: [
    "Jaký je rozdíl mezi Správcem úloh a Sledováním prostředků a kdy použijete který?",
    "Co dělat, když Windows 11 vůbec nenastartuje a nedostanete se k ploše?",
    "Jaký je rozdíl mezi nouzovým režimem a nouzovým režimem se sítí? K čemu je nouzový režim s příkazovým řádkem?",
    "Jak zajistíte bezpečnost při použití Rychlého pomocníka? Jaké jsou hrozby?",
    "Co je Windows RE a kde je uložené? Co je to oddíl obnovení?"
  ]
});

/* ===================== 12 ===================== */
window.QUESTIONS.push({
  id: 12,
  skupina: "Windows",
  nazev: "Windows 11. Kancelářské a komunikační nástroje, knihovny, správa disků a jednotek, virtuální plochy.",
  bloky: [
    {
      nadpis: "Úvod",
      minuty: 1,
      body: [
        "Windows 11 je určen pro práci doma, ve škole i v kanceláři. Obsahuje základní aplikace pro psaní, komunikaci a práci se soubory a umožňuje organizovat plochu a úložiště.",
        "Téma se skládá z pěti částí: kancelářské nástroje, komunikační nástroje, knihovny, správa disků a jednotek a virtuální plochy.",
        "Vše je soustředěno do Nastavení (Win+I), Průzkumníka souborů (Win+E) a nástrojů správy (diskmgmt.msc)."
      ],
      priklady: []
    },
    {
      nadpis: "Kancelářské nástroje",
      minuty: 3,
      body: [
        "Základní součástí systému je Poznámkový blok (Notepad): prostý text bez formátování, od Windows 11 má karty, tmavý režim, automatické ukládání a obnovení relace. Dále Malování (Paint) s vrstvami a průhledností a Nástroj pro výstřižky (Snipping Tool, Win+Shift+S) pro snímky a nahrávání obrazovky.",
        "WordPad, který býval součástí systému, byl odstraněn od Windows 11 verze 24H2; náhradou je Poznámkový blok, Word nebo online editory. Starší textové soubory .rtf můžeme otevřít i ve Wordu nebo v LibreOffice Writer.",
        "Kancelářský balík Microsoft 365 (Word, Excel, PowerPoint, OneNote, Outlook) není součástí systému a je to placené předplatné; zdarma existují Office pro web a alternativy LibreOffice nebo OpenOffice. Soubory ukládáme na OneDrive, který je v systému integrovaný.",
        "Užitečné nástroje: Historie schránky (Win+V) uchovává více zkopírovaných položek, Kalkulačka (se standardním, vědeckým, programátorským režimem, převodem jednotek a grafem), Sticky Notes (Lepicí poznámky), Hlasový záznamník a prohlížeč PDF v Edge.",
        "Organizace oken: Snap layouts (najetí na tlačítko Maximalizovat nebo Win+Z), Snap groups a přichycení oken Win+šipky usnadňují práci s více dokumenty vedle sebe. Diktování hlasem se vyvolává zkratkou Win+H."
      ],
      priklady: [
        "Win+V – vložení dřívější položky ze schránky; Win+Shift+S – výřez obrazovky; Win+Z – rozvržení oken."
      ]
    },
    {
      nadpis: "Komunikační nástroje",
      minuty: 2,
      body: [
        "Aplikace Pošta a Kalendář (Mail and Calendar) skončily koncem roku 2024; nahradila je nová aplikace Outlook (new Outlook), která funguje s účty Microsoft, Gmail, Yahoo, iCloud a IMAP. Klasický Outlook je součástí Microsoft 365 / Office.",
        "Microsoft Teams slouží k chatu, videohovorům a týmové spolupráci (kanály, sdílení souborů, schůzky). Zabudovaný chat na hlavním panelu byl ve Windows 11 odstraněn, Teams se instalují jako samostatná aplikace; používají se i Zoom, Discord a webové služby (Skype byl v květnu 2025 ukončen).",
        "Propojení s telefonem (Phone Link) umožňuje z počítače číst SMS, přijímat oznámení, volat a zobrazovat fotky z telefonu s Androidem, popřípadě iPhonem (omezeněji).",
        "Kamera, mikrofon a soukromí se spravují v Nastavení → Soukromí a zabezpečení; aplikace musí mít povolení. Rychlé nastavení (Win+A) obsahuje zvuk, Wi-Fi, Bluetooth, vysílání (Win+K) a Soustředění (Focus).",
        "Prohlížeč Microsoft Edge (Chromium) je předinstalovaný a slouží také jako klient pro webové aplikace; podpora Android aplikací přes Amazon Appstore ve Windows 11 byla ukončena v březnu 2025."
      ],
      priklady: [
        "Win+K – bezdrátové promítání obrazovky na televizi (Miracast); Win+A – panel Rychlého nastavení."
      ]
    },
    {
      nadpis: "Knihovny (Libraries)",
      minuty: 2,
      body: [
        "Knihovna je virtuální sbírka složek, která zobrazí obsah několika umístění na jednom místě, aniž by se soubory fyzicky přesouvaly. Výchozí knihovny jsou Dokumenty, Hudba, Obrázky a Videa, ve Windows 11 jsou skryté.",
        "Zobrazení: Průzkumník souborů → Zobrazit → Zobrazit → Navigační podokno → Zobrazit knihovny (případně cesta shell:Libraries). Knihovny mají příponu .library-ms.",
        "Pravým tlačítkem na knihovnu → Vlastnosti můžeme přidat nebo odebrat složky (umístění), nastavit výchozí umístění pro ukládání a typ knihovny (Obecné, Dokumenty, Obrázky, Hudba, Videa), podle kterého se nabízí způsob uspořádání.",
        "Do knihovny se obvykle přidávají složky z místních disků (včetně externího disku) nebo sdílené síťové složky, pokud jsou indexované nebo dostupné offline. Knihovny není možné vytvořit ze složek na výměnných médiích, jako jsou CD/DVD, pokud nejsou indexována.",
        "Odstranění knihovny nesmaže soubory, pouze odkaz. Výhodou je jednotné vyhledávání, třídění a zálohování. Nejsou to totéž co složky profilu uživatele (C:\\Users\\jméno\\Dokumenty), které slouží jako výchozí umístění."
      ],
      priklady: [
        "Knihovna Obrázky obsahuje C:\\Users\\Jan\\Obrázky i D:\\Fotky a síťovou složku \\\\NAS\\Fotky."
      ]
    },
    {
      nadpis: "Správa disků a jednotek",
      minuty: 4,
      body: [
        "Správa disků se spouští diskmgmt.msc (pravé tlačítko na Start → Správa disků). Ukazuje disky, oddíly (svazky), systém souborů, stav a volné místo. Ve Windows 11 existuje také Nastavení → Systém → Úložiště → Upřesněné nastavení úložiště → Disky a svazky.",
        "Typy partičních tabulek: MBR (do 2 TB, max. 4 primární oddíly, BIOS) a GPT (disky nad 2 TB, až 128 oddílů, UEFI). Windows 11 vyžaduje UEFI, zabezpečené spuštění a TPM 2.0, proto se instaluje na disk GPT. Disk lze převést z MBR na GPT nástrojem mbr2gpt.",
        "Základní disk (basic) obsahuje primární a rozšířené oddíly s logickými jednotkami; dynamický disk (dynamic) umožňuje svazky přes více disků (prostý, rozložený, zrcadlený, RAID-5). Dnes se místo toho častěji používají Prostory úložiště (Storage Spaces).",
        "Systémy souborů: NTFS (výchozí, oprávnění, šifrování EFS, komprese, žurnálování, kvóty), FAT32 (kompatibilita, soubor max. 4 GB), exFAT (flash disky, velké soubory) a ReFS (odolný, pro servery a Dev Drive). Formátování smaže data na svazku; rychlé formátování pouze vytvoří novou tabulku.",
        "Operace: inicializace nového disku, Nový prostý svazek, Změnit písmeno jednotky a cesty, Připojit do prázdné složky NTFS, Zmenšit a Rozšířit svazek (jen do sousedního nepřiděleného místa), Odstranit svazek a Vytvořit/Připojit virtuální pevný disk (VHD/VHDX). V příkazovém řádku slouží k témuž nástroj diskpart (např. list disk, select disk, clean, create partition primary, format fs=ntfs quick) – pozor, příkaz clean nevratně smaže tabulku oddílů.",
        "Údržba a šifrování: Defragmentovat a optimalizovat jednotky (dfrgui) spouští u HDD defragmentaci a u SSD příkaz TRIM; Vyčištění disku (cleanmgr) a Řízení úložiště (Storage Sense) odstraňují dočasné soubory; kontrola chyb chkdsk /f. Edice Pro a vyšší nabízí plný BitLocker, edice Home zjednodušené Šifrování zařízení (Device Encryption)."
      ],
      priklady: [
        "diskmgmt.msc → pravý klik na disk D: → Zmenšit svazek → vznikne nepřidělené místo → Nový prostý svazek E:.",
        "Připojení flash disku bez písmena: Změnit písmeno jednotky a cesty → Přidat → vybrat písmeno."
      ]
    },
    {
      nadpis: "Virtuální plochy",
      minuty: 2.5,
      body: [
        "Virtuální plochy (Virtual Desktops, Zobrazení úloh) umožňují rozdělit otevřené aplikace do více oddělených pracovních ploch – např. škola, práce a zábava. Aplikace běží dál, jen jsou skryté na jiné ploše.",
        "Zobrazení úloh se otevírá tlačítkem na hlavním panelu nebo Win+Tab. Zkratky: Win+Ctrl+D vytvoří novou plochu a přepne na ni, Win+Ctrl+šipka vlevo/vpravo přepíná mezi plochami, Win+Ctrl+F4 aktuální plochu zavře (aplikace se přesunou na sousední).",
        "Okno přesuneme na jinou plochu přetažením v Zobrazení úloh nebo pravým tlačítkem → Přesunout do. Volba „Zobrazit toto okno na všech plochách“ a „Zobrazit okna této aplikace na všech plochách“ umožňuje sdílet okno napříč plochami.",
        "Ve Windows 11 lze každé ploše nastavit vlastní název a pozadí (pravý klik na plochu v Zobrazení úloh → Zvolit pozadí). Nastavení → Systém → Multitasking určuje, zda se na hlavním panelu a při Alt+Tab zobrazí okna ze všech ploch nebo jen z aktuální.",
        "Související: Snap layouts a Snap groups, Alt+Tab přepíná okna, Win+D zobrazí plochu. Plochy se zachovají i po restartu, avšak otevřené aplikace se musí spustit znovu. Nejde o virtualizaci: neoddělují se procesy ani zdroje."
      ],
      priklady: [
        "Win+Ctrl+D → nová plocha pro prezentaci; Win+Ctrl+← → návrat na plochu s dokumentem."
      ]
    },
    {
      nadpis: "Závěr",
      minuty: 0.5,
      body: [
        "Windows 11 spojuje kancelářské a komunikační nástroje (včetně nového Outlooku, Teams a Propojení s telefonem) se správou úložiště a přehlednou organizací práce.",
        "Znalost knihoven, správy disků (MBR/GPT, NTFS/exFAT, diskmgmt.msc) a virtuálních ploch vede k efektivnější práci se soubory i více okny najednou.",
        "Před jakýmkoli zásahem do diskových oddílů nebo formátováním je vždy nutné ověřit cílový disk a mít aktuální zálohu důležitých dat."
      ],
      priklady: []
    }
  ],
  doplnujici: [
    "Jaký je rozdíl mezi MBR a GPT a proč Windows 11 vyžaduje GPT/UEFI?",
    "Jak rozdělíte jeden disk na dva oddíly bez ztráty dat?",
    "Co je knihovna a v čem se liší od běžné složky?",
    "Jaký je rozdíl mezi systémy souborů NTFS, FAT32 a exFAT? Který zvolíte pro flash disk?",
    "Jak bezpečně vytvoříte novou virtuální plochu a přesunete do ní okno? Jaké zkratky znáte?"
  ]
});

/* ===================== 13 ===================== */
window.QUESTIONS.push({
  id: 13,
  skupina: "Windows",
  nazev: "Windows 11. Správa hardwarových zařízení a ovladačů, údržba systému (aktualizace, zálohování, obnovení).",
  bloky: [
    {
      nadpis: "Úvod",
      minuty: 1,
      body: [
        "Operační systém zprostředkuje komunikaci mezi programy a hardwarem. Hardware ovládají ovladače (drivery), které systému sdělují, jak se zařízením pracovat.",
        "Téma se dělí na dvě části: správa zařízení a ovladačů a údržba systému, tedy aktualizace, zálohování a obnovení.",
        "Cíl údržby je stabilita, bezpečnost a schopnost obnovit data i systém po poruše."
      ],
      priklady: []
    },
    {
      nadpis: "Správce zařízení (Device Manager)",
      minuty: 2.5,
      body: [
        "Správce zařízení (devmgmt.msc, nebo Win+X → Správce zařízení) zobrazuje strom všech zařízení nainstalovaných v počítači: procesory, diskové jednotky, grafické karty, síťové adaptéry, zvuk, USB řadiče, tiskové fronty, rozhraní HID aj.",
        "Chybové stavy: žlutý trojúhelník s vykřičníkem znamená problém s ovladačem nebo zařízením (kód chyby např. 28 – chybí ovladač, 43 – zařízení ohlásilo problém); šipka dolů označuje zakázané zařízení; neznámé zařízení značí chybějící ovladač.",
        "Pravým tlačítkem nebo ve vlastnostech: Aktualizovat ovladač, Zakázat zařízení, Odinstalovat zařízení a Vyhledat změny hardwaru. Karta Podrobnosti ukazuje ID hardwaru (VID/PID, PCI\\VEN_…), podle kterých lze ovladač dohledat.",
        "Nabídka Zobrazit umožňuje zobrazit skrytá zařízení (např. odpojená zařízení) a zařízení podle připojení nebo podle ovladače. Na kartě Události jsou záznamy o instalaci.",
        "Plug and Play (PnP) automaticky rozpozná připojené zařízení a nainstaluje ovladač; Windows jej hledá v úložišti ovladačů (DriverStore) a ve službě Windows Update. Zařízení najdeme také v Nastavení → Bluetooth a zařízení."
      ],
      priklady: [
        "Win+X → Správce zařízení → Síťové adaptéry → pravý klik na Wi-Fi adaptér → Zakázat / Povolit (restart adaptéru).",
        "pnputil /enum-drivers – seznam balíčků ovladačů v systému."
      ]
    },
    {
      nadpis: "Ovladače (drivers)",
      minuty: 2.5,
      body: [
        "Ovladač je software, který překládá obecné příkazy systému na příkazy konkrétního zařízení. Je to soubor .sys, .dll a informační soubor .inf; ovladače běží v jádře nebo v uživatelském režimu. Špatný ovladač může způsobit modrou obrazovku (BSOD).",
        "Aktualizace: Windows Update (Nastavení → Windows Update → Upřesnit možnosti → Volitelné aktualizace → Aktualizace ovladačů); webové stránky výrobce (NVIDIA, AMD, Intel, výrobce notebooku); ve Správci zařízení Aktualizovat ovladač → Vyhledat ovladače automaticky nebo Vyhledat ovladače v počítači.",
        "Vrátit zpět ovladač (Roll Back Driver) na kartě Ovladač vlastností zařízení obnoví předchozí verzi po neúspěšné aktualizaci; je dostupné, pokud předchozí verze existuje. Odinstalováním zařízení s volbou Pokusit se odebrat ovladač pro toto zařízení lze ovladač odstranit a nechat nainstalovat znovu.",
        "Podepisování ovladačů: ve Windows 11 musí být ovladače v režimu jádra digitálně podepsané (Microsoft WHQL, nebo podepsané přes Microsoft Hardware Dev Center). Nepodepsaný ovladač nelze běžně nainstalovat; dočasně jde zakázat vynucení podpisu ve Spuštění s upřesněným nastavením.",
        "Příkazy a nástroje: pnputil (správa ovladačů), driverquery (seznam ovladačů), sigverif (ověření podpisu souborů), dxdiag (grafika a zvuk), Zařízení a tiskárny. Windows 11 pro x64 i ARM vyžadují ovladače odpovídající architektuře."
      ],
      priklady: [
        "Po aktualizaci grafického ovladače se objevují artefakty → Správce zařízení → Grafické adaptéry → Vlastnosti → Ovladač → Vrátit zpět ovladač.",
        "driverquery /v – podrobný výpis ovladačů."
      ]
    },
    {
      nadpis: "Aktualizace systému (Windows Update)",
      minuty: 2.5,
      body: [
        "Windows Update je v Nastavení → Windows Update. Aktualizace se dělí na kvalitativní (měsíční opravy chyb a zabezpečení, tzv. Patch Tuesday – druhé úterý v měsíci), aktualizace funkcí (jednou ročně, např. 24H2, 25H2), aktualizace ovladačů, definic (Microsoft Defender) a volitelné aktualizace.",
        "Nastavení: Pozastavit aktualizace (o 1 až 5 týdnů), Aktivní hodiny (kdy se nebude restartovat), Historie aktualizací (včetně Odinstalovat aktualizace), Upřesnit možnosti (přijímání aktualizací dalších produktů Microsoft, Optimalizace doručování – stahování části aktualizací od jiných počítačů, měřené připojení).",
        "Proč aktualizovat: opravy zranitelností (chrání před malwarem a ransomwarem), nové funkce, kompatibilita hardwaru a konec podpory starých verzí – podpora Windows 10 skončila 14. října 2025. Edice Home a Pro mají u každé verze funkcí podporu 24 měsíců (Enterprise a Education 36 měsíců).",
        "Aktualizace se mohou nezdařit; k opravě slouží Poradce při potížích, příkazy sfc /scannow a DISM /Online /Cleanup-Image /RestoreHealth, ruční instalace z Katalogu Microsoft Update. Ve firmách se aktualizace spravují centrálně (WSUS, Intune, skupinové zásady).",
        "Doporučení: před velkými aktualizacemi zálohovat, nerušit instalaci a nechat počítač dostatečně nabitý. Po aktualizaci funkcí lze v prvních dnech vrátit předchozí verzi (Nastavení → Systém → Obnovení → Vrátit se zpět; omezeno obvykle na 10 dní)."
      ],
      priklady: [
        "Nastavení → Windows Update → Zkontrolovat aktualizace → Restartovat nyní.",
        "sfc /scannow v příkazovém řádku jako správce – kontrola a oprava poškozených systémových souborů."
      ]
    },
    {
      nadpis: "Zálohování",
      minuty: 2.5,
      body: [
        "Záloha je kopie dat uložená odděleně od originálu; chrání před poruchou disku, smazáním, krádeží, malwarem. Pravidlo 3-2-1: tři kopie dat, na dvou různých médiích, jedna mimo pracoviště (např. cloud). Rozlišujeme plnou, rozdílovou a přírůstkovou zálohu.",
        "Zálohování Windows (Windows Backup): aplikace, která pomocí účtu Microsoft a OneDrive zálohuje složky (Plocha, Dokumenty, Obrázky), nastavení, hesla a seznam aplikací; při nastavení nového počítače se obnoví. Obsah nad bezplatnou kapacitu 5 GB vyžaduje předplatné.",
        "Historie souborů (File History, v Ovládacích panelech): pravidelně kopíruje soubory z knihoven, Plochy, Kontaktů a Oblíbených na externí disk nebo síťové umístění a uchovává předchozí verze souborů; obnova pomocí Obnovit osobní soubory.",
        "Zálohování a obnovení (Windows 7) v Ovládacích panelech vytvoří obraz systému (system image) celého disku a lze z něj obnovit počítač; funkce je označena jako zastaralá, ale stále funguje. Zálohovat lze také příkazy robocopy nebo wbadmin, případně nástroji třetích stran (Veeam, Macrium, Acronis).",
        "Další prvky: synchronizace OneDrive (ochrana složek), Předchozí verze souborů (Shadow Copy), disk pro obnovení na USB (Vytvořit jednotku pro obnovení) a zálohování na externí disk šifrovaný BitLocker To Go. Zálohu je třeba pravidelně testovat obnovou."
      ],
      priklady: [
        "Nastavení → Účty → Zálohování Windows → zapnout synchronizaci složek Plocha, Dokumenty a Obrázky.",
        "robocopy D:\\Data E:\\Zaloha /MIR – zrcadlová kopie složky."
      ]
    },
    {
      nadpis: "Obnovení systému a údržba",
      minuty: 3.5,
      body: [
        "Obnovení systému (System Restore, rstrui.exe) vrátí systémové soubory, registr a ovladače do dřívějšího bodu obnovení; osobní dokumenty nemění. Zapíná se ve Vlastnostech systému → Ochrana systému (sysdm.cpl) pro vybraný disk, body se vytvářejí před instalací aktualizací a ovladačů nebo ručně.",
        "Obnovit tento počítač (Reset this PC): Nastavení → Systém → Obnovení. Volba Zachovat mé soubory přeinstaluje Windows a ponechá osobní data, ale odstraní aplikace a nastavení; volba Odebrat vše vymaže vše. Zdroj instalace: Stažení z cloudu nebo Místní přeinstalace.",
        "Další možnosti: Opravit problémy pomocí Windows Update (přeinstalace aktuální verze beze ztráty dat), Upřesněné spuštění (WinRE – Oprava spouštění, Obnovení z image systému, Příkazový řádek), disk pro obnovení a čistá instalace z USB (Media Creation Tool, ISO).",
        "Preventivní údržba: pravidelné aktualizace, Microsoft Defender (Zabezpečení Windows), Řízení úložiště a Vyčištění disku, odinstalace nepoužívaných programů, správa programů po spuštění, optimalizace disku (defragmentace u HDD, TRIM u SSD) a kontrola stavu disku (chkdsk, S.M.A.R.T.).",
        "Opravné příkazy: sfc /scannow, DISM /Online /Cleanup-Image /RestoreHealth, chkdsk C: /f, bootrec /fixmbr nebo /rebuildbcd z WinRE. Údržbu je možné automatizovat Plánovačem úloh a automatickou údržbou systému Windows.",
        "Zásady: nejprve zálohovat, pak provádět změny; používat nejméně destruktivní řešení jako první – Obnovení systému, pak Oprava, pak Reset, nakonec čistá instalace."
      ],
      priklady: [
        "sysdm.cpl → Ochrana systému → Vytvořit… → pojmenuji bod „Před instalací ovladače“.",
        "Nastavení → Systém → Obnovení → Obnovit počítač → Zachovat mé soubory → Stažení z cloudu."
      ]
    },
    {
      nadpis: "Závěr",
      minuty: 0.5,
      body: [
        "Správa zařízení a ovladačů (devmgmt.msc, pnputil) zajišťuje spolehlivou komunikaci s hardwarem a rychlé vrácení problematické aktualizace ovladače.",
        "Pravidelná údržba – včasné aktualizace, kontrola integrity (sfc, DISM) a zálohování podle pravidla 3-2-1 – výrazně snižuje riziko výpadku i ztráty dat.",
        "Při obnově systému postupujeme vždy od nejméně destruktivních metod (bod obnovení) až po reset nebo čistou instalaci."
      ],
      priklady: []
    }
  ],
  doplnujici: [
    "Co udělat, když po aktualizaci ovladače přestane fungovat zařízení nebo systém spadne do modré obrazovky?",
    "Jaký je rozdíl mezi Historií souborů, Zálohováním Windows a obrazem systému?",
    "Jaký je rozdíl mezi Obnovením systému a Obnovit tento počítač?",
    "Co je to kvalitativní aktualizace a aktualizace funkcí? Kdy vychází Patch Tuesday?",
    "Jak ověříte a opravíte poškozené systémové soubory?"
  ]
});

/* ===================== 14 ===================== */
window.QUESTIONS.push({
  id: 14,
  skupina: "Windows",
  nazev: "Windows 11. Poradce při řešení potíží, zobrazení podrobností o systému, konzola MMC, plánování úloh.",
  bloky: [
    {
      nadpis: "Úvod",
      minuty: 1,
      body: [
        "Správce systému potřebuje nástroje, které umožní najít a opravit problém, zjistit přesné parametry počítače, centrálně spravovat součásti systému a automatizovat opakující se činnosti.",
        "Téma obsahuje čtyři části: Poradce při potížích (Troubleshooters), podrobnosti o systému (Informace o systému, msinfo32), konzolu MMC a Plánovač úloh.",
        "Většina nástrojů je dostupná v nabídce Nástroje systému Windows (Windows Tools) nebo příkazem v dialogu Spustit (Win+R)."
      ],
      priklady: []
    },
    {
      nadpis: "Poradce při řešení potíží (Troubleshooters)",
      minuty: 3,
      body: [
        "Poradce při potížích jsou automatické diagnostické nástroje, které zkontrolují typickou příčinu problému, zkusí ji opravit nebo doporučí postup. Ve Windows 11 se otevírají v Nastavení → Systém → Řešení potíží → Další poradci při potížích.",
        "K dispozici jsou poradci pro Internetová připojení, Síťový adaptér, Tiskárnu, Windows Update, Přehrávání zvuku, Nahrávání zvuku, Bluetooth, Kameru, Vyhledávání a indexování, Kompatibilitu programů, Napájení, Aplikace z Microsoft Store a další; jejich spuštění: Nastavení → Systém → Řešení potíží → Spustit.",
        "Princip: poradce detekuje problém, zobrazí nález (např. chybně nastavený DNS) a použije opravu; některé opravy vyžadují oprávnění správce. Zobrazí se i historie spuštěných poradců a lze zobrazit podrobné informace o provedených krocích.",
        "Microsoft postupně nahrazuje starší poradce založené na nástroji MSDT (Microsoft Support Diagnostic Tool) aplikací Získat pomoc (Get Help), takže některé poradce otevře právě tato aplikace. Příkaz msdt.exe se vyřazuje mimo jiné kvůli zranitelnosti Follina z roku 2022.",
        "Další diagnostické nástroje, které poradci doplňují: Prohlížeč událostí, Spolehlivost systému, Diagnostika paměti Windows (mdsched), Windows Update Troubleshooter, příkazy sfc, DISM, chkdsk, ipconfig/ping/tracert pro síť a režim bezpečného spuštění."
      ],
      priklady: [
        "Nefunguje internet: Nastavení → Systém → Řešení potíží → Další poradci → Internetová připojení → Spustit.",
        "mdsched.exe – Diagnostika paměti Windows po restartu otestuje RAM."
      ]
    },
    {
      nadpis: "Zobrazení podrobností o systému",
      minuty: 3,
      body: [
        "Základní údaje: Nastavení → Systém → Informace (About) nebo Win+Pause. Zobrazí název zařízení, procesor, nainstalovanou RAM, ID zařízení, typ systému (64bitový), a pod Specifikace Windows edici (Home, Pro), verzi (např. 24H2), datum instalace a sestavení OS.",
        "Informace o systému (msinfo32.exe) je podrobný přehled: Souhrn systému (BIOS/UEFI, režim zavádění, zabezpečené spuštění, model základní desky, verze OS), Hardwarové prostředky (IRQ, DMA, V/V), Součásti (displej, úložiště, síť, USB, zvuk) a Softwarové prostředí (ovladače, běžící úlohy, služby, proměnné prostředí). Údaje lze exportovat do .nfo a .txt.",
        "Další zdroje: winver (verze Windows), dxdiag (grafika, zvuk, DirectX), příkaz systeminfo v příkazovém řádku, Správce úloh (karta Výkon), Správce zařízení, Správa disků; v PowerShellu Get-ComputerInfo nebo Get-CimInstance Win32_BIOS. Dřívější příkaz wmic je zastaralý.",
        "Podrobnosti o síti: ipconfig /all (IP, MAC, DNS, DHCP), getmac, netstat. Údaje o napájení: powercfg /batteryreport vytvoří zprávu o baterii a powercfg /energy zprávu o spotřebě. Teploty a senzory lze číst nástroji třetích stran (HWiNFO).",
        "Využití: dohledání verze BIOSu pro aktualizaci, ověření, zda počítač splňuje požadavky Windows 11 (TPM 2.0, UEFI, Secure Boot), inventura firemních počítačů a odeslání údajů technické podpoře."
      ],
      priklady: [
        "Win+R → msinfo32 → Souhrn systému → Režim BIOSu: UEFI, Stav zabezpečeného spuštění: Zapnuto.",
        "systeminfo | find \"OS Name\" – výpis názvu operačního systému."
      ]
    },
    {
      nadpis: "Konzola MMC (Microsoft Management Console)",
      minuty: 3.5,
      body: [
        "MMC (mmc.exe) je jednotný rámec pro správu systému. Samotná konzola je prázdné okno, do kterého se přidávají moduly snap-in; každý modul spravuje určitou část systému. Uložená konzola má příponu .msc.",
        "Vlastní konzolu vytvoříme: Win+R → mmc → Soubor → Přidat nebo odebrat modul snap-in → vybrat moduly (např. Správa počítače, Služby, Prohlížeč událostí, Certifikáty, Brána Windows Defender Firewall) → OK → Uložit jako .msc. Režimy: Autorský (úpravy) nebo uživatelský (jen používání, omezený).",
        "Hotové konzoly: compmgmt.msc (Správa počítače), devmgmt.msc (Správce zařízení), diskmgmt.msc (Správa disků), services.msc (Služby), eventvwr.msc (Prohlížeč událostí), perfmon.msc (Sledování výkonu), taskschd.msc (Plánovač úloh), certmgr.msc (Certifikáty), wf.msc (Brána firewall), lusrmgr.msc (Místní uživatelé a skupiny – jen Pro/Enterprise), gpedit.msc (Zásady skupiny – jen Pro/Enterprise), secpol.msc (Místní zásady zabezpečení), fsmgmt.msc (Sdílené složky).",
        "Správa počítače sdružuje Nástroje systému (Plánovač úloh, Prohlížeč událostí, Sdílené složky, Místní uživatelé a skupiny, Výkon, Správce zařízení), Úložiště (Správa disků) a Služby a aplikace. MMC může spravovat i vzdálený počítač (Připojit k jinému počítači).",
        "Výhody: jednotné prostředí, možnost vlastní sestavy nástrojů, delegování (omezené konzole pro méně zkušené správce) a vzdálená správa. Modul snap-in vyžaduje často oprávnění správce (UAC).",
        "Prohlížeč událostí (eventvwr.msc) je klíčový pro diagnostiku: protokoly Aplikace, Zabezpečení, Instalace, Systém a Předané události; úrovně Informace, Upozornění, Chyba, Kritické; každá událost má ID, zdroj a čas. Dá se filtrovat a vytvořit k ní úlohu."
      ],
      priklady: [
        "mmc → Přidat moduly Služby + Prohlížeč událostí + Správa disků → uložit jako moje-sprava.msc na plochu.",
        "services.msc → služba Windows Update → Vlastnosti → Typ spouštění: Ručně / Automaticky."
      ]
    },
    {
      nadpis: "Plánování úloh (Plánovač úloh, Task Scheduler)",
      minuty: 4,
      body: [
        "Plánovač úloh (taskschd.msc) automaticky spouští programy, skripty nebo příkazy v určitém čase nebo při určité události. Služba Plánovač úloh (Schedule) běží na pozadí; sám Windows ho používá pro údržbu, aktualizace i diagnostiku.",
        "Knihovna plánovače úloh obsahuje stromovou strukturu úloh (Microsoft → Windows → …). Vytvoření: akce Vytvořit základní úlohu (průvodce) nebo Vytvořit úlohu (podrobné nastavení). Úlohu lze Spustit, Ukončit, Zakázat, Exportovat do XML a Importovat.",
        "Spouštěče (Triggers): jednou, denně, týdně, měsíčně, při spuštění počítače, při přihlášení, při nečinnosti, při události (z Prohlížeče událostí), při připojení nebo odpojení od relace. Lze nastavit opakování, zpoždění, dobu platnosti a odložení.",
        "Akce (Actions): Spustit program (program/skript, argumenty, počáteční složka) – odesílání e-mailů a zobrazování zpráv jsou zastaralé. Podmínky (Conditions): spustit jen při nečinnosti, při napájení ze sítě, při dostupnosti sítě, probudit počítač. Nastavení (Settings): spustit co nejdříve po zmeškání, opakovat při selhání, ukončit po určité době.",
        "Karta Obecné: název, popis, uživatelský účet (např. SYSTEM), volba Spustit bez ohledu na přihlášení uživatele a Spustit s nejvyššími oprávněními, nastavení „Konfigurovat pro“ Windows 10/11. Historie úlohy zobrazuje výsledky spuštění (kód návratu 0x0 = úspěch).",
        "Příkazový řádek a bezpečnost: schtasks /create /tn „Záloha“ /tr „C:\\skripty\\zaloha.bat“ /sc daily /st 20:00 (dále /query, /run, /delete) a v PowerShellu Register-ScheduledTask. Plánovač slouží k zálohám, čištění či restartu služeb (v Linuxu obdobou je cron, pro trvalý běh jsou služby Windows); protože ho zneužívá i malware k perzistenci, je nutné úlohy kontrolovat."
      ],
      priklady: [
        "taskschd.msc → Vytvořit základní úlohu → Denně ve 20:00 → Spustit program zaloha.bat.",
        "schtasks /create /tn Zaloha /tr C:\\skripty\\zaloha.bat /sc daily /st 20:00"
      ]
    },
    {
      nadpis: "Závěr",
      minuty: 0.5,
      body: [
        "Poradci při potížích a Prohlížeč událostí pomáhají rychle odhalit příčinu závady, zatímco msinfo32 a příkazy jako systeminfo poskytují přesné údaje o hardwaru i systému.",
        "Konzola MMC umožňuje sjednotit správu více oblastí do jednoho přehledného rozhraní a sdílet či delegovat administrátorské nástroje.",
        "Plánovač úloh automatizuje rutinní údržbu a zálohy, přičemž pravidelná kontrola naplánovaných úloh je důležitá i z pohledu bezpečnosti."
      ],
      priklady: []
    }
  ],
  doplnujici: [
    "Jak zjistíte verzi Windows, instalovanou paměť RAM a zda počítač běží v režimu UEFI?",
    "Co je to snap-in a jak vytvoříte vlastní konzolu MMC?",
    "Jak naplánujete automatické spuštění zálohovacího skriptu každý večer a jaké parametry nastavíte?",
    "Jak byste postupovali, když nefunguje připojení k internetu?",
    "K čemu slouží Prohlížeč událostí a jak se liší jednotlivé protokoly?"
  ]
});

/* ===================== 15 ===================== */
window.QUESTIONS.push({
  id: 15,
  skupina: "Windows",
  nazev: "Windows 11. Multimédia, uživatelské účty, Internet, sítě, sdílení.",
  bloky: [
    {
      nadpis: "Úvod",
      minuty: 1,
      body: [
        "Windows 11 je určen pro práci s multimédii, pro více uživatelů na jednom zařízení a pro každodenní komunikaci i práci v počítačové síti.",
        "Téma spojuje pět provázaných oblastí: multimédia (zvuk, obraz, video), uživatelské účty a jejich oprávnění, připojení k Internetu, konfiguraci sítí a sdílení zdrojů.",
        "Základní myšlenkou je bezpečná práce: každý uživatel má vlastní účet s přiměřenými právy a síťové zdroje se sdílejí pouze tam, kde je to potřeba."
      ],
      priklady: []
    },
    {
      nadpis: "Multimédia",
      minuty: 3,
      body: [
        "Přehrávání: aplikace Přehrávač médií (Media Player) nahradil Groove Music a přehrává hudbu i video; Windows Media Player Legacy zůstává dostupný. Aplikace Fotky (Photos) spravuje a upravuje obrázky; Kamera, Hlasový záznamník (Sound Recorder) a Nástroj pro výstřižky nahrávají obraz a zvuk.",
        "Úprava videa: Clipchamp je vestavěný editor videa; Xbox Game Bar (Win+G) nahrává hry a obrazovku. Kodeky (kodér/dekodér) určují formát (MP3, AAC, H.264, HEVC/H.265, AV1); některé, např. HEVC, vyžadují rozšíření z Microsoft Store. Kontejnery: MP4, MKV, AVI.",
        "Zvuk: Nastavení → Systém → Zvuk – výběr výstupního a vstupního zařízení, hlasitost jednotlivých aplikací (Směšovač hlasitosti), prostorový zvuk (Windows Sonic, Dolby Atmos) a testování mikrofonu; výstup lze přepínat z Rychlého nastavení (Win+A). Zvukové služby: Windows Audio.",
        "Obraz: Nastavení → Systém → Zobrazení – rozlišení, měřítko (DPI), obnovovací frekvence, HDR, Auto HDR, Noční světlo, více monitorů (Win+P: jen počítač, duplikovat, rozšířit, jen druhá obrazovka). DirectX (dxdiag) je technologie pro grafiku a hry, ovladače grafické karty zásadně ovlivňují výkon.",
        "Bezdrátové promítání: Win+K (Miracast), Bluetooth zařízení (sluchátka, reproduktory). Formáty obrázků: JPEG, PNG, WebP, HEIC (vyžaduje rozšíření)."
      ],
      priklady: [
        "Win+P → Rozšířit – připojený projektor funguje jako druhý monitor.",
        "Win+G → Zachytit → nahrát video aplikace."
      ]
    },
    {
      nadpis: "Uživatelské účty",
      minuty: 3,
      body: [
        "Typy účtů: místní účet (uložen jen v počítači) a účet Microsoft (online, synchronizace nastavení, OneDrive, Microsoft Store). Instalace Windows 11 Home vyžaduje při nastavení připojení k internetu a účet Microsoft; Pro umožňuje i místní účet. Pracovní nebo školní účty používají Microsoft Entra ID (dříve Azure AD) nebo doménu Active Directory.",
        "Úrovně oprávnění: Správce (Administrator – plná práva) a Standardní uživatel (nemůže instalovat software pro všechny ani měnit systém). Vestavěné účty Administrator a Host (Guest) jsou ve výchozím stavu zakázané. Pro běžnou práci se doporučuje používat standardní účet.",
        "Správa: Nastavení → Účty → Rodina a další uživatelé (přidat účet, změnit typ účtu, odebrat), příkaz netplwiz (Pokročilé uživatelské účty), lusrmgr.msc (Místní uživatelé a skupiny – Pro), Správa počítače, příkazy net user a net localgroup. Dětský účet lze řídit službou Microsoft Family Safety (časové limity, filtrování webu).",
        "Zabezpečení: Řízení uživatelských účtů (UAC) vyžaduje potvrzení při změnách vyžadujících práva správce; Windows Hello (PIN, otisk prstu, rozpoznání obličeje) je vázáno na zařízení; silná hesla, dvoufázové ověření, zásady hesel. Zámek obrazovky Win+L, přepínání uživatelů a odhlášení, uživatelské profily C:\\Users\\jméno.",
        "Skupiny: Administrators, Users, Guests a další (např. Backup Operators, Remote Desktop Users) – oprávnění lze přidělit skupině namísto jednotlivým uživatelům. Principle of least privilege: dát jen nutná práva."
      ],
      priklady: [
        "Nastavení → Účty → Rodina a další uživatelé → Přidat někoho jiného → Přidat uživatele bez účtu Microsoft.",
        "net user zak Heslo123 /add – vytvoření místního účtu z příkazového řádku."
      ]
    },
    {
      nadpis: "Internet a síťové připojení",
      minuty: 3,
      body: [
        "Připojení k Internetu: Ethernet (kabel, RJ-45), Wi-Fi (standardy Wi-Fi 5, 6, 6E, 7; Nastavení → Síť a internet → Wi-Fi), mobilní data a Mobilní hotspot. Režim Letadlo vypíná všechna bezdrátová připojení. Měřené připojení omezuje stahování na datech s limitem. Další: VPN a Proxy.",
        "Protokol TCP/IP: IP adresa (IPv4 32 bitů, IPv6 128 bitů), maska podsítě, výchozí brána, DNS server. Adresy přiděluje DHCP automaticky, nebo se nastaví staticky (Vlastnosti síťového adaptéru → Protokol IP verze 4). Adaptéry se otevírají příkazem ncpa.cpl.",
        "Diagnostika sítě: ipconfig /all, ipconfig /release a /renew, ipconfig /flushdns, ping (dostupnost), tracert (trasa), nslookup (DNS), netstat -ano (spojení a porty), Obnovení sítě (Network Reset) v Nastavení. Poradce při potížích s Internetem.",
        "Prohlížeč Microsoft Edge (jádro Chromium), alternativy Chrome, Firefox. Bezpečnost: Zabezpečení Windows (antivirus Microsoft Defender), Brána firewall (wf.msc), SmartScreen, HTTPS, aktualizace a opatrnost před phishingem. Veřejné Wi-Fi je nutné používat opatrně, popřípadě přes VPN.",
        "Profil sítě: Veřejná (výchozí, počítač je skrytý, sdílení omezeno) a Soukromá (důvěryhodná, zjišťování zařízení povoleno). Rozlišujeme sítě LAN, WAN, WLAN, pracovní skupinu (Workgroup, malé sítě) a doménu (Active Directory, centrální správa uživatelů)."
      ],
      priklady: [
        "ipconfig /all – zobrazí IP adresu, MAC adresu, bránu a DNS; ping 8.8.8.8 – test spojení; nslookup seznam.cz – test DNS.",
        "Nastavení → Síť a internet → Upřesnit nastavení sítě → Obnovení sítě."
      ]
    },
    {
      nadpis: "Sdílení v síti",
      minuty: 4,
      body: [
        "Sdílení složek: pravé tlačítko na složku → Vlastnosti → Sdílení → Sdílet… (jednoduché sdílení konkrétním uživatelům) nebo Upřesnit sdílení (název sdílené položky, počet uživatelů, oprávnění: Čtení, Změna, Úplné řízení). Sdílená složka je dostupná na adrese \\\\NAZEVPOCITACE\\sdilena_slozka. Správu sdílených složek zobrazí fsmgmt.msc.",
        "Dvě vrstvy oprávnění: oprávnění sdílení (platí jen při přístupu přes síť) a oprávnění NTFS (platí vždy, lokálně i přes síť). Výsledné oprávnění je to přísnější z obou. Doporučuje se sdílení nastavit volněji a řídit přístup pomocí NTFS.",
        "Nastavení → Síť a internet → Upřesnit nastavení sítě → Upřesněná nastavení sdílení: Zjišťování sítě, Sdílení souborů a tiskáren, Sdílení veřejných složek a Sdílení chráněné heslem (přístup jen s účtem a heslem na hostiteli). HomeGroup (Domácí skupina) byl odstraněn ve Windows 10 verze 1803.",
        "Mapování síťové jednotky: Průzkumník → Tento počítač → Připojit síťovou jednotku (písmeno, cesta), nebo příkaz net use Z: \\\\server\\sdileni /persistent:yes. Skryté administrativní sdílení (C$, ADMIN$, IPC$) slouží správcům. Protokol sdílení souborů je SMB (port 445); starý SMBv1 je z bezpečnostních důvodů vypnutý.",
        "Sdílení tiskáren a další způsoby: Nastavení → Bluetooth a zařízení → Tiskárny a skenery → Vlastnosti tiskárny → Sdílení (připojení přes \\\\počítač\\tiskárna). Pro rychlý přenos slouží Sdílení v okolí (Nearby Sharing přes Bluetooth/Wi-Fi) a sdílení odkazem přes OneDrive.",
        "Vzdálená plocha (RDP) a bezpečnost: RDP umožňuje ovládat počítač na dálku přes port 3389 (hostitelem může být jen edice Pro a vyšší, klientem jakákoliv; nutná silná hesla a NLA). Celkově platí: sdílet jen nutné složky, nepoužívat „Všichni – úplné řízení“, mít zapnutý firewall a na cizích sítích profil Veřejná."
      ],
      priklady: [
        "Složka Projekty → Vlastnosti → Sdílení → Upřesnit sdílení → Název: Projekty → Oprávnění: Čtení pro skupinu Všichni → v počítači klienta \\\\PC01\\Projekty.",
        "net use Z: \\\\PC01\\Projekty /persistent:yes – připojení síťové jednotky Z:."
      ]
    },
    {
      nadpis: "Závěr",
      minuty: 1,
      body: [
        "Windows 11 nabízí bohatou podporu multimédií, správu více uživatelů s různými právy, připojení do Internetu a sítí a sdílení zdrojů.",
        "Při práci v síti je klíčová bezpečnost: správné účty a oprávnění, firewall, aktualizace a opatrné sdílení.",
        "Vše se spravuje v Nastavení, v Ovládacích panelech a v konzolách MMC, a znalost příkazů (ipconfig, net use, net user) je pro správce velkou výhodou."
      ],
      priklady: []
    }
  ],
  doplnujici: [
    "Jaký je rozdíl mezi místním účtem a účtem Microsoft? Jaké jsou výhody a nevýhody?",
    "Jaký je rozdíl mezi oprávněním sdílení a oprávněním NTFS a které platí při přístupu přes síť?",
    "Jak nastavíte statickou IP adresu a kdy je to vhodnější než DHCP?",
    "Co je pracovní skupina a doména? Kdy se použijí?",
    "Proč není vhodné používat účet správce pro běžnou práci a co je UAC?"
  ]
});
