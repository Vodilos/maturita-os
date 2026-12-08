window.QUESTIONS = window.QUESTIONS || [];

/* ===================== 11 ===================== */
window.QUESTIONS.push({
  id: 11,
  skupina: "Windows",
  nazev: "Windows 11. Sledování prostředků, rychlý pomocník, záznam postupu při potížích, spuštění systému s upřesněným nastavením.",
  bloky: [
    {
      nadpis: "Úvod: diagnostika a sledování prostředků",
      minuty: 1,
      body: [
        "Základní prostředky počítače: operační systém spravuje čtyři klíčové zdroje – procesor (`CPU`), operační paměť (`RAM`), diskový subsystém (`I/O`) a síť, přičemž u graficky náročných aplikací se sleduje i grafický adaptér (`GPU`).",
        "Hledání úzkého hrdla: pokud počítač zpomaluje nebo zamrzá, je cílem diagnostiky určit konkrétní přetížený prostředek (bottleneck) a proces, který jej blokuje nebo nadměrně spotřebovává.",
        "Stupňovaná sada nástrojů: Windows 11 nabízí diagnostiku od rychlého přehledu ve `Správci úloh` (`taskmgr.exe`) přes detailní `Sledování prostředků` (`resmon.exe`) až po dlouhodobé grafy a čítače v `Sledování výkonu` (`perfmon.exe`).",
        "Čtyři pilíře tématu: měření a analýza zátěže systému, vzdálená asistence přes `Rychlého pomocníka`, zachycení chyby pomocí `Záznamu postupu při potížích` (a jeho moderních náhrad) a obnova nespustitelného systému v `Windows RE`.",
        "Metodika a bezpečnost: při hledání závad postupujeme vždy od nejméně invazivních kroků, měníme jen jednu věc najednou, máme zálohovaná data a dbáme na bezpečnost při sdílení obrazovky."
      ],
      priklady: []
    },
    {
      nadpis: "Správce úloh (Task Manager)",
      minuty: 2.5,
      body: [
        "Spuštění a moderní rozhraní: otevírá se zkratkou `Ctrl+Shift+Esc`, přes kontextovou nabídku `Win+X` nebo z bezpečnostní obrazovky `Ctrl+Alt+Del` (`taskmgr.exe`); od verze `22H2` používá rozhraní Fluent/WinUI s levým menu, tmavým motivem, vlastní stránkou nastavení a rychlým vyhledávacím polem procesů nahoře.",
        "Karta Procesy: dělí běžící úlohy na `Aplikace`, `Procesy na pozadí` a `Procesy Windows`; barevná škála okamžitě zvýrazní nejvyšší odběratele `CPU`, `Paměti`, `Disku`, `Sítě` a `GPU`. Pravým tlačítkem lze ukončit úlohu nebo celý strom procesů, případně zvolit `Otevřít umístění souboru` či `Hledat online` pro ověření neznámého procesu.",
        "Režim efektivity (`Efficiency mode`): označen ikonou zeleného listu, snižuje prioritu procesu na nízkou a aplikuje profil `EcoQoS` pro úsporu energie a ztišení chlazení (typicky u karet prohlížeče); nelze jej aktivovat pro kritické systémové procesy jádra.",
        "Karta Výkon: vykresluje živé grafy pro `CPU` (využití, frekvence, počet jader a logických procesorů, doba provozu od posledního plného restartu bez `Fast Startup`), `Paměť` (rozdíl mezi fyzicky obsazenou pracovní sadou a potvrzenou virtuální pamětí `Committed` zahrnující `pagefile.sys`, rychlost, sloty), `Disky` (aktivita %, doba odezvy v `ms`, R/W rychlosti), `Wi-Fi/Ethernet` a `GPU` (vyhrazená vs. sdílená `VRAM`) včetně odkazu na `Sledování prostředků`.",
        "Karty Historie, Po spuštění a Uživatelé: `Historie aplikací` sčítá kumulativní spotřebu `CPU` a sítě aplikací z Microsoft Store, `Aplikace po spuštění` odhalují dopad automaticky startujících programů (`Vysoký`, `Střední`, `Nízký`) včetně času posledního `BIOSu`, a `Uživatelé` ukazují zátěž rozdělenou podle přihlášených účtů.",
        "Podrobnosti a živé výpisy jádra: karta `Podrobnosti` zobrazuje `PID`, prioritu procesu (`Nízká` až `Reálný čas`), spřažení s konkrétními jádry (`Processor Affinity`) a ve Windows 11 umožňuje na procesu `System` vygenerovat živý výpis paměti jádra (`Live Kernel Memory Dump`) bez nutnosti vyvolat modrou obrazovku (`BSOD`).",
        "Karta Služby a nastavení: umožňuje přímo spouštět, zastavovat a restartovat služby na pozadí či přejít do `services.msc`, zatímco v nastavení `Správce úloh` lze zvolit výchozí úvodní kartu a rychlost obnovování grafů."
      ],
      priklady: [
        "Odhalení žrouta zdrojů: po stisku `Ctrl+Shift+Esc` seřadit kartu `Procesy` podle sloupce `Paměť` nebo `CPU`, u náročné aplikace na pozadí zapnout `Režim efektivity`.",
        "Zrychlení startu Windows: na kartě `Aplikace po spuštění` zakázat nepotřebné klienty s označením `Dopad při spuštění: Vysoký` (např. herní launchery).",
        "Ladění odezvy hry či výpočtu: na kartě `Podrobnosti` kliknout pravým tlačítkem na proces a nastavit `Nastavit prioritu` na `Vyšší než normální` (nikdy zbytečně `Reálný čas`, aby nezamrzly vstupy) nebo omezit jádra přes `Nastavit spřažení`.",
        "Živý výpis paměti jádra: na kartě `Podrobnosti` pravým tlačítkem na proces `System` → `Vytvořit soubor výpisu aktivní paměti jádra` (uloží `.dmp` do `%LocalAppData%\\Microsoft\\Windows\\TaskManager\\LiveKernelDumps`)."
      ]
    },
    {
      nadpis: "Sledování prostředků (resmon) a Sledování výkonu (perfmon)",
      minuty: 3,
      body: [
        "Sledování prostředků (`resmon.exe`): spouští se přes `Win+R` (`resmon` nebo `perfmon /res`) či z karty `Výkon` ve Správci úloh; rozděluje diagnostiku do pěti karet (`Přehled`, `Procesor`, `Paměť`, `Disk`, `Síť`), přičemž zaškrtnutí procesu v tabulce filtruje všechny související údaje napříč ostatními kartami.",
        "Karta Procesor a řetěz čekání: ukazuje podíl vláken, konkrétní služby běžící uvnitř kontejneru `svchost.exe` a modrou linku maximální frekvence (odhalí přehřívání a throttling); pravým tlačítkem na proces lze spustit `Analyzovat řetěz čekání` (odhalí uváznutí na jiném procesu či I/O), `Pozastavit/Obnovit proces` pro dočasné zmrazení zátěže, `Přidružené popisovače` (najde proces zamykající soubor) a `Přidružené moduly` (`.dll`).",
        "Karta Paměť v resmon: přesně rozlišuje pět kategorií fyzické `RAM` – `Hardwarově rezervováno` (pro BIOS a integrovanou grafiku), `Používáno` (aktivně alokováno procesy a jádrem), `Změněno` (čeká na zápis na disk), `Pohotovostní` (`Standby` – nacachovaná data připravená k okamžitému uvolnění) a `Volné` – a sleduje `Tvrdé chyby za s` (`Hard Faults/sec`), jejichž trvale vysoká hodnota značí přehnané stránkování do `pagefile.sys`.",
        "Karty Disk a Síť v resmon: v sekci `Disk` vidíme přesné soubory čtené a zapisované konkrétními procesy (`Čtení B/s`, `Zápis B/s`, `Celkem B/s`), `Délku fronty disku` a `Dobu odezvy (ms)` jednotlivých jednotek; v sekci `Síť` sledujeme přenesené bajty, `TCP připojení` (včetně latence a ztráty paketů) a `Naslouchající porty` s indikací stavu brány firewall.",
        "Sledování výkonu (`perfmon.exe`): konzola `perfmon.msc` měří stovky systémových čítačů v reálném čase (např. `\\Processor(_Total)\\% Processor Time`, `\\Memory\\Available MBytes`, `\\PhysicalDisk(*)\\Avg. Disk Queue Length`); při přidávání čítačů je nutné hlídat rozdílná měřítka os grafu.",
        "Sady kolekcí dat a zpráva o stavu: v `perfmon` lze definovat `Sady kolekcí dat` (`Data Collector Sets`) pro dlouhodobý záznam výkonu do souborů `.blg` či `.csv` a srovnání s referenční linií (`baseline`), případně příkazem `perfmon /report` spustit 60sekundovou komplexní diagnostiku hardwaru, ovladačů a konfigurace OS.",
        "Historie spolehlivosti a událostí: příkaz `perfmon /rel` otevírá `Sledování spolehlivosti` s časovou osou pádů aplikací, chyb Windows a změn ovladačů na škále indexu stability `1`–`10`, což úzce doplňuje detailní protokoly v `Prohlížeči událostí` (`eventvwr.msc`)."
      ],
      priklady: [
        "Odblokování zamčeného souboru: v `resmon.exe` na kartě `Procesor` do pole `Přidružené popisovače` zadat název souboru na flash disku – výpis ukáže přesný `PID` procesu, který soubor drží.",
        "Analýza zamrzlé aplikace: pravým tlačítkem na červeně označený proces v `resmon.exe` zvolit `Analyzovat řetěz čekání` a zjistit, na jakém vláknu či síťovém prostředku úloha vázne.",
        "Odhalení viníka 100% vytížení disku: na kartě `Disk` seřadit tabulku `Aktivita disku` podle `Celkem B/s` a zkontrolovat v `Úložiště`, zda `Délka fronty disku` trvale nepřekračuje hodnotu `2` na logickou jednotku.",
        "Rychlý audit a stabilita: spustit v terminálu `perfmon /report` pro 60sekundovou zprávu o stavu systému a `perfmon /rel` pro kontrolu historie kritických pádů za poslední týdny."
      ]
    },
    {
      nadpis: "Rychlý pomocník (Quick Assist)",
      minuty: 2,
      body: [
        "Účel a síťový princip: `Rychlý pomocník` je vestavěná aplikace Windows 11 z Microsoft Store pro vzdálenou pomoc přes internet (`Ctrl+Win+Q` nebo `Win+R → quickassist`); šifrovaný přenos probíhá přes cloud Microsoftu na standardním odchozím portu `HTTPS (TCP 443)`, takže prochází běžným domácím i firemním firewallem bez směrování portů.",
        "Požadavky na účty a generování kódu: osoba poskytující podporu (`Pomoci někomu`) se musí přihlásit účtem Microsoft nebo pracovním účtem `Microsoft Entra ID` a získá jednorázový šestimístný bezpečnostní kód s platností `10 minut`; příjemce pomoci (`Získat pomoc`) žádný účet nepotřebuje.",
        "Souhlas a řízení úrovně přístupu: po zadání kódu vidí příjemce jméno pomáhajícího a musí výslovně potvrdit sdílení obrazovky; relace vždy začíná v režimu pouhého prohlížení, o plné ovládání myši a klávesnice je nutné požádat a příjemce jej může kdykoli zamítnout či ukončit (`Esc`).",
        "Nástroje během relace: pomáhající má k dispozici kreslení anotací na obrazovku, laserové ukazovátko pro navigaci uživatele, vestavěný textový chat, přepínání mezi více monitory a zkratku pro spuštění `Správce úloh` či restart s automatickým navázáním.",
        "Omezení u výzev UAC: když se na straně příjemce objeví výzva `Řízení uživatelských účtů` (`UAC`) na zabezpečené ploše (`Secure Desktop`), obrazovka pomáhajícího z bezpečnostních důvodů zčerná a ovládání se zablokuje – zadat heslo správce či potvrdit dialog musí uživatel lokálně (pokud politika v Intune nezvolí jinak).",
        "Bezpečnostní hrozby a srovnání s RDP: kód se smí předat jen důvěryhodné osobě po ověřeném hovoru, protože `Quick Assist` bývá zneužíván podvodníky při falešné technické podpoře; na rozdíl od `Vzdálené plochy` (`RDP`, port `TCP 3389`, hostitel pouze Pro+) neslouží k bezobslužnému přístupu bez přítomnosti uživatele.",
        "Platformní omezení a alternativy: `Rychlý pomocník` funguje výhradně mezi počítači se systémem `Windows 10` a `Windows 11` (starou verzi lze aktualizovat v Microsoft Store nebo přes `winget`); pro podporu `macOS`, `Linuxu` či mobilních zařízení se nasazují multiplatformní nástroje jako `RustDesk`, `AnyDesk` nebo `TeamViewer`."
      ],
      priklady: [
        "Vzdálená pomoc rodině: stisknout `Ctrl+Win+Q` → `Pomoci někomu` → přihlásit se účtem Microsoft → nadiktovat kód (např. `482915`) po telefonu → po potvrzení na druhé straně požádat o ovládání a opravit nastavení tiskárny.",
        "Práce se správcovským dialogem: při spuštění instalátoru s právy správce poučit uživatele, že obrazovka u nás zčerná a musí sám kliknout na `Ano` v dialogu `UAC`.",
        "Obrana proti podvodu: pokud neznámý volající žádá instalaci nebo spuštění `Ctrl+Win+Q` kvůli „zavirovanému počítači“ či „odblokování banky“, relaci okamžitě odmítnout a zavěsit.",
        "Diagnostika a aktualizace klienta: pokud se `Quick Assist` nespustí přes zkratku `Ctrl+Win+Q`, spustit `quickassist` přes `Win+R` nebo jej aktualizovat z `Microsoft Store` či příkazem `winget upgrade`."
      ]
    },
    {
      nadpis: "Záznam postupu při potížích (Steps Recorder)",
      minuty: 2,
      body: [
        "Princip záznamu kroků (`psr.exe`): nástroj zavedený ve Windows 7 pod názvem `Problem Steps Recorder` využívá rozhraní přístupnosti `UI Automation` a automaticky dokumentuje každý klik myší či stisk klávesy – ke každému kroku přiloží snímek obrazovky se zeleným rámečkem kolem prvku, název okna a přesný čas.",
        "Spouštění a ovládání v rozhraní: spouští se z nabídky Start vyhledáním `Záznam postupu při potížích` nebo přes `Win+R → psr.exe`; nabízí tlačítka `Spustit záznam`, `Pozastavit záznam`, `Zastavit záznam` a funkci `Přidat komentář`, která dovolí označit oblast obrazovky a dopsat vysvětlující poznámku.",
        "Omezení práv a UAC při záznamu: pokud je `psr.exe` spuštěno pod běžným oprávněním, z bezpečnostních důvodů nezachytí akce v oknech spuštěných jako správce (`Administrator`) ani výzvy `UAC`; pro zachycení správcovských nástrojů je nutné záznamník spustit přes `Spustit jako správce`.",
        "Parametry a výstupní formát: výchozí limit je posledních `25` snímků (v nastavení nástroje lze zvýšit až na `100`), přičemž text psaný do heslových polí se z bezpečnostních důvodů neukládá (snímek však může obsahovat jiná citlivá data na obrazovce); výstupem je archiv `.zip` s jedním souborem `.mht` spojujícím HTML report a obrázky.",
        "Ovládání z příkazové řádky: nástroj podporuje automatizované spuštění pomocí přepínačů `psr /start`, `/stop`, `/output`, `/sc` (snímky 0/1), `/maxsc` (počet snímků) a `/gui 0` pro skrytý běh na pozadí.",
        "Ukončování podpory (`Deprecation`): v listopadu 2023 Microsoft oficiálně označil `Steps Recorder` (`psr.exe`) za zastaralý (`deprecated`), od začátku roku 2024 v něm zobrazuje upozorňovací banner a v budoucích vydáních Windows bude zcela odstraněn (ve verzích `24H2`/`25H2` ještě zpravidla funguje).",
        "Moderní náhrady ve Windows 11: Microsoft doporučuje přejít na `Nástroj pro výstřižky` (`Snipping Tool` – statické snímky `Win+Shift+S`, záznam videa vybrané oblasti `Win+Shift+R` do `.mp4` se zvukem a mikrofonem, který lépe chrání soukromí před zachycením ostatních oken), `Xbox Game Bar` (`Win+G` / `Win+Alt+R`), `Clipchamp` či `Centrum zpětné vazby` (`Win+F`)."
      ],
      priklady: [
        "Klasická dokumentace chyby: spustit `psr.exe` → kliknout `Spustit záznam` → zreprodukovat chybu v aplikaci → přes `Přidat komentář` označit chybové hlášení → `Zastavit záznam` a uložit `chyba_faktury.zip` pro IT podporu.",
        "Skriptovaný záznam přes CLI: `psr /start /output C:\\Temp\\kroky.zip /sc 1 /maxsc 50 /gui 0` a po zopakování problému ukončení příkazem `psr /stop`.",
        "Moderní postup bez psr.exe: stisknout `Win+Shift+R`, myší vybrat okno aplikace, zapnout nahrávání mikrofonu pro vlastní komentář a uložit čisté video `.mp4` ze složky `Videa\\Záznamy obrazovky`.",
        "Nahrání okna aplikace přes Xbox Game Bar: stisknout `Win+G` nebo ihned `Win+Alt+R` pro spuštění a zastavení záznamu aktivního okna, které se uloží do `Videa\\Záznamy` (`Captures`)."
      ]
    },
    {
      nadpis: "Spuštění systému s upřesněným nastavením (WinRE)",
      minuty: 3.5,
      body: [
        "Prostředí pro obnovení `Windows RE` (`WinRE`): samostatný záchranný mikro-systém postavený na `Windows PE`, uložený jako obraz `winre.wim` v oddílu obnovení (`Recovery partition`) na konci disku; protože běží nezávisle na hlavním systému na disku `C:`, funguje i při poškozeném registru či ovladačích a jeho stav ověří i opraví příkaz `reagentc /info` a `reagentc /enable`.",
        "Způsoby vstupu do WinRE: automaticky po dvou až třech neúspěšných startech OS po sobě (`Příprava automatické opravy`), z běžících Windows přes `Nastavení → Systém → Obnovení → Upřesněné spuštění → Restartovat nyní`, podržením klávesy `Shift` při kliknutí na `Restartovat` (ve Startu i na zamykací obrazovce), příkazem `shutdown /r /o /t 0`, nebo nabootováním z instalačního USB (`Opravit tento počítač`).",
        "Nabídka Poradce při potížích (`Troubleshoot`): kromě `Obnovit tento počítač` (`Reset this PC`) skrývá `Upřesnit možnosti` – `Oprava spouštění` (`Startup Repair`, která kontroluje `BCD` a při selhání zapíše příčinu do `C:\\Windows\\System32\\Logfiles\\Srt\\SrtTrail.txt`), `Nastavení spouštění`, `Příkazový řádek`, `Odinstalovat aktualizace`, `Obnovení systému`, `Obnovení image systému`, `Nastavení firmwaru UEFI` a ve Windows 11 `24H2+` cloudovou opravu `Quick Machine Recovery` stahující záplaty z Windows Update při masovém selhání bootu.",
        "Nastavení spouštění (`F1`–`F10`): v menu `Startup Settings` lze volit `1/F1` Povolit ladění, `2/F2` Protokolování spouštění (`C:\\Windows\\ntbtlog.txt`), `3/F3` Video s nízkým rozlišením, `4/F4` Nouzový režim, `5/F5` Nouzový režim se sítí, `6/F6` Nouzový režim s příkazovým řádkem, `7/F7` Zakázat vynucení podpisu ovladačů, `8/F8` Zakázat ochranu proti malwaru při spuštění (`ELAM`), `9/F9` Zakázat automatické restartování po selhání (`BSOD`) a `F10` další volby včetně spuštění `WinRE`.",
        "Varianty Nouzového režimu (`Safe Mode`): načte pouze nezbytné jádro a základní generické ovladače bez akcelerace `GPU`, zvuku a zbytečných služeb (v rozích obrazovky je vodoznak `Nouzový režim`); varianta `se sítí` přidá síťové ovladače a služby pro stažení oprav či aktualizací antiviru, varianta `s příkazovým řádkem` nahradí grafický shell `explorer.exe` oknem `cmd.exe`.",
        "Trvalé nastavení přes `msconfig` a `bcdedit`: do nouzového režimu lze počítač přepnout z běžícího systému v `msconfig.exe` (`Zavádění → Bezpečné spuštění`) nebo příkazem `bcdedit /set {current} safeboot minimal`; po odstranění chyby je nutné volbu zase vypnout (`bcdedit /deletevalue {current} safeboot`), jinak systém bude do nouzového režimu startovat opakovaně.",
        "Šifrování BitLocker ve WinRE: pokud je systémový disk šifrovaný nástrojem `BitLocker` nebo `Šifrováním zařízení`, vyžádá si `WinRE` před zpřístupněním příkazového řádku, obnovy či resetu 48místný obnovovací klíč (z účtu Microsoft, Entra ID nebo `manage-bde -protectors -get C:`), aby útočník nemohl obejít zabezpečení přes externí USB či příkazový řádek."
      ],
      priklady: [
        "Nefunkční grafický ovladač po aktualizaci: při přihlašovací obrazovce podržet `Shift` → `Restartovat` → `Poradce při potížích` → `Upřesnit možnosti` → `Nastavení spouštění` → `Restartovat` → klávesa `4` (`Nouzový režim`) a vrátit ovladač v `devmgmt.msc`.",
        "Zachycení chyby modré obrazovky při smyčce restartů: v `Nastavení spouštění` stisknout `9` (`Zakázat automatické restartování po selhání`) a `2` (`ntbtlog.txt`), aby bylo možné přečíst kód chyby (Stop Code) i poslední načtený ovladač.",
        "Vynucený restart do opravného menu z terminálu: spustit příkazový řádek jako správce a zadat `shutdown /r /o /t 0` nebo nastavit příští start do `WinRE` přes `reagentc /boottore`.",
        "Oprava zablokovaného startu v msconfig: po opravě v nouzovém režimu nezapomenout v `msconfig.exe` odškrtnout `Bezpečné spuštění`, případně v příkazovém řádku spustit `bcdedit /deletevalue {current} safeboot`."
      ]
    },
    {
      nadpis: "Závěr: systematický postup při řešení potíží",
      minuty: 1,
      body: [
        "Postupná eskalace diagnostiky: při zpomalení začneme ve `Správci úloh` (`Ctrl+Shift+Esc`), pro hlubší analýzu souborů, paměti a portů přejdeme do `Sledování prostředků` (`resmon.exe`) a pro dlouhodobé logování do `perfmon`.",
        "Efektivní vzdálená podpora: pokud problém vyžaduje pomoc druhé osoby, zvolíme šifrovaného `Rychlého pomocníka` (`Ctrl+Win+Q`) a pro doložení průběhu chyby moderní záznam obrazovky v `Výstřižcích` (`Win+Shift+R`) nebo dosluhující `psr.exe`.",
        "Záchrana nespustitelného OS: při pádu do smyčky nebo nemožnosti přihlášení je poslední a nejmocnější linií obrany `Windows RE`, nabídka `Nastavení spouštění` (`F1`–`F9`) a `Nouzový režim`.",
        "Připravenost na krizové situace: před zásahy do ovladačů a registru udržovat aktuální zálohy, znát svůj 48místný obnovovací klíč `BitLocker` a mít po ruce nouzový USB disk.",
        "Návaznost na údržbu systému: včasné aktualizace, čisté ovladače a kontrola zdraví disků výrazně snižují četnost nutnosti nouzového spouštění."
      ],
      priklady: []
    }
  ],
  doplnujici: [
    "Jaký je konkrétní rozdíl mezi `Správcem úloh`, `Sledováním prostředků` (`resmon.exe`) a `Sledováním výkonu` (`perfmon.exe`) a kdy sáhnete po kterém nástroji?",
    "Co znamenají kategorie paměti `Používáno`, `Změněno`, `Pohotovostní` a `Volné` v `resmon.exe` a co indikuje vysoký počet `Tvrdých chyb za s`?",
    "Jak v praxi zjistíte, který program drží zamčený soubor na disku nebo proč konkrétní aplikace přestala odpovídat, aniž byste ji hned násilně ukončili?",
    "Co dělat, když Windows 11 po aktualizaci nenastartuje a opakovaně se restartuje? Jakou roli hrají klávesy `F4`, `F5`, `F7` a `F9` v `Nastavení spouštění`?",
    "Proč Microsoft ukončil podporu nástroje `Záznam postupu při potížích` (`psr.exe`), co je obsahem souboru `.mht` uvnitř `.zip` a čím jej ve Windows 11 nahradíte?",
    "Jaká bezpečnostní rizika a technická omezení (například u dialogů `UAC`) má `Rychlý pomocník` ve srovnání se vzdálenou správou přes `RDP`?"
  ]
});

/* ===================== 12 ===================== */
window.QUESTIONS.push({
  id: 12,
  skupina: "Windows",
  nazev: "Windows 11. Kancelářské a komunikační nástroje, knihovny, správa disků a jednotek, virtuální plochy.",
  bloky: [
    {
      nadpis: "Úvod: produktivita, organizace dat a úložiště",
      minuty: 1,
      body: [
        "Pracovní zaměření systému: Windows 11 integruje lehké vestavěné nástroje pro tvorbu poznámek, práci s obrázky, komunikaci i pokročilou organizaci oken a úložišť.",
        "Pět hlavních částí tématu: kancelářské nástroje, komunikační aplikace, virtuální knihovny, správa diskových oddílů a souborových systémů a práce na více virtuálních plochách.",
        "Klíčová centra ovládání: každodenní správu spojuje aplikace `Nastavení` (`Win+I`), přepracovaný `Průzkumník souborů` s kartami (`Win+E`) a administrátorská konzola `Správa disků` (`diskmgmt.msc`).",
        "Generační obměna ve Windows 11: v posledních aktualizacích (`24H2`–`26H2`) Microsoft odstranil zastaralé aplikace jako `WordPad`, starou `Poštu a Kalendář` či `Skype` a soustředil se na moderní náhrady.",
        "Odpovědnost při práci s disky: na rozdíl od neškodného přepínání ploch či úprav knihoven mohou chyby ve správě oddílů a formátování způsobit okamžitou ztrátu dat, proto vždy ověřujeme cílový disk."
      ],
      priklady: []
    },
    {
      nadpis: "Kancelářské nástroje a organizace oken",
      minuty: 2.5,
      body: [
        "Poznámkový blok (`notepad.exe`): prostý textový editor bez formátování, který ve Windows 11 získal karty, tmavý režim, počítadlo znaků, automatické ukládání s obnovením rozpracované relace a od roku 2024 i kontrolu pravopisu; umožňuje volit kódování (`UTF-8`, `UTF-16 LE`, `ANSI`) i konce řádků (`CRLF` pro Windows vs. `LF` pro Linux).",
        "Odstranění programu WordPad: dlouhodobý základní editor formátovaného textu (`.rtf`, `.docx`, `.odt`) byl počínaje verzí `Windows 11 24H2` ze systému natrvalo odstraněn; pro formátované dokumenty slouží placený `Microsoft Word`, webový `Office pro web` nebo bezplatný `LibreOffice Writer`.",
        "Malování a Nástroj pro výstřižky: modernizované `Malování` (`mspaint.exe`) přidalo vrstvy, průhlednost a odstranění pozadí; `Nástroj pro výstřižky` (`Win+Shift+S` pro obrázek, `Win+Shift+R` pro video, `Alt+D` pro zpoždění 1–5 s u rozbalovacích nabídek) umí OCR extrakci textu (`Textové akce`) a ukládá soubory do `Obrázky\\Snímky obrazovky`.",
        "Doplňkové produktivní utility: `Historie schránky` (`Win+V` uchovává až 25 textů a obrázků s možností připnutí a cloudové synchronizace), `Kalkulačka` (`calc.exe` se standardním, vědeckým, grafickým a programátorským režimem pro `BIN`/`HEX` převody), `Lepicí poznámky`, `Hlasový záznamník`, PDF prohlížeč v `Edge` a diktování hlasem (`Win+H`).",
        "Microsoft 365 vs. alternativy: plnohodnotný kancelářský balík (`Word`, `Excel`, `PowerPoint`, `OneNote`, `Outlook`) není součástí Windows a vyžaduje předplatné `Microsoft 365` či jednorázovou licenci `Office`; integrovaný `OneDrive` poskytuje `5 GB` prostoru zdarma.",
        "Rozvržení oken (`Snap Layouts` a `Snap Groups`): najetím na tlačítko Maximalizovat nebo stiskem `Win+Z` se zobrazí šablony rozložení obrazovky pro paralelní práci v dokumentech; rychlé dokování zajišťuje `Win+šipky`, přesun okna na další monitor `Win+Shift+←/→` a seskupená okna (`Snap Groups`) lze jedním klikem obnovit z hlavního panelu."
      ],
      priklady: [
        "Rychlá sestava pracovního prostoru: rozdělit obrazovku přes `Win+Z` na dvě okna vedle sebe a vkládat opakovaně zkopírované pojmy či citace pomocí historie schránky `Win+V`.",
        "Přepis textu z uzamčeného obrázku: zachytit oblast přes `Win+Shift+S`, otevřít náhled ve `Výstřižcích` a kliknout na `Textové akce` → `Zkopírovat veškerý text`.",
        "Programátorská kalkulačka: v `calc.exe` přepnout na režim `Programátorský` pro okamžitý převod desítkového čísla `192` na binární `1100 0000` a hexadecimální `C0`.",
        "Otevření starého formátu `.rtf`: po odebrání `WordPadu` v `24H2` asociovat příponu `.rtf` s `LibreOffice Writer` nebo `Microsoft Word`."
      ]
    },
    {
      nadpis: "Komunikační nástroje a propojení s telefonem",
      minuty: 2,
      body: [
        "Nový Outlook vs. klasický Outlook: původní aplikace `Pošta a Kalendář` ukončily podporu na konci roku 2024; nahradil je bezplatný `Nový Outlook` (`Outlook for Windows`) pro účty `Microsoft`, `Gmail`, `Yahoo`, `iCloud` i `IMAP`/`SMTP`, zatímco klasický desktopový `Outlook` z `Microsoft 365` zůstává pro firmy díky lokálním archivům `.pst`, offline práci a `COM` doplňkům.",
        "Microsoft Teams a konec služby Skype: integrovaný chat na hlavním panelu byl nahrazen plnohodnotnou aplikací `Microsoft Teams` pro týmovou spolupráci, kanály, sdílení obrazovky, živé titulky a soubory přes `SharePoint`/`OneDrive`; tradiční `Skype` Microsoft oficiálně ukončil `5. května 2025` s přechodem uživatelů na bezplatný `Teams Free`, v praxi se používají i `Zoom` nebo `Discord`.",
        "Propojení s telefonem (`Phone Link`): bezdrátová integrace smartphonu s `Androidem` (případně omezeněji s `iPhone`) přes Bluetooth a Wi-Fi; umožňuje číst a psát SMS, přijímat notifikace, telefonovat z PC, přenášet fotky přetažením a na podporovaných telefonech sdílet schránku či spouštět aplikace.",
        "Ukončení podpory WSA (`Windows Subsystem for Android`): možnost instalovat mobilní aplikace pro Android přes `Amazon Appstore` přímo do Windows 11 byla oficiálně ukončena `5. března 2025`.",
        "Oprávnění hardwaru a režim Soustředění: přístup aplikací ke kameře, mikrofonu a poloze se řídí v `Nastavení → Soukromí a zabezpečení`; přes `Rychlé nastavení` (`Win+A`) lze jedním klikem zapnout režim `Soustředění` (`Focus` / Nerušit), nastavit zvuk a Bluetooth nebo přes `Win+K` bezdrátově promítat (`Miracast`).",
        "Prohlížeč Edge a webové aplikace (`PWA`): `Microsoft Edge` (na jádře `Chromium`) slouží nejen pro webovou poštu a videokonference, ale dokáže je nainstalovat jako samostatné aplikace v okně (`PWA`) chráněné filtrem `SmartScreen`."
      ],
      priklady: [
        "Konfigurace školního e-mailu: v `Novém Outlooku` přidat účet přes `IMAP`/`SMTP` a aktivovat dvoufázové ověření pro zabezpečenou komunikaci.",
        "Bezdrátová synchronizace zpráv: v aplikaci `Propojení s telefonem` naskenovat QR kód mobilem s Androidem a vyřizovat SMS či oznámení přímo na klávesnici počítače.",
        "Příprava před online zkouškou či hovorem: zkontrolovat oprávnění mikrofonu v `Nastavení → Soukromí a zabezpečení → Mikrofon` a v `Win+A` přepnout na správná sluchátka a zapnout `Nerušit`.",
        "Instalace webové aplikace Teams jako PWA: otevřít `teams.microsoft.com` v `Microsoft Edge` → menu `Aplikace → Nainstalovat tento web jako aplikaci`, čímž vznikne samostatná ikona na hlavním panelu."
      ]
    },
    {
      nadpis: "Knihovny (Libraries) v Průzkumníku souborů",
      minuty: 1.5,
      body: [
        "Podstata a výhoda knihoven: knihovna je virtuální složka, která sjednocuje obsah několika různých fyzických umístění do jednoho přehledu bez kopírování či přesouvání dat; usnadňuje hromadné vyhledávání, seskupování (např. podle data pořízení či autora) i zálohování.",
        "Zobrazení a soubory `.library-ms`: výchozí knihovny (`Dokumenty`, `Hudba`, `Obrázky`, `Videa`) jsou ve Windows 11 skryté; zobrazí se v `Průzkumníku souborů` přes `Zobrazit → Zobrazit → Navigační podokno → Zobrazit knihovny` nebo zadáním `shell:Libraries`, přičemž definice leží jako XML soubory `.library-ms` v `%AppData%\\Microsoft\\Windows\\Libraries`.",
        "Správa umístění a výchozí složka: v okně `Vlastnosti` knihovny lze přidávat a odebírat složky (až cca `50` umístění), nastavit `Výchozí umístění pro ukládání` (kam se soubor fyzicky zapíše při uložení přímo do knihovny) a určit typ optimalizace (`Obecné`, `Dokumenty`, `Obrázky`, `Hudba`, `Videa`).",
        "Požadavky na indexování a média: do knihovny patří složky na lokálních discích, externích jednotkách nebo síťové složky (`UNC`), pokud jsou na straně serveru indexovány službou `Windows Search` (`WSearch`) či zpřístupněny offline (`Vždy k dispozici offline`); nelze přidat jednotky `CD/DVD` ani neindexované síťové cesty.",
        "Odstranění a rozdíl oproti profilu: smazání samotné knihovny pouze odstraní virtuální pohled a data v původních složkách zůstanou nedotčena (avšak smazání souboru uvnitř knihovny jej skutečně smaže z disku); knihovny nejsou totožné se složkami profilu uživatele v `C:\\Users\\<jméno>\\`."
      ],
      priklady: [
        "Sjednocení fotek ze dvou disků: po zobrazení knihoven přes `shell:Libraries` přidat do knihovny `Obrázky` složku `C:\\Users\\Jan\\Obrázky` i velký fotoarchiv `D:\\Fotky` a nastavit `D:\\Fotky` jako výchozí pro ukládání.",
        "Tvorba vlastní projektové knihovny: pravým tlačítkem v `Knihovnách` → `Nový → Knihovna` → nazvat `Maturita` a zahrnout lokální složku `C:\\Maturita` i zálohovanou složku na synchronizovaném disku.",
        "Kontrola indexace síťového NAS: pokud systém odmítne přidat síťovou složku `\\\\NAS\\Dokumenty` do knihovny, zapnout pro ni funkci `Vždy k dispozici offline`."
      ]
    },
    {
      nadpis: "Správa disků, partičních tabulek a oddílů",
      minuty: 3,
      body: [
        "Nástroje správy úložiště: klasická MMC konzola `diskmgmt.msc` (`Win+X → Správa disků`) poskytuje přehlednou mapu fyzických disků a svazků, doplněnou ve Windows 11 o moderní sekci `Nastavení → Systém → Úložiště → Upřesněné nastavení úložiště → Disky a svazky`.",
        "Partiční tabulky `MBR` vs. `GPT`: starší `MBR` (Master Boot Record) je určen pro `BIOS`, používá 32bitové adresování `LBA`, končí u kapacity `2 TB` (při 512B sektorech) a dovoluje max. `4` primární oddíly (nebo `3` primární + `1` rozšířený s logickými jednotkami); moderní `GPT` (GUID Partition Table) pro `UEFI` využívá 64bitové LBA (teoreticky přes `9 ZB`), podporuje ve Windows standardně až `128` primárních oddílů a drží záložní hlavičku na konci disku.",
        "Rozložení oddílů na systémovém GPT disku: Windows 11 na GPT automaticky vytváří systémový oddíl `EFI` (`ESP`, `FAT32`, cca `100`–`260 MB` se zavaděčem `bootmgfw.efi`), skrytý `MSR` (`16 MB` Microsoft Reserved), hlavní datový oddíl `NTFS` (`C:`) a oddíl obnovení (`WinRE`) na konci disku.",
        "Převod `MBR` na `GPT` (`mbr2gpt.exe`): Windows 11 vyžaduje `UEFI`, `GPT`, `Secure Boot` a `TPM 2.0`; systémový disk s Windows lze převést bez smazání dat příkazy `mbr2gpt /validate /allowFullOS` a `mbr2gpt /convert /allowFullOS` s následným přepnutím firmwaru z `Legacy/CSM` na `UEFI`.",
        "Základní vs. dynamický disk a `Storage Spaces`: základní disk pracuje s klasickými oddíly; dynamický disk umožňoval softwarové pole přes více disků (`Rozložený RAID 0`, `Zrcadlený RAID 1`, `RAID-5`), je však již označen za zastaralý ve prospěch moderních `Prostorů úložiště` (`Storage Spaces`), které sdružují disky do fondu s volitelnou odolností (`Jednoduchý`, `Obousměrné/Třísměrné zrcadlo`, `Parita`).",
        "Operace se svazky: inicializace nového disku, `Nový prostý svazek`, `Zmenšit svazek` (uvolní místo až po hranici nepřesunutelných systémových souborů), `Rozšířit svazek` (pouze do bezprostředně sousedícího nepřiděleného místa vpravo), `Odstranit svazek` a `Změnit písmeno jednotky a cesty` (včetně připojení svazku do prázdné `NTFS` složky bez písmene).",
        "Virtuální pevné disky (`VHD`/`VHDX`) a `diskpart`: Správa disků umí vytvořit i připojit virtuální disky (`.vhd` do `2 TB`, novější `.vhdx` až do `64 TB` s odolností proti výpadku napájení); pro skriptování a opravy ve `WinRE` slouží `diskpart.exe` (`list disk`, `select disk N`, `clean`, `convert gpt`, `create partition primary`, `format fs=ntfs quick`) a v PowerShellu cmdlety `Get-Disk`, `Get-Partition`."
      ],
      priklady: [
        "Rozdělení disku bez ztráty dat: v `diskmgmt.msc` kliknout pravým tlačítkem na svazek `C:` → `Zmenšit svazek` → zadat velikost (např. `51200 MB` pro 50 GB) → na vzniklém `Nepřiřazeném místě` zvolit `Nový prostý svazek`.",
        "Převod staršího PC na UEFI/GPT: v terminálu jako správce ověřit podmínky příkazem `mbr2gpt /validate /allowFullOS` a po úspěchu spustit `mbr2gpt /convert /allowFullOS`.",
        "Čisté vymazání a formát flash disku v `diskpart`: `list disk` → `select disk 2` → `clean` → `convert gpt` → `create partition primary` → `format fs=exfat quick` → `assign`.",
        "Vytvoření testovacího disku VHDX: v `diskmgmt.msc` v menu `Akce → Vytvořit VHD` zvolit formát `VHDX`, typ `Dynamicky se zvětšující` a po inicializaci naformátovat na `NTFS`."
      ]
    },
    {
      nadpis: "Souborové systémy, optimalizace a šifrování",
      minuty: 2.5,
      body: [
        "Souborový systém `NTFS`: výchozí systém pro systémový disk Windows 11; nabízí přístupová oprávnění `ACL`, žurnálování metadat (`$LogFile`) pro rychlou obnovu po výpadku proudu, šifrování jednotlivých souborů `EFS`, transparentní kompresi, diskové kvóty, pevné/symbolické odkazy (`mklink`) a podporu stínových kopií (`VSS`).",
        "Porovnání `FAT32` a `exFAT`: `FAT32` je univerzálně čitelný (UEFI oddíl `ESP`, starší TV, konzole), má však limit `4 GB - 1 B` na jeden soubor a v grafickém formátování Windows limit `32 GB` na oddíl (novější buildy Windows 11 již příkazem `format` v terminálu povolují `FAT32` až do `2 TB`); `exFAT` odstraňuje 4GB limit souboru a je ideální pro moderní flash disky a SD karty, postrádá však žurnálování a `NTFS` oprávnění.",
        "Odolný systém `ReFS` a `Dev Drive`: `ReFS` (`Resilient File System`) využívá kontrolní součty metadat i dat a mechanismus `Copy-on-Write` proti tichému poškození bitů; ve Windows 11 není bootovací, ale pohání vývojářské svazky `Dev Drive` (vytvořené v Nastavení Úložiště) zrychlující kompilaci a operace s repozitáři.",
        "Velikost alokační jednotky (`Cluster Size`): při formátování určujeme velikost nejmenšího alokovaného bloku (výchozí u `NTFS` je `4 KB`); velké clustery (např. `64 KB` či `128 KB`) zrychlují sekvenční práci s velkými multimédii, ale u tisíců malých textových souborů způsobují plýtvání prostorem (vnitřní fragmentaci).",
        "Formátování a oprava chyb (`chkdsk`): `Rychlé formátování` přepíše jen tabulku svazku (data lze často obnovit specializovaným softwarem), `Úplné formátování` sektory vynuluje a ověří povrch; integritu metadat a vadné sektory opravuje příkaz `chkdsk D: /f` (případně `/r` pro test povrchu).",
        "Optimalizace disků (`dfrgui.exe`) – HDD vs. SSD: nástroj `Defragmentovat a optimalizovat jednotky` na plotnových `HDD` sjednocuje fragmentované soubory do souvislých bloků pro zrychlení čtecí hlavy, zatímco na `SSD` provádí pouze příkaz `TRIM`, kterým oznámí řadiči uvolněné stránky (klasická defragmentace by SSD zbytečně opotřebovávala).",
        "Šifrování jednotek (`BitLocker`): edice `Pro` a vyšší disponují plným šifrováním `BitLocker` (správa z `manage-bde`, podpora PINu i `BitLocker To Go` pro externí USB disky a od roku 2026 i hardwarově akcelerovaný BitLocker); edice `Home` nabízí automatické `Šifrování zařízení` (od `24H2` dostupné na širší paletě sestav s `TPM 2.0`), kde je podmínkou záloha 48místného klíče do účtu Microsoft."
      ],
      priklady: [
        "Správná volba formátu flash disku: pro přenos velkých `.iso` obrazů a videí nad `4 GB` mezi Windows a macOS naformátovat disk na `exFAT`; pro servisní USB s aktualizací BIOSu použít `FAT32`.",
        "Optimalizace SSD vs. HDD: v okně `dfrgui.exe` zkontrolovat typ média (`Jednotka SSD` → kliknutím na `Optimalizovat` proběhne `TRIM`) a nastavit týdenní plán.",
        "Úklid místa a kontrola disku: zapnout `Řízení úložiště` (`Storage Sense`) v `Nastavení → Systém → Úložiště` pro mazání dočasných souborů a z terminálu ověřit svazek příkazem `chkdsk C: /scan`.",
        "Kontrola a záloha šifrování: v příkazovém řádku jako správce spustit `manage-bde -status` pro zjištění stavu `BitLockeru` a zálohu klíče příkazem `manage-bde -protectors -get C:`."
      ]
    },
    {
      nadpis: "Virtuální plochy (Virtual Desktops)",
      minuty: 2,
      body: [
        "Koncept více pracovních ploch: `Virtuální plochy` (`Virtual Desktops`) v `Zobrazení úloh` dovolují roztřídit otevřená okna do logických tematických skupin (např. `Škola`, `Programování`, `Komunikace`); aplikace na skrytých plochách běží dál na pozadí a zachovávají svůj stav, ale nepřekážejí na hlavním panelu ani při přepínání oken.",
        "Klávesové zkratky a dotyková gesta: `Win+Tab` otevře `Zobrazení úloh` (`Task View`) s přehledem ploch, `Win+Ctrl+D` vytvoří novou virtuální plochu a okamžitě na ni přepne, `Win+Ctrl+←` / `Win+Ctrl+→` přepíná mezi plochami doleva a doprava, `Win+Ctrl+F4` aktuální plochu zavře (okna se přesunou na sousední plochu) a na touchpadu lze přepínat tažením čtyřmi prsty do strany.",
        "Přesouvání a připínání oken: v `Zobrazení úloh` lze okno přetáhnout na jinou plochu myší nebo přes pravé tlačítko zvolit `Přesunout do → Plocha X`; pro neustálou viditelnost poznámek či hudebního přehrávače slouží volby `Zobrazit toto okno na všech plochách` a `Zobrazit okna této aplikace na všech plochách`.",
        "Přizpůsobení každé plochy: ve Windows 11 lze jednotlivé plochy přejmenovat, měnit jejich pořadí přetažením a přiřadit jim vlastní tapetu (pravý klik na miniaturu plochy → `Zvolit pozadí`), což výrazně usnadňuje vizuální oddělení školního a soukromého pracovního prostředí.",
        "Chování hlavního panelu a Alt+Tab: v `Nastavení → Systém → Multitasking → Plochy` lze nastavit, zda se na hlavním panelu a v nabídce `Alt+Tab` zobrazí jen okna z aktuální plochy, nebo ze všech ploch dohromady.",
        "Rozdíl oproti virtualizaci a restart: virtuální plochy nejsou virtuální stroje (`Hyper-V`) ani oddělené uživatelské účty – všechny plochy sdílejí tentýž uživatelský profil, operační paměť i oprávnění; po restartu si Windows 11 pamatuje názvy i tapety ploch, otevřené programy je však třeba spustit znovu."
      ],
      priklady: [
        "Rychlé oddělení prezentace od poznámek: stisknout `Win+Ctrl+D`, otevřít prezentaci na čisté ploše a během výkladu se vracet ke zdrojům pomocí `Win+Ctrl+←`.",
        "Sdílení komunikačního okna napříč plochami: v `Win+Tab` kliknout pravým tlačítkem na okno Teams či Spotify a zvolit `Zobrazit toto okno na všech plochách`.",
        "Izolace přepínání oken: v `Nastavení → Systém → Multitasking` nastavit zobrazení oken pro `Alt+Tab` i hlavní panel na `Pouze na ploše, kterou používám`.",
        "Rozšíření pracovních ploch na notebooku: na cestách bez druhého monitoru vytvořit plochy `Vývoj`, `Dokumentace` a `Chat` a přepínat mezi nimi gestem čtyř prstů po touchpadu."
      ]
    },
    {
      nadpis: "Závěr: ergonomie a bezpečná správa úložiště",
      minuty: 0.5,
      body: [
        "Efektivní organizace práce: kombinace přichycování oken `Snap Layouts` (`Win+Z`), virtuálních ploch (`Win+Ctrl+D`) a `Historie schránky` (`Win+V`) výrazně zrychluje každodenní práci.",
        "Aktuální sada aplikací: Windows 11 sází na `Nový Outlook`, `Teams` a `Propojení s telefonem`, zatímco starý `WordPad`, `Pošta`, `Skype` a `WSA` byly ukončeny.",
        "Chytrá organizace souborů: virtuální `Knihovny` (`.library-ms`) spojují soubory z více disků pod jednu střechu bez duplikace dat na úložišti.",
        "Správa disků s rozvahou: vždy rozlišujeme `MBR` a `GPT`, volíme vhodný souborový systém (`NTFS` pro OS, `exFAT` pro velké flash disky) a u `SSD` používáme `TRIM`.",
        "Bezpečnost dat před změnami: před každou prací v `diskmgmt.msc` či `diskpart` kontrolujeme číslo disku a máme ověřenou zálohu i obnovovací klíč šifrování."
      ],
      priklady: []
    }
  ],
  doplnujici: [
    "Jaký je hlavní rozdíl mezi partičními tabulkami `MBR` a `GPT`, proč Windows 11 vyžaduje `GPT`/`UEFI` a jak lze systémový disk převést bez ztráty dat?",
    "Porovnejte souborové systémy `NTFS`, `FAT32`, `exFAT` a `ReFS` – jaká mají omezení a kde konkrétně ve Windows 11 či praxi každý z nich využijete?",
    "Proč nástroj `Optimalizovat jednotky` (`dfrgui.exe`) u `SSD` neprovádí klasickou defragmentaci, ale spouští příkaz `TRIM`?",
    "Jak se liší `Knihovna` (`.library-ms`) od běžné složky uživatelského profilu a co se stane se soubory, když smažete celou knihovnu oproti smazání souboru uvnitř ní?",
    "Jaký je rozdíl mezi plnohodnotným nástrojem `BitLocker` v edici Pro a `Šifrováním zařízení` v edici Home? Kde hledat 48místný obnovovací klíč?",
    "Jak bezpečně zmenšíte systémový oddíl a vytvoříte z něj nový datový svazek a proč někdy volba `Rozšířit svazek` v `diskmgmt.msc` nejde použít?"
  ]
});

/* ===================== 13 ===================== */
window.QUESTIONS.push({
  id: 13,
  skupina: "Windows",
  nazev: "Windows 11. Správa hardwarových zařízení a ovladačů, údržba systému (aktualizace, zálohování, obnovení).",
  bloky: [
    {
      nadpis: "Úvod: řízení hardwaru a péče o stabilitu systému",
      minuty: 1,
      body: [
        "Role ovladačů (`drivers`): operační systém odděluje aplikace od fyzického hardwaru pomocí vrstvy ovladačů, které překládají obecné požadavky OS na přesné instrukce konkrétních čipů a řadičů.",
        "Dvě vzájemně provázané oblasti: správa hardwarových zařízení a ovladačů (`devmgmt.msc`, `pnputil`) a komplexní údržba systému zahrnující aktualizace, zálohování a obnovu po poruše.",
        "Cíl dlouhodobé údržby: zajištění bezpečnosti proti známým zranitelnostem, stabilní výkon bez zpomalování a schopnost rychlého návratu dat i funkčního OS.",
        "Zlaté pravidlo oprav: při problému volíme vždy nejprve nejméně destruktivní zásah (`Roll Back Driver`, `sfc`, bod obnovení) před resetem nebo čistou instalací.",
        "Aktuální životní cyklus (2026): podpora Windows 10 skončila `14. října 2025`, Windows 11 vyžaduje moderní zabezpečený hardware (`TPM 2.0`, `UEFI`) a klade vysoký důraz na podepsané ovladače."
      ],
      priklady: []
    },
    {
      nadpis: "Správce zařízení (Device Manager) a Plug and Play",
      minuty: 2.5,
      body: [
        "Rozhraní Správce zařízení (`devmgmt.msc`): spouští se z kontextové nabídky `Win+X → Správce zařízení` nebo přes `Win+R`; zobrazuje strom všech kategorií hardwaru (Procesory, Diskové jednotky, Grafické a Síťové adaptéry, Řadiče USB, Zvuk, Zařízení HID, Zařízení zabezpečení s `TPM 2.0`).",
        "Vizuální stavy a chybové kódy: žlutý trojúhelník s vykřičníkem signalizuje poruchu nebo chybějící ovladač (`Kód 10` – nelze spustit, `Kód 28` – chybí ovladač, `Kód 43` – zařízení ohlásilo chybu, `Kód 45` – odpojené zařízení ve skrytém pohledu, `Kód 52` – neplatný digitální podpis); šipka dolů označuje zakázané zařízení a kategorie `Další zařízení` nerozpoznaný hardware.",
        "Identifikace neznámého hardwaru (`Hardware IDs`): na kartě `Podrobnosti → ID hardwaru` najdeme kódy výrobce a zařízení (např. `PCI\\VEN_8086&DEV_...` pro PCIe nebo `USB\\VID_...&PID_...` pro USB), podle nichž dohledáme přesný ovladač i bez znalosti obchodního modelu.",
        "Akce se zařízením: v kontextové nabídce můžeme provést `Aktualizovat ovladač`, `Zakázat zařízení` (okamžitě vypne a znovu zapne např. zaseknutý Wi-Fi adaptér nebo zakáže interní kameru), `Odinstalovat zařízení` a `Vyhledat změny hardwaru`.",
        "Skrytá zařízení a historie událostí: volba `Zobrazit → Zobrazit skrytá zařízení` zobrazí dříve připojené a nyní odpojené adaptéry či USB disky; pohled `Zařízení podle připojení` ukáže strom sběrnic, zatímco karta `Události` zaznamenává časy instalace a konfigurace zařízení.",
        "Mechanismus `Plug and Play` (`PnP`) a `DriverStore`: po připojení nového hardwaru OS načte jeho ID ze sběrnice, hledá kompatibilní balíček v lokální mezipaměti `C:\\Windows\\System32\\DriverStore\\FileRepository` a následně na `Windows Update`; v `sysdm.cpl → Hardware → Nastavení instalace zařízení` lze případně zakázat automatické stahování ovladačů výrobce.",
        "Řízení spotřeby a prostředky zařízení: na kartě `Řízení spotřeby` lze u USB rozbočovačů či Wi-Fi karty vypnout uspávání zařízení kvůli stabilitě, případně u síťové karty povolit probuzení ze sítě (`Wake-on-LAN`); karta `Prostředky` pak ukazuje přidělená přerušení `IRQ` a paměťové rozsahy."
      ],
      priklady: [
        "Nalezení ovladače pro neznámé zařízení (`Kód 28`): pravý klik na zařízení → `Vlastnosti → Podrobnosti → ID hardwaru`, zkopírovat řetězec `PCI\\VEN_10EC&DEV_8168` a stáhnout přesný síťový ovladač Realtek.",
        "Rychlý restart zaseknuté Wi-Fi karty: `Win+X → Správce zařízení → Síťové adaptéry` → pravý klik na adaptér → `Zakázat zařízení` → poté `Povolit zařízení`.",
        "Úklid odpojených periferií: v menu `Zobrazit → Zobrazit skrytá zařízení` vyhledat zašedlé staré monitory nebo neexistující USB adaptéry a odinstalovat je.",
        "Kontrola úložiště ovladačů v terminálu: spustit `pnputil /enum-drivers` pro výpis všech balíčků třetích stran (`oem*.inf`) uložených v `DriverStore`."
      ]
    },
    {
      nadpis: "Ovladače (Drivers): stavba, podepisování a diagnostika",
      minuty: 2.5,
      body: [
        "Součásti a režimy běhu ovladače: instalační balíček tvoří binární ovladače (`.sys`, `.dll`), textový předpis `.inf` (mapuje `Hardware ID` a konfiguruje registr) a bezpečnostní podpisový katalog `.cat`; jaderné ovladače (`KMDF`) běží v privilegovaném `Ring 0` (chyba vyvolá `BSOD`), uživatelské (`UMDF`) běží izolovaně v `Ring 3`.",
        "Moderní standard `DCH` ovladačů: dnešní ovladače (`Declarative`, `Componentized`, `Hardware Support Apps`) oddělují jádrový ovladač v `DriverStore` od ovládací aplikace (např. `NVIDIA Control Panel` nebo `Intel Graphics Command Center`), která se instaluje a aktualizuje odděleně přes `Microsoft Store`.",
        "Zdroje aktualizací ovladačů: `Windows Update` dodává stabilní certifikované verze i `Volitelné aktualizace`, zatímco weby výrobců čipů (`NVIDIA`, `AMD`, `Intel`) a notebooků (`Lenovo`, `Dell`, `HP`) nabízejí nejnovější herní či bezpečnostní opravy a `BIOS` aktualizace.",
        "Návrat a reinstalace ovladače (`Roll Back`): pokud aktualizace přinese pády, ztrátu zvuku nebo chyby zobrazení, tlačítko `Vrátit zpět ovladač` na kartě `Ovladač` okamžitě obnoví předchozí verzi z `DriverStore`; při trvalé chybě zvolíme `Odinstalovat zařízení` se zaškrtnutím `Pokusit se odebrat ovladač pro toto zařízení`.",
        "Digitální podepisování (`WHQL`): 64bitové Windows 11 (`x64` i `ARM64`) vyžadují u všech jaderných ovladačů platný digitální podpis ověřený Microsoftem (`WHQL` / attestation signing) kvůli ochraně před rootkity; dočasně lze kontrolu vypnout pouze v `WinRE → Nastavení spouštění → F7`.",
        "CLI nástroje pro ovladače (`pnputil`, `sigverif`): `pnputil` spravuje úložiště ovladačů (`/add-driver`, `/delete-driver oemXX.inf /uninstall`, `/export-driver`), `driverquery /v` vypíše všechny načtené ovladače včetně režimu spuštění a data vydání a `sigverif.exe` ověří podpisy systémových ovladačů.",
        "Ověřovač ovladačů (`Driver Verifier`): nástroj `verifier.exe` slouží ke stresovému monitorování jaderných ovladačů (kontrola práce s pamětí, `IRQL`, detekce uváznutí), aby se problematický ovladač projevil ihned a byl jednoznačně zachycen v `minidumpu`; staré grafické rozhraní `verifiergui.exe` Microsoft v roce 2024 označil za zastaralé ve prospěch CLI `verifier.exe`.",
        "Architektury `x64` a `ARM64`: Windows 11 již nepodporuje 32bitové procesory (`x86`); zatímco uživatelské programy na noteboocích `ARM64` běží přes emulátor `Prism`, jaderné ovladače musí vždy přesně odpovídat architektuře procesoru."
      ],
      priklady: [
        "Rychlá oprava po chybném ovladači GPU: `devmgmt.msc → Grafické adaptéry → Vlastnosti → karta Ovladač → Vrátit zpět ovladač`.",
        "Záloha všech ovladačů před reinstalací OS: `mkdir D:\\ZalohaOvladače && pnputil /export-driver * D:\\ZalohaOvladače` uloží všechny nainstalované balíčky třetích stran.",
        "Ověření podpisů a výpis běžících ovladačů: spustit `sigverif` pro nalezení nepodepsaných modulů a `driverquery /fo table /v` pro přehled stavu všech ovladačů.",
        "Testování nestabilního ovladače přes CLI: zapnout kontrolu `verifier /standard /driver podezrely.sys` (po vytvoření bodu obnovení!) a po diagnostice vypnout pomocí `verifier /reset`."
      ]
    },
    {
      nadpis: "Aktualizace systému (Windows Update)",
      minuty: 2.5,
      body: [
        "Kategorie a měsíční kadence aktualizací: `Kvalitativní aktualizace` vycházejí pravidelně každé druhé úterý v měsíci (`Patch Tuesday` / týden B), jsou kumulativní a opravují bezpečnostní chyby; ve čtvrtém týdnu (`týden D`) vycházejí volitelné náhledové opravy bez zabezpečení, v nouzi mimořádné záplaty `Out-of-Band` (`OOB`), a jednou ročně na podzim pak velká `Aktualizace funkcí` (např. `24H2`, `25H2`, `26H2`).",
        "Životní cyklus a aktuální verze (2026): podpora `Windows 10` skončila `14. října 2025`; u `Windows 11` má každá roční verze funkcí podporu `24 měsíců` pro edice `Home`/`Pro` (u `24H2` skončila v říjnu 2026, aktuální jsou `25H2` a `26H2` ze září 2026) a `36 měsíců` pro `Enterprise`/`Education`.",
        "Řízení instalace a doručování: možnost `Pozastavit aktualizace` (o `1` až `5 týdnů`), nastavení `Aktivní hodiny` (zamezí automatickému restartu během pracovní doby), `Optimalizace doručování` (`Delivery Optimization` – P2P sdílení stažených částí aktualizací v místní síti nebo na internetu pro úsporu linky), `Měřené připojení` a `Historie aktualizací` (s možností odinstalace problematické záplaty).",
        "Návrat po aktualizaci funkcí a firemní nasazení: po instalaci velké roční aktualizace uchovává systém složku `Windows.old`, takže v prvních `10 dnech` lze provést návrat přes `Nastavení → Systém → Obnovení → Vrátit se zpět`; ve firmách se nasazení řídí přes aktualizační okruhy (`Update Rings`), `WSUS`, `Microsoft Intune` a `Windows Autopatch` (včetně `Hotpatching` bez restartu u vybraných edic).",
        "Balíčky `.msu`, `SSU` a program Windows Insider: offline instalační balíčky `.msu` a `.cab` vyžadují aktuální obslužný zásobník `Servicing Stack Update` (`SSU`), který je dnes sloučen s kumulativní aktualizací; správci a testeři mohou nové funkce ověřovat předem v kanálech `Windows Insider` (`Canary`, `Dev`, `Beta`, `Release Preview`).",
        "Řešení chyb při aktualizaci: spuštění poradce v `Získat pomoc`, vyčištění mezipaměti aktualizací `C:\\Windows\\SoftwareDistribution` a `catroot2` (po zastavení služeb `wuauserv` a `bits`), oprava systémových souborů příkazy `DISM` + `sfc`, případně ruční stažení balíčku `.msu` z `Katalogu Microsoft Update`.",
        "Bezpečnostní nutnost záplatování: včasná instalace záplat uzavírá kritické zranitelnosti (např. chyby v síťových protokolech nebo jádru), brání šíření ransomwaru a udržuje kompatibilitu s novým hardwarem."
      ],
      priklady: [
        "Odložení restartů při práci: v `Nastavení → Windows Update → Upřesnit možnosti → Aktivní hodiny` nastavit pracovní dobu (např. 8:00–20:00) a při zkouškovém týdnu použít `Pozastavit aktualizace na 1 týden`.",
        "Odinstalace problematické záplaty: `Nastavení → Windows Update → Historie aktualizací → Odinstalovat aktualizace` nebo z `WinRE` přes `Odinstalovat nejnovější kvalitativní aktualizaci`.",
        "Oprava zaseknutého Windows Update přes CLI: v terminálu jako správce spustit `DISM /Online /Cleanup-Image /RestoreHealth`, následně `sfc /scannow` a stáhnout chybějící KB balíček z `catalog.update.microsoft.com`.",
        "Návrat ze složky Windows.old po velké aktualizaci: během prvních 10 dní otevřít `Nastavení → Systém → Obnovení → Vrátit se zpět` a uvést důvod návratu (např. nekompatibilní firemní aplikace)."
      ]
    },
    {
      nadpis: "Zálohování dat a strategie ochrany",
      minuty: 2.5,
      body: [
        "Pravidlo `3-2-1` a metriky `RPO`/`RTO`: záloha je oddělená historická kopie dat (pouhá synchronizace `OneDrive` nesmí být jedinou ochranou, protože smazání či zašifrování ransomwaru se ihned přenese do cloudu); pravidlo `3-2-1` předepisuje `3` kopie na `2` různých médiích, `1` mimo lokalitu a ideálně `1` offline (`3-2-1-1-0`). Plán zálohování určují cíle `RPO` (kolik dat lze ztratit v čase) a `RTO` (jak rychle musí být systém obnoven).",
        "Typy záloh podle rozsahu: `Plná záloha` uloží vše (nejdelší zápis, nejrychlejší obnova z jedné sady), `Rozdílová` (`Differential`) ukládá všechny změny od poslední plné zálohy (obnova potřebuje plnou + jen poslední rozdílovou, postupně však roste) a `Přírůstková` (`Incremental`) kopíruje jen změny od minulé zálohy (nejrychlejší denní záloha, obnova ale vyžaduje kompletní nepřerušený řetězec od plné zálohy).",
        "Zálohování Windows (`Windows Backup`): vestavěná aplikace propojená s účtem Microsoft a `OneDrive` zálohuje složky `Plocha`, `Dokumenty`, `Obrázky`, nastavení Windows, uložené sítě Wi-Fi, hesla a seznam nainstalovaných aplikací pro rychlé obnovení na novém PC (základní bezplatná kapacita `OneDrive` je `5 GB`).",
        "Historie souborů (`File History`) a `VSS`: nástroj v `Ovládacích panelech` pravidelně kopíruje verze osobních souborů z knihoven a plochy na externí disk či síťový `NAS`, aby šlo obnovit dokument i z konkrétní hodiny v minulosti; na pozadí spolupracuje se službou `Stínová kopie svazku` (`VSS`), která čte i právě otevřené soubory a napájí kartu `Předchozí verze`.",
        "Obraz systému (`System Image`) a profesionální nástroje: starší funkce `Zálohování a obnovení (Windows 7)` (`sdclt.exe`) umí uložit kompletní obraz disku (`.vhdx`), je však označena za zastaralou (`deprecated`); pro spolehlivé bitové zálohy celého disku i s oddíly `EFI`/`WinRE` se proto používá příkazový `wbadmin`, zrcadlení `robocopy` nebo specializované programy (`Veeam Agent`, `Macrium Reflect`, `Acronis`).",
        "Ochrana před ransomwarem a síťový NAS: v `Zabezpečení Windows` lze aktivovat `Řízený přístup ke složkám` proti neoprávněnému zašifrování dat; při ukládání záloh na síťový `NAS` (`SMB`) používáme samostatný zálohovací účet se zápisem jen do zálohovací složky, aby infekce stanice nemohla smazat starší snímky.",
        "Šifrování záloh a správa certifikátů: externí zálohovací disky je vhodné šifrovat pomocí `BitLocker To Go` a po záloze je fyzicky odpojit; u souborů šifrovaných pomocí `EFS` je nutné zálohovat osobní šifrovací certifikát (`.pfx`) v `certmgr.msc`, jinak je po přeinstalaci Windows nelze otevřít, a funkčnost záloh ověřujeme pravidelným testem obnovy."
      ],
      priklady: [
        "Zálohování osobních složek do cloudu: v aplikaci `Zálohování Windows` zapnout zálohu složek, aplikací a předvoleb do účtu Microsoft / `OneDrive`.",
        "Automatické zrcadlení na externí disk pomocí `robocopy`: spustit `robocopy D:\\Skola E:\\Zaloha\\Skola /MIR /R:2 /W:5` (pozor, `/MIR` maže v cíli soubory smazané ve zdroji!).",
        "Pravidelná historie verzí dokumentů: v `Ovládacích panelech → Historie souborů` připojit externí HDD a nastavit ukládání kopií každou hodinu s uchováním verzí po dobu 6 měsíců.",
        "Vytvoření obrazu disku přes `wbadmin`: příkaz `wbadmin start backup -backupTarget:E: -include:C: -allCritical -quiet` zálohuje celý systémový svazek C: na disk E:."
      ]
    },
    {
      nadpis: "Obnovení systému a preventivní údržba",
      minuty: 3.5,
      body: [
        "Obnovení systému (`System Restore`, `rstrui.exe`): vrátí systémové soubory, registr, systémová nastavení a ovladače zpět do vybraného `bodu obnovení` bez zásahu do osobních dokumentů a fotek (aplikace a ovladače přidané po datu bodu ale budou odebrány); vyžaduje zapnutou `Ochranu systému` a vyhrazený prostor pro disk `C:` v `sysdm.cpl`.",
        "Opravit problémy pomocí služby Windows Update: moderní funkce Windows 11 (`Nastavení → Systém → Obnovení`) stáhne opravnou kopii aktuálně nainstalované verze Windows a provede bez ztráty osobních dat, nainstalovaných aplikací a nastavení šetrnou opravnou přeinstalaci jádra (`in-place repair`).",
        "Obnovit tento počítač (`Reset this PC`): úplnější přeinstalace v `Nastavení → Systém → Obnovení` nabízí volbu `Zachovat mé soubory` (smaže aplikace a nastavení, ponechá dokumenty) nebo `Odebrat vše` (čistý stav před prodejem PC včetně bezpečného vymazání dat); zdroj lze volit mezi `Stažení z cloudu` (~4 GB čistých souborů od Microsoftu) a `Místní přeinstalace`.",
        "Jednotka pro obnovení a čistá instalace: nástroj `RecoveryDrive.exe` vytvoří na USB (min. 16 GB) bootovatelné `WinRE` (případně i se záchranným obrazem OS), zatímco pro instalaci z nuly na nový disk `NVMe` slouží `Media Creation Tool` nebo instalační `.iso` obraz nahraný na USB (který neponechává žádné předchozí chyby ani bloatware).",
        "Oprava integrity (`DISM`, `sfc`) a zavaděče: `DISM /Online /Cleanup-Image /RestoreHealth` opraví zdrojové úložiště komponent `WinSxS` z Windows Update (či offline ze souboru `/Source:WIM:... /LimitAccess`), načež `sfc /scannow` opraví chráněné systémové soubory a zapíše detailní záznam do `C:\\Windows\\Logs\\CBS\\CBS.log`; na zavaděč slouží `bootrec` a `bcdboot C:\\Windows`.",
        "Preventivní údržba hardwaru a softwaru: pravidelné aktualizace OS a aktivní `Microsoft Defender`, hlídání kondice disků (`S.M.A.R.T.` atributy a zbývající životnost SSD), pravidelné čištění chlazení od prachu, omezení zbytečných aplikací po spuštění, optimalizace `TRIM`/`defragmentace` a `Řízení úložiště` (`Storage Sense`).",
        "Hierarchie postupů při poruše: vždy jdeme od nejšetrnějšího řešení k nejrazantnějšímu – `1.` Návrat ovladače nebo odinstalace aktualizace → `2.` `DISM` & `sfc` → `3.` Bod obnovení → `4.` Opravná přeinstalace přes Windows Update → `5.` Reset PC → `6.` Čistá instalace z USB."
      ],
      priklady: [
        "Preventivní bod obnovení před riskantním zásahem: otevřít `Win+R → sysdm.cpl` → karta `Ochrana systému` → ověřit zapnutí pro `C:` → tlačítko `Vytvořit...` s popisem „Před instalací ovladače“.",
        "Opravná přeinstalace bez ztráty programů: `Nastavení → Systém → Obnovení → Opravit problémy pomocí služby Windows Update → Přeinstalovat nyní`.",
        "Trojkombinace opravných příkazů v terminálu správce: nejprve `DISM /Online /Cleanup-Image /RestoreHealth` (opraví `WinSxS`), poté `sfc /scannow` (opraví systémové soubory) a případně `chkdsk C: /scan`.",
        "Příprava instalačního či záchranného USB: spustit `RecoveryDrive.exe` pro záchranné USB nebo vytvořit instalační USB z oficiálního `.iso` obrazu přes `Media Creation Tool`."
      ]
    },
    {
      nadpis: "Závěr: spolehlivý systém díky prevenci a obnovitelnosti",
      minuty: 0.5,
      body: [
        "Kontrola nad hardwarem: `Správce zařízení` (`devmgmt.msc`) s analýzou `Hardware ID` a příkazovým `pnputil` řeší problémy s ovladači rychle a bezpečně.",
        "Včasná údržba a aktualizace: orientace v měsíčních záplatách `Patch Tuesday` a ročních cyklech (`24/36 měsíců`) minimalizuje riziko nákazy i nestability.",
        "Pravidlo 3-2-1 jako pojistka: kombinace lokálního verzování (`Historie souborů`) a oddělené offline zálohy chrání data i před ransomwarem.",
        "Čisté nativní nástroje: místo pochybných programů na „čištění registru“ používáme systémové `dfrgui`, `Storage Sense`, `DISM` a `sfc`.",
        "Rozvážná obnova: při havárii postupujeme od bodu obnovení a opravné přeinstalace k resetu, přičemž máme vždy v záloze aktuální zálohu dat."
      ],
      priklady: []
    }
  ],
  doplnujici: [
    "Jaký je rozdíl mezi `kvalitativní aktualizací` (`Patch Tuesday`) a `aktualizací funkcí` a jak dlouho jsou podporovány jednotlivé verze Windows 11 v edici Home/Pro oproti Enterprise?",
    "Co přesně je `Hardware ID` (`VEN`/`DEV`, `VID`/`PID`) ve Správci zařízení a jak jej využijete, když u neznámého zařízení svítí chyba `Kód 28`?",
    "Vysvětlete rozdíl mezi plnou, rozdílovou a přírůstkovou zálohou a proč samotná synchronizace složek do `OneDrive` nesplňuje pravidlo `3-2-1`?",
    "Jak se v praxi liší `Obnovení systému` (`rstrui.exe`), funkce `Opravit problémy pomocí služby Windows Update` a `Obnovit tento počítač` (`Zachovat mé soubory`)?",
    "Proč se před `sfc /scannow` doporučuje spustit příkaz `DISM /Online /Cleanup-Image /RestoreHealth` a co přesně každý z nich opravuje?",
    "Proč vyžadují 64bitové Windows 11 digitální podpis jaderných ovladačů (`WHQL`) a k čemu slouží diagnostický nástroj `Driver Verifier` (`verifier.exe`)?"
  ]
});

/* ===================== 14 ===================== */
window.QUESTIONS.push({
  id: 14,
  skupina: "Windows",
  nazev: "Windows 11. Poradce při řešení potíží, zobrazení podrobností o systému, konzola MMC, plánování úloh.",
  bloky: [
    {
      nadpis: "Úvod: diagnostika, inventarizace a automatizace správy",
      minuty: 1,
      body: [
        "Čtyři klíčové úlohy správce: automatické odhalení běžných závad (`Poradci při potížích`), přesná inventarizace hardwaru a systému (`msinfo32`, `dxdiag`, PowerShell), sjednocená správa (`MMC`) a automatizace úkolů (`Plánovač úloh`).",
        "Kde nástroje hledat: vedle moderní aplikace `Nastavení` (`Win+I`) jsou soustředěny ve složce `Nástroje systému Windows` (`Windows Tools`), v dialogu `Spustit` (`Win+R`) a v `Windows Terminálu`.",
        "Přechod k modernějším standardům: Windows 11 postupně opustil zastaralý diagnostický nástroj `MSDT` ve prospěch aplikace `Získat pomoc` (`Get Help`) a odstranil příkaz `wmic.exe` ve prospěch `PowerShellu`.",
        "Úroveň oprávnění: zatímco běžné čtení podrobností funguje i pod standardním účtem, správa služeb, bezpečnostní protokoly a globální úlohy vyžadují zvýšení oprávnění přes `UAC`.",
        "Bezpečnostní přesah: přehled o spuštěných službách, zapsaných událostech a naplánovaných úlohách není jen údržba, ale i základní metoda kontroly proti malwaru."
      ],
      priklady: []
    },
    {
      nadpis: "Poradce při řešení potíží (Troubleshooters a Získat pomoc)",
      minuty: 2.5,
      body: [
        "Přístup a účel nástrojů: v `Nastavení → Systém → Řešení potíží → Další poradci při potížích` jsou připraveni automatizovaní průvodci, kteří krok za krokem otestují typické příčiny poruch (vypnutá služba, zaseknutá tisková fronta, chybný adaptér či zásuvné soubory) a navrhnou opravu.",
        "Katalog oblastí ve Windows 11: dostupní jsou poradci pro `Internetová připojení` / `Síť a internet`, `Zvuk` (`Přehrávání` a `Záznam`), `Tiskárnu`, `Windows Update`, `Bluetooth`, `Kameru`, `Vyhledávání a indexování`, `Kompatibilitu programů`, `Aplikace z Microsoft Store` a `Přehrávání videa`.",
        "Přechod z `MSDT` a `.diagcab` na `Získat pomoc`: Microsoft postupně vyřadil starý framework `msdt.exe` a lokální balíčky `.diagcab` (mimo jiné kvůli kritické zranitelnosti `Follina` `CVE-2022-30190`) a nahradil je aktualizovanými diagnostickými toky v aplikaci `Získat pomoc` (`Get Help`, v roce 2026 i s novým `GetHelpCmdLine` místo `SaRACmdLine`).",
        "Konkrétní kroky oprav poradců: síťový poradce provede reset zásobníku `Winsock`, vyprázdnění `DNS` cache a obnovení adresy z `DHCP`, zatímco poradce `Windows Update` ověří běh služeb `wuauserv`, `BITS` a `CryptSvc` a promaže poškozenou mezipaměť aktualizací; výsledek zapíše do `Historie doporučených řešení potíží`.",
        "Doplňující testování paměti a disku: poradce doplňuje vestavěná `Diagnostika paměti Windows` (`mdsched.exe`), která při příštím restartu otestuje moduly `RAM` před startem OS (základní, standardní či rozšířený test), a příkazy `sfc`, `DISM` či `chkdsk`.",
        "Hranice automatických poradců: skvěle opraví běžné konfigurační chyby Windows, nedokážou však vyřešit fyzické závady hardwaru ani složitější síťové potíže na routeru – v takovém případě přecházíme na manuální diagnostiku (`ping`, `ipconfig`, `eventvwr.msc`).",
        "Diagnostická data a soukromí: rozsah automatických doporučení v `Řešení potíží` závisí na nastavení `Soukromí a zabezpečení → Diagnostika a zpětná vazba` (povinná vs. volitelná diagnostická data odesílaná Microsoftu)."
      ],
      priklady: [
        "Oprava nefunkčního zvuku: `Nastavení → Systém → Řešení potíží → Další poradci při potížích → Zvuk → Spustit`, což otevře diagnostický tok v `Získat pomoc` a zkontroluje službu `Windows Audio`.",
        "Test podezřelé operační paměti: stisknout `Win+R`, spustit `mdsched.exe` a zvolit `Restartovat nyní a vyhledat problémy` (výsledek testu se po naběhnutí OS zapíše do `Prohlížeče událostí` pod zdrojem `MemoryDiagnostics-Results`).",
        "Reset zaseknutého Microsoft Store: spustit `wsreset.exe` nebo poradce `Aplikace z Microsoft Store` v `Nastavení → Systém → Řešení potíží`.",
        "Automatická oprava sítě přes Získat pomoc: při výpadku Wi-Fi spustit poradce `Síť a internet`, který zkontroluje stav adaptéru, výchozí bránu, konfiguraci `DHCP` i dosažitelnost `DNS`."
      ]
    },
    {
      nadpis: "Zobrazení podrobností o systému",
      minuty: 3,
      body: [
        "Základní přehled (`Nastavení` a `winver`): v `Nastavení → Systém → Informace` (`Win+Pause`) vidíme název počítače, procesor, velikost `RAM`, typ systému (`64bitový`), edici Windows (`Home`/`Pro`), verzi funkcí (např. `25H2`, `26H2`), datum instalace a sestavení OS; dialog `winver.exe` stručně shrnuje verzi a přesné číslo sestavení.",
        "Podrobné `Informace o systému` (`msinfo32.exe`): strom obsahuje čtyři hlavní uzly – `Souhrn systému` (model desky, `Verze/datum BIOSu`, `Režim BIOSu: UEFI` vs. `Starší verze`, `Stav zabezpečeného spuštění`, stav `VBS` / Zabezpečení na základě virtualizace, ochrana `DMA` jádra a vazba `PCR7` pro BitLocker), `Hardwarové prostředky` (`IRQ`, `DMA`, `V/V` porty), `Součásti` (obraz, zvuk, síť, disky, USB, `Problémová zařízení`) a `Softwarové prostředí` (ovladače, načtené moduly, proměnné, úlohy, služby).",
        "Export diagnostiky z `msinfo32`: z nabídky `Soubor` nebo z příkazové řádky lze uložit kompletní snímek konfigurace do formátu `.nfo` (`msinfo32 /nfo zprava.nfo`) pro opětovné otevření v jiném PC nebo jako čitelný textový výpis (`msinfo32 /report zprava.txt`).",
        "Nástroj `Diagnostika rozhraní DirectX` (`dxdiag.exe`): poskytuje detailní informace o verzi `DirectX`, grafickém adaptéru (čip, ovladač `WDDM`, celková vs. vyhrazená `VRAM`), monitorech a zvukových zařízeních; zprávu lze uložit i parametrem `dxdiag /t C:\\dx.txt`.",
        "Příkazový řádek (`systeminfo`, `powercfg`): příkaz `systeminfo` vypíše konfiguraci OS, čas posledního startu (`System Boot Time`), nainstalované opravy (`Hotfix(s)`) a síťové karty; `powercfg /batteryreport` vytvoří HTML přehled kapacity a cyklů baterie, `powercfg /sleepstudy` odhalí vybíjení v `Modern Standby` a `powercfg /energy` provede 60s audit spotřeby.",
        "Odstranění `wmic.exe` a přechod na `PowerShell`: tradiční utilita `wmic.exe` byla v aktualizacích Windows 11 (`24H2`–`26H1` do podzimu 2026) ze systému zcela odstraněna; moderní náhradou jsou cmdlety `Get-ComputerInfo` a `Get-CimInstance` (např. `Win32_BIOS`, `Win32_OperatingSystem`, `Win32_Processor`), které vrací čisté objekty pro další filtrování a export do `JSON`/`CSV`.",
        "Specializované údaje a senzory: čip `TPM 2.0` ověříme v `tpm.msc`, síť v `ipconfig /all` a `getmac`; protože Windows v nativním GUI nezobrazuje teploty CPU/GPU ani otáčky ventilátorů, pro sledování termálního chování se používají nástroje třetích stran (např. `HWiNFO`)."
      ],
      priklady: [
        "Ověření požadavků Windows 11 v `msinfo32.exe`: zkontrolovat v `Souhrn systému` položky `Režim BIOSu: UEFI` a `Stav zabezpečeného spuštění: Zapnuto`, případně vyexportovat celý profil příkazem `msinfo32 /report C:\\Temp\\pc_info.txt`.",
        "Zjištění přesného buildu a doby běhu OS: spustit `winver` nebo v `CMD` zadat `systeminfo | findstr /B /C:\"OS Name\" /C:\"OS Version\" /C:\"System Boot Time\"`.",
        "Náhrada za odstraněný WMIC v PowerShellu: zjistit sériové číslo a verzi BIOSu příkazem `Get-CimInstance Win32_BIOS | Select-Object Manufacturer, SMBIOSBIOSVersion, SerialNumber`.",
        "Kontrola opotřebení baterie notebooku: v terminálu zadat `powercfg /batteryreport /output C:\\Temp\\baterie.html` a porovnat `DESIGN CAPACITY` proti `FULL CHARGE CAPACITY`."
      ]
    },
    {
      nadpis: "Konzola MMC (Microsoft Management Console)",
      minuty: 2.5,
      body: [
        "Jednotný rámec správy (`mmc.exe`): sama konzola `MMC` je prázdný kontejner bez vlastní logiky, do něhož správce vkládá zásuvné moduly (`snap-in`) podle aktuální potřeby; uložené sestavy mají příponu `.msc` (vnitřně strukturovaný `XML` soubor) a slouží pro lokální i vzdálenou správu.",
        "Tvorba vlastní konzoly: po spuštění `Win+R → mmc` otevřeme `Soubor → Přidat nebo odebrat modul snap-in` (`Ctrl+M`), vybereme moduly pro místní nebo vzdálený počítač (některé se přidávají jako `Rozšíření` k jinému modulu) a uložíme výsledný soubor `.msc`.",
        "Režimy přístupu konzoly: v `Soubor → Možnosti` volíme `Režim autora` (plná úprava stromu) nebo tři `Uživatelské režimy` – `Plný přístup` (dovolí nová okna), `Omezený přístup, více oken` a `Omezený přístup, jedno okno` (zablokuje změny sestavy i přidávání modulů).",
        "Přehled standardních konzol `.msc`: `compmgmt.msc` (`Správa počítače`), `devmgmt.msc` (`Správce zařízení`), `diskmgmt.msc` (`Správa disků`), `services.msc` (`Služby`), `eventvwr.msc` (`Prohlížeč událostí`), `taskschd.msc` (`Plánovač úloh`), `perfmon.msc` (`Sledování výkonu`), `certmgr.msc` (certifikáty aktuálního uživatele) vs. `certlm.msc` (certifikáty celého počítače), `wf.msc` (`Brána firewall`), `fsmgmt.msc` (`Sdílené složky`) a `tpm.msc`.",
        "Konzoly omezené na edice Pro a vyšší: nástroje `lusrmgr.msc` (`Místní uživatelé a skupiny`), `gpedit.msc` (`Editor místních zásad skupiny` – široká škála politik OS a aplikací) a `secpol.msc` (`Místní zásady zabezpečení` – podmnožina pro hesla, audity a práva uživatelů) jsou dostupné pouze v edicích `Pro`, `Enterprise` a `Education`, nikoli ve Windows 11 `Home`.",
        "Konzola `Správa počítače` (`compmgmt.msc`): sdružuje nejdůležitější moduly na jednom místě do tří sekcí – `Systémové nástroje` (Plánovač úloh, Prohlížeč událostí, Sdílené složky, Místní uživatelé a skupiny, Výkon, Správce zařízení), `Úložiště` (Správa disků) a `Služby a aplikace`.",
        "Vzdálená správa a delegování: při přidávání kompatibilního modulu lze zvolit `Jiný počítač` v síti (vyžaduje oprávnění správce na cílovém stroji, spuštěnou službu vzdálené správy/`RPC` a povolený firewall); předpřipravené uzamčené `.msc` konzoly v uživatelském režimu dovolují delegovat rutinní úkony méně zkušeným technikům."
      ],
      priklady: [
        "Vytvoření vlastní administrátorské konzoly: spustit `mmc.exe`, stisknout `Ctrl+M`, přidat `Služby`, `Prohlížeč událostí` a `Sdílené složky`, v `Soubor → Možnosti` přepnout na `Uživatelský režim – omezený přístup` a uložit jako `podpora.msc`.",
        "Připojení ke stanici v síti: v `compmgmt.msc` kliknout pravým tlačítkem na kořen `Správa počítače (Místní)` → `Připojit k jinému počítači` a zadat jméno PC v síti.",
        "Rychlé otevření správy firewallu a certifikátů: zadat do `Win+R` příkaz `wf.msc` pro pokročilá pravidla brány firewall nebo `certlm.msc` pro certifikáty celého počítače.",
        "Otevření konzoly s jinými právy: v terminálu použít `runas /user:Spravce \"mmc compmgmt.msc\"` pro spuštění správy pod odděleným administrátorským účtem."
      ]
    },
    {
      nadpis: "Klíčové moduly MMC: Prohlížeč událostí a Služby",
      minuty: 2,
      body: [
        "Prohlížeč událostí (`eventvwr.msc`): centrální úložiště systémových logů ve formátu `.evtx` (`C:\\Windows\\System32\\winevt\\Logs`); hlavní sekce `Protokoly systému Windows` zahrnuje protokoly `Aplikace`, `Zabezpečení` (přihlášení a audity – vyžaduje práva správce), `Instalace`, `Systém` (ovladače, služby, pády) a `Předané události` (pro centrální sběr logů ze sítě přes `WEF`).",
        "Specializované protokoly aplikací a služeb: větev `Microsoft → Windows` uchovává podrobné logy konkrétních funkcí (např. `TaskScheduler/Operational`, `WindowsUpdateClient`, `WLAN-AutoConfig`); některé detailní protokoly je nutné pro záznam nejprve povolit pravým tlačítkem (`Povolit protokol`).",
        "Úrovně závažnosti a klíčová ID událostí: záznamy se dělí na `Kritická`, `Chyba`, `Upozornění`, `Informace` a `Audit úspěchu/selhání`; k nejdůležitějším `ID` patří `41 Kernel-Power` (neočekávané vypnutí), `6008` (neplánované vypnutí), `1000` (pád aplikace), `4624/4625` (úspěšné/selhané přihlášení) a `7031/7036` (pád a změna stavu služby), přičemž ke každé události lze navázat automatickou reakci (`Připojit úlohu`).",
        "Velikost, rotace a CLI (`wevtutil`, `Get-WinEvent`): ve `Vlastnostech` protokolu nastavujeme maximální velikost `.evtx` (výchozí `20 MB`) a rotaci (`Přepisovat podle potřeby`, `Archivovat`, `Nepřepisovat`); pro skriptované vyhledávání událostí slouží v CMD nástroj `wevtutil qe System /c:5 /f:text` a v PowerShellu `Get-WinEvent` s XML či hashtable filtrem.",
        "Správa služeb (`services.msc`) a servisní účty: služby jsou trvale běžící procesy na pozadí bez grafického okna (mnohé hostované v `svchost.exe`), které pracují pod speciálními účty `LocalSystem` (nejvyšší práva na stroji), omezenějším `LocalService` nebo účtem `NetworkService` (vystupuje v síti pod identitou počítače).",
        "Typy spouštění a zotavení služeb: u služby nastavujeme `Automaticky`, `Automaticky (zpožděné spuštění)` (odlehčuje start OS), `Automaticky (spuštění aktivační událostí)` (`Trigger Start`), `Ručně` nebo `Zakázáno`; karta `Zotavení` určuje reakci při pádu služby (např. automatický restart po 1 minutě) a karta `Závislosti` ukazuje vazby mezi službami.",
        "Ovládání služeb z terminálu: kromě grafické konzoly `services.msc` lze stav a typ spouštění řídit příkazy `sc query`, `sc config`, `net start/stop` nebo v PowerShellu cmdlety `Get-Service`, `Restart-Service` a `Set-Service`."
      ],
      priklady: [
        "Vyšetření náhlého restartu PC: v `eventvwr.msc` filtrovat protokol `Systém` na úroveň `Kritická` a `Chyba`, hledat `ID 41` (`Kernel-Power`) a předcházející události ovladačů či `BugCheck`.",
        "Kontrola pokusů o uhodnutí hesla: v protokolu `Zabezpečení` filtrovat `ID 4625` (`Neúspěšné přihlášení účtu`) nebo v PowerShellu spustit `Get-WinEvent -FilterHashtable @{LogName='Security'; ID=4625} -MaxEvents 5`.",
        "Restart zaseknuté tiskové fronty: v `services.msc` najít službu `Zařazování tisku` (`Spooler`), zvolit `Restartovat`, případně v PowerShellu jako správce zadat `Restart-Service -Name Spooler`.",
        "Změna spouštění služby přes CLI: zakázat nepotřebnou službu příkazem `sc config \"NazevSluzby\" start= disabled` (pozor na povinnou mezeru za rovnítkem!) nebo v PowerShellu `Set-Service -StartupType Disabled`."
      ]
    },
    {
      nadpis: "Plánování úloh (Plánovač úloh, Task Scheduler)",
      minuty: 3.5,
      body: [
        "Princip a knihovna úloh (`taskschd.msc`): služba `Plánovač úloh` (`Schedule`) spouští aplikace a skripty v zadaný čas nebo při nastalé události; na rozdíl od trvale běžících služeb (a obdobně jako `cron` či `systemd timers` v Linuxu) úloha po splnění akce skončí. Složka `Microsoft → Windows` v knihovně obsahuje systémové úlohy údržby.",
        "Spouštěče (`Triggers`): definují podmínku spuštění – časový rozvrh (`Jednou`, `Denně`, `Týdně`, `Měsíčně`), události stavu počítače (`Při spuštění`, `Při přihlášení`, `Při nečinnosti`, `Při odemčení pracovní stanice`) nebo konkrétní událost z `Prohlížeče událostí`; lze přidat náhodné zpoždění, opakování v intervalu a datum vypršení.",
        "Akce, Podmínky a Nastavení: moderní akcí je `Spustit program` (cesta, argumenty a volitelná pracovní složka `Začít v` bez uvozovek; dřívější akce odeslání e-mailu a zobrazení zprávy jsou zastaralé); karta `Podmínky` řídí běh pouze při napájení ze sítě AC, při nečinnosti a probuzení ze spánku (`Wake to run`), `Nastavení` řeší spuštění po zmeškání (`StartWhenAvailable`), souběh instancí (fronta/paralelně/zastavit) a časový limit (výchozí 3 dny).",
        "Karta Obecné a kontext zabezpečení: volba `Spustit jen tehdy, když je uživatel přihlášen` (umožní zobrazení okna) vs. `Spustit bez ohledu na přihlášení` (skrytý běh na pozadí; varianta `S4U` neukládá heslo, ale ztrácí přístup k síťovým složkám `UNC`), volba `Skryté` (nezobrazí se bez filtru v seznamu), běh pod účtem `SYSTEM` nebo `gMSA` a `Spustit s nejvyššími oprávněními` pro obejití `UAC`.",
        "Historie úloh a návratové kódy (`Last Run Result`): záložka `Historie` je výchoze vypnutá – v pravém panelu ji zapneme volbou `Povolit historii všech úloh`; kódy výsledků znamenají `0x0` (úspěch), `0x1` (chyba vrácená skriptem – pozor, u `robocopy` značí kód `1` úspěšné zkopírování souborů!), `0x2` (soubor nenalezen), `0x41301` (úloha běží), `0x41303` (zatím neběžela) a `0x80070005` (přístup odepřen).",
        "Příkazový řádek a PowerShell: úlohy lze hromadně nasazovat příkazem `schtasks` (`/create`, `/query`, `/run`, `/end`, `/delete`), exportovat/importovat mezi počítači jako `.xml` šablony, nebo spravovat v PowerShellu pomocí `Register-ScheduledTask`, `New-ScheduledTaskTrigger` a `New-ScheduledTaskAction`.",
        "Bezpečnostní dohled nad úlohami: Plánovač úloh je častým mechanismem, jakým si malware zajišťuje perzistenci po restartu; podezřelé úlohy v kořeni knihovny je proto vhodné kontrolovat jak v `taskschd.msc`, tak v nástroji `Autoruns`."
      ],
      priklady: [
        "Plánovaná noční záloha v GUI: `taskschd.msc → Vytvořit úlohu` → `Spouštěč: Denně ve 22:00` → `Akce: Spustit program` (`robocopy.exe` s argumenty) → v `Podmínkách` odškrtnout omezení na síťové napájení nebo povolit probuzení PC.",
        "Vytvoření a spuštění úlohy z terminálu: `schtasks /create /tn \"UklidTemp\" /tr \"C:\\Skripty\\uklid.bat\" /sc weekly /d FRI /st 17:00 /rl HIGHEST` a okamžitý test pomocí `schtasks /run /tn \"UklidTemp\"`.",
        "Spolehlivý běh PowerShell skriptu: jako program zadat `powershell.exe`, argumenty `-NoProfile -NonInteractive -ExecutionPolicy Bypass -File \"C:\\Skripty\\zaloha.ps1\"` a do pole `Začít v (volitelné)` vyplnit `C:\\Skripty` (bez uvozovek), aby nevznikla chyba `0x1`.",
        "Řešení spuštění po vypnutí PC: na kartě `Nastavení` zaškrtnout `Co nejdříve spustit úlohu po zmeškání plánovaného spuštění`, aby se noční úloha vykonala ráno po zapnutí notebooku."
      ]
    },
    {
      nadpis: "Závěr: sjednocená správa a automatizace",
      minuty: 0.5,
      body: [
        "Rychlá první pomoc: integrovaní `Poradci při potížích` v aplikaci `Získat pomoc` a `mdsched.exe` automaticky zachytí běžné závady.",
        "Přesná diagnostická data: kombinace `msinfo32.exe`, `dxdiag.exe`, `powercfg` a PowerShellu (`Get-CimInstance`) dává kompletní obraz o systému.",
        "Konzola MMC jako centrum: `compmgmt.msc`, `eventvwr.msc` a `services.msc` sjednocují lokální i vzdálenou administraci a dovolují delegování.",
        "Spolehlivá automatizace: `Plánovač úloh` (`taskschd.msc`) šetří čas u záloh a údržby, vyžaduje však správně nastavený účet, podmínky a zapnutou historii.",
        "Kontrola a bezpečnost: revize protokolů událostí a naplánovaných úloh udržuje přehled o stabilitě i bezpečnosti stanice."
      ],
      priklady: []
    }
  ],
  doplnujici: [
    "Proč Microsoft nahradil starý nástroj `MSDT` (`msdt.exe`) aplikací `Získat pomoc` a odstranil příkaz `wmic.exe`? Čím přesně `wmic` nahradíte v PowerShellu?",
    "Jak v `mmc.exe` vytvoříte vlastní `.msc` konzolu pro kolegu s právy pouze pro čtení či bez možnosti přidávat další moduly snap-in?",
    "Jakými příkazy a nástroji rychle zjistíte přesný build Windows 11, zda disk běží pod `UEFI` se zapnutým `Secure Boot` a v jaké kondici je baterie notebooku?",
    "Jak se liší protokoly `Aplikace`, `Zabezpečení` a `Systém` v `Prohlížeči událostí` (`eventvwr.msc`) a jak najdete důvod nečekaného pádu PC (`ID 41`)?",
    "Jaký je rozdíl mezi volbou `Spustit jen tehdy, když je uživatel přihlášen` a `Spustit bez ohledu na přihlášení` v `Plánovači úloh` a co znamenají kódy `0x0`, `0x1`, `0x41301` a `0x41303`?",
    "Kdy je v praxi lepší vytvořit naplánovanou úlohu v `taskschd.msc` a kdy naopak spustit proces jako systémovou službu Windows (`services.msc`)?"
  ]
});

/* ===================== 15 ===================== */
window.QUESTIONS.push({
  id: 15,
  skupina: "Windows",
  nazev: "Windows 11. Multimédia, uživatelské účty, Internet, sítě, sdílení.",
  bloky: [
    {
      nadpis: "Úvod: multimediální, víceuživatelské a síťové prostředí",
      minuty: 1,
      body: [
        "Multifunkční platforma: Windows 11 slouží zároveň jako multimediální stanice, sdílený počítač pro více osob s oddělenými právy i jako uzel v místní síti a na internetu.",
        "Pět provázaných okruhů: multimediální subsystém (zvuk a obraz), správa uživatelských účtů, připojení k internetu, síťové protokoly s diagnostikou a sdílení souborů či tiskáren.",
        "Bezpečnostní principy: každý uživatel má vlastní profil a pouze nezbytná oprávnění (`Principle of Least Privilege`), zatímco síťový provoz chrání `profil sítě` a `Brána firewall`.",
        "Konzistence rozhraní: běžné nastavení leží v `Nastavení` (`Win+I`) a `Rychlém nastavení` (`Win+A`), hlubší správa pak v `ncpa.cpl`, `wf.msc`, `lusrmgr.msc` a `fsmgmt.msc`.",
        "Praktická diagnostika: znalost základních síťových a účtových příkazů (`ipconfig`, `ping`, `nslookup`, `netstat`, `net use`, `net user`) umožňuje rychle odhalit i opravit většinu potíží."
      ],
      priklady: []
    },
    {
      nadpis: "Multimédia: zvuk, obraz, kodeky a záznam",
      minuty: 2.5,
      body: [
        "Multimediální aplikace systému: moderní `Přehrávač médií` (`Media Player`, nástupce `Groove Music`) sjednocuje knihovnu hudby i videa při zachování staršího `Windows Media Player Legacy` jako volitelné funkce; dále `Fotky`, `Kamera`, `Hlasový záznamník`, editor videa `Clipchamp`, `Výstřižky` (`Win+Shift+R`) a `Xbox Game Bar` (`Win+G` / `Win+Alt+R`).",
        "Kontejnery a kodeky: `kontejner` (`.mp4`, `.mkv`, `.webm`, `.avi`) sdružuje obraz, zvuk i titulky, zatímco kompresi řeší `kodek` – u zvuku ztrátový (`MP3`, `AAC`, `Opus`) vs. bezztrátový (`FLAC`, `ALAC`), u videa `H.264/AVC`, `H.265/HEVC` (vyžaduje rozšíření ze Store), `VP9` a otevřený `AV1` (moderní `GPU` jej dekódují hardwarově pro úsporu baterie); obrázky používají `JPEG`, `PNG`, `WebP`, `AVIF` a `HEIC`.",
        "Zvuk a Bluetooth LE Audio: v `Nastavení → Systém → Zvuk` volíme zařízení, bitovou hloubku a vzorkovací frekvenci (např. `24 bit / 48 kHz`), hlasitost aplikací ve `Směšovači hlasitosti` (`Win+Ctrl+V`) a prostorový zvuk (`Windows Sonic`, `Dolby Atmos`); `Bluetooth LE Audio` (kodek `LC3`) udržuje kvalitní stereo i při aktivním mikrofonu nad službou `Windows Audio` (`audiosrv`) a rozhraním `WASAPI`.",
        "Zobrazení a více monitorů: `Nastavení → Systém → Zobrazení` řídí rozlišení, měřítko `DPI`, obnovovací frekvenci (včetně dynamické `DRR`), `HDR` / `Auto HDR` a `Noční světlo`; režimy více monitorů a projektoru rychle přepíná zkratka `Win+P` (`Jen obrazovka PC`, `Duplikovat`, `Rozšířit`, `Jen druhá obrazovka`).",
        "Grafický řetězec a bezdrátový přenos: vykreslování her a akcelerace aplikací zajišťuje rozhraní `DirectX 12` nad modelem ovladačů `WDDM` (`dxdiag.exe`), zatímco bezdrátový přenos obrazu i zvuku na televize zajišťuje standard `Miracast` (`Win+K`).",
        "Moderní asistenční funkce zvuku a obrazu: na zařízeních s jednotkou `NPU` běží `Efekty Windows Studio` (rozmazání pozadí, korekce očního kontaktu, izolace hlasu) a napříč systémem jsou dostupné `Živé titulky` (`Win+Ctrl+L`) převádějící zvuk na text v reálném čase.",
        "Ochrana obsahu a exkluzivní zvuk: streamovací služby ve Windows 11 využívají hardwarově akcelerovanou ochranu `DRM` (`PlayReady` v Edge, `Widevine` v Chrome), zatímco ve vlastnostech zvukového zařízení (`mmsys.cpl`) lze audio aplikacím povolit `Exkluzivní režim` pro přímý přístup ke zvukové kartě bez mixování."
      ],
      priklady: [
        "Práce s projektorem při maturitní prezentaci: stisknout `Win+P` a zvolit `Rozšířit` (na projektoru běží prezentace, na notebooku poznámky) nebo `Win+K` pro bezdrátové připojení k chytré televizi.",
        "Rychlé vyvážení hlasitosti aplikací: zkratkou `Win+Ctrl+V` otevřít směšovač v Rychlém nastavení a ztlumit hru při zachování plné hlasitosti hlasového hovoru.",
        "Řešení videa bez obrazu: pokud `.mkv` nebo `.mov` hraje jen zvuk (chybí kodek `HEVC`), nainstalovat rozšíření z Microsoft Store nebo použít přehrávač `VLC` s integrovanou knihovnou kodeků.",
        "Ověření grafického subsystému: spustit `Win+R → dxdiag.exe` a na kartě `Zobrazení` zkontrolovat verzi `DirectX`, model `WDDM` a dostupnou grafickou paměť."
      ]
    },
    {
      nadpis: "Uživatelské účty, UAC a zabezpečení přihlášení",
      minuty: 3,
      body: [
        "Místní vs. cloudové účty: `Místní účet` ukládá údaje výhradně v lokální databázi `SAM` s maximálním soukromím, ale při zapomenutí hesla nemá online obnovu; `Účet Microsoft` propojuje `OneDrive`, `Store` a zálohu klíče `BitLocker` (edice `Home` jej vyžaduje v `OOBE`, edice `Pro` dovoluje lokální účet či doménu), zatímco školy a firmy používají `Microsoft Entra ID` nebo `Active Directory` s protokoly `Kerberos` a `NTLM`.",
        "Úrovně oprávnění a profily: rozlišujeme účet `Správce` (`Administrator` – neomezené změny v systému) a `Standardní uživatel` (chrání OS před náhodnými chybami i malwarem); výchozí účty `Administrator` a `Guest` jsou z bezpečnostních důvodů zakázané. Každý účet má unikátní identifikátor `SID` a vlastní profil v `C:\\Users\\<jméno>`.",
        "Řízení uživatelských účtů (`UAC`): i přihlášený správce pracuje běžně se sníženým oprávněním (`Split Token`) a plná práva obdrží až po potvrzení dialogu `UAC` na izolované zabezpečené ploše (`Secure Desktop`), což brání tichému kliknutí skriptem; nástroj `UserAccountControlSettings.exe` nabízí 4 stupně přísnosti upozornění.",
        "Windows Hello a rychlé zamykání: přihlašování pomocí `PINu` (kryptograficky vázaného na čip `TPM` daného PC, nikdy neopouští zařízení po síti!), otisku prstu, rozpoznání obličeje (`Windows Hello Face`) nebo bezpečnostního klíče `FIDO2`/`Passkey`; odcházíme-li od počítače, okamžitě zamykáme relaci zkratkou `Win+L`.",
        "Práce se skupinami a princip nejmenších práv: oprávnění k souborům a funkcím přidělujeme skupinám (`Administrators`, `Users`, `Guests`, `Backup Operators`, `Remote Desktop Users`) místo jednotlivcům podle zásady `Principle of Least Privilege`.",
        "Správa účtů v GUI a příkazové řádce: běžná správa leží v `Nastavení → Účty → Další uživatelé` (a rodičovské limity času u obrazovky či filtrování obsahu v `Microsoft Family Safety`), pokročilé dialogy otevírá `netplwiz`, v edicích Pro+ konzola `lusrmgr.msc` (`Místní uživatelé a skupiny`) a zásady hesel `secpol.msc`; v terminálu slouží `net user`, `net localgroup` a `whoami /all`.",
        "Správce pověření a Dynamický zámek: uložená hesla k síťovým složkám a vzdálené ploše spravuje `Správce pověření` (`Credential Manager` / `control keymgr.dll`); v `Nastavení → Účty → Možnosti přihlášení` lze zapnout i `Dynamický zámek`, který PC automaticky uzamkne, jakmile se spárovaný telefon přes Bluetooth vzdálí."
      ],
      priklady: [
        "Vytvoření místního účtu pro studenta z CLI: v terminálu správce spustit `net user student BezpecneHeslo9! /add` (účet je automaticky zařazen do standardní skupiny `Users`).",
        "Přidání uživatele do správcovské skupiny: v edici Pro otevřít `lusrmgr.msc → Skupiny → Administrators` nebo příkazem `net localgroup Administrators student /add`.",
        "Zjištění vlastního SID a aktivních oprávnění: příkaz `whoami /user /priv` zobrazí jedinečný identifikátor účtu a aktuální privilegia bezpečnostního tokenu.",
        "Vynucení přihlašovací obrazovky při návratu: v `netplwiz` zajistit, aby byla zaškrtnuta volba `Před použitím počítače musí uživatelé zadat uživatelské jméno a heslo`."
      ]
    },
    {
      nadpis: "Internet, protokoly TCP/IP a bezpečnost připojení",
      minuty: 2.5,
      body: [
        "Fyzické a bezdrátové připojení: drátový `Ethernet` (`RJ-45`, 1/2,5/10 Gbps), bezdrátové `Wi-Fi` (standardy `Wi-Fi 5` / 802.11ac, `Wi-Fi 6 / 6E` / 802.11ax a `Wi-Fi 7` / 802.11be; zabezpečení `WPA2-AES` a modernější `WPA3-SAE`), mobilní data `LTE/5G`, `Mobilní hotspot` a `Režim Letadlo` vypínající všechny vysílače.",
        "Základy rodiny protokolů `TCP/IP`: `IPv4` adresa (32 bitů) se dělí na veřejnou, privátní (`RFC 1918`: `10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16` překládanou routerem přes `NAT`) a smyčkovou `loopback` (`127.0.0.1` / `::1` pro lokální testování); `Maska podsítě` (`255.255.255.0` / `/24`) odděluje síť od hostitele, `Výchozí brána` směruje ven, `DNS` (doplněný lokálním souborem `C:\\Windows\\System32\\drivers\\etc\\hosts`) překládá jména a služby pracují na portech (`HTTP 80`, `HTTPS 443`, `DNS 53`, `SMB 445`, `RDP 3389`).",
        "DHCP (`DORA`), statická IP a `DoH`: v běžných sítích přiděluje adresu automaticky server `DHCP` procesem `DORA` (`Discover → Offer → Request → Acknowledge`) – při jeho selhání si Windows přidělí lokální adresu `APIPA` (`169.254.x.x`); pevné (`statické`) IP se nastavují u serverů a tiskáren v `Nastavení → Síť a internet` nebo `ncpa.cpl`. Windows 11 nativně podporuje šifrované dotazy `DNS over HTTPS` (`DoH`).",
        "Profily sítě a Brána firewall (`wf.msc`): profil `Veřejná síť` (výchozí pro cizí Wi-Fi – počítač je neviditelný a blokuje sdílení) vs. `Soukromá síť` (domácí síť umožňující zjišťování zařízení a sdílení) vs. `Doménová síť` (při ověření v `Active Directory`); síťovou prostupnost hlídá `Brána Windows Defender Firewall` (`wf.msc`).",
        "Prohlížeče a bezpečný pohyb na webu: výchozí `Microsoft Edge` (`Chromium`) i alternativy (`Firefox`, `Chrome`) chrání uživatele pomocí šifrovaného `HTTPS` (`TLS 1.3`), filtru škodlivých stránek `SmartScreen` a varování před phishingem; na veřejných Wi-Fi je vhodné používat `VPN` tunel.",
        "Měřené připojení a Proxy: zapnutím `Měřené připojení` (`Metered connection`) omezíme automatické stahování aktualizací na datech s limitem, zatímco ve školách a firmách lze nastavit přechod přes server `Proxy` v `Nastavení → Síť a internet → Proxy`.",
        "Certifikáty a bezpečnostní protokoly `TLS`: systém udržuje úložiště důvěryhodných kořenových certifikátů (`certlm.msc`) pro ověření identity webů v `HTTPS`; zastaralé protokoly `TLS 1.0` a `TLS 1.1` jsou z bezpečnostních důvodů vyřazeny ve prospěch `TLS 1.2` a `TLS 1.3`."
      ],
      priklady: [
        "Nastavení statické IP a šifrovaného DNS (`DoH`): v `Nastavení → Síť a internet → Ethernet → Přiřazení IP / DNS → Upravit` přepnout na `Ručně`, zadat `192.168.1.50`, masku `255.255.255.0`, bránu `192.168.1.1` a DNS `1.1.1.1` se zapnutým `Jenom šifrované (DNS přes HTTPS)`.",
        "Oprava neviditelné tiskárny či PC doma: zkontrolovat v `Nastavení → Síť a internet → Vlastnosti` připojené sítě, zda není omylem nastaven profil `Veřejná síť`, a přepnout jej na `Soukromá síť`.",
        "Rozpoznání selhání DHCP: pokud `ipconfig` zobrazí adresu v rozsahu `169.254.x.x` bez výchozí brány, počítač nedostal odpověď od DHCP serveru a má aktivní `APIPA`.",
        "Úspora mobilních dat na cestách: po připojení k hotspotu telefonu v `Nastavení → Síť a internet → Wi-Fi → Vlastnosti` zapnout přepínač `Měřené připojení`, aby se nestáhla velká aktualizace."
      ]
    },
    {
      nadpis: "Konfigurace sítí a síťová diagnostika",
      minuty: 2,
      body: [
        "Typy a správa sítí: rozlišujeme lokální síť `LAN`, bezdrátovou `WLAN` a rozlehlou `WAN`; z hlediska organizace Windows existuje rovnoprávná `Pracovní skupina` (`Workgroup` s místními účty pro domácnosti) a centralizovaná `Doména` (`Active Directory` s centrální správou uživatelů, jednotným přihlášením `SSO` a politikami `GPO`).",
        "Diagnostika IP, ARP a DNS: `ipconfig /all` vypíše `IP`, `MAC` adresu, stav `DHCP` včetně doby zapůjčení (`Lease Obtained/Expires`) a `DNS` servery, `ipconfig /release` a `/renew` obnoví adresu z DHCP, `ipconfig /flushdns` vymaže DNS cache, `arp -a` zobrazí mapování IP na fyzické `MAC` adresy v lokální síti a `nslookup` či `Resolve-DnsName` ověří překlad jmen.",
        "Testování dostupnosti, trasy a portů: `ping` měří dostupnost a odezvu protokolem `ICMP`, `tracert` vypisuje cestu přes jednotlivé směrovače (`hopy`), `pathping` odhaluje ztrátovost paketů po cestě, `netstat -ano` vypíše aktivní spojení, naslouchající porty a `PID` procesů a PowerShell `Test-NetConnection` otestuje konkrétní `TCP` port.",
        "Správa adaptérů a profilů Wi-Fi: klasický ovládací panel `Síťová připojení` (`ncpa.cpl`) dovoluje rychlé zakázání/povolení adaptérů, změnu metrik a spojování rozhraní; z terminálu spravuje síť nástroj `netsh` (např. výpis uložených Wi-Fi profilů `netsh wlan show profiles`).",
        "PowerShell síťové cmdlety a Wi-Fi report: v moderním PowerShellu nahrazují starší skripty příkazy `Get-NetAdapter`, `Get-NetIPAddress` a `Set-NetConnectionProfile` (pro změnu profilu sítě přes CLI); při záhadném odpojování bezdrátové sítě pak vygeneruje přehledný HTML graf příkaz `netsh wlan show wlanreport`.",
        "Oprava a reset sítě: při poškození síťového zásobníku pomáhají příkazy `netsh winsock reset` a `netsh int ip reset`, případně kompletní volba `Nastavení → Síť a internet → Upřesnit nastavení sítě → Obnovení sítě`, která po restartu čistě přeinstaluje všechny síťové adaptéry."
      ],
      priklady: [
        "Diagnostika výpadku internetu po vrstvách: `1.` `ipconfig /all` (ověření IP a brány) → `2.` `ping 192.168.1.1` (spojení s routerem) → `3.` `ping 8.8.8.8` (konektivita do internetu) → `4.` `nslookup seznam.cz` (funkčnost DNS).",
        "Zjištění zapomenutého hesla k uložené Wi-Fi: spustit v terminálu správce `netsh wlan show profile name=\"NazevSite\" key=clear` a vyčíst položku `Obsah klíče`.",
        "Kontrola otevřených portů a konkrétní služby: příkaz `netstat -ano | findstr :445` najde proces využívající port SMB a `Test-NetConnection 192.168.1.10 -Port 3389` ověří průchodnost pro RDP.",
        "Záchrana nefunkčního adaptéru: spustit `netsh winsock reset` a `ipconfig /flushdns` nebo použít tlačítko `Obnovení sítě` v Nastavení."
      ]
    },
    {
      nadpis: "Sdílení v síti a vzdálená správa",
      minuty: 3,
      body: [
        "Protokol `SMB` a `UNC` cesty: sdílení souborů a tiskáren v síti Windows běží nad protokolem `SMB` (`Server Message Block`, port `TCP 445`); moderní Windows 11 používá šifrovaný a podepisovaný `SMB 3.1.1` (brání podvržení paketů i odposlechu v lokální síti), zatímco zranitelný `SMBv1` je vypnutý. Ke sdílenému zdroji přistupujeme `UNC` cestou (`\\\\NAZEVPC\\SdilenaSlozka`).",
        "Kombinace oprávnění `Sdílení` a `NTFS`: oprávnění `Sdílení` (`Čtení`, `Změna`, `Úplné řízení`) platí jen přes síť, zatímco `NTFS` (karta `Zabezpečení`) platí vždy – lokálně i síťově. Přes síť se obě vrstvy protnou a platí vždy nejpřísnější omezení (přičemž explicitní `Odepřít / Deny` má vždy přednost před `Povolit`); v praxi se proto sdílení dává volnější a detailní práva řídí `NTFS`.",
        "Upřesněná nastavení sdílení a Firewall: v `Nastavení → Síť a internet → Upřesnit nastavení sítě → Upřesněná nastavení sdílení` zapínáme pro profil `Soukromá` `Zjišťování sítě` a `Sdílení souborů a tiskáren` (v `wf.msc` tomu odpovídají pravidla `SMB-In`), a ponecháváme zapnuté `Sdílení chráněné heslem`; funkce `HomeGroup` byla odstraněna už ve Windows 10 `1803`.",
        "Mapování síťových disků a správa v `fsmgmt.msc`: sdílenou složku lze v `Průzkumníku` připojit jako písmeno disku (`Připojit síťovou jednotku`) nebo příkazem `net use`; konzola `fsmgmt.msc` (`Sdílené složky`) zobrazuje všechna aktivní sdílení (včetně skrytých administrativních `C$`, `ADMIN$`, `IPC$`, dostupných správcům v síti), připojené relace a právě otevřené soubory.",
        "Sdílení tiskáren: USB tiskárnu připojenou k počítači lze zpřístupnit v `Nastavení → Bluetooth a zařízení → Tiskárny a skenery → Vlastnosti tiskárny → Sdílení` (hostitelský PC však musí být zapnutý); modernější síťové tiskárny s vlastní IP adresou se připojují přímo protokolem `IPP` nebo přes standardní port `TCP/IP`.",
        "Rychlé bezdrátové a cloudové sdílení: pro okamžité předání souboru mezi blízkými PC s Windows 11 slouží `Sdílení v okolí` (`Nearby Sharing` kombinující `Bluetooth` a `Wi-Fi Direct` v nabídce `Win+A`), pro předávání přes internet pak generovaný odkaz s heslem a expirací na `OneDrive`.",
        "Vzdálená plocha (`RDP`) a bezpečnostní zásady: `RDP` (`TCP/UDP 3389`) přenáší grafickou relaci na dálku – hostitelem může být pouze edice `Pro` a vyšší (edice `Home` umí být jen klientem `mstsc.exe`), vyžaduje silná hesla a zapnuté `NLA` (`Ověřování na úrovni sítě`). Nikdy nenastavujeme sdílení `Všichni – Úplné řízení` na neznámé síti."
      ],
      priklady: [
        "Sdílení složky v učebně: na složce `Materialy` zvolit `Vlastnosti → Sdílení → Upřesnit sdílení`, nastavit oprávnění `Sdílení` pro `Users` na `Změna`, ale v kartě `Zabezpečení (NTFS)` povolit `Users` pouze `Čtení a spouštění` a zápis jen `Administrators` (výsledné právo po síti bude pouze čtení).",
        "Připojení a odpojení síťové jednotky z CLI: `net use Z: \\\\NAS\\Skola /persistent:yes` namapuje disk natrvalo a `net use Z: /delete` jej odpojí.",
        "Kontrola připojených uživatelů: otevřít `Win+R → fsmgmt.msc` a v uzlu `Relace` nebo `Otevřené soubory` zjistit, kdo ze sítě právě pracuje se sdílenými dokumenty.",
        "Povolení Vzdálené plochy na Windows 11 Pro: v `Nastavení → Systém → Vzdálená plocha` zapnout přepínač, ponechat zaškrtnutou volbu `NLA` a z druhého PC se připojit pomocí `mstsc.exe`."
      ]
    },
    {
      nadpis: "Závěr: funkční a bezpečná práce v síťovém prostředí",
      minuty: 1,
      body: [
        "Multimédia pod kontrolou: orientace v kodecích (`H.264`, `HEVC`, `AV1`), ovládání zvuku (`Bluetooth LE Audio`, směšovač) a zobrazení (`Win+P`, `Win+K`).",
        "Účty jako základní obrana: běžná práce pod standardním účtem, potvrzování přes `UAC` a hardwarová ochrana `Windows Hello` na čipu `TPM`.",
        "Rychlá síťová diagnostika: pochopení `DHCP`, `DNS` (včetně šifrovaného `DoH`), profilů sítě a postupné testování pomocí `ipconfig`, `ping` a `nslookup`.",
        "Bezpečné síťové sdílení: využívání šifrovaného `SMB 3.1.1`, správná souhra oprávnění `Sdílení` + `NTFS` (platí přísnější) a zapnutá ochrana heslem.",
        "Propojení s dalšími tématy: síťová pravidla `wf.msc` a místní účty přímo navazují na bezpečnostní politiky v `secpol.msc`."
      ],
      priklady: []
    }
  ],
  doplnujici: [
    "Jaký je rozdíl mezi multimediálním kontejnerem (`.mp4`, `.mkv`) a kodekem (`H.264`, `HEVC`, `AV1`) a jak postupovat, když video ve Windows 11 přehrává jen zvuk bez obrazu?",
    "Proč by správce ani běžný uživatel neměl na internetu pracovat s trvalými neomezenými právy a jak funguje `Split Token` v `UAC` a zabezpečení PINu ve `Windows Hello`?",
    "Jaký je přesný postup síťové diagnostiky od vrstvy linky po `DNS`, když jste připojeni k Wi-Fi, ale webové stránky hlásí nedostupnost? Které příkazy použijete?",
    "Vysvětlete pravidlo kombinace oprávnění `Sdílení` a `NTFS` – jaká práva má uživatel po síti a jaká lokálně, má-li ve Sdílení `Úplné řízení` a v NTFS `Čtení`?",
    "Jaký je rozdíl mezi `Pracovní skupinou` (`Workgroup`) a `Doménou` (`Active Directory`) a proč je kritické mít na cizích sítích nastavený profil `Veřejná síť`?",
    "Proč Windows 11 zakazuje starý protokol `SMBv1`, jak vypadá `UNC` cesta a jaké edice Windows 11 mohou fungovat jako hostitel `Vzdálené plochy` (`RDP`)?"
  ]
});
