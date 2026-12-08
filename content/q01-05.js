window.QUESTIONS = window.QUESTIONS || [];

/* ============================ 1. Operační systém ============================ */
window.QUESTIONS.push({
  id: 1,
  skupina: "Obecné",
  nazev: "Operační systém. Přehled, systémové požadavky, stavba, funkce, uživatelské rozhraní.",
  bloky: [
    {
      nadpis: "Úvod – podstata a role operačního systému",
      minuty: 1,
      body: [
        "Definice operačního systému: základní systémový software, který bezprostředně po startu převezme řízení hardwaru počítače, zůstává aktivní po celou dobu provozu a vytváří stabilní prostředí pro běh aplikačních programů i práci uživatele.",
        "Třívrstvý model komunikace: OS tvoří zprostředkovatele mezi fyzickým hardwarem (procesor, operační paměť, úložiště, periferie), aplikačním softwarem a uživatelem; aplikace nekomunikují se zařízením přímo, ale využívají služby OS prostřednictvím systémových volání a `API`.",
        "Role správce prostředků: operační systém spravedlivě, efektivně a bezpečně přiděluje čas procesoru, bloky operační paměti, prostor na discích a vstupně-výstupní kanály mezi desítky současně běžících procesů a více uživatelů.",
        "Role virtuálního (rozšířeného) stroje: skrývá technickou složitost fyzických řadičů, sektorů a registrů za srozumitelné abstrakce, jako jsou soubor, adresář, proces, síťový soket nebo grafické okno.",
        "Přínos pro vývoj a přenositelnost: díky jednotným rozhraním OS a abstrakci hardwaru funguje tentýž program na počítačích od různých výrobců bez nutnosti přepisovat jej pro konkrétní model disku či grafické karty."
      ],
      priklady: [
        "Abstrakce v praxi: textový editor při ukládání dokumentu neřídí krokový motorek ani NAND čipy disku, pouze zavolá systémovou funkci `WriteFile` (Windows) nebo `write()` (Linux) a zbytek zajistí OS s ovladačem.",
        "Standardizace rozhraní: hra napsaná pro `DirectX 12` ve Windows poběží stejně na kartách NVIDIA, AMD i Intel, protože výrobci dodávají kompatibilní ovladače pro společné rozhraní OS."
      ]
    },
    {
      nadpis: "Přehled a klasifikace operačních systémů",
      minuty: 2.5,
      body: [
        "Rodina Microsoft Windows: vývoj od textového `MS-DOS` (1981) přes grafické nadstavby `Windows 1.0–3.11` a hybridní 16/32bitové `Windows 95/98/Me` k čistě 32/64bitové řadě `Windows NT` (1993), kam patří `XP`, `7`, `8.1`, `Windows 10` (ukončení standardní podpory 14. října 2025), aktuální `Windows 11` (2021, verze `24H2`/`25H2`/`26H2`) a serverové edice `Windows Server 2022/2025`.",
        "Rodina Unix a BSD: `Unix` vznikl roku 1969 v Bellových laboratořích (Ken Thompson, Dennis Ritchie) a zavedl víceuživatelský provoz, roury a filozofii „všechno je soubor“; z něj vycházejí svobodné systémy `FreeBSD` (populární v síťových prvcích a NAS), `OpenBSD` (zaměřené na bezpečnost) i komerční `Solaris` či `IBM AIX`.",
        "Linux a ekosystém GNU/Linux: samotné jádro vytvořil Linus Torvalds roku 1991 pod svobodnou licencí `GPLv2` a spolu s uživatelskými nástroji projektu `GNU` tvoří kompletní operační systém šířený v podobě distribucí (`Debian`, `Ubuntu`, `Fedora`, `Red Hat Enterprise Linux`, `Linux Mint`, `Arch Linux`); dominuje serverům, cloudu a 100 % superpočítačů žebříčku TOP500.",
        "Ekosystém Apple a mobilní systémy: Apple vyvíjí desktopový `macOS` (od 2001, unixový základ `Darwin` s jádrem `XNU`, certifikace UNIX 03) a mobilní `iOS`/`iPadOS`; nejrozšířenějším mobilním systémem světa je Google `Android` (od 2008), postavený na upraveném linuxovém jádru.",
        "Dělení podle počtu uživatelů a úloh: jednouživatelské (`MS-DOS`) vs. víceuživatelské s oddělenými profily a právy (`Linux`, `Windows`, `macOS`); jednoúlohové (běží jediný program) vs. víceúlohové (`multitasking`), dále systémy dávkové a distribuované.",
        "Dělení podle účelu a časových garancí: desktopové (priorita ergonomie a GUI), serverové (stabilita, vzdálená správa, síťové služby bez GUI), vestavěné (`embedded` v routerech, chytrých TV a tiskárnách) a systémy reálného času `RTOS` (`FreeRTOS`, `QNX`, `VxWorks`), které garantují maximální dobu odezvy v řádu mikrosekund.",
        "Dělení podle licence a bitové architektury: proprietární s placenou licencí a uzavřeným kódem (`Windows`, `macOS`) vs. svobodné open source (`Linux`, `FreeBSD`); historicky 16bitové, 32bitové a dnes standardní 64bitové pro architektury `x86-64`, `ARM64` (`Apple Silicon`, mobilní `SoC`) a nastupující `RISC-V`."
      ],
      priklady: [
        "Volba podle nasazení: kancelářské PC a hry používají `Windows 11`, webový a databázový server `Debian`/`Ubuntu Server` nebo `RHEL`, telefon `Android`/`iOS` a řídicí jednotka brzd `ABS` v automobilu deterministický `RTOS`.",
        "Licenční srovnání: `Windows 11 Pro` vyžaduje placenou licenci `OEM` nebo `Retail` bez přístupu ke zdrojovému kódu, zatímco `Fedora` či `Debian` lze zdarma instalovat na libovolný počet strojů a jejich kód lze volně auditovat i upravovat.",
        "Proč RTOS místo běžného OS: v průmyslovém robotu nebo lékařském ventilátoru nesmí obsluha čidla čekat na aktualizaci či garbage collector – zatímco desktopový OS optimalizuje průměrnou propustnost, `FreeRTOS` či `QNX` garantují tvrdý časový limit (`deadline`) každého přerušení."
      ]
    },
    {
      nadpis: "Systémové požadavky a kompatibilita",
      minuty: 2,
      body: [
        "Smysl systémových požadavků: výrobce uvádí minimální konfiguraci (OS se nainstaluje a spustí) a doporučenou konfiguraci (plynulá každodenní práce); sleduje se architektura a frekvence CPU, kapacita `RAM`, místo na úložišti, grafický adaptér, typ firmwaru a bezpečnostní čipy.",
        "Požadavky Windows 11: 64bitový procesor minimálně `1 GHz` se `2` a více jádry ze schváleného seznamu kompatibility (obecně Intel Core 8. generace a novější nebo AMD Ryzen řady 2000+), `4 GB RAM`, `64 GB` úložiště, firmware `UEFI` s podporou `Secure Boot`, modul `TPM 2.0`, grafika kompatibilní s `DirectX 12` / `WDDM 2.0` a displej větší než 9 palců s rozlišením `720p`.",
        "Srovnání s Windows 10 a příčina zpřísnění: `Windows 10` vyžadoval `1 GHz` CPU, `1 GB RAM` (32bit) nebo `2 GB RAM` (64bit) a `16/32 GB` disku; Windows 11 zdvojnásobil paměť i disk a zavedl povinný `TPM 2.0` s `UEFI` kvůli hardwarové ochraně šifrovacích klíčů (`BitLocker`) a izolaci jádra (`VBS`), čímž vyřadil miliony starších PC.",
        "Požadavky desktopového Linuxu: `Ubuntu Desktop 24.04 LTS` požaduje 64bitový dvoujádrový procesor `2 GHz`, `4 GB RAM` a `25 GB` disku; nejnovější `Ubuntu 26.04 LTS` zvedlo doporučené minimum pro plné prostředí GNOME na `6 GB RAM`, kdežto odlehčené deriváty `Xubuntu` či `Lubuntu` vystačí se `2 GB RAM`.",
        "Minimalistické a historické systémy: serverové edice Linuxu bez grafického prostředí (`Ubuntu Server`, `Debian`) nebo minimalistický `Alpine Linux` běží s desítkami až stovkami `MB RAM`, zatímco historický `MS-DOS` si vystačil s procesorem `8086`, `640 KiB RAM` a jednou disketou.",
        "Praktické dimenzování a ověření: oficiální minimum nestačí pro moderní webové prohlížeče a vývojová prostředí (reálné pohodlné minimum pro desktop dnes činí `16 GB RAM` a `NVMe SSD`); kompatibilitu lze předem ověřit nástroji `PC Health Check`, `tpm.msc`, `msinfo32` či v Linuxu pomocí `lscpu` a `free -h`."
      ],
      priklady: [
        "Diagnostika staršího PC: počítač s procesorem `Intel Core i7-6700K` a `16 GB RAM` má výkonu dostatek, ale nesplní oficiální kontrolu `PC Health Check` pro `Windows 11` kvůli absenci CPU na seznamu podporovaných modelů; řešením je ponechání `Windows 10 LTSC` nebo instalace `Linux Mint`.",
        "Oživení vyřazeného notebooku: stroj se `4 GB RAM` a klasickým `HDD` bude ve `Windows 11` pomalý při aktualizacích i startu, zatímco po výměně disku za levné `SATA SSD` a nasazení `Lubuntu` či `Xubuntu` poslouží plynule na kancelářskou práci.",
        "Ověření parametrů v praxi: ve Windows příkaz `msinfo32` zobrazí režim `UEFI` a stav `Secure Boot`, v Linuxu příkazy `lscpu` a `df -h` ihned ukážou jádra procesoru, RAM i volné místo na oddílech."
      ]
    },
    {
      nadpis: "Stavba a architektura operačního systému",
      minuty: 3,
      body: [
        "Privilegované režimy procesoru: architektura `x86` odděluje práva pomocí ochranných prstenců – jádro běží v privilegovaném režimu jádra (`kernel mode`, `ring 0`) s neomezeným přístupem k hardwaru a instrukcím CPU, zatímco běžné aplikace běží v izolovaném uživatelském režimu (`user mode`, `ring 3`), aby pád programu nezpůsobil pád celého OS.",
        "Vrstvená stavba od spuštění: komunikace prochází hierarchií `Hardware → Firmware (UEFI/BIOS) → Zavaděč (Windows Boot Manager / GRUB) → HAL → Jádro (kernel) → Ovladače zařízení → Systémová volání / API → Systémové služby / démoni → Shell a GUI → Uživatelské aplikace`.",
        "Monolitické jádro: celý operační systém včetně plánovače, správy paměti, souborových systémů, síťového zásobníku i ovladačů běží v jednom společném adresním prostoru jádra (`ring 0`); přenos dat mezi částmi je extrémně rychlý, ale chyba v jediném ovladači může shodit celý systém (klasický `Unix`, `Linux`, jenž navíc podporuje dynamické zavádění modulů `LKM`).",
        "Mikrojádro (microkernel): v režimu jádra zůstává jen nezbytné minimum – základní plánování vláken, správa adresního prostoru a meziprocesová komunikace (`IPC`); ovladače, souborové systémy i sítě běží jako běžné procesy v `ring 3`, což zvyšuje bezpečnost a odolnost proti pádům, ale zpomaluje systém častým přepínáním kontextu (`Minix`, `QNX`, `L4`).",
        "Hybridní architektura jádra: kombinuje rychlost monolitického jádra s modulární strukturou mikrojádra; v privilegovaném prostoru běží většina klíčových manažerů i grafická část nebo ovladače, komunikují však přes oddělená rozhraní a zprávy (`Windows NT` s `ntoskrnl.exe` a `macOS`/`iOS` s jádrem `XNU`).",
        "Hlavní subsystémy jádra a HAL: jádro obsahuje správce procesů (plánovač), správce virtuální paměti, vrstvu `VFS` pro jednotný přístup k souborům, `I/O` manažer a bezpečnostní monitor; vrstva `HAL` (`hal.dll` ve Windows) pak odstiňuje rozdíly konkrétních základních desek, časovačů a řadičů přerušení.",
        "Konkrétní mapování Windows vs. Linux: ve Windows tvoří základ `ntoskrnl.exe`, ovladače `*.sys`, služby řízené `services.exe`, konfigurace v `Registrech` a shell `explorer.exe`; v Linuxu jádro `vmlinuz` (s dočasným `initramfs`), jaderné moduly `*.ko`, správce služeb `systemd` (PID 1), konfigurace v `/etc` a příkazový shell `bash`."
      ],
      priklady: [
        "Průběh systémového volání: chce-li aplikace v `ring 3` přečíst soubor, zavolá knihovní funkci `libc`/`kernel32.dll`, ta vyvolá instrukci `syscall` pro přepnutí CPU do `ring 0`, jádro ověří práva, přečte blok přes ovladač NVMe a výsledek bezpečně zkopíruje zpět do paměti procesu.",
        "Dopad chyby podle vrstvy: chyba paměti v aplikaci (např. prohlížeči v `ring 3`) vyvolá pouze její pád (`Segmentation fault` nebo dialog „Program přestal pracovat“), kdežto chyba v grafickém ovladači `*.sys` v `ring 0` vyústí v modrou obrazovku smrti `BSOD` či `Kernel Panic`.",
        "Inspekce jádra a modulů: v Linuxu vypíše aktivní jádro příkaz `uname -r` a zavedené ovladače `lsmod`, ve Windows ukáže verzi jádra i sestavení příkaz `winver` nebo `systeminfo`."
      ]
    },
    {
      nadpis: "Funkce OS I – procesy, paměť, soubory a I/O",
      minuty: 2,
      body: [
        "Správa procesů a vláken: proces je spuštěný program vybavený vlastním izolovaným adresním prostorem a deskriptory zdrojů, zatímco vlákno (`thread`) je nejmenší jednotka vykonávání kódu uvnitř procesu sdílející jeho paměť; každý proces eviduje jádro v bloku `PCB` a prochází pěti stavy (nový, připravený, běžící, čekající, ukončený).",
        "Plánování procesoru a multitasking: moderní OS používají `preemptivní multitasking`, kdy časovač po uplynutí časového kvanta (řádově milisekundy) proces přeruší a plánovač přidělí jádro dalšímu vláknu podle priorit (`Round-Robin`, víceúrovňové fronty, `EEVDF` v novějším Linuxu), na rozdíl od zastaralého kooperativního multitaskingu (`Windows 3.x`), kde zaseknutý program zablokoval celý PC.",
        "Správa operační a virtuální paměti: OS přiděluje RAM a pomocí jednotky `MMU` převádí virtuální adresy programů na fyzické rámce přes tabulky stránek (typicky `4 KiB`); tím chrání paměť procesů před přepisem a umožňuje využít virtuální paměť na disku (`pagefile.sys` ve Windows, `swap` oddíl či soubor v Linuxu).",
        "Riziko přehlcení paměti (thrashing): pokud součet aktivně používané paměti programů výrazně převýší fyzickou `RAM`, systém tráví většinu času neustálým přesouváním stránek na disk a zpět místo výpočtů, což dramaticky zpomalí odezvu celého počítače.",
        "Správa souborů a adresářů: prostřednictvím souborového systému (`NTFS`, `ext4`, `APFS`) udržuje OS strom složek, metadata, alokaci volných bloků, přístupová práva a mezipaměť pro čtení i zápis.",
        "Správa I/O zařízení a synchronizace: komunikaci s periferiemi řídí ovladače s využitím hardwarových přerušení `IRQ`, přímého přístupu do paměti `DMA` (přenos dat mezi diskem a RAM bez zatěžování CPU), tiskových front (`spooling`) a automatické detekce `Plug and Play`; současně musí jádro bránit souběhu a uváznutí (`deadlock`) pomocí mutexů a semaforů."
      ],
      priklady: [
        "Správa procesů v praxi: kombinace `Ctrl+Shift+Esc` otevře ve Windows `Správce úloh` a z příkazové řádky lze zamrzlý proces násilně ukončit příkazem `taskkill /IM notepad.exe /F`; v Linuxu slouží interaktivní `htop` a příkaz `kill -9 <PID>`.",
        "Sledování virtuální paměti: při nedostatku RAM v počítači s `8 GB` a otevřenými desítkami karet prohlížeče lze v `Sledování prostředků` (`resmon.exe`) pozorovat stovky tvrdých výpadků stránek (`Hard Faults/sec`) na soubor `C:\\pagefile.sys`, v Linuxu totéž odhalí příkaz `vmstat 1` přes sloupce `si`/`so`.",
        "Přínos DMA při kopírování: při čtení velkého videa z `NVMe SSD` nastaví CPU pouze počáteční adresy a velikost přenosu, řadič pomocí `DMA` sám naplní paměť `RAM` a procesor mezitím plynule vykresluje grafiku a po dokončení jen obdrží jedno `IRQ`."
      ]
    },
    {
      nadpis: "Funkce OS II – bezpečnost, síť a provozní služby",
      minuty: 1.5,
      body: [
        "Správa uživatelů a řízení přístupu: OS ověřuje identitu účtu heslem, PINem či biometrií (`autentizace`) a následně u každého pokusu o čtení nebo zápis kontroluje oprávnění (`autorizace`) pomocí seznamů `ACL` v NTFS nebo trojic `rwx` pro vlastníka, skupinu a ostatní v Linuxu.",
        "Princip nejmenších privilegií: běžná práce probíhá pod standardním neprivilegovaným účtem a práva správce se udělují jen dočasně na vyžádání – ve Windows přes dialog `UAC` (User Account Control) pomocí rozděleného tokenu, v Linuxu příkazem `sudo` nebo systémem `polkit`.",
        "Integrovaná ochrana systému: moderní OS obsahují vestavěný síťový firewall (`Windows Defender Firewall`, `nftables`/`ufw`), antivirovou ochranu v reálném čase a nástroje celodiskového šifrování (`BitLocker`, `LUKS`, `FileVault`) napojené na čip `TPM`.",
        "Síťový zásobník a vzdálená správa: OS implementuje protokolovou sadu `TCP/IP`, automatickou konfiguraci přes `DHCP`, překlad jmen `DNS`, sdílení souborů (`SMB`, `NFS`) a protokoly pro vzdálenou správu (`RDP` ve Windows, `SSH` v Linuxu a serverech).",
        "Diagnostika, logování a napájení: každá systémová událost a chyba služby se zapisuje do protokolů (`Prohlížeč událostí` / `eventvwr.msc` ve Windows, `systemd-journald` a `/var/log` v Linuxu); OS také řídí úsporné stavy `ACPI` (režim spánku, hibernaci, frekvenci CPU) a reaguje na přehřátí či vybití baterie.",
        "Aktualizace a údržba: centralizované mechanismy (`Windows Update`, `winget`, `apt`, `dnf`) automaticky distribuují bezpečnostní záplaty jádra, ovladačů i aplikací bez nutnosti ručního vyhledávání instalačních balíčků."
      ],
      priklady: [
        "Nastavení práv a eskalace v Linuxu: příkaz `chmod 750 zaloha.sh` povolí spouštění a úpravy jen vlastníkovi, skupině pouze čtení/spuštění a ostatním přístup zcela zakáže; úpravu systémové konfigurace pak správce provede s předponou `sudo nano /etc/fstab`.",
        "Síťová diagnostika: ve Windows zobrazí IP adresu, bránu a DNS servery příkaz `ipconfig /all`, v Linuxu moderní nástroj `ip addr show` a `ss -tulnp` vypíše naslouchající porty.",
        "Hledání příčiny pádu: při neočekávaném restartu systému správce v `eventvwr.msc` zkontroluje kritické události `Kernel-Power` (ID 41) nebo v Linuxu vypíše log předchozího startu příkazem `journalctl -b -1 -p err`."
      ]
    },
    {
      nadpis: "Uživatelské rozhraní (UI)",
      minuty: 2,
      body: [
        "Význam uživatelského rozhraní: UI překládá lidské příkazy na operace OS a zpětně zobrazuje stav systému; podle účelu a hardwaru rozlišujeme rozhraní příkazového řádku (`CLI`), textové menu (`TUI`), grafické (`GUI`), dotykové (`NUI`) a hlasové či asistenční.",
        "Příkazový řádek (CLI): uživatel zadává textové příkazy interpretu (`shell`), jako jsou `cmd.exe` a objektový `PowerShell` ve Windows nebo `bash`/`zsh` v Linuxu a macOS; umožňuje automatizaci skripty, řetězení rourami `|` a rychlou vzdálenou správu přes `SSH` s minimálními nároky na šířku pásma i RAM.",
        "Textové uživatelské rozhraní (TUI): využívá v terminálu pseudografické znaky, panely, nabídky a klávesové zkratky (např. knihovna `ncurses`), typicky správce souborů Midnight Commander (`mc`), monitor `htop`, editor `nano` nebo tradiční `BIOS Setup`.",
        "Grafické rozhraní (GUI) a paradigma WIMP: pracuje s okny, ikonami, nabídkami a ukazatelem myši (`Windows, Icons, Menus, Pointer`); vzniklo v laboratořích Xerox PARC (`Alto`, 1973), zpopularizoval ho `Apple Macintosh` (1984) a masově rozšířily `Windows` – je intuitivní pro začátečníky, ale náročnější na RAM a GPU.",
        "Architektura GUI ve Windows vs. Linuxu: ve Windows je grafický subsystém (`DWM` – Desktop Window Manager) pevně spjat se systémem a nabízí jediné prostředí `Průzkumníka`; v Linuxu je grafika volitelnou vrstvou nad grafickým serverem `X11` nebo moderním `Wayland`, na němž běží různá prostředí (`GNOME`, `KDE Plasma`, `Xfce`).",
        "Dotyková, hlasová a asistenční rozhraní: mobilní systémy (`Android`, `iOS`) nahrazují myš gesty více prsty a virtuální klávesnicí; pro uživatele se zdravotním znevýhodněním zajišťují přístupnost čtečky obrazovky (`Předčítání`/`Narrator` ve Windows, `Orca` v Linuxu), lupa, vysoký kontrast a hlasové ovládání."
      ],
      priklady: [
        "Stejný úkol ve třech rozhraních: rekurzivní zkopírování složky provedete v GUI přetažením v `Průzkumníku` (`Win+E`), v `PowerShellu` příkazem `Copy-Item C:\\Data D:\\Zaloha -Recurse` a v linuxovém `bash` příkazem `cp -r ~/data /mnt/zaloha`.",
        "Síla TUI na serveru: na bezhlavém linuxovém serveru bez grafické karty se administrátor připojí přes `ssh admin@server` a spustí `mc` nebo `ncdu`, aby přehledně procházel stromy složek a uvolnil místo na disku.",
        "Ergonomie moderního GUI: klávesová zkratka `Win+Tab` zobrazí přehled oken a virtuálních ploch, `Alt+Tab` rychle přepíná aplikace a `Win+Ctrl+C` u vybraných nastavení zapíná barevné filtry přístupnosti."
      ]
    },
    {
      nadpis: "Závěr a kritéria výběru OS",
      minuty: 1,
      body: [
        "Syntéza úlohy OS: operační systém propojuje obě své role – na spodní úrovni přísně spravuje a chrání hardware jako správce zdrojů, směrem k aplikacím a uživateli pak nabízí jednotný virtuální stroj a pohodlné rozhraní.",
        "Shrnutí rozmanitosti platforem: od jednodeskových vestavěných kontrolérů s `RTOS` přes desktopové systémy `Windows 11`, `macOS` a `Linux` až po mobilní `Android`/`iOS` a masivní serverové clustery se systémy liší architekturou jádra, nároky i rozhraním.",
        "Kritéria praktického výběru: při volbě OS zvažujeme účel stroje, splnění systémových požadavků a dostupnost ovladačů, kompatibilitu klíčového softwaru, licenční náklady, úroveň zabezpečení a zkušenosti uživatelů či správců.",
        "Současné technologické trendy: rozvoj hypervizorové virtualizace (`Hyper-V`, `KVM`) a lehkých kontejnerů (`Docker`, `Podman`), postupný nástup úsporných 64bitových procesorů `ARM64` i v noteboocích a serverech a rostoucí důraz na hardwarovou bezpečnost (`TPM 2.0`, `Secure Boot`).",
        "Závěrečné zhodnocení: dobře zvolený, správně nakonfigurovaný a průběžně aktualizovaný operační systém je nezbytným předpokladem výkonu, stability i kybernetické bezpečnosti každého moderního počítače."
      ],
      priklady: []
    }
  ],
  doplnujici: [
    "Jaký je přesný rozdíl mezi jádrem operačního systému, systémovou službou (démonem) a uživatelským shellem?",
    "Porovnejte monolitické jádro, mikrojádro a hybridní jádro z hlediska výkonu, stability a modularity; do kterých skupin patří Linux, Windows NT a QNX?",
    "Vysvětlete, co se stane při tzv. výpadku stránky (page fault) ve virtuální paměti a proč při nedostatku RAM nastává stav zvaný thrashing?",
    "Jaký je rozdíl mezi procesem a vláknem z hlediska paměti a proč moderní OS používají preemptivní multitasking místo kooperativního?",
    "Proč vyžaduje Windows 11 čip `TPM 2.0`, `UEFI` se `Secure Boot` a novější procesory, zatímco lehké linuxové distribuce běží i na výrazně starším hardwaru?",
    "Jaký je rozdíl mezi hardwarovým přerušením (`IRQ`) a přímým přístupem do paměti (`DMA`) a jak oba mechanismy ovlivňují vytížení procesoru?"
  ]
});

/* ============================ 2. Souborový systém ============================ */
window.QUESTIONS.push({
  id: 2,
  skupina: "Obecné",
  nazev: "Souborový systém. Základní pojmy, typy a jejich charakteristiky (omezení, žurnálování, kvóty a další), organizace dat na disku.",
  bloky: [
    {
      nadpis: "Úvod – význam a úkoly souborového systému",
      minuty: 1,
      body: [
        "Definice souborového systému: logická struktura a sada pravidel v operačním systému, pomocí nichž se ukládají, pojmenovávají, organizují a vyhledávají data na paměťovém médiu (HDD, NVMe SSD, flash disk, paměťová karta, optický disk).",
        "Pohled bez souborového systému: samotný disk je pro řadič pouze obrovské pole nepojmenovaných sektorů (surových bajtů); bez FS by uživatel musel znát přesné číselné adresy začátku a délky každého dokumentu a ručně sledovat prázdné úseky.",
        "Pět základních úloh FS: jednotné pojmenování souborů, tvorba hierarchie složek, mapování souborů na fyzické bloky a evidence volného místa, uchování metadat a ochrana dat (oprávnění, žurnálování, kontrolní součty).",
        "Jednotná abstrakce pomocí VFS: vrstva virtuálního souborového systému (`VFS`) v jádru OS zajišťuje, že aplikace otevírají soubory stejnými voláními bez ohledu na to, zda data leží na lokálním `NTFS`, linuxovém `ext4`, flash disku `exFAT` nebo síťovém sdílení `SMB`.",
        "Praktický dopad volby FS: správná volba určuje kompatibilitu napříč systémy, maximální velikost ukládaných souborů i odolnost vůči poškození tabulek při náhlém výpadku napájení."
      ],
      priklady: [
        "Jeden hardware, různé FS: stejný 1TB externí disk lze naformátovat jako `NTFS` (pro Windows s právy a velkými soubory), `exFAT` (pro přenos mezi Windows, macOS a Linuxem) nebo `ext4` (pro nativní linuxový server).",
        "Výměnná média: digitální zrcadlovka či kamera vyžaduje na SD kartě `FAT32` nebo `exFAT`, protože vestavěný firmware fotoaparátu nemá ovladač pro složitější `NTFS` či `ext4`."
      ]
    },
    {
      nadpis: "Základní pojmy souborového systému",
      minuty: 2,
      body: [
        "Soubor a konvence pojmenování: pojmenovaná posloupnost bajtů s příponou určující typ obsahu; unixové systémy rozlišují velikost písmen (`case-sensitive`, takže `Text.txt` a `text.txt` jsou dva různé soubory), zatímco `FAT` a výchozí `NTFS` velikost písmen zachovávají, ale při porovnání ignorují (Windows navíc rezervují názvy `CON`, `PRN`, `AUX`, `NUL`, `COM1`).",
        "Adresáře a stromová hierarchie: adresář (složka) je speciální struktura uchovávající seznam podřízených položek; Windows používají samostatné stromy pro každé písmeno jednotky (`C:\\`, `D:\\`) a zpětné lomítko, Linux a macOS mají jediný jednotný strom od kořene `/` s dopředným lomítkem, kam se další disky připojují.",
        "Absolutní a relativní cesta: absolutní cesta určuje polohu od kořene (`C:\\Users\\Jana\\prace.docx` nebo `/home/jana/prace.txt`), relativní cesta vychází z aktuálního pracovního adresáře pomocí symbolů `.` (aktuální složka) a `..` (nadřazená složka).",
        "Metadata souborů: doprovodné údaje oddělené od obsahu – velikost v bajtech, časové značky (vytvoření, poslední změny, posledního přístupu), vlastník, přístupová práva (`ACL` / `rwx`) a v systémech Windows čtveřice DOS atributů `R` (jen pro čtení), `H` (skrytý), `S` (systémový), `A` (archivní); v Linuxu se soubory skrývají počáteční tečkou (např. `.bashrc`).",
        "Fyzický sektor vs. alokační jednotka (cluster): sektor je nejmenší adresovatelná jednotka disku (`512 B` u starších HDD, `4 KiB` u moderních disků `Advanced Format` a SSD); `cluster` (blok) je nejmenší jednotka, kterou FS přiděluje souborům (typicky `4 KiB`), což způsobuje interní fragmentaci zvanou `slack` v posledním nedoplněném clusteru souboru.",
        "Oddíl, svazek a přípojný bod: oddíl (`partition`) je logicky vymezená část fyzického disku, svazek (`volume`) je naformátovaný prostor připravený nést data a přípojný bod (`mount point`) je adresář v stromové struktuře, do něhož se svazek připojí.",
        "Odkazy a speciální položky: pevný odkaz (`hard link`) vytváří v adresáři další jméno ukazující přímo na stejný `inode` či záznam `MFT` na stejném svazku, zatímco symbolický odkaz (`symlink`) a Windows zástupce `.lnk` uchovávají pouze textovou cestu na cíl (symlink může mířit i přes různé disky a při smazání cíle se stane neplatným)."
      ],
      priklady: [
        "Plýtvání prostorem (slack space): uložíme-li 10 000 malých konfiguračních souborů o velikosti `500 B` na svazek s `4 KiB` clustery, soubory obsahují jen ~`4,8 MiB` dat, ale na disku zaberou celých `39,1 MiB` (každý obsadí celý 4KiB blok).",
        "Rozdíl mezi pevným a symbolickým odkazem: v Linuxu vytvoří `ln original.txt kopie.txt` pevný odkaz – po smazání `original.txt` data přes `kopie.txt` zůstanou plně čitelná; po `ln -s original.txt odkaz.txt` a smazání originálu se z `odkaz.txt` stane přerušený („visící“) odkaz.",
        "Rezervované názvy a cesty: ve Windows nelze pojmenovat soubor `CON.txt` ze starých kompatibilitních důvodů s `MS-DOS`, zatímco v Linuxu je takový název zcela běžný."
      ]
    },
    {
      nadpis: "Organizace dat na disku a tabulky oddílů",
      minuty: 3,
      body: [
        "Fyzická vrstva HDD vs. SSD: pevný disk `HDD` ukládá data magneticky na rotující plotny dělené na soustředné stopy, sektory a válce; moderní `SSD` používá flash čipy `NAND` organizované do stránek (4–16 KiB) a větších mazacích bloků, přičemž řadič v paměti pomocí vrstvy `FTL` dynamicky přemapovává data kvůli rovnoměrnému opotřebení buněk (`wear leveling`); operační systém však obě média vidí jednotně jako lineární pole bloků `LBA`.",
        "Tabulka oddílů MBR (Master Boot Record): sídlí v úplně prvním `512B` sektoru disku (`LBA 0`) a tvoří ji `446 B` zaváděcího kódu, `64 B` tabulky pro maximálně `4` primární oddíly (nebo 3 primární + 1 rozšířený obsahující logické jednotky) a dvoubajtový podpis `0x55AA`; kvůli 32bitovému počtu sektorů končí kapacita `MBR` u hranice `2 TiB` (při 512 B sektoru) a tabulka nemá zálohu ani kontrolní součet.",
        "Tabulka oddílů GPT (GUID Partition Table): moderní standard svázaný s `UEFI` využívá `64bitové` adresování sektorů (teoreticky až řádově `ZiB`), definuje standardně až `128` oddílů s unikátními `GUID`, ukládá záložní kopii hlavičky i tabulky na konec disku a chrání je kontrolními součty `CRC32`; pro ochranu starších nástrojů navíc v `LBA 0` ponechává tzv. ochranný MBR.",
        "Nízkoúrovňové a vysokoúrovňové formátování: tovární nízkoúrovňové formátování vymezí fyzické sektory a servisní stopy u výrobce; uživatelské vysokoúrovňové formátování zapíše boot sektor svazku, alokační tabulky a kořenový adresář – rychlé formátování pouze vynuluje tyto řídicí struktury (původní data na sektorech fyzicky zůstanou do přepsání), zatímco úplné formátování navíc ověří či vynuluje všechny bloky.",
        "Metody alokace datových bloků: souvislá alokace (nejrychlejší sekvenční čtení, ale při mazání vzniká externí fragmentace a nelze soubor snadno zvětšovat), zřetězená alokace (spojový seznam clusterů v tabulce `FAT` – jednoduchá, ale náhodné čtení v polovině velkého souboru je pomalé) a indexovaná alokace (seznam ukazatelů či souvislých rozsahů zvaných extenty v i-uzlech nebo záznamech `MFT`).",
        "Evidence volného místa a adresářové položky: moderní FS místo prohledávání tabulek používají samostatnou bitmapu volných clusterů (`$Bitmap` v NTFS, blokové bitmapy v ext4), kde jediný bit (0/1) reprezentuje stav celého bloku; adresářová položka pak páruje lidský název souboru s prvním clusterem (`FAT`, položka má `32 B`) nebo s číslem `inode`/`MFT` záznamu.",
        "Fragmentace, TRIM a vyrovnávací paměť: rozdělení souboru do nesouvislých bloků zpomaluje `HDD` kvůli mechanickému přesunu čtecích hlav (řeší defragmentace); na `SSD` je defragmentace nevhodná kvůli zbytečným zápisům a místo ní OS posílá příkaz `TRIM`, jímž oznamuje řadiči smazané bloky k předmazání; zpožděný zápis v RAM (`write-back cache`) pak vyžaduje funkci „Bezpečně odebrat hardware“ před odpojením USB média."
      ],
      priklady: [
        "Překročení 2TiB limitu MBR: připojíte-li nový 4TB disk se schématem `MBR`, Windows dovolí vytvořit oddíl jen o velikosti `2 TiB` a zbylé 2 TB zůstanou nepřidělené; převod na `GPT` bez ztráty dat umí v novějších Windows příkaz `mbr2gpt /convert /allowFullOS`.",
        "Správa oddílů v příkazovém řádku: v Linuxu vypíše rozdělení disků, UUID a typy FS příkaz `lsblk -f` a úpravy nad 2 TB provede `parted /dev/sdb print`; ve Windows slouží konzolový `diskpart` nebo grafická `diskmgmt.msc`.",
        "Ztráta dat při vytažení flash disku bez odpojení: při kopírování může ukazatel v GUI zmizet ještě ve chvíli, kdy část dat leží jen v diskové cache v RAM; náhlé vytažení pak způsobí poškozený nebo prázdný soubor."
      ]
    },
    {
      nadpis: "Souborové systémy FAT, FAT16, FAT32 a exFAT",
      minuty: 2,
      body: [
        "Princip a struktura svazku FAT: souborový systém `File Allocation Table` vznikl koncem 70. let pro `MS-DOS`; svazek se dělí na vyhrazenou oblast (boot sektor VBR), dvě identické kopie alokační tabulky `FAT` (záloha proti poškození), kořenový adresář a datovou oblast z clusterů, kde každá položka tabulky `FAT` udává buď číslo dalšího clusteru souboru, značku konce `EOF`, nebo vadný cluster.",
        "FAT12 a FAT16: nejstarší `FAT12` s 12bitovými položkami se dodnes uplatňuje u obrazů disket (`1,44 MB`); `FAT16` rozšířil tabulku na 16 bitů (max. `65 524` clusterů), což při standardním 32KiB clusteru dávalo horní limit svazku i souboru `2 GiB` (v NT při 64 KiB až `4 GiB`) a nativně omezovalo jména na formát `8.3` a kořenový adresář na 512 položek.",
        "FAT32 a rozšíření VFAT: zaveden roku 1996 ve Windows 95 OSR2 s 28bitovou adresací clusterů (horní 4 bity jsou rezervovány); díky `VFAT` umožňuje dlouhá jména až `255` znaků (přidáním skrytých pomocných 32B záznamů), velikost svazku dosahuje až `2 TiB` (při 512B sektorech) či `16 TiB` (4KiB sektory), ale velikost jednotlivého souboru je striktně omezena 32bitovým polem velikosti na `4 GiB − 1 B` (`4 294 967 295 B`).",
        "Umělé omezení ve Windows: grafické dialogy Průzkumníka a Správy disků ve Windows historicky dovolují formátovat `FAT32` pouze do `32 GiB` (aby tlačily uživatele k NTFS), i když větší existující FAT32 svazky bez potíží čtou; od Windows 11 Build `27686` (2024) byl v příkazovém nástroji `format` limit uvolněn až na `2 TB`.",
        "exFAT (Extended File Allocation Table): uveden Microsoftem roku 2006 (Windows CE/Vista SP1) specificky pro USB flash disky a karty SDXC nad 32 GB; ruší limit `4 GiB` na soubor (teoretický limit souboru `16 EiB`, podporovaný svazek ve Windows až `128 PB`), nahrazuje procházení FAT tabulky bitmapou volného místa a při souvislých souborech šetří zápisy do tabulky, čímž prodlužuje životnost flash pamětí.",
        "Shrnutí vlastností a kompatibility: hlavní silou `FAT32` je univerzální podpora téměř všude (dokonce oddíl `ESP` pro boot `UEFI` musí být FAT32), stejně jako `exFAT` nativně podporují Windows, macOS, moderní Linux (od jádra `5.7`), chytré televize i konzole; nevýhodou celé rodiny FAT je však absence žurnálování, přístupových práv, kvót a šifrování."
      ],
      priklady: [
        "Klasická chyba při kopírování: pokus uložit 5,8GB obraz `Windows11.iso` nebo 4K video na 64GB USB flash disk zformátovaný z výroby na `FAT32` skončí chybou „Soubor je pro cílový systém souborů příliš velký“ – náprava spočívá v přeformátování na `exFAT` (příkazem `format E: /FS:exFAT /Q`).",
        "Přiřazení pro UEFI boot: při vytváření multibootového USB či systémového disku musí spouštěcí oddíl `ESP` o velikosti např. `260 MB` používat `FAT32`, aby jej firmware základní desky dokázal přímo přečíst ještě před spuštěním OS.",
        "Ztráta dlouhých jmen v čistém DOSu: soubor `Maturitní práce OS.docx` se v `VFAT` uloží pomocí několika přídavných záznamů v Unicode a pro staré programy DOSu dostane krátký alias `MATURI~1.DOC`."
      ]
    },
    {
      nadpis: "Souborový systém NTFS",
      minuty: 2,
      body: [
        "Původ a hlavní tabulka MFT: `NTFS` (New Technology File System) je od roku 1993 (`Windows NT 3.1`) základním souborovým systémem řady Windows; veškerá evidence leží v relační tabulce `$MFT` (Master File Table), kde má každý soubor i adresář záznam o pevné velikosti `1024 B`, přičemž velmi malé soubory (zhruba do `700 B`) se vejdou přímo do záznamu v MFT jako tzv. rezidentní data a nevyžadují zvláštní datové clustery.",
        "Systémové metasoubory: na začátku svazku ukládá NTFS skryté soubory správy `$MFT` (hlavní tabulka), `$MFTMirr` (záložní kopie prvních klíčových záznamů MFT), `$LogFile` (transakční žurnál metadat), `$Bitmap` (mapa volných a obsazených clusterů), `$Volume`, `$Boot` a `$BadClus` (evidence vadných sektorů).",
        "Limity jmen a kapacit: názvy položek v kódování `UTF-16` mohou mít až `255` znaků, interní cesta až `32 767` znaků (klasický limit `MAX_PATH` = `260` znaků v Win32 API lze v novějších Windows 10/11 vypnout v registrech nebo GPO); teoretický strop velikosti souboru a svazku činí `16 EiB`, praktický limit v aktuálních Windows 10/11 dosahuje až `8 PB` (ve starších verzích `256 TB` při 64KiB clusteru).",
        "Bezpečnost a pokročilé funkce: `NTFS` poskytuje detailní přístupová práva `ACL` pro konkrétní uživatele a skupiny, diskové kvóty, průhlednou kompresi na úrovni souborů a složek (algoritmus `LZ77`), šifrování souborů `EFS`, stínové kopie `VSS` pro zálohy za běhu, řídké soubory (`sparse files`), pevné a symbolické odkazy, `junction` body i alternativní datové proudy `ADS` (využívané např. značkou `Zone.Identifier` u stažených souborů).",
        "Podpora mimo Windows: na macOS umí systém `NTFS` nativně pouze číst (zápis vyžaduje placený ovladač nebo rozšíření třetí strany); v Linuxu dříve sloužil pomalejší user-space ovladač `ntfs-3g` přes `FUSE`, od linuxového jádra `5.15` je však zabudován rychlý přímý jaderný ovladač `ntfs3`.",
        "Nevýhody a údržba: díky metadatům a žurnálování má `NTFS` vyšší režii zápisů (méně vhodný na malé levné SD karty) a na plotnových discích dochází k fragmentaci při zaplnění nad 85 %; údržbu a sledování změn usnadňuje rychlý `USN Journal`."
      ],
      priklady: [
        "Správa oprávnění ACL: příkaz `icacls C:\\Sdileny /grant Studenti:(OI)(CI)RX` udělí skupině Studenti dědičné právo čtení a spouštění pro celou složku i podadresáře.",
        "Kontrola integrity a diagnostika: příkaz `chkdsk D: /f` zkontroluje MFT a opraví chyby svazku; parametry včetně velikosti clusteru a záznamu MFT vypíše `fsutil fsinfo ntfsinfo C:`.",
        "Práce s alternativními proudy a kompresí: soubory stažené z internetu nesou v `NTFS` skrytý proud `soubor.exe:Zone.Identifier`, jenž spouští varování SmartScreen; složku se zálohami logů lze v CLI zkomprimovat příkazem `compact /c /s:C:\\Logy`."
      ]
    },
    {
      nadpis: "Linuxové a další souborové systémy",
      minuty: 2,
      body: [
        "Vývoj rodiny ext: `ext2` (1993) byl jednoduchý systém bez žurnálu dodnes občas nasazovaný na `/boot` či flash karty; `ext3` (2001) přidal žurnálování se zachováním zpětné kompatibility (limit souboru `2 TiB`, svazku `16 TiB`); standardem většiny distribucí je `ext4` (2008).",
        "Struktura svazku ext4 a i-uzly: prostor se člení na blokové skupiny (každá obsahuje záložní superblok, deskriptory, blokovou i i-uzlovou bitmapu, tabulku `inode` a datové bloky); samotný `inode` uchovává práva `rwx`, vlastníka, časy a ukazatele na data, ale nikoli jméno souboru – to leží až v adresáři, což umožňuje existenci více pevných odkazů na jeden soubor.",
        "Pokročilé vlastnosti a limity ext4: nahradil zastaralé seznamy bloků souvislými úseky (`extenty`), zavádí zpožděnou alokaci (`delayed allocation`) snižující fragmentaci a na standardní platformě `x86-64` se `4 KiB` blokem podporuje soubory až do `16 TiB` a svazky do `1 EiB` při jménu do `255 B`; počet `inode` je ale většinou pevně určen při formátování a při milionech drobných souborů může dojít dříve než kapacita disku.",
        "Moderní serverové a CoW systémy: `XFS` (výchozí v RHEL) exceluje při paralelním zápisu a obřích souborech; `Btrfs` (výchozí v openSUSE a Fedoře) a `ZFS` pracují metodou `Copy-on-Write` (starý blok se nepřepisuje, nové datum se zapíše jinam), čímž umožňují okamžité snímky (`snapshots`), kontrolní součty dat proti tichému poškození (`bit rot`), nativní kompresi `zstd`, subvolumes i softwarový `RAID`; obdobou ve Windows Serveru je `ReFS`.",
        "Systémy Applu, optických médií a RAM: Apple přešel z `HFS+` na moderní `APFS` (2017) optimalizovaný pro SSD s klonováním souborů a nativním šifrováním; optické disky používají `ISO 9660` (CD) a `UDF` (DVD/Blu-ray); dočasné soubory v RAM běží na `tmpfs` (např. `/tmp`, `/run`).",
        "Síťové FS a jednotná hierarchie FHS: v unixových sítích se sdílejí adresáře přes `NFS`, v heterogenních sítích Windows/Linux přes `SMB/CIFS` (Samba); všechny lokální i síťové FS v Linuxu se připojují do jednoho stromu (`/`, `/boot`, `/etc`, `/home`, `/var`, `/usr`) podle souboru `/etc/fstab`."
      ],
      priklady: [
        "Formátování a připojení v Linuxu: příkazy `mkfs.ext4 -L Data /dev/sdb1` a `mount /dev/sdb1 /mnt/data` vytvoří a zpřístupní nový svazek v adresářovém stromu.",
        "Vyčerpání i-uzlů i při volném disku: příkaz `df -h` může ukazovat 40 % volného místa, přesto zápis selže s chybou `No space left on device`; příkaz `df -i` pak odhalí 100 % obsazených `inode` vlivem milionů drobných souborů cache či pošty.",
        "Okamžitý snímek v Btrfs: příkaz `btrfs subvolume snapshot -r /home /home/.snapshots/pred-aktualizaci` vytvoří během zlomku sekundy read-only snímek domovských složek, jenž zpočátku nezabere téměř žádné místo navíc."
      ]
    },
    {
      nadpis: "Žurnálování, kvóty a další vlastnosti FS",
      minuty: 2,
      body: [
        "Mechanismus žurnálování: před provedením složitější operace (přesun souboru, zkrácení, přidání bloků) zapíše souborový systém záměr transakce do vyhrazeného cyklického logu (`$LogFile` v NTFS, journal v ext4/XFS); při pádu systému nebo výpadku proudu se po startu žurnál během sekund přehraje a vrátí FS do konzistentního stavu bez zdlouhavé kontroly celého disku.",
        "Režimy žurnálování v ext4: nejbezpečnější `journal` zapisuje do logu jak metadata, tak i samotná data (dvojí zápis zpomaluje výkon); výchozí `ordered` zapisuje nejprve nová data na disk a teprve poté zapíše metadata do žurnálu (zabraňuje přečtení cizích starých dat v nově vytvořeném souboru); nejrychlejší `writeback` hlídá jen metadata bez garance pořadí dat.",
        "Limity žurnálování: žurnál zaručuje strukturální konzistenci tabulek a adresářů souborového systému (nedojde ke ztrátě celého stromu či křížovému propojení clusterů), ale sám o sobě neobnoví omylem smazaný soubor ani nechrání proti selhání hardwaru.",
        "Diskové kvóty – pojmy a limity: slouží ke spravedlivému omezení diskového prostoru (případně počtu souborů/i-uzlů) pro uživatele či skupiny na sdílených serverech; rozlišují `soft limit` (měkký limit – po překročení běží odkladná lhůta `grace period` s varováním) a `hard limit` (tvrdý limit – systém zápis okamžitě zablokuje).",
        "Konfigurace kvót ve Windows vs. Linuxu: v `NTFS` se zapínají na kartě `Kvóta` ve Vlastnostech svazku nebo přes `fsutil quota` (případně `FSRM` ve Windows Serveru pro kvóty na složky); v Linuxu se připojí svazek s volbami `usrquota,grpquota` v `/etc/fstab` a spravuje příkazy `quotacheck`, `edquota` a `repquota` (u XFS `xfs_quota`, u Btrfs `btrfs qgroup`).",
        "Porovnání dalších vlastností FS: šifrování na úrovni FS (`EFS`, `ext4 fscrypt`) vs. šifrování celého bloku (`BitLocker`, `LUKS`), transparentní komprese a deduplikace šetřící prostor, kontrolní součty proti tiché degradaci dat (`ZFS`, `Btrfs`, `ReFS`), odolné snímky a podpora příkazu `TRIM` pro SSD."
      ],
      priklady: [
        "Rozdíl po výpadku napájení: server s `ext4` nebo `NTFS` po výpadku elektřiny přehraje žurnál za 2 sekundy a naběhne, kdežto starý USB disk s `FAT32` vytažený během zápisu může vyžadovat `chkdsk` a zanechat poškozené fragmenty pojmenované `FILE0000.CHK` ve složce `FOUND.000`.",
        "Kvóta na školním serveru: správce nastaví studentům pro domovskou složku na síťovém disku `soft limit 4 GB` a `hard limit 5 GB`; při překročení 4 GB dostane student upozornění, na 5 GB mu systém nedovolí uložit další soubor.",
        "Srovnávací matice v kostce: `FAT32` (soubor < 4 GiB, bez práv a žurnálu), `exFAT` (velké soubory pro flash, bez práv a žurnálu), `NTFS` (žurnál, ACL, kvóty, EFS, komprese), `ext4` (žurnál, rwx, kvóty, extenty)."
      ]
    },
    {
      nadpis: "Závěr a pravidla správné volby",
      minuty: 1,
      body: [
        "Souhrn úlohy FS: souborový systém určuje, jak jsou na médiu organizovány datové bloky, jaké maximální velikosti souborů a jmen systém zvládne a jaké záruky integrity i bezpečnosti poskytuje.",
        "Praktické doporučení pro výběr: `FAT32` ponechat na EFI bootovací oddíly a jednoduchá zařízení, `exFAT` pro přenosné flash disky a SD karty napříč operačními systémy, `NTFS` jako standard pro systémy Windows a `ext4`, `XFS` či `Btrfs` pro linuxové stanice a servery.",
        "Rozdělení disku a moderní hardware: pro všechna nová úložiště je dnes standardem tabulka oddílů `GPT` bez 2TiB bariéry a se zálohou hlavičky, v kombinaci se zapnutou podporou `TRIM` u disků `SSD`.",
        "Ochrana integrity vs. zálohování: funkce jako žurnálování, `Copy-on-Write` snímky a kontrolní součty chrání konzistenci souborového systému, avšak nenahrazují pravidelné oddělené zálohování dat.",
        "Přehlednost pro správce: pochopení i-uzlů, `MFT`, práv a kvót umožňuje rychle řešit potíže s nedostatkem místa, opravou poškozených svazků i bezpečným sdílením dat."
      ],
      priklady: []
    }
  ],
  doplnujici: [
    "Proč nelze na flash disk s `FAT32` uložit soubor větší než `4 GiB − 1 B` a čím tento systém nahradíte pro přenos dat mezi Windows, macOS a Linuxem?",
    "Porovnejte tabulky oddílů `MBR` a `GPT` – kde jsou uloženy, jaká mají kapacitní omezení, kolik oddílů podporují a jak chrání svou integritu?",
    "Co přesně obsahuje linuxový `inode` oproti adresářové položce a proč může zápis selhat s hláškou o plném disku, i když `df -h` ukazuje volné místo?",
    "Vysvětlete rozdíl mezi režimy žurnálování `journal`, `ordered` a `writeback` v `ext4` a zdůvodněte, proč žurnál sám o sobě není zálohou dat.",
    "Jak funguje tabulka `$MFT` v `NTFS`, co jsou tzv. rezidentní soubory a jaký je rozdíl mezi pevným odkazem (`hard link`) a symbolickým odkazem (`symlink`)?",
    "Proč se na plotnovém `HDD` provádí defragmentace, zatímco na `SSD` je škodlivá a nahrazuje se příkazem `TRIM`?"
  ]
});

/* ============================ 3. MS DOS ============================ */
window.QUESTIONS.push({
  id: 3,
  skupina: "DOS",
  nazev: "MS DOS. Základní vlastnosti, historie, struktura, hlášení systému, konfigurační soubory config.sys a autoexec.bat, práce v příkazovém řádku.",
  bloky: [
    {
      nadpis: "Úvod a základní vlastnosti MS-DOSu",
      minuty: 1,
      body: [
        "Definice MS-DOSu: `MS-DOS` (Microsoft Disk Operating System) je 16bitový, jednouživatelský a jednoúlohový (`single-tasking`) diskový operační systém ovládaný textovým příkazovým řádkem, který v letech 1981–1995 dominoval osobním počítačům architektury `IBM PC` (`x86`).",
        "Reálný režim a paměťový limit: systém pracuje v reálném režimu procesoru bez hardwarové ochrany paměti; přímo dokáže adresovat pouze `1 MiB` (20bitová sběrnice), z čehož aplikacím náleží nejvýše `640 KiB` konvenční paměti a chybný program může přepsat jádro nebo zablokovat celý počítač.",
        "Označování disků a souborů: jednotky nesou písmena se dvojtečkou (`A:`, `B:` pro disketové mechaniky, `C:` a další pro pevné disky a oddíly), využívá souborové systémy `FAT12` a `FAT16`, jména souborů jsou omezena na formát `8.3` (max. 8 znaků jména + 3 znaky přípony) a systém nerozlišuje malá a velká písmena.",
        "Absence víceúlohovosti a bezpečnosti: v jeden okamžik běží pouze jeden program (zdánlivý souběh částečně simulovaly jen rezidentní programy `TSR`, např. ovladač myši či spořič), neexistují žádné uživatelské účty, hesla ani přístupová práva k souborům.",
        "Výhody, nevýhody a současné uplatnění: extrémně nízké nároky (jádro v řádu desítek `KiB`, stačí jediná disketa) a přímý neomezený přístup k hardwaru; dnes žije v otevřeném nástupci `FreeDOS` pro servisní nástroje či aktualizace firmwaru a v emulátoru `DOSBox` pro historické aplikace a hry."
      ],
      priklady: [
        "Typická práce v prostředí: po zapnutí se zobrazí výzva `C:\\>` a uživatel veškerou správu zadává klávesnicí, například `DIR /P` pro stránkovaný výpis souborů.",
        "Zkrácení názvu `8.3`: soubor vytvořený později ve Windows jako `Maturitni_otazky.docx` vidí klasický DOS pod vygenerovaným aliasem `MATURI~1.DOC`."
      ]
    },
    {
      nadpis: "Historie MS-DOSu a přechod k Windows",
      minuty: 2,
      body: [
        "Okolnosti vzniku (1980–1981): firma IBM připravovala osobní počítač `IBM PC 5150` a po neúspěšném jednání s tvůrcem systému CP/M oslovila Microsoft (Bill Gates); Microsoft koupil od firmy Seattle Computer Products systém `86-DOS` (`QDOS` – Quick and Dirty Operating System, autor Tim Paterson), upravil jej pro IBM a v srpnu 1981 uvedl jako `PC DOS 1.0`.",
        "Geniální licenční strategie: Microsoft si ve smlouvě s IBM ponechal právo prodávat tentýž systém pod jménem `MS-DOS` i ostatním výrobcům kompatibilních klonů PC (`Compaq`, `Dell` aj.), čímž získal faktický monopol na software osobních počítačů.",
        "Raná éra verzí 1.0 až 4.0: `1.0` (1981, jednostranné 160KB diskety, bez adresářů) → `2.0` (1983, podpora pevných disků IBM PC/XT, stromové adresáře, `CONFIG.SYS`) → `3.0` (1984, PC/AT, 1,2MB diskety) → `3.3` (1987, více diskových oddílů po 32 MB a národní kódové stránky včetně češtiny) → `4.0` (1988, graficko-textový `DOS Shell` a oddíly nad 32 MB).",
        "Vrcholové verze 5.0 až 6.22: `MS-DOS 5.0` (1991) přinesl správce paměti `HIMEM.SYS` a `EMM386.EXE`, možnost přesunout část DOSu do HMA (`DOS=HIGH`), celoobrazovkový editor `EDIT`, `QBasic` a `UNDELETE`; `6.0` (1993) doplnil kompresi disku `DoubleSpace`, optimalizátor `MemMaker`, antivir `MSAV` a startovací menu; poslední samostatnou verzí byl `MS-DOS 6.22` (1994) s upravenou kompresí `DriveSpace`.",
        "Konkurence a grafické nadstavby Windows: na trhu soupeřily kompatibilní alternativy `DR-DOS` (Digital Research) a `Novell DOS` (dnes `FreeDOS`); první verze `Windows 1.0–3.11` (1985–1993) nebyly plnohodnotným OS, ale grafickou nadstavbou spouštěnou až z běžícího DOSu příkazem `WIN`.",
        "Integrace do Windows 9x a konec éry: `Windows 95` (DOS `7.0`), `Windows 98` (`7.1` s podporou `FAT32`) a `Windows Me` (`8.0`) stále startovaly z jádra DOSu jako hybridní 16/32bitové systémy; až řada `Windows NT` (XP, 7, 10, 11) se od DOSu zcela oprostila a nabízí jen jeho vzhledově podobný terminál `cmd.exe` (a dříve subsystém `NTVDM` pro 16bitové programy)."
      ],
      priklady: [
        "Spouštění Windows 3.11: po naběhnutí do `C:\\>` musel uživatel napsat `WIN` (nebo jej uvést jako poslední řádek `AUTOEXEC.BAT`), čímž se teprve načetlo grafické prostředí.",
        "Boot menu Windows 98: stiskem klávesy `F8` při startu šlo vybrat volbu „Pouze příkazový řádek“ a spustit čistý DOS 7.1 pro opravy disku či staré hry.",
        "Moderní využití: pro aktualizaci firmwaru řadiče nebo záchranu starého průmyslového stroje se dodnes vytváří bootovací USB flash disk s otevřeným `FreeDOS` pomocí nástroje `Rufus`."
      ]
    },
    {
      nadpis: "Struktura systému, zavádění a paměť",
      minuty: 3,
      body: [
        "Tři klíčové systémové soubory: `IO.SYS` (`IBMBIO.COM` v PC DOS) rozšiřuje BIOS o ovladače základních periferií; `MSDOS.SYS` (`IBMDOS.COM`) tvoří samotné jádro poskytující služby správy souborů a paměti přes softwarové přerušení `INT 21h`; `COMMAND.COM` je příkazový interpret (`shell`) zpracovávající příkazy a dávky. Soubory `IO.SYS` a `MSDOS.SYS` mají skrytý, systémový a read-only atribut (`+H +S +R`).",
        "Průběh zavádění (bootování): zapnutí PC → test `POST` v BIOSu → načtení `MBR` a boot sektoru aktivního oddílu → zavedení `IO.SYS` a `MSDOS.SYS` → zpracování `CONFIG.SYS` (parametry jádra a `.SYS` ovladače) → start `COMMAND.COM` → vykonání `AUTOEXEC.BAT` → zobrazení výzvy `C:\\>`; stisk `F5` při hlášce „Starting MS-DOS…“ oba konfigurační soubory přeskočí, `F8` umožní řádek po řádku potvrzovat.",
        "Vytvoření systémového média: spouštěcí disketu nebo oddíl vytvoří příkaz `FORMAT A: /S` případně přenos bez formátování pomocí `SYS A:`, který uloží `IO.SYS` a `MSDOS.SYS` fyzicky na začátek datové oblasti a nakopíruje `COMMAND.COM`.",
        "Mapa základní paměti do 1 MiB: spodních `640 KiB` tvoří `konvenční paměť` (jediný prostor, kde nativně běží běžné programy DOSu); oblast `640 KiB–1 MiB` (`384 KiB`) je horní paměťová oblast `UMA` rezervovaná pro paměť grafické karty a `BIOS ROM` – její nevyužité mezery lze přemapovat jako bloky `UMB` (Upper Memory Blocks).",
        "Paměť nad 1 MiB: prvních `65 520 B` (`64 KiB − 16 B`) bezprostředně nad 1 MiB tvoří vysokou paměť `HMA` zpřístupněnou adresní linkou `A20`, kam lze direktivou `DOS=HIGH` přesunout jádro DOSu; další paměť tvoří lineární rozšířená paměť `XMS` (spravovaná `HIMEM.SYS`) a starší stránkovaná expandovaná paměť `EMS` (mapovaná po 16KiB stránkách do 64KiB okna v UMA pomocí `EMM386.EXE`).",
        "Spustitelné soubory a priorita hledání: `.COM` je prostý binární obraz paměti s maximální délkou `64 KiB`, `.EXE` je plnohodnotný relokovatelný program s hlavičkou a `.BAT` je textová dávka příkazů; zadá-li uživatel jméno bez přípony, DOS hledá v aktuálním adresáři a poté ve složkách z proměnné `PATH` vždy v pořadí `.COM → .EXE → .BAT`.",
        "Vnitřní vs. vnější příkazy: vnitřní příkazy jsou pevně vestavěny v rezidentní části `COMMAND.COM` (fungují kdykoli i bez disku, např. `DIR`, `CD`, `COPY`, `DEL`, `TYPE`, `CLS`), kdežto vnější příkazy jsou samostatné soubory uložené obvykle v `C:\\DOS` (`FORMAT.COM`, `FDISK.EXE`, `CHKDSK.EXE`, `XCOPY.EXE`, `MEM.EXE`)."
      ],
      priklady: [
        "Kontrola rozložení paměti: příkaz `MEM /C /P` vypíše po stránkách, kolik bajtů zabírají jednotlivé programy a ovladače v konvenční paměti a kolik se podařilo odsunout do horní oblasti `UMB`.",
        "Automatická optimalizace: součást MS-DOS 6.x `MEMMAKER` po několika restartech automaticky otestoval velikosti ovladačů a poskládal je pomocí `DEVICEHIGH` a `LH` do UMB tak, aby v konvenční RAM zbylo přes `600 KiB`.",
        "Priorita přípon: leží-li ve složce soubory `TEST.COM`, `TEST.EXE` i `TEST.BAT` a uživatel zadá pouze `TEST`, spustí se vždy `TEST.COM`; pro spuštění zbývajících dvou je nutné napsat příponu ručně."
      ]
    },
    {
      nadpis: "Hlášení systému a chybové kódy",
      minuty: 1.5,
      body: [
        "Chyby zadávání příkazů a cest: `Bad command or file name` (překlep v příkazu nebo vnější program neleží v aktuální složce ani v `PATH`), `File not found` (hledaný soubor neexistuje), `Invalid directory` či `Path not found` (chybná složka), `Invalid drive specification` (neexistující písmeno disku) a `Access denied` (pokus smazat/přepsat soubor s atributem `R` nebo neprázdný adresář).",
        "Chyby práce s médii: `Abort, Retry, Fail?` (kritické přerušení po selhání čtení či zápisu na disketu nebo disk), `Not ready reading drive A:` (prázdná nebo neuzavřená mechanika), `General failure reading drive A:` (nenaformátovaná či zničená disketa), `Write protect error` (mechanická západka ochrany proti zápisu), `Sector not found` a `Insufficient disk space`.",
        "Chyby při startu počítače: `Non-system disk or disk error – Replace and strike any key when ready` (v mechanice `A:` zůstala datová disketa bez `IO.SYS`/`MSDOS.SYS`), `Missing operating system` (neplatná nebo chybějící tabulka či zaváděcí sektor pevného disku) a `Bad or missing Command Interpreter` (chybějící nebo poškozený `COMMAND.COM` či chybná cesta v direktivě `SHELL=`).",
        "Chyby konfiguračních souborů: `Error in CONFIG.SYS line n` upozorní na chybnou syntaxi na konkrétním řádku, zatímco `Bad or missing filename` hlásí nenalezený soubor ovladače u direktivy `DEVICE=` ještě před zavedením shellu.",
        "Paměťové a běhové chyby: `Insufficient memory` / `Out of memory` (nedostatek volné konvenční RAM pod `640 KiB`), `Divide overflow` (dělení nulou v programu) a známá chyba starých komprimovaných `.EXE` programů `Packed file corrupt` při zavedení do prvních 64 KiB po uvolnění `HMA` (řešilo se příkazem `LOADFIX`).",
        "Návratové kódy ERRORLEVEL: každý ukončený program vrací operačnímu systému číselný stavový kód `0–255` (`0` zpravidla znamená úspěch), který lze v dávkách větvit podmínkou `IF ERRORLEVEL`."
      ],
      priklady: [
        "Zapomenutá disketa při bootu: objeví-li se `Non-system disk or disk error`, stačí vyjmout disketu z mechaniky `A:` a stisknout libovolnou klávesu – BIOS zkusí další jednotku nebo systém načte po restartu `C:`.",
        "Odemčení souboru při `Access denied`: pokud příkaz `DEL SMLOUVA.TXT` hlásí odepřený přístup, zkontrolujete atributy příkazem `ATTRIB SMLOUVA.TXT` a odstraníte ochranu příkazem `ATTRIB -R SMLOUVA.TXT`.",
        "Oprava chyby `Packed file corrupt`: u starších programů komprimovaných nástrojem EXEPACK, které selžou v prvních 64 KiB paměti po zapnutí `DOS=HIGH`, stačí spustit aplikaci příkazem `LOADFIX PROGRAM.EXE`."
      ]
    },
    {
      nadpis: "Konfigurační soubor CONFIG.SYS",
      minuty: 2,
      body: [
        "Úloha a syntaxe CONFIG.SYS: textový konfigurační soubor uložený v kořenovém adresáři zaváděcí jednotky (`C:\\CONFIG.SYS`), který jádro zpracovává ještě před načtením `COMMAND.COM`; nastavuje parametry OS a zavádí ovladače zařízení formou direktiv `PŘÍKAZ=hodnota`, komentáře se píší za `REM`.",
        "Správa paměti v CONFIG.SYS: `DEVICE=C:\\DOS\\HIMEM.SYS` zpřístupní rozšířenou paměť `XMS` a vysokou paměť `HMA`; `DEVICE=C:\\DOS\\EMM386.EXE NOEMS` (nebo `RAM` při potřebě EMS) aktivuje bloky `UMB`; klíčová direktiva `DOS=HIGH,UMB` pak odsune většinu jádra do `HMA` a povolí zavádět ovladače do horní paměti příkazem `DEVICEHIGH=`.",
        "Systémové limity a tabulky jádra: `FILES=40` určuje maximální počet současně otevřených souborů (výchozích 8 pro moderní aplikace a databáze nestačilo), `BUFFERS=20` vyhradí diskové vyrovnávací sektory, `LASTDRIVE=Z` povolí písmena jednotek až po `Z:` (nutné pro síť a CD-ROM), `STACKS=9,256` přidělí zásobníky pro hardwarová přerušení a `BREAK=ON` zrychlí reakci na `Ctrl+C`.",
        "Národní nastavení a čeština: `COUNTRY=042,852,C:\\DOS\\COUNTRY.SYS` nastavuje formát data, času a měny pro Českou/Československou republiku (`042`, později i `420`) a kódovou stránku `852` (`IBM Latin-2`), k čemuž se přidával ovladač displeje `DISPLAY.SYS` (v českém prostředí se paralelně šířilo i neoficiální kódování bratří Kamenických `CP895`).",
        "Další ovladače a direktivy: `DEVICE=` zavádí mimo jiné `ANSI.SYS` (barvy a pozicování kurzoru v terminálu), `RAMDRIVE.SYS` (virtuální disk v RAM) či `SETVER.EXE` (hlášení starší verze DOSu nekompatibilním programům); `SHELL=C:\\DOS\\COMMAND.COM C:\\DOS\\ /E:512 /P` nastaví interpret a zvětší prostor pro proměnné prostředí na `512 B` a `INSTALL=` spustí vybraný `.EXE` TSR program bez zbytečné kopie prostředí.",
        "Vícenásobná bootovací menu (od DOS 6.0): blok `[MENU]` s položkami `MENUITEM=prace,Kancelarska prace` a `MENUDEFAULT=prace,5` dovolí před startem vybrat profil; každá sekce `[prace]` či `[hry]` nahrává odlišné ovladače (společné řádky sdílí sekce `[COMMON]`) a zvolený název se automaticky uloží do proměnné `%CONFIG%`."
      ],
      priklady: [
        "Optimální konfigurace pro maximum konvenční paměti: `DEVICE=C:\\DOS\\HIMEM.SYS`, `DEVICE=C:\\DOS\\EMM386.EXE NOEMS`, `DOS=HIGH,UMB`, `FILES=40`, `BUFFERS=20`, `LASTDRIVE=Z`, `COUNTRY=042,852,C:\\DOS\\COUNTRY.SYS`, `DEVICEHIGH=C:\\DOS\\ANSI.SYS`.",
        "Ukázka vícenásobného menu v praxi: sekce `[hry]` použije parametr `RAM` u `EMM386.EXE` pro staré hry vyžadující expandovanou paměť `EMS`, zatímco sekce `[sit]` použije `NOEMS`, čímž získá o `64 KiB` více `UMB` prostoru pro síťové ovladače.",
        "Úprava velikosti prostředí: při chybě `Out of environment space` kvůli dlouhé proměnné `PATH` pomůže v `CONFIG.SYS` direktiva `SHELL=C:\\DOS\\COMMAND.COM C:\\DOS\\ /E:1024 /P`."
      ]
    },
    {
      nadpis: "Dávkový soubor AUTOEXEC.BAT",
      minuty: 1.5,
      body: [
        "Funkce a okamžik spuštění: `AUTOEXEC.BAT` je běžný dávkový soubor umístěný v kořenovém adresáři (`C:\\AUTOEXEC.BAT`), který `COMMAND.COM` automaticky provede ihned po svém zavedení na samém konci startu systému – slouží ke konfiguraci shellu, spuštění rezidentních nástrojů a úvodní aplikace.",
        "Základní nastavení prostředí: `@ECHO OFF` potlačí zobrazování vykonávaných řádků na obrazovku (zavináč skryje i samotný řádek `ECHO OFF`), `PATH C:\\DOS;C:\\UTIL;C:\\NC` definuje seznam adresářů pro vyhledávání spustitelných programů, `PROMPT $P$G` nastaví výzvu obsahující aktuální cestu a znak `>` a `SET` vytváří proměnné (např. `SET TEMP=C:\\TEMP`, `SET BLASTER=A220 I5 D1`).",
        "Rezidentní programy (TSR) a horní paměť: příkaz `LH` (`LOADHIGH`) zavádí rezidentní programy typu `.COM`/`.EXE` do volné oblasti `UMB` místo cenné konvenční paměti – typicky ovladač myši `LH MOUSE.COM`, historii příkazů `LH DOSKEY`, ovladač CD-ROM `LH MSCDEX.EXE /D:MSCD001` a diskovou vyrovnávací paměť `SMARTDRV.EXE`.",
        "Aktivace české klávesnice a znakové sady: pro psaní a čtení české diakritiky v konzoli se spouštěla dvojice příkazů `MODE CON CODEPAGE PREPARE=((852) C:\\DOS\\EGA.CPI)` + `MODE CON CP SELECT=852` a rozložení klávesnice `KEYB CZ,,C:\\DOS\\KEYBOARD.SYS` (přepínání CZ/US pak obstarávala zkratka `Ctrl+Alt+F1` / `F2`).",
        "Propojení s výběrem v CONFIG.SYS: využívá proměnnou `%CONFIG%` příkazem `GOTO %CONFIG%`, takže pro pracovní režim automaticky spustí třeba `NC` (Norton Commander) nebo `WIN`, zatímco pro herní profil jen připraví myš a zvuk.",
        "Srovnání CONFIG.SYS vs. AUTOEXEC.BAT: `CONFIG.SYS` se čte dříve, nastavuje nízkoúrovňové tabulky jádra a zavádí ovladače `.SYS` vlastní syntaxí direktiv; `AUTOEXEC.BAT` obsahuje běžné příkazy shellu a spouští programy; jakákoliv úprava obou souborů se projeví až po restartu počítače (`Ctrl+Alt+Del`)."
      ],
      priklady: [
        "Klasický český AUTOEXEC.BAT: `@ECHO OFF`, `PATH C:\\DOS;C:\\WINDOWS;C:\\NC`, `PROMPT $P$G`, `SET TEMP=C:\\TEMP`, `LH C:\\DOS\\SMARTDRV.EXE`, `LH C:\\DOS\\DOSKEY`, `LH C:\\DOS\\MOUSE.COM`, `MODE CON CP PREPARE=((852) C:\\DOS\\EGA.CPI)`, `MODE CON CP SELECT=852`, `KEYB CZ`.",
        "Větvení podle boot menu: řádek `GOTO %CONFIG%` skočí na návěští `:HRY` nebo `:PRACE`, čímž se v profilu `:PRACE` rovnou spustí správce souborů `M602` nebo `NC`, aniž by zabíral paměť při hraní.",
        "Propojení zvukové karty: proměnná `SET BLASTER=A220 I5 D1 H5 T6` v `AUTOEXEC.BAT` informovala všechny DOSové hry o portu, `IRQ` a `DMA` kanálu zvukové karty Sound Blaster."
      ]
    },
    {
      nadpis: "Práce v příkazovém řádku a dávky .BAT",
      minuty: 3,
      body: [
        "Základy zadávání příkazů a masky: aktivní jednotku a složku udává prompt (změna jednotky např. `A:` + Enter); příkaz má tvar `PŘÍKAZ [parametry] [/přepínače]`, nápovědu zobrazí `HELP příkaz` nebo `příkaz /?`, předchozí příkaz vyvolá klávesa `F3` (s `DOSKEY` i šipky); hromadný výběr zajišťují zástupné znaky `*` (libovolný řetězec) a `?` (přesně jeden znak).",
        "Práce s adresáři: `DIR` vypíše obsah (přepínače `/P` po stránkách, `/W` v sloupcích, `/S` včetně podsložek, `/A:H` podle atributu, `/O:N` řazení), `CD` (`CHDIR`) mění složku (`CD ..` o úroveň výš, `CD \\` do kořene), `MD` (`MKDIR`) složku vytvoří, `RD` (`RMDIR`) smaže prázdnou složku, `DELTREE` smaže celý neprázdný strom a `TREE` vykreslí strukturu.",
        "Práce se soubory a atributy: `COPY` kopíruje soubory (včetně slučování `COPY a.txt+b.txt c.txt`), `XCOPY` zvládá celé větve složek (`/S /E /Y`), `MOVE` přesouvá i přejmenovává složky, `REN` přejmenuje, `DEL` (`ERASE`) maže, `TYPE` vypíše text na obrazovku, `EDIT` otevře textový editor a `ATTRIB` mění příznaky (`+R`, `-R`, `+H`, `+S`, `+A`).",
        "Přesměrování a roury (pipes): znak `>` přesměruje výstup do souboru (přepíše jej), `>>` připojí na konec, `<` načte vstup ze souboru a roura `|` předá výstup jednoho příkazu jako vstup filtrům `MORE` (stránkování), `SORT` (abecední řazení) nebo `FIND` (hledání řetězce).",
        "Správa disků a diagnostika: `FDISK` spravuje oddíly tabulky `MBR`, `FORMAT` formátuje (`/S` systémová, `/Q` rychlé, `/U` bez možnosti `UNFORMAT`), `SYS` přenese systémové soubory, `CHKDSK /F` a `SCANDISK` opravují chyby FAT a ztracené clustery, `DEFRAG` defragmentuje, `DISKCOPY` kopíruje celé diskety, `LABEL`/`VOL` mění a čtou jmenovku disku, `UNDELETE` zachraňuje smazané soubory.",
        "Systémové příkazy: `VER` zobrazí verzi DOSu, `DATE` a `TIME` nastavují systémové hodiny, `CLS` vymaže obrazovku, `MEM` vypíše obsazení paměti, `SET` ukáže či změní proměnné prostředí a `PATH`/`PROMPT` upraví cesty či výzvu.",
        "Dávkové soubory (.BAT): textové skripty automatizující sled příkazů; klíčové konstrukce zahrnují `ECHO`, `REM`, `PAUSE`, skoky `GOTO :navesti`, podmínky `IF EXIST`, `IF ERRORLEVEL`, `IF \"%1\"==\"\"`, cykly `FOR %%I IN (*.TXT) DO`, volání jiné dávky přes `CALL`, poziční parametry `%0–%9` a `SHIFT`."
      ],
      priklady: [
        "Hledání a filtrace výstupu: příkaz `DIR C:\\ /S /A:H | FIND \".SYS\" | MORE` vyhledá v celém stromu skryté soubory obsahující `.SYS` a zobrazí je postupně po obrazovkách.",
        "Bezpečné kopírování projektu: příkaz `XCOPY C:\\PROJEKT A:\\ZALOHA /S /E /Y` zkopíruje všechny soubory i prázdné podadresáře na disketu bez opakovaných dotazů na přepsání.",
        "Vlastní zálohovací dávka ZALOHA.BAT: `@ECHO OFF`, `IF \"%1\"==\"\" GOTO :CHYBA`, `XCOPY %1 A:\\ZALOHA /S /E /Y`, `IF ERRORLEVEL 1 ECHO Chyba prenosu!`, `PAUSE`.",
        "Rychlá záchranná disketa a zamčení souboru: `FORMAT A: /S /Q` připraví bootovací disketu a `ATTRIB +R +H C:\\AUTOEXEC.BAT` ochrání spouštěcí skript před nechtěným smazáním."
      ]
    },
    {
      nadpis: "Závěr a dědictví MS-DOSu",
      minuty: 1,
      body: [
        "Podstata MS-DOSu: navzdory technické jednoduchosti (16bitový reálný režim, limit `640 KiB`, absence práv a multitaskingu) šlo o klíčový systém, který sjednotil platformu osobních počítačů.",
        "Třívrstvá struktura v paměti: rozdělení na hardwarové rozhraní (`IO.SYS`), jádro služeb (`MSDOS.SYS`) a shell (`COMMAND.COM`) ilustruje základní principy operačních systémů v přehledném měřítku.",
        "Význam konfigurační dvojice: správné nastavení `CONFIG.SYS` a `AUTOEXEC.BAT` představovalo pro tehdejší uživatele i správce nezbytnou dovednost práce s ovladači, národní podporou a oblastmi paměti `UMA`/`HMA`/`XMS`.",
        "Živé dědictví v moderních Windows: práce se složkami (`DIR`, `CD`, `MD`, `ATTRIB`), proměnná `PATH`, přesměrování (`>`, `>>`, `|`), návratové kódy `ERRORLEVEL` i dávkové soubory `.BAT`/`.CMD` přežily v `cmd.exe` až do Windows 11.",
        "Znalostní přínos pro maturanta: pochopení principů MS-DOSu usnadňuje orientaci v příkazové řádce libovolného OS, diagnostiku zavádění systému i práci s historickým nebo průmyslovým hardwarem."
      ],
      priklady: []
    }
  ],
  doplnujici: [
    "Proč byl v MS-DOSu limit konvenční paměti stanoven na `640 KiB` a jak přesně spolupracovaly `HIMEM.SYS` a `EMM386.EXE` při uvolňování paměti?",
    "Jaký je rozdíl mezi vnitřními a vnějšími příkazy DOSu, v jakém pořadí se hledají spustitelné soubory a co se stane, když existují současně `.COM`, `.EXE` i `.BAT`?",
    "Popište krok za krokem start MS-DOSu od zapnutí napájení po prompt `C:\\>` a vysvětlete rozdíl mezi klávesami `F5` a `F8` během zavádění.",
    "Porovnejte roli, syntaxi a okamžik zpracování konfiguračních souborů `CONFIG.SYS` a `AUTOEXEC.BAT`; proč v `AUTOEXEC.BAT` píšeme `LH` místo `DEVICEHIGH`?",
    "Čím se liší spuštění druhé dávky přímo jejím jménem od použití příkazu `CALL` a k čemu slouží testování `IF ERRORLEVEL`?",
    "Co znamenají startovací chyby `Non-system disk or disk error` a `Bad or missing Command Interpreter` a jakým postupem je v praxi odstraníte?"
  ]
});

/* ============================ 4. Konfigurace počítače ============================ */
window.QUESTIONS.push({
  id: 4,
  skupina: "Obecné",
  nazev: "Konfigurace počítače. BIOS, POST, setup, registrační databáze.",
  bloky: [
    {
      nadpis: "Úvod – dvě úrovně konfigurace počítače",
      minuty: 1,
      body: [
        "Pojem konfigurace počítače: souhrn hardwarových parametrů a softwarových nastavení, jež určují funkčnost, výkon, kompatibilitu a chování výpočetního systému od okamžiku stisknutí vypínače až po práci uživatele.",
        "První úroveň – firmware základní desky: konfigurace v `BIOS`/`UEFI Setupu` působí na nejnižší hardwarové úrovni ještě před načtením jakéhokoli operačního systému (pořadí zavádění, režim diskových řadičů, virtualizace CPU, napájení, bezpečnostní klíče).",
        "Druhá úroveň – konfigurace operačního systému: po zavedení jádra přebírá řízení OS a načítá nastavení ovladačů, systémových služeb, uživatelských profilů a aplikací – ve Windows z `registrační databáze`, v Linuxu z textových souborů v `/etc`.",
        "Startovní řetězec počítače: spuštění probíhá v pevném sledu `Napájení → Firmware (BIOS/UEFI) → Autotest POST → Bootloader zavaděč → Jádro OS → Načtení registrů a přihlášení uživatele`.",
        "Osnova výkladu: úloha klasického `BIOSu` a paměti `CMOS`, diagnostika `POST` s pípacími a hexadecimálními kódy, moderní `UEFI`, praktické položky `Setupu` a podrobná stavba i správa `registrační databáze` Windows."
      ],
      priklady: [
        "Rozdělení odpovědnosti vrstev: podporu hardwarové virtualizace (`Intel VT-x` / `AMD-V`) je nutné povolit v `BIOS`/`UEFI Setupu` na základní desce, kdežto automatické spuštění aplikace po přihlášení se zapisuje do větve `HKCU\\...\\Run` v registrech Windows.",
        "Vzájemná závislost nastavení: přepnutí SATA řadiče z `RAID` na `AHCI` v Setupu mění hardwarové rozhraní disku, takže bez odpovídajícího ovladače aktivovaného v registrech OS nenabootuje."
      ]
    },
    {
      nadpis: "BIOS – funkce, paměť CMOS a správa firmwaru",
      minuty: 2.5,
      body: [
        "Charakteristika klasického BIOSu: `BIOS` (Basic Input/Output System) je nízkoúrovňový 16bitový firmware uložený na základní desce v energeticky nezávislé flash paměti (`SPI EEPROM`, historicky `ROM`/`EPROM`); představuje úplně první programový kód, který procesor po resetu spustí z pevného vektoru na konci 1MiB paměti (`FFFF0h`).",
        "Pět hlavních úloh BIOSu: provést úvodní test `POST`, inicializovat čipset, sběrnice (`PCI`/`PCIe`) a základní periferie pomocí tabulky `ESCD`, zpřístupnit konfigurační rozhraní `Setup`, vyhledat zaváděcí médium a nahrát jeho první sektor (`MBR` + podpis `0x55AA`) na adresu `0000:7C00` a zprostředkovat základní V/V služby přes tabulku vektorů přerušení `IVT` (`INT 10h` obraz, `INT 13h` disk, `INT 16h` klávesnice).",
        "Stínování BIOSu (Shadowing): protože čtení z čipu `ROM`/`Flash` je pomalé, BIOS při startu často zkopíruje svůj kód a `Video BIOS` do rychlejší operační paměti `RAM` v horní oblasti `UMA` a přemapuje adresy, čímž urychlí obsluhu přerušení.",
        "Paměť CMOS RAM a baterie CR2032: uživatelská nastavení Setupu se ukládají do malé statické paměti `CMOS RAM` (cca `64–256 B`) integrované v jižním můstku / PCH a napájené společně s obvodem reálného času `RTC` z 3V lithiové knoflíkové baterie `CR2032` s životností typicky `3–7 let`.",
        "Projevy vybité baterie CMOS: po odpojení napájecího kabelu ze zásuvky se ztratí uložená konfigurace a hodiny se vynulují k roku výroby desky; při startu vyskočí chyba `CMOS checksum error` nebo `CMOS battery failed` a v OS přestávají fungovat zabezpečené weby `HTTPS` kvůli neplatnému datu certifikátů.",
        "Výrobci a aktualizace firmwaru: nejrozšířenější jsou `AMI` (American Megatrends), `Award` (sloučený s firmou `Phoenix`), vlastní verze `Dell`/`HP`/`Lenovo` a open source `coreboot`; flashování nové verze opravuje zranitelnosti mikrokódu CPU a přidává podporu novějších procesorů, avšak výpadek elektřiny může desku znefunkčnit – proto moderní desky mají záložní čip `DualBIOS` nebo obnovu `USB BIOS Flashback` bez osazeného CPU.",
        "Reset nastavení (Clear CMOS): při zapomenutém heslu do Setupu nebo po agresivním přetaktování (kdy počítač odmítá naběhnout) se CMOS vymaže propojkou `CLR_CMOS`/`JBAT1`, zadním tlačítkem nebo vyjmutím baterie `CR2032` na několik minut při vypojeném zdroji."
      ],
      priklady: [
        "Symptomy vybité baterie: stolní PC po nočním vypnutí zásuvkové lišty hlásí `Press F1 to Run SETUP` a ukazuje rok 2018 – výměna knoflíkové baterie `CR2032` a opětovné nastavení pořadí bootování problém trvale odstraní.",
        "Nevydařené přetaktování RAM: po nastavení příliš nízkého časování pamětí se jen roztočí ventilátory bez obrazu; vypojení PC ze zásuvky a zkratování pinů `CLR_CMOS` na 10 sekund vrátí bezpečné tovární hodnoty.",
        "Aktualizace pro nový procesor: deska s čipsetem B450 či B550 potřebuje před osazením novější generace Ryzenů aktualizovat firmware z FAT32 flash disku pomocí utility `EZ Flash`/`Q-Flash` nebo bezprocesorového tlačítka `Flashback`."
      ]
    },
    {
      nadpis: "POST – průběh testu, kódy a diagnostika",
      minuty: 2.5,
      body: [
        "Definice a účel testu POST: `POST` (Power-On Self Test) je automatická hardwarová diagnostika spouštěná firmwarem bezprostředně po zapnutí nebo tvrdém resetu, jež ověřuje, zda všechny kritické komponenty potřebné ke startu pracují bezchybně.",
        "Přesný sled kroků POST: kontrola signálu `Power Good` ze zdroje `PSU` → reset a test registrů CPU spolu s kontrolním součtem BIOS ROM → inicializace řadiče přerušení, DMA a časovače → detekce a test základní i rozšiřující paměti `RAM` → inicializace grafické karty (`Video BIOS`) a zapnutí obrazu → kontrola klávesnice, USB, řadičů `SATA`/`NVMe` a sběrnice `PCIe` → test stavu disků `S.M.A.R.T.` a předání řízení zavaděči.",
        "Tři způsoby signalizace chyb POST: akustické `pípací kódy` přes piezoreproduktor (`speaker`) základní desky (zásadní před inicializací monitoru), `textová hlášení` na obrazovce a hexadecimální kontrolní kódy zapisované na diagnostický port `80h` (čitelné na POST kartě, dvoumístném `7segmentovém` displeji či čtveřici LED `CPU / DRAM / VGA / BOOT`).",
        "Pípací kódy Award/Phoenix a AMI: u `Award` značí `1 krátké` bezchybný start, `1 dlouhé + 2 krátké` chybu grafiky, `opakované dlouhé` chybu RAM a `nepřetržitý tón` napájení či paměť; `Phoenix` používá trojice až čtveřice skupin krátkých pípnutí (např. `1-3-1-1` pro DRAM refresh); u starších `AMI` značí `1 krátké` chybu obnovení DRAM (u novějších AMI UEFI `1 krátké` = OK), `3 krátká` chybu prvních 64 KiB RAM, `5` procesor, `6` klávesnicový řadič/A20, `8` videopaměť a `9` kontrolní součet ROM – přesný význam vždy ověřujeme v manuálu desky.",
        "Port 80h a stavové LED na moderních deskách: dvoumístný displej ukazuje aktuální fázi inicializace (typicky např. kódy kolem RAM jako `55` „Memory not installed“, chybu grafiky `d6` či předání řízení OS `A0`/`AA`); levnější desky pak místo displeje osazují čtveřici barevných diod `EZ Debug` / `Q-LED`.",
        "Nejčastější textová hlášení POST: `CPU fan error` (zastavený či odpojený chladič CPU), `Keyboard error`, `CMOS checksum error – Defaults loaded`, `Memory test failed`, `S.M.A.R.T. Status Bad, Backup and Replace` (kritické varování před selháním disku) a `No bootable device / Operating system not found`.",
        "Vliv Fast Bootu: moderní počítače s `UEFI` při úspěšném testu často vůbec nepípají a volba `Fast Boot` zkracuje čas `POST` přeskočením hloubkového testu RAM či některých portů USB, přičemž plnou inicializaci lze kdykoliv vynutit v Setupu."
      ],
      priklady: [
        "Akustická diagnostika grafiky: po transportu PC se ozve `1 dlouhé a 2 krátké` pípnutí (Award) a obrazovka je černá – technik zkontroluje doražení karty ve slotu `PCIe x16` a připojené přídavné napájecí kabely ze zdroje.",
        "Diagnostika přes port 80h a LED: nově složené PC se zastaví s oranžovou diodou `DRAM` a kódem `55` na displeji desky – vyjmutí paměťových modulů, vyčištění kontaktů a pevné osazení do slotů `A2` a `B2` problém odstraní.",
        "Kritické varování disku: hláška `PRI Master Hard Disk: S.M.A.R.T. Status Bad` při startu značí bezprostředně hrozící havárii HDD/SSD; uživatel musí okamžitě zazálohovat data, než disk zcela zkolabuje.",
        "Chybějící systém vs. závada HW: zpráva `Operating system not found` neznamená poruchu CPU ani paměti – test `POST` proběhl úspěšně, jen na vybraném disku chybí platný zavaděč nebo je špatně nastaveno pořadí bootování."
      ]
    },
    {
      nadpis: "UEFI jako moderní nástupce BIOSu",
      minuty: 2,
      body: [
        "Překonání omezení starého BIOSu: `UEFI` (Unified Extensible Firmware Interface) od roku 2010 nahrazuje 16bitový BIOS; běží přímo v 32bitovém nebo 64bitovém chráněném režimu procesoru, používá modulární ovladače, síťový zásobník i přehledné grafické rozhraní ovládané myší s podporou vysokého rozlišení a češtiny.",
        "Tabulka GPT a oddíl ESP: zatímco BIOS byl omezen tabulkou `MBR` (max. `2 TiB`), UEFI standardně zavádí OS z disků s tabulkou `GPT` o kapacitách až v zettabajtech; zavaděče všech nainstalovaných OS leží jako `.efi` soubory na společném `FAT32` oddílu `ESP` (EFI System Partition, typicky `100–512 MB`).",
        "Architektura Secure Boot: bezpečnostní mechanismus `Secure Boot` ověřuje digitální podpisy zavaděčů, EFI ovladačů a jádra pomocí hierarchie kryptografických klíčů uložených v `NVRAM` – `PK` (Platform Key výrobce), `KEK` (Key Exchange Key), `db` (databáze povolených podpisů/certifikátů) a `dbx` (seznam odvolaných zranitelných zavaděčů), čímž blokuje rootkity a bootkity.",
        "Správa bootu v NVRAM a síťové funkce: na rozdíl od slepého čtení prvního sektoru v BIOSu udržuje UEFI pojmenované bootovací položky přímo v energeticky nezávislé paměti `NVRAM`, umí spouštět interaktivní `EFI Shell`, síťově zavádět přes `PXE` / `HTTP Boot` a aktualizovat firmware bezpečně z operačního systému (`Windows Update`, v Linuxu `fwupd`).",
        "Zpětná kompatibilita přes CSM: modul `CSM` (Compatibility Support Module) emuluje klasický BIOS pro zavedení starých systémů z `MBR` disků (např. Windows 7 nebo DOS); zapnutí CSM však vyřazuje `Secure Boot` a porušuje požadavky moderních systémů.",
        "Povinnost u Windows 11 a terminologie: `Windows 11` vyžadují nativní režim `UEFI` bez `CSM`, podporu `Secure Boot` a modul `TPM 2.0`, přesto se rozhraní nastavení firmwaru v každodenní praxi stále hovorově označuje jako „BIOS“."
      ],
      priklady: [
        "Ověření režimu v systému: okno `msinfo32` ve Windows zobrazí položku `Režim systému BIOS: UEFI` a `Stav zabezpečeného spuštění: Zapnuto`; v Linuxu totéž potvrdí přítomnost adresáře `/sys/firmware/efi` a výpis `efibootmgr -v`.",
        "Sdílený oddíl ESP při dual-bootu: při instalaci Ubuntu vedle Windows využívají oba systémy jeden `FAT32` oddíl `ESP`, kde v podadresářích leží `\\EFI\\Microsoft\\Boot\\bootmgfw.efi` i `\\EFI\\ubuntu\\grubx64.efi`.",
        "Výpis firmware záznamů ve Windows: příkaz `bcdedit /enum firmware` vypíše všechny položky správce zavádění uložené v `NVRAM` UEFI včetně Windows Boot Manageru a síťového PXE."
      ]
    },
    {
      nadpis: "Setup – praktické nastavení BIOSu a UEFI",
      minuty: 2.5,
      body: [
        "Způsoby vstupu do Setupu a Boot Menu: při úvodním logu výrobce se mačká příslušná klávesa – nejčastěji `Delete` (stolní desky), `F2` (notebooky, ASUS, Dell), `F10` (HP), `F1` (Lenovo) a jednorázové Boot Menu klávesami `F8`, `F11` nebo `F12`; ve Windows lze přejít přímo z `Nastavení → Systém → Obnovení → Upřesněné spuštění → Nastavení firmwaru UEFI` nebo příkazem `shutdown /r /fw /t 0`.",
        "Nabídka Main / System Information: poskytuje přehled o verzi firmwaru, osazeném CPU, velikosti a frekvenci paměti `RAM`, detekovaných discích `SATA`/`NVMe` a umožňuje nastavit systémové datum a čas v obvodu `RTC`.",
        "Nabídka Boot: definuje pořadí zaváděcích médií (`Boot Priority` – `NVMe SSD`, `USB`, `PXE`), přepínání režimu `UEFI` vs. `CSM/Legacy`, chování funkce `Fast Boot` a správu `Secure Boot` včetně obnovení továrních certifikátů `PK/db`.",
        "Nabídka Advanced (pokročilá konfigurace): umožňuje zapnout hardwarovou virtualizaci procesoru (`Intel VT-x` / `AMD SVM`), aktivovat integrovaný `TPM` (`Intel PTT` / `AMD fTPM`), přepínat režim SATA řadiče (`AHCI` vs. `RAID/IRST` vs. zastaralé `IDE`), konfigurovat linky `PCIe`/`Resizable BAR`, povolovat či vypínat integrovanou síťovku, zvuk, USB a probuzení po síti `Wake-on-LAN`.",
        "Ladění výkonu a pamětí (Overclocking): v sekcích `Ai Tweaker` / `OC` se aktivují profily pamětí `Intel XMP` nebo `AMD EXPO` (bez nich běží DDR4/DDR5 jen na základním pomalém taktu JEDEC) a případně se upravuje násobič či napětí CPU (na vlastní riziko s ohledem na chlazení).",
        "Monitoring hardwaru a správa napájení: sekce `Hardware Monitor` / `Power` zobrazují teploty procesoru a VRM, napětí větví (`12V`, `5V`, `3,3V`), upravují tiché křivky otáček ventilátorů (`PWM`/`DC`), nastavují úsporné stavy `ACPI` a reakci na výpadek proudu (`Restore on AC Power Loss` pro servery).",
        "Zabezpečení a bezpečné ukončení: lze nastavit heslo správce (`Supervisor/Administrator`) bránící neautorizované změně Setupu i heslo uživatele při zapnutí PC, zablokovat USB porty nebo provést bezpečné vymazání disku (`Secure Erase`); úpravy se ukládají klávesou `F10` (`Save & Exit`), ruší přes `Discard Changes` a vrací na stabilní základ přes `Load Optimized Defaults`."
      ],
      priklady: [
        "Instalace Windows z USB bez změny priorit: místo přepisování pevného pořadí v Setupu stačí při zapnutí stisknout klávesu Boot Menu (`F12`/`F11`/`F8`), jednorázově vybrat `UEFI: USB Flash` a po instalaci počítač automaticky nabootuje z interního SSD.",
        "Nutnost virtualizace a profilu pamětí: nově sestavený počítač s `32 GB DDR5-6000` běží z výroby jen na `4800 MT/s` a odpojí `VirtualBox`/`WSL 2` – v Setupu proto aktivujete paměťový profil `XMP`/`EXPO` a v sekci CPU zapnete `VT-x` / `SVM Mode`.",
        "Chyba po přepnutí SATA režimu: změna řadiče z `RAID On` / `IRST` na `AHCI` u již nainstalovaného systému Windows vyvolá při dalším startu modrou obrazovku `INACCESSIBLE_BOOT_DEVICE`, protože OS při bootu nenajde příslušný ovladač."
      ]
    },
    {
      nadpis: "Registrační databáze Windows – stavba a větve",
      minuty: 2,
      body: [
        "Historie a role registrů: registrační databáze je centrální hierarchická binární databáze Windows pro uložení konfigurace jádra, hardwaru, ovladačů, služeb, zabezpečení, profilů uživatelů a aplikací; počínaje Windows 3.1 (`REG.DAT`) a naplno od Windows 95/NT nahradila roztříštěné textové soubory `.INI` (`WIN.INI`, `SYSTEM.INI`).",
        "Stromová organizace dat: registr připomíná souborový systém – skládá se z kořenových větví (`hives`), zanořených klíčů (`keys`, obdoba složek) a pojmenovaných hodnot (`values`, obdoba souborů) nesoucích název, datový typ a data; každý klíč obsahuje navíc výchozí hodnotu `(Výchozí)`.",
        "Dvě skutečné větve vs. tři virtuální aliasy: fyzicky samostatně existují pouze `HKEY_LOCAL_MACHINE` (`HKLM` – globální nastavení počítače, HW, ovladačů a programů pro všechny uživatele) a `HKEY_USERS` (`HKU` – profily všech účtů podle `SID` i `.DEFAULT`); zbývající tři jsou dynamické odkazy pro snazší přístup.",
        "Funkce odvozených větví: `HKEY_CURRENT_USER` (`HKCU`) odkazuje na větev právě přihlášeného uživatele uvnitř `HKU`, `HKEY_CLASSES_ROOT` (`HKCR`) slučuje asociace souborových přípon a registrace objektů `COM` z `HKLM` a `HKCU` (uživatelské nastavení má přednost) a `HKEY_CURRENT_CONFIG` (`HKCC`) ukazuje na aktuální hardwarový profil v `HKLM\\SYSTEM\\CurrentControlSet\\Hardware Profiles\\Current`.",
        "Šest hlavních datových typů: `REG_SZ` (řetězec znaků), `REG_EXPAND_SZ` (řetězec s automaticky vyhodnocovanou proměnnou prostředí, např. `%SystemRoot%`), `REG_MULTI_SZ` (seznam více řetězců), `REG_DWORD` (32bitové celé číslo pro přepínače `0/1` a limity), `REG_QWORD` (64bitové číslo) a `REG_BINARY` (surová binární data).",
        "Fyzické soubory registrů na disku: hlavní systémové podvětve leží jako uzamčené binární soubory v `C:\\Windows\\System32\\config\\` (`SYSTEM`, `SOFTWARE`, `SAM` se správou lokálních účtů, `SECURITY`, `DEFAULT`, `BCD-Template`); osobní nastavení každého uživatele sídlí v souboru `NTUSER.DAT` uvnitř jeho domovské složky `C:\\Users\\<jméno>\\`.",
        "Oddělení 32bitových a 64bitových aplikací (WOW64): na 64bitových Windows používají starší 32bitové programy přesměrovanou větev `HKLM\\SOFTWARE\\WOW6432Node`, aby nedocházelo ke kolizi cest knihoven a nastavení s nativními 64bitovými aplikacemi."
      ],
      priklady: [
        "Využití typu `REG_EXPAND_SZ`: cesta k ikoně či spustitelnému souboru služby uložená jako `%SystemRoot%\\System32\\svchost.exe` typu `REG_EXPAND_SZ` funguje správně i v případě, že Windows nejsou nainstalovány na disku `C:`.",
        "Priorita asociací v `HKCR`: pokud správce v `HKLM\\SOFTWARE\\Classes` přiřadí `.pdf` prohlížeči Edge, ale uživatel si v `HKCU\\Software\\Classes` vybere jiný program, sloučený pohled `HKCR` upřednostní uživatelskou volbu v `HKCU`.",
        "Převzetí konfigurace při migraci: zkopírováním souboru `NTUSER.DAT` či exportem konkrétních klíčů pod `HKCU\\Software` lze přenést nastavení programů na nově nainstalovaný počítač."
      ]
    },
    {
      nadpis: "Práce s registry, zálohování a bezpečnost",
      minuty: 1.5,
      body: [
        "Grafický Editor registru (regedit.exe): spouští se přes `Win+R` → `regedit` s právy správce; umožňuje prohlížet klíče, upravovat hodnoty, nastavovat přístupová práva `ACL` k jednotlivým klíčům a bezpečně exportovat či importovat čitelné textové soubory `.reg`.",
        "Příkazový řádek a PowerShell: v CMD slouží nástroj `reg` s příkazy `reg query`, `reg add`, `reg delete`, `reg export` a `reg import` pro dávkovou automatizaci; v PowerShellu se větvím přistupuje přímo jako souborovým jednotkám (`cd HKCU:\\`, `Get-ItemProperty`, `Set-ItemProperty`).",
        "Nepřímá bezpečná správa přes zásady: většinu systémových omezení je bezpečnější měnit prostřednictvím Editoru místních zásad skupiny (`gpedit.msc`) nebo aplikace `Nastavení`, které zapisují do vyhrazených klíčů `Policies` s validací hodnot.",
        "Zásady bezpečných úprav a zálohování: protože změny v registrech se zapisují okamžitě bez tlačítka „Uložit“ a chybný zásah do `HKLM\\SYSTEM` nebo `SAM` může znemožnit spuštění Windows, je nutné před úpravou provést export větve (`.reg`) a vytvořit `Bod obnovení` systému.",
        "Klíčové větve pro praxi a kyberbezpečnost: automatické spouštění programů řídí klíče `Run` a `RunOnce` (častý cíl malwaru pro udržení perzistence po restartu), služby a ovladače spravuje `HKLM\\SYSTEM\\CurrentControlSet\\Services` a seznam odinstalace `Uninstall`.",
        "Porovnání s Linuxem a macOS: Linux nemá žádnou centrální binární databázi typu Registry – systémové nastavení tvoří čitelné textové konfigurační soubory v `/etc/`, uživatelská nastavení leží ve skrytých souborech a složkách `.config` v `/home/` a grafické prostředí `GNOME` používá kompaktní binární úložiště `dconf`; macOS ukládá preference v souborech `.plist`."
      ],
      priklady: [
        "Záloha a hromadná úprava v CMD: příkaz `reg export HKCU\\Software\\MojeApp C:\\zaloha.reg` vytvoří zálohu klíče; zpřístupnění dlouhých cest v NTFS pak zapíše `reg add HKLM\\SYSTEM\\CurrentControlSet\\Control\\FileSystem /v LongPathsEnabled /t REG_DWORD /d 1 /f`.",
        "Diagnostika spouštěných položek: správce nebo bezpečnostní analytik prověří perzistenci po spuštění příkazem `reg query HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\Run` nebo grafickým nástrojem `Autoruns` ze sady Sysinternals.",
        "Čtení registrů z PowerShellu: příkaz `Get-ItemProperty \"HKLM:\\SOFTWARE\\Microsoft\\Windows NT\\CurrentVersion\" | Select ProductName, DisplayVersion, CurrentBuild` přehledně vypíše přesnou edici, verzi (např. `25H2`) a číslo sestavení Windows."
      ]
    },
    {
      nadpis: "Závěr",
      minuty: 1,
      body: [
        "Dvoustupňový model konfigurace: základní deska pomocí firmwaru `BIOS`/`UEFI` inicializuje a otestuje hardware, načež předá slovo OS, jenž svou konfiguraci spravuje v `registrační databázi` (Windows) či v `/etc` (Linux).",
        "Spolehlivá diagnostika přes POST: akustické pípací kódy, textové hlášky, kódy portu `80h` a stavové LED umožňují servisnímu technikovi lokalizovat závadu procesoru, RAM či grafiky ještě dříve, než systém vůbec začne číst data z disku.",
        "Standardizace kolem UEFI: přechod na `UEFI`, tabulku `GPT`, oddíl `ESP` a mechanismus `Secure Boot` s `TPM 2.0` přinesl podporu obřích disků, rychlejší start i zásadně vyšší ochranu zaváděcího řetězce.",
        "Bezpečnost při správě: jakékoliv zásahy v `Setupu` (řadiče disků, profily `XMP/EXPO`, flashování firmwaru) i v `regedit.exe` vyžadují opatrnost, pochopení následků a předchozí zálohu pomocí bodu obnovení nebo exportu `.reg`.",
        "Komplexní přehled technika: ovládnutí souhry firmwaru, bootovacího řetězce a systémové konfigurace tvoří základ instalace OS, ladění výkonu i záchrany havarovaných stanic."
      ],
      priklady: []
    }
  ],
  doplnujici: [
    "K čemu slouží knoflíková baterie `CR2032` na základní desce, jak se projeví její vybití v BIOSu i v operačním systému a co znamená `Clear CMOS`?",
    "Vysvětlete technické rozdíly mezi klasickým `BIOSem` a moderním `UEFI` včetně významu oddílu `ESP`, klíčů `Secure Boot` (`PK`, `KEK`, `db`, `dbx`) a režimu `CSM`.",
    "Popište přesný průběh testu `POST` od zapnutí napájení po bootování a uveďte, jaké tři způsoby hlášení chyb základní deska používá před načtením OS.",
    "Proč může přepnutí SATA řadiče z `RAID` na `AHCI` v Setupu způsobit pád již nainstalovaných Windows (`INACCESSIBLE_BOOT_DEVICE`) a jak tuto situaci bezpečně řešit?",
    "Které kořenové větve registrů Windows jsou fyzicky samostatné, v jakých souborech na disku leží a jak se z nich odvozují zbývající tři aliasy `HKCR`, `HKCU` a `HKCC`?",
    "Jaký je rozdíl mezi datovými typy `REG_SZ`, `REG_EXPAND_SZ` a `REG_DWORD`, k čemu slouží `WOW6432Node` a jakým způsobem uchovává konfiguraci operační systém Linux?"
  ]
});

/* ============================ 5. Zálohování, antivir, heslo, šifrování ============================ */
window.QUESTIONS.push({
  id: 5,
  skupina: "Obecné",
  nazev: "Zálohování dat, antivirová ochrana, bezpečné heslo, šifrování.",
  bloky: [
    {
      nadpis: "Úvod – ochrana dat a bezpečnostní triáda CIA",
      minuty: 1,
      body: [
        "Hodnota informací oproti technice: fyzický počítač nebo disk lze v případě poruchy či krádeže snadno nahradit nákupem nového, kdežto ztráta unikátních firemních projektů, databází, školních prací nebo rodinných fotografií bývá nevratná.",
        "Tři hlavní kategorie ohrožení dat: neúmyslná či hardwarová ztráta (selhání SSD/HDD, omylem smazaný soubor, požár, vadná aktualizace), útok škodlivým softwarem (`malware`, především šifrující `ransomware`) a neoprávněný přístup (odposlech sítě, odcizený notebook, prolomené heslo).",
        "Triáda CIA v informační bezpečnosti: důvěrnost (`Confidentiality` – k datům mají přístup jen oprávněné osoby díky heslům, `2FA` a šifrování), integrita (`Integrity` – data nebyla neoprávněně či chybně změněna, ověřuje se právy a haši) a dostupnost (`Availability` – data jsou v případě potřeby včas k dispozici díky zálohám a redundanci).",
        "Princip vrstvené obrany (Defense in Depth): jediný bezpečnostní prvek nikdy nestačí – zálohování, antivir, silné heslo s vícefaktorovým ověřením a šifrování tvoří navzájem se doplňující vrstvy ochrany.",
        "Osnova výkladu: typy záloh a obnova, pravidlo `3-2-1-1-0` a zálohovací nástroje, kategorie malwaru a metody antivirů, tvorba a ukládání bezpečných hesel a praktická kryptografie."
      ],
      priklady: [
        "Doplňování vrstev v praxi: šifrování disku `BitLocker` ochrání důvěrnost při krádeži notebooku, ale dostupnost dat zajistí jedině oddělená záloha; silné heslo bez `2FA` nezabrání úniku z cizího phishingu.",
        "Ochrana integrity: stažený obraz operačního systému ověříme proti oficiálnímu otisku `SHA-256`, abychom vyloučili poškození při přenosu nebo podvržení útočníkem."
      ]
    },
    {
      nadpis: "Zálohování dat – typy a parametry obnovy",
      minuty: 2,
      body: [
        "Definice zálohy a časté omyly: záloha (`backup`) je nezávislá kopie dat uložená odděleně od originálu za účelem pozdější obnovy (`restore`); zálohou NENÍ diskové pole `RAID 1/5/6` (chrání dostupnost proti fyzickému výpadku jednoho disku, avšak okamžitě zrcadlí i smazání či zašifrování ransomwaru) ani samotná cloudová synchronizace (`OneDrive`, `Dropbox`), která chybu bleskově přenese na všechna zařízení.",
        "Úplná záloha (Full backup): zkopíruje pokaždé všechna vybraná data bez ohledu na předchozí změny a vynuluje u souborů archivní příznak (`A`); zabírá nejvíce prostoru a trvá nejdéle, ale samotná obnova je nejrychlejší a nejspolehlivější z jediného uceleného balíku.",
        "Rozdílová záloha (Differential backup): ukládá veškeré soubory změněné nebo nově vzniklé od poslední úplné zálohy, aniž by nulovala archivní bit; velikost rozdílových balíků v průběhu týdne postupně narůstá, k obnově však vždy stačí jen dvě sady – poslední úplná a poslední rozdílová záloha.",
        "Přírůstková záloha (Incremental backup): zaznamenává pouze změny vzniklé od předchozí zálohy jakéhokoli typu (a u souborových záloh nuluje bit `A`); vytváří nejmenší zálohy a šetří čas i síťovou kapacitu, avšak při obnově vyžaduje poslední úplnou zálohu plus celý nepřerušený řetězec všech následných přírůstků ve správném pořadí.",
        "Pokročilé formy zálohování: vedle souborových záloh existuje kompletní obraz disku (`disk image` pro bare-metal obnovu včetně OS), blokové sledování změn u virtuálních strojů (`CBT` – Changed Block Tracking), `syntetická úplná záloha` (sloučení full + přírůstků přímo na zálohovacím serveru bez zatěžování sítě) a globální `deduplikace` ukládající shodné bloky dat pouze jednou.",
        "Stav zálohy a stínové kopie VSS: rozlišujeme studenou (`offline`) zálohu při vypnutých databázích vs. horkou (`online`) zálohu za běhu s využitím služby stínových kopií `VSS` (Volume Shadow Copy Service) ve Windows nebo `LVM`/`Btrfs` snapshotů v Linuxu, aby se otevřené databázové a Outlook `.pst` soubory zálohovaly v konzistentním stavu.",
        "Plánování podle metrik RPO a RTO: `RPO` (Recovery Point Objective) udává, o kolik hodin či dnů dat si organizace může maximálně dovolit přijít (určuje četnost záloh), kdežto `RTO` (Recovery Time Objective) stanovuje maximální dobu do znovuzprovoznění po havárii (určuje rychlost úložiště a volbu mezi obrazem disku a ruční reinstalací)."
      ],
      priklady: [
        "Čtvrteční obnova po nedělní úplné záloze: u přírůstkové strategie musíte načíst nedělní `Full` + pondělní + úterní + středeční + čtvrteční přírůstek (poškození úterní zálohy zhatí obnovu dalších dnů); u rozdílové strategie stačí pouze nedělní `Full` + čtvrteční `Differential`.",
        "Synchronizace vs. záloha: pokud v počítači zašifruje soubory ransomware a klient `OneDrive` je připojen, přepíše zašifrovanými soubory i cloud; zachrání vás pouze verzování historie souborů nebo skutečně oddělená záloha.",
        "Stanovení RPO a RTO: e-shop s požadavkem `RPO 15 minut` a `RTO 1 hodina` musí provádět čtvrthodinové snímky databáze na rychlé lokální pole a mít připravenou záložní virtuální repliku."
      ]
    },
    {
      nadpis: "Zálohovací strategie 3-2-1 a nástroje",
      minuty: 2,
      body: [
        "Pravidlo 3-2-1: základní mezinárodní standard říká mít alespoň `3` kopie dat (primární originál a 2 nezávislé zálohy), uložené na `2` různých typech médií nebo technologiích (např. interní `NVMe SSD` + síťový `NAS` či magnetická páska `LTO`), přičemž alespoň `1` kopie musí být uložena mimo budovu (`offsite` – v jiném objektu, bance či v cloudu) proti požáru, povodni a vloupání.",
        "Rozšířené pravidlo 3-2-1-1-0: moderní ochrana proti ransomwaru přidává požadavek na minimálně `1` kopii odpojenou od sítě (`offline` / `air-gapped`) nebo neměnnou (`immutable` – technologie `WORM` a cloudový `S3 Object Lock` znemožňující smazání či změnu i s právy správce) a `0` chyb při pravidelně prováděném testu obnovy.",
        "Vlastnosti zálohovacích médií: externí `HDD` nabízí nejlepší cenu za terabajt, avšak trpí na otřesy; `SSD` se bez napájení po letech může vybíjet (není ideální pro dlouhou studenou archivaci); pro desetiletou archivaci se hodí optické disky `M-DISC` nebo podnikové magnetické pásky `LTO-9` (až 18 TB nativně na kazetu, životnost až 30 let).",
        "Provozní zásady a retence: zálohování musí běžet automaticky podle plánu bez spoléhání na paměť uživatele; využívá rotační schéma uchování `GFS` (Grandfather-Father-Son – denní, týdenní, měsíční/roční zálohy), šifrování archivu před odesláním do cloudu a povinné testování obnovy („nevyzkoušená záloha je jen zbožné přání“).",
        "Vestavěné nástroje Windows: `Historie souborů` průběžně verzeje uživatelské knihovny na externí disk či síť, starší `Zálohování a obnovení (Windows 7)` vytváří obrazy systému, konzolový nástroj `robocopy` spolehlivě zrcadlí složky, `wbadmin` zálohuje v příkazové řádce a `Body obnovení` ukládají snímky systémových souborů a registrů před instalacemi.",
        "Zálohování v Linuxu a macOS: v Linuxu tvoří základ efektivní přenosový nástroj `rsync` (přenáší jen změněné bloky i přes `SSH`), archivační `tar`, `Timeshift` pro systémové snapshoty (`Btrfs`/`rsync`) a moderní šifrované deduplikující nástroje `restic` a `BorgBackup`; na počítačích Apple slouží integrovaný `Time Machine`.",
        "Profesionální a obrazová řešení: ve firmách dominují `Veeam Backup & Replication`, `Acronis Cyber Protect`, `Proxmox Backup Server` či `Bacula`, pro jednorázové klonování celého disku bez OS slouží open source nástroj `Clonezilla` na bootovacím USB."
      ],
      priklady: [
        "Rychlá inkrementální záloha v Linuxu: příkaz `rsync -avh --delete /home/student/ /mnt/zaloha/` přenese po prvním spuštění vždy jen změněné soubory a díky přepínači `--delete` udrží čisté zrcadlo.",
        "Zrcadlení složky ve Windows: skript `robocopy C:\\Projekty E:\\Zaloha\\Projekty /MIR /R:2 /W:5` spolehlivě synchronizuje projektové soubory na externí disk a při uzamčeném souboru zkusí zápis dvakrát po pěti sekundách.",
        "Deduplikovaná šifrovaná záloha: příkaz `borg create /mnt/nas/repo::zaloha-2026-12 /home /etc` uloží inkrementální, komprimovanou a zašifrovanou verzi celého domova s minimálním nárůstem kapacity.",
        "Levná a odolná domácí strategie: interní `SSD` + síťový `NAS` doma + šifrovaná týdenní kopie na externí `HDD` ukládaný mimo byt či střídané dva externí disky odpojené ze zásuvky."
      ]
    },
    {
      nadpis: "Antivirová ochrana a kategorie malwaru",
      minuty: 3.5,
      body: [
        "Klasické druhy malwaru: `malware` (malicious software) je souhrnný název pro programy určené k poškození, krádeži či zneužití PC; `virus` se vkládá do spustitelných souborů nebo dokumentů (`makroviry` v Office) a vyžaduje spuštění uživatelem, `červ` (worm) se šíří samostatně sítí zneužitím zranitelností a `trojský kůň` se maskuje za užitečnou aplikaci či hru.",
        "Hrozby současnosti: `ransomware` silně zašifruje soubory uživatele i připojených síťových disků a požaduje výkupné (`WannaCry`, `LockBit`); `spyware` a `keylogger` tajně sledují stisky kláves a obrazovku; `adware` vkládá reklamy; `backdoor` otevírá tajný přístup útočníkovi; `rootkit` skrývá svou přítomnost hluboko v jádru OS či UEFI a `botnet` spojuje tisíce napadených počítačů („zombie“) pro rozesílání spamu či útoky `DDoS`.",
        "Nejčastější cesty infekce: podvodné e-maily s nebezpečnými přílohami či odkazy (`phishing`), stahování pirátského softwaru (`cracky`, `warez`), napadené webové stránky a škodlivé reklamy, nalezené cizí USB disky, nezáplatované zranitelnosti systému (`zero-day` či neaktualizované aplikace) a sociální inženýrství.",
        "Metody detekce v moderních antivirech a EDR: základ tvoří `signatury` (otisky známého malwaru); neznámé hrozby odhaluje statická `heuristická analýza`, dynamická `behaviorální analýza` v reálném čase (okamžité zastavení hromadného šifrování souborů), `cloudová reputace`, spouštění v izolovaném `sandboxu` a rozhraní `AMSI` (Antimalware Scan Interface), jež ve Windows kontroluje i rozbalené skripty v `PowerShellu` a makra v paměti před spuštěním; ve firmách se nasazují systémy `EDR`/`XDR`.",
        "Princip fungování a správa infekce: antivir běží nepřetržitě jako rezidentní štít na pozadí (hlídá otevírané a stahované soubory) a umožňuje ruční či plánovanou hloubkovou kontrolu; zachycený soubor bezpečně izoluje do šifrované `karantény`, vyléčí nebo smaže. Součástí praxe je práce s falešnými poplachy (`false positive`) a vyhýbání se podvodným programům (`scareware`).",
        "Přehled řešení a testování: ve Windows je již kvalitně integrován `Microsoft Defender` (včetně `SmartScreen` a `Řízeného přístupu ke složkám` proti ransomwaru), z komerčních nástrojů jsou v ČR rozšířené `ESET`, `Bitdefender`, `Avast`/`AVG` či `Malwarebytes`, na serverech s Linuxem open source `ClamAV`; funkčnost štítu lze kdykoli bezpečně ověřit mezinárodním `68B` testovacím souborem `EICAR`.",
        "Prevence a postup při nákaze: udržovat OS, prohlížeče a databáze stále aktualizované, mít aktivní vždy jen jeden rezidentní antivir (dva si vzájemně kolidují v jádru OS a zpomalují disk), nepracovat trvale s právy správce (`UAC`), zapnout firewall a neotvírat podezřelé přílohy. Při infekci ihned odpojit PC od sítě/Wi-Fi, prověřit disk ze samostatného čistého záchranného USB média a u ransomwaru obnovit data ze zálohy."
      ],
      priklady: [
        "Bezpečný test antiviru přes EICAR: vložíte-li do poznámkového bloku přesný 68znakový řetězec `X5O!P%@AP[4\\PZX54(P^)7CC)7}$EICAR-STANDARD-ANTIVIRUS-TEST-FILE!$H+H*` a uložíte jako `test.com`, funkční `Microsoft Defender` jej během okamžiku zachytí a přesune do karantény.",
        "Maskování přípony v phishingu: e-mail obsahuje přílohu pojmenovanou `Faktura_2026_12.pdf.exe` – uživatel se skrytými příponami v Průzkumníku vidí jen `.pdf` a ikonu dokumentu, přitom však spustí trojského koně.",
        "Behaviorální zásah proti ransomwaru: i když nový ransomware nemá známou signaturu, antivir zaznamená podezřelý proces z `%TEMP%` pokoušející se smazat stínové kopie `vssadmin delete shadows` a zašifrovat složku Dokumenty, proces okamžitě zabije a změny zvrátí.",
        "Ochrana přes Řízený přístup ke složkám: zapnutí funkce `Controlled Folder Access` v `Zabezpečení Windows` povolí zápis do složek Dokumenty a Obrázky jen důvěryhodným aplikacím a neznámý proces okamžitě zablokuje."
      ]
    },
    {
      nadpis: "Bezpečné heslo, entropie a moderní autentizace",
      minuty: 2.5,
      body: [
        "Nejčastější útoky na hesla: prosté hádání (`123456`, `heslo`, `qwerty`), `slovníkový útok` zkoušející miliony slov a běžných obměn (`Jana1995!`), útok hrubou silou (`brute force` na moderních GPU dosahujících desítek miliard pokusů za sekundu u slabých hašů), `rainbow tables` (předpočítané tabulky hašů u neosolených databází), `credential stuffing` (automatické zkoušení kombinací z jiných uniklých webů) a odposlech `keyloggerem` či `phishingem`.",
        "Síla hesla a výpočet entropie: informační entropie `H = L · log2(N)` (kde `L` je délka a `N` velikost použité abecedy) dokazuje, že délka hesla zvyšuje odolnost exponenciálně mnohem účinněji než nucené vkládání speciálních znaků; heslo z 8 malých písmen má entropii jen ~`38 bitů` (prolomitelné během minut), kdežto 16 náhodných znaků dosahuje přes `100 bitů` a pohodlnou alternativou je dlouhá heslová fráze (`passphrase`) složená z 5–6 náhodných slov.",
        "Aktuální standard NIST SP 800-63B-4 (2025): nejnovější revize amerického standardu vyžaduje pro jednofaktorové přihlášení heslem délku minimálně `15 znaků` (u kombinace s MFA alespoň `8 znaků`), výslovně zakazuje otravná pravidla povinného mixování znaků i bezdůvodnou periodickou změnu hesel každých 90 dní (vede jen k předvídatelným heslům typu `Podzim2026!`) a přikazuje porovnávat nová hesla se seznamy uniklých a slabých hesel.",
        "Ukládání hesel na straně serveru: žádný server nesmí hesla ukládat v čitelné podobě ani šifrovaně; ukládá se výhradně výsledek jednosměrné hašovací funkce doplněný o unikátní náhodnou hodnotu zvanou `sůl` (proti rainbow tables), přičemž se používají schválně pomalé, paměťově náročné algoritmy `Argon2id` (dnešní doporučení OWASP), `bcrypt`, `scrypt` nebo `PBKDF2`.",
        "Správci hesel (Password Managers): používat stejné heslo na více službách je kritická chyba; aplikace jako `Bitwarden`, `KeePassXC` nebo `1Password` generují a v šifrovaném trezoru bezpečně ukládají stovky dlouhých unikátních hesel, takže si člověk pamatuje jen jediné silné hlavní heslo (navíc chrání před phishingem, protože na podvržené doméně údaje samy nevyplní).",
        "Vícefaktorové ověření (2FA/MFA) a Passkeys: kombinuje faktory z různých kategorií – něco, co znám (`heslo`), něco, co mám (jednorázový kód `TOTP` v autentikátoru nebo hardwarový klíč `FIDO2`/`YubiKey`), a něco, čím jsem (`biometrie` otisk či obličej); nastupující standard `Passkeys` zcela nahrazuje hesla kryptografickými klíči vázanými na zařízení a je prakticky odolný proti phishingu.",
        "Bezpečná biometrie v OS: technologie typu `Windows Hello` nebo `Touch ID`/`Face ID` nikdy neodesílají fotografii obličeje či otisk na vzdálený server – biometrická šablona zůstává bezpečně uzamčena lokálně v bezpečnostním čipu `TPM 2.0` nebo `Secure Enclave`, kde pouze odemkne místní soukromý kryptografický klíč."
      ],
      priklady: [
        "Výpočet entropie a síla passphrase: krátké heslo `Petr2008!` působí složitě, má ale nízkou skutečnou odolnost kvůli slovníkovým vzorům; naproti tomu fráze ze 6 náhodných českých slov ze slovníku `7776` položek (metoda Diceware) `strom-kolo-mrak-tuzka-ryba-stul` dává `6 · log2(7776) ≈ 77,5 bitu` a 12 náhodných znaků z 94 tisknutelných znaků `12 · log2(94) ≈ 78,6 bitu`.",
        "Kontrola úniků: na webu `haveibeenpwned.com` si uživatel může zkontrolovat, zda jeho e-mail a heslo neunikly v historických databázových únicích velkých webových služeb.",
        "Odolné zabezpečení klíčových účtů: pro e-mail a bankovnictví nastavte unikátní 20znakové heslo ze správce `Bitwarden` a jako druhý faktor použijte místo zranitelných SMS aplikaci `TOTP` nebo fyzický token `FIDO2`.",
        "Dopad pomalého hašování Argon2id: zatímco uniklý nesolený `MD5` hash 8znakového hesla prolomí výkonná GPU sestava za vteřiny, poctivý `Argon2id` s vysokým paměťovým nárokem snižuje rychlost útočníka na jednotky až stovky pokusů za sekundu."
      ]
    },
    {
      nadpis: "Šifrování – teorie, algoritmy a praxe",
      minuty: 3,
      body: [
        "Podstata kryptografie a Kerckhoffsův princip: šifrování (`encryption`) převádí čitelný otevřený text (`plaintext`) matematickým algoritmem a klíčem na nečitelný šifrový text (`ciphertext`), zpětný postup je dešifrování; podle moderního Kerckhoffsova principu nesmí bezpečnost spoléhat na utajení algoritmu (historická Caesarova šifra či Enigma byly zlomeny), ale výhradně na tajnost klíče.",
        "Symetrické šifrování: využívá jediný sdílený tajný klíč pro šifrování i dešifrování; je mimořádně rychlé a procesory pro něj mají přímo hardwarové instrukce (`AES-NI`), typickými zástupci jsou standard `AES` s délkou klíče `128`, `192` či `256 bitů` a proudová šifra `ChaCha20` (zastaralé `DES` a `3DES` jsou dnes nebezpečné). Nevýhodou je problém bezpečné výměny tajného klíče na dálku.",
        "Asymetrické šifrování a certifikáty PKI: pracuje s matematicky svázanou dvojicí – `veřejným klíčem` (volně šířeným k zašifrování zprávy pro příjemce nebo ověření jeho podpisu) a `soukromým klíčem` (přísně tajným k dešifrování nebo vytvoření podpisu); založeno na jednocestných problémech (`RSA` s klíčem min. `2048–4096 bitů` nebo úsporné eliptické křivky `ECC` např. `Ed25519`), přičemž pravost veřejného klíče webu potvrzuje digitální certifikát `X.509` vydaný důvěryhodnou certifikační autoritou `CA`.",
        "Hybridní šifrování a digitální podpis: protože je asymetrické šifrování řádově tisíckrát pomalejší, kombinují praktické protokoly (`TLS/HTTPS`, `SSH`, `PGP`) oba přístupy – asymetricky si strany dohodnou či předají jednorázový relací symetrický klíč (např. protokol Diffie-Hellman) a samotný tok dat už šifruje bleskový `AES` či `ChaCha20`; elektronický podpis pak podepisuje otisk zprávy soukromým klíčem pro záruku původu a nepopiratelnosti.",
        "Kryptografické hašovací funkce: převádějí libovolně velká data jednosměrně na otisk pevné délky (např. 256 bitů u `SHA-256` či `SHA-3`; starší `MD5` a `SHA-1` jsou již prolomeny pro kolize) – NEJDE o šifrování, neboť z otisku nelze získat původní data zpět, nýbrž o nástroj kontroly integrity souborů a podpisů.",
        "Tři stavy ochrany dat a nasazení: rozlišujeme šifrování uložených dat v klidu (`at rest` – `BitLocker` s čipem `TPM 2.0`, `LUKS`/`dm-crypt` v Linuxu, `FileVault` v macOS, `VeraCrypt`, archivy `7-Zip` s `AES-256`), šifrování při přenosu (`in transit` – `HTTPS`, `SSH`, `Wi-Fi WPA3`, `VPN WireGuard`/`OpenVPN`) a koncové `end-to-end` šifrování (`E2EE` v `Signalu`, kdy obsah nepřečte ani provozovatel serveru).",
        "Rizika a postkvantová budoucnost: ztráta hesla či obnovovacího klíče vede k nevratné ztrátě šifrovaných dat (nutná bezpečná záloha 48místného klíče BitLockeru); celodiskové šifrování chrání vypnutý disk při krádeži, nikoli proti malwaru za běhu přihlášeného OS; vzhledem k rozvoji kvantových počítačů ohrožujících `RSA` a `ECC` se již nasazují nové postkvantové standardy (`ML-KEM` a `ML-DSA`)."
      ],
      priklady: [
        "Ochrana notebooku přes BitLocker: na notebooku se zapnutým `BitLockerem` a čipem `TPM` zloděj po vytažení SSD neotevře žádný soubor; stav ochrany a obnovovací klíč zjistí správce ve Windows příkazem `manage-bde -protectors -get C:`.",
        "Šifrovaný archiv s ukrytím jmen souborů: příkaz `7z a -pTajneHeslo -mhe=on zaloha.7z dokumenty/` zabalí složku algoritmem `AES-256` a volba `-mhe=on` zašifruje i samotný seznam názvů souborů.",
        "Šifrování flash disku v Linuxu a ověření integrity: vytvoření šifrovaného svazku zajistí `cryptsetup luksFormat /dev/sdb1`; kontrolní součet staženého instalačního ISO obrazu ověříte příkazem `sha256sum ubuntu.iso` (ve Windows `certutil -hashfile ubuntu.iso SHA256`).",
        "Navázání HTTPS spojení (TLS 1.3): prohlížeč ověří certifikát `X.509` banky přes důvěryhodnou `CA`, metodou `ECDHE` si bezpečně dohodne relací klíč a veškerou další komunikaci šifruje symetricky přes `AES-256-GCM`."
      ]
    },
    {
      nadpis: "Závěr",
      minuty: 1,
      body: [
        "Čtyři pilíře komplexní ochrany: zálohování zaručuje dostupnost dat po havárii či chybě, antivir brání proniknutí škodlivého kódu, silná hesla s `2FA` zamykají přístup k účtům a šifrování chrání důvěrnost při odcizení či odposlechu.",
        "Vzájemná nezastupitelnost: žádná z těchto technologií nevyřeší problém sama – šifrování neochrání před smazáním souboru, nezašifrovaná záloha v cloudu ohrozí soukromí a sebelepší antivir nezastaví útočníka s uniklým heslem `123456`.",
        "Doporučení pro každodenní praxi: zálohovat automaticky podle pravidla `3-2-1-1-0` s pravidelnou zkouškou obnovy, aktualizovat systém a aplikace, používat jediný spolehlivý antivir s firewallem, unikátní hesla (15+ znaků) ve správci hesel s `FIDO2`/`TOTP` a šifrovat veškeré přenosné počítače a flash disky.",
        "Rozhodující role člověka: nejslabším článkem bezpečnosti zůstává lidský faktor a nepozornost při phishingu či sociálním inženýrství – technická opatření musí vždy doprovázet ostražitost a vzdělávání uživatelů.",
        "Cíl dobré přípravy: správně nastavená ochrana dokáže proměnit potenciální datovou katastrofu v rutinní technickou obnovu bez ztráty důvěrných informací."
      ],
      priklady: []
    }
  ],
  doplnujici: [
    "Porovnejte úplnou, rozdílovou a přírůstkovou zálohu podle nároků na čas zálohování, spotřebu místa na disku a postup obnovy po několika dnech.",
    "Vysvětlete, proč diskové pole `RAID` ani synchronizace typu `OneDrive` nejsou plnohodnotnou zálohou, a rozepište význam každého čísla moderního pravidla `3-2-1-1-0`.",
    "Jakými metodami odhaluje moderní antivirová ochrana úplně nový neznámý malware a k čemu slouží testovací řetězec `EICAR`?",
    "Co přinášejí aktuální doporučení `NIST SP 800-63B-4` pro délku a složitost hesel, proč se zakazuje jejich pravidelná změna a jak funguje hašování se solí (`Argon2id`)?",
    "Vysvětlete rozdíl mezi symetrickým šifrováním (`AES`), asymetrickým šifrováním (`RSA`/`ECC`) a hašováním (`SHA-256`) a popište, jak spolupracují při připojení přes `HTTPS`.",
    "Proč samotný zapnutý `BitLocker` neuchrání uživatelská data před ransomwarem na běžícím počítači a jaká ochrana proti tomu spolehlivě funguje?"
  ]
});
