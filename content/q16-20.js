window.QUESTIONS = window.QUESTIONS || [];

/* ===================== 16. Windows 11 ===================== */
window.QUESTIONS.push({
  id: 16,
  skupina: "Windows",
  nazev: "Windows 11. Nástroje OS, místní zásady zabezpečení, optimalizace jednotek a další.",
  bloky: [
    {
      nadpis: "Úvod – co je Windows 11",
      minuty: 1,
      body: [
        "Windows 11 je desktopový operační systém společnosti Microsoft, vydaný 5. října 2021 jako nástupce Windows 10; je to proprietární (uzavřený) systém s jádrem Windows NT a souborovým systémem NTFS.",
        "Hlavní novinky oproti Windows 10: nové centrované Start menu a hlavní panel, zaoblený design (Fluent), Snap layouts (rozložení oken), widgety, virtuální plochy, integrace Copilota a Teams, přepracované Nastavení.",
        "Microsoft ukončil podporu Windows 10 dne 14. října 2025, proto je Windows 11 současná hlavní verze pro osobní počítače; nové funkce chodí formou ročních aktualizací (např. 24H2, 25H2, v roce 2026 verze 26H2) a měsíčních kumulativních aktualizací.",
        "V přednášce projdu: edice a požadavky, systémové nástroje, místní zásady zabezpečení, optimalizaci jednotek a další důležité funkce (zabezpečení, zálohování, údržba)."
      ],
      priklady: ["Zjištění verze: klávesy Win + R → winver (zobrazí edici, verzi a sestavení OS)."]
    },
    {
      nadpis: "Edice a systémové požadavky",
      minuty: 2,
      body: [
        "Edice: Home (domácnosti), Pro (firmy a pokročilí uživatelé – BitLocker, Hyper-V, vzdálená plocha jako host, připojení do domény, Editor místních zásad), Enterprise a Education (velké organizace, školy) a Pro for Workstations.",
        "Minimální požadavky: 64bitový procesor 1 GHz s alespoň 2 jádry (kompatibilní z listiny Microsoftu), 4 GB RAM, 64 GB úložiště, UEFI se Secure Boot, čip TPM 2.0, grafika s DirectX 12 / WDDM 2.x, displej nad 9 palců s HD rozlišením.",
        "TPM 2.0 (Trusted Platform Module) je čip pro bezpečné uložení klíčů a měření integrity startu; spolu se Secure Boot brání spuštění podvržených zavaděčů a je základem pro BitLocker, Windows Hello a virtualizační zabezpečení (VBS).",
        "Windows 11 existuje jen jako 64bitový (x64 a ARM64); 32bitová verze už není. Aplikace pro 32 bitů ale běží přes vrstvu WOW64 a na ARM funguje emulace x86/x64.",
        "Instalace: z USB média vytvořeného Media Creation Tool (nebo z ISO), dnes se vyžaduje účet Microsoft a internet u Home edice; aktualizace z Windows 10 probíhá přes Windows Update."
      ],
      priklady: ["Kontrola TPM: Win + R → tpm.msc; kontrola Secure Boot a UEFI: msinfo32 (položky „Režim BIOSu“ a „Stav zabezpečeného spuštění“)."]
    },
    {
      nadpis: "Nástroje operačního systému",
      minuty: 3,
      body: [
        "Nastavení (Win + I) je moderní náhrada Ovládacích panelů – systém, zařízení, síť, účty, aplikace, soukromí, Windows Update; Ovládací panely stále existují pro některé starší funkce.",
        "Správce úloh (Ctrl + Shift + Esc): karty Procesy, Výkon (CPU, paměť, disk, síť, GPU), Historie aplikací, Po spuštění (správa automaticky spouštěných programů), Uživatelé, Podrobnosti a Služby; slouží k ukončení zamrzlé aplikace a diagnostice zátěže.",
        "Správa počítače (compmgmt.msc) sdružuje: Plánovač úloh, Prohlížeč událostí, Sdílené složky, Místní uživatelé a skupiny (není v edici Home), Monitor výkonu, Správce zařízení, Správa disků a Služby.",
        "Správce zařízení (devmgmt.msc) – ovladače hardwaru, jejich aktualizace, vrácení ovladače, zakázání zařízení; Správa disků (diskmgmt.msc) – oddíly, přiřazení písmen, formátování, rozšiřování svazků, MBR/GPT; Služby (services.msc) – spuštění, zastavení a typ spouštění služeb.",
        "Prohlížeč událostí (eventvwr.msc) – protokoly Aplikace, Zabezpečení, Systém; Editor registru (regedit) – hierarchická databáze nastavení (HKLM, HKCU…); Konfigurace systému (msconfig) – diagnostický start; Informace o systému (msinfo32); Monitor prostředků (resmon).",
        "Příkazový řádek (cmd), Windows PowerShell a Windows Terminal; diagnostické příkazy: sfc /scannow (oprava systémových souborů), DISM /Online /Cleanup-Image /RestoreHealth, chkdsk (kontrola disku), ipconfig, ping, tasklist, taskkill, netstat."
      ],
      priklady: [
        "sfc /scannow – spuštěné jako správce zkontroluje a opraví poškozené systémové soubory; po něm často DISM /Online /Cleanup-Image /RestoreHealth.",
        "Win + R → services.msc → služba „Windows Update“ → Vlastnosti → Typ spouštění: Automaticky / Zakázáno."
      ]
    },
    {
      nadpis: "Místní zásady zabezpečení",
      minuty: 3,
      body: [
        "Místní zásady zabezpečení (secpol.msc) jsou součástí Editoru místních zásad skupiny (gpedit.msc) a umožňují centrálně nastavit bezpečnostní chování jednoho počítače; jsou dostupné v edicích Pro, Enterprise a Education, v Home chybí.",
        "Zásady účtů → Zásady hesel: vynutit historii hesel, maximální a minimální stáří hesla, minimální délka hesla, požadavek složitosti hesla (velká, malá, číslice, symboly) a ukládání hesel s reverzibilním šifrováním (nedoporučuje se).",
        "Zásady účtů → Zásady uzamčení účtu: prahová hodnota uzamčení (např. po 5 chybných pokusech), doba uzamčení a doba obnovení čítače – chrání před hádáním hesel (brute force).",
        "Místní zásady: Zásady auditu (sledování úspěšných a neúspěšných přihlášení, přístupu k objektům, změn zásad – záznamy se ukládají do protokolu Zabezpečení), Přiřazení uživatelských práv (kdo se smí přihlásit lokálně, vypnout systém, zálohovat soubory) a Možnosti zabezpečení (např. přejmenování účtu Správce, zákaz zobrazení posledního uživatele, chování UAC).",
        "Další větve: Windows Defender Firewall s pokročilým zabezpečením (pravidla příchozích a odchozích spojení), Zásady správce seznamu sítí, Zásady veřejných klíčů (šifrování souborů EFS, BitLocker), Zásady omezení softwaru a AppLocker (povolení jen určitých aplikací), Zásady zabezpečení IP (IPsec).",
        "V doméně Active Directory se podobná nastavení distribuují jako objekty zásad skupiny (GPO) z řadiče domény; místní zásady jsou nejnižší úroveň, doménové je přepisují. Příkaz gpupdate /force vynutí použití, gpresult /r ukáže výsledné zásady."
      ],
      priklady: [
        "Nastavení politiky hesel: secpol.msc → Zásady účtů → Zásady hesel → „Minimální délka hesla“ = 12 znaků, „Heslo musí splňovat požadavky na složitost“ = Povoleno.",
        "Uzamčení po neúspěšných pokusech: Zásady uzamčení účtu → Prahová hodnota = 5, Doba uzamčení účtu = 15 minut."
      ]
    },
    {
      nadpis: "Optimalizace jednotek a správa úložiště",
      minuty: 2.5,
      body: [
        "Nástroj Optimalizovat jednotky (dfrgui, dříve Defragmentace disku) analyzuje stav jednotek a spouští optimalizaci; ve Windows 11 běží automaticky podle plánu (obvykle týdně), kdy je počítač nečinný.",
        "U pevných disků (HDD) znamená optimalizace defragmentaci: soubory jsou rozdělené do nesouvislých částí (fragmentů), čtecí hlava skáče a zpomaluje čtení; defragmentace je znovu uspořádá do souvislých bloků.",
        "U SSD se defragmentace nedělá (zbytečně by opotřebovávala paměťové buňky); místo ní se provádí příkaz TRIM (Retrim), kterým systém řekne SSD, které bloky jsou již nepoužívané, takže je může řadič vymazat a udržet rychlost zápisu.",
        "Související nástroje: Čištění disku (cleanmgr) a Řízení úložiště (Storage Sense) mazají dočasné soubory a obsah koše; Nastavení → Systém → Úložiště ukazuje obsazení; chkdsk /f kontroluje chyby souborového systému; Správa disků mění oddíly (GPT vs MBR; NTFS, exFAT, FAT32, ReFS).",
        "Další optimalizace výkonu: omezit programy po spuštění, ponechat dostatek volného místa (alespoň 10–15 % u SSD), aktualizovat ovladače, zkontrolovat stav disku (S.M.A.R.T.), upravit plán napájení a vypnout vizuální efekty u slabších počítačů."
      ],
      priklady: [
        "Příkazy v příkazovém řádku jako správce: defrag C: /A (jen analýza), defrag C: /O (optimalizace podle typu disku), defrag C: /L (retrim SSD).",
        "Win + R → dfrgui → sloupec „Typ média“ (Jednotka SSD / Pevný disk) a „Aktuální stav“, tlačítko „Změnit nastavení“ pro plán."
      ]
    },
    {
      nadpis: "Další funkce – zabezpečení, zálohování a údržba",
      minuty: 2.5,
      body: [
        "Zabezpečení Windows (Microsoft Defender Antivirus) – ochrana před viry a hrozbami v reálném čase, SmartScreen (filtr škodlivých webů a souborů), kontrolovaný přístup ke složkám (ochrana před ransomwarem), brána firewall; Řízení uživatelských účtů (UAC) vyžaduje potvrzení u změn na úrovni správce.",
        "BitLocker (edice Pro a vyšší; „šifrování zařízení“ i v Home na vhodném hardwaru) šifruje celý disk pomocí AES a klíče v TPM; Windows Hello umožňuje přihlášení PINem, otiskem prstu nebo rozpoznáním obličeje – PIN je vázaný na konkrétní zařízení.",
        "Windows Update dodává bezpečnostní a funkční aktualizace; Zálohování a obnovení: Historie souborů, záloha do OneDrive, Body obnovení systému, nástroj Obnovit tento počítač (reset se zachováním nebo odstraněním souborů) a prostředí WinRE.",
        "Správa uživatelů: místní účet a účet Microsoft, standardní vs. správce, rodinná bezpečnost; sdílení souborů, síťové jednotky, vzdálená plocha (RDP) a Hyper-V (virtualizace), Subsystém Windows pro Linux (WSL2), Windows Sandbox.",
        "Údržba v praxi: pravidelné aktualizace, kontrola ovladačů, zálohování (pravidlo 3-2-1: tři kopie, dva typy médií, jedna mimo domov), sledování výkonu a kontrola protokolů událostí při problémech."
      ],
      priklady: [
        "manage-bde -status zobrazí stav šifrování BitLockeru; wf.msc otevře pokročilou bránu firewall; rstrui spustí Obnovení systému.",
        "Nouzový postup při nespuštění systému: tři neúspěšné starty → Prostředí pro obnovení (WinRE) → Řešení potíží → Spouštěcí opravy / Obnovení systému / Příkazový řádek."
      ]
    },
    {
      nadpis: "Závěr",
      minuty: 1,
      body: [
        "Windows 11 je moderní, bezpečnější systém s důrazem na hardwarovou ochranu (TPM 2.0, Secure Boot, virtualizační zabezpečení) a pravidelné aktualizace.",
        "Správce má k dispozici sadu nástrojů (Správce zařízení, Správa disků, Služby, Prohlížeč událostí, registr) a v edici Pro i místní zásady zabezpečení, kterými vynutí politiku hesel, uzamčení a audit.",
        "Pravidelná údržba (aktualizace, optimalizace jednotek podle typu disku, zálohování, antivir) udržuje systém rychlý a spolehlivý – to je klíčový závěr pro praxi."
      ],
      priklady: []
    }
  ],
  doplnujici: [
    "Jaký je rozdíl mezi defragmentací HDD a optimalizací SSD? Proč SSD nedefragmentujeme?",
    "K čemu slouží TPM 2.0 a proč ho Windows 11 vyžaduje?",
    "Jak nastavíte, aby se účet uzamkl po třech neúspěšných pokusech o přihlášení?",
    "Čím se liší edice Home a Pro (BitLocker, gpedit/secpol, doména, Hyper-V)?",
    "Co dělá příkaz sfc /scannow a kdy použijete DISM?"
  ]
});

/* ===================== 17. Linux – charakteristika, historie, distribuce, instalace ===================== */
window.QUESTIONS.push({
  id: 17,
  skupina: "Linux",
  nazev: "Linux. Charakteristika, historie, distribuce, instalace, uživatelské prostředí, režim příkazového řádku.",
  bloky: [
    {
      nadpis: "Úvod",
      minuty: 1,
      body: [
        "Linux je svobodný (open source) operační systém unixového typu; přesně vzato je Linux jen jádro (kernel), kompletní systém tvoří jádro + nástroje GNU + správce balíčků + grafické prostředí = distribuce.",
        "Používá se všude: servery a cloud, superpočítače (všech 500 nejvýkonnějších v žebříčku TOP500), vestavěná zařízení, routery, chytré televize, Android (má jádro Linux), vývojářské stanice i desktopy.",
        "Povím o charakteristice, historii, distribucích, instalaci, uživatelském prostředí a práci v příkazovém řádku."
      ],
      priklady: ["uname -a vypíše název jádra, verzi, hostitele a architekturu; cat /etc/os-release ukáže distribuci a její verzi."]
    },
    {
      nadpis: "Charakteristika systému",
      minuty: 2,
      body: [
        "Jádro Linux je monolitické s modulární architekturou (moduly lze za běhu zavádět a odebírat), víceúlohové a víceuživatelské, podporuje mnoho architektur (x86-64, ARM, RISC-V…).",
        "Licence: jádro je pod GNU GPL v2 – software lze svobodně spouštět, studovat, upravovat a šířit, ale odvozená díla musí zůstat pod stejnou licencí (copyleft). Zdarma neznamená bez podpory – firmy jako Red Hat, Canonical a SUSE prodávají podporu.",
        "Filozofie Unixu: „vše je soubor“ (zařízení, procesy i sokety mají reprezentaci v souborovém systému), malé nástroje dělající jednu věc dobře, které se kombinují rourami (pipes), a konfigurace v textových souborech.",
        "Silné stránky: stabilita a výkon, vysoká bezpečnost (oprávnění, oddělení uživatelů, rychlé záplaty, menší výskyt malwaru na desktopu), flexibilita, nízké nároky, zdarma, velká komunita. Slabší stránky: menší podpora komerčního software a her (zlepšuje se díky Steam/Proton), různorodost distribucí, náročnější učení.",
        "Typická struktura: hardware → jádro (správa procesů, paměti, ovladačů, souborových systémů, sítě) → knihovny (glibc) → shell a nástroje → grafický server a prostředí → aplikace."
      ],
      priklady: ["Rozdělení: Linux = jádro; GNU/Linux = jádro + nástroje GNU; Ubuntu = distribuce, tj. jádro + software + instalátor + správce balíčků."]
    },
    {
      nadpis: "Historie",
      minuty: 2.5,
      body: [
        "Kořeny: Unix vznikl v roce 1969 v Bell Labs (Ken Thompson, Dennis Ritchie); v 80. letech byl komerční a drahý. Richard Stallman v roce 1983 založil projekt GNU (vytvořit svobodný Unix), v roce 1985 Free Software Foundation a vytvořil licenci GPL; GNU mělo kompilátor GCC, shell Bash a nástroje, ale chybělo jádro.",
        "V roce 1987 vytvořil Andrew Tanenbaum výukový systém Minix. Finský student Linus Torvalds z Helsinské univerzity oznámil 25. srpna 1991 v diskusní skupině, že píše „jen pro zábavu“ svobodný systém pro 386; první verze 0.01 vyšla v září 1991, verze 0.02 v říjnu.",
        "Jádro Linux přijalo licenci GPL v roce 1992; verze 1.0 vyšla v březnu 1994; maskotem je tučňák Tux. Vývoj řídí Torvalds a stovky firem a tisíce vývojářů; v roce 2005 vytvořil Torvalds také verzovací systém Git.",
        "Mezníky: 1993 Debian a Slackware, 1995 Red Hat, 1996 KDE, 1997 GNOME, 2002 Arch, 2003 Fedora, 2004 Ubuntu (Mark Shuttleworth, Canonical), 2007 Android (jádro Linux) a GPLv3, 2008 Android na telefonech, 2017 všechny superpočítače TOP500 s Linuxem.",
        "Dnes pokračuje vývoj ve verzích 6.x; nové verze jádra vycházejí přibližně každé 2–3 měsíce, vedle toho existují dlouhodobě podporované (LTS) větve, které používají distribuce."
      ],
      priklady: ["Původní oznámení Torvaldse: „Hello everybody out there using minix – I'm doing a (free) operating system (just a hobby, won't be big and professional like gnu)…“ (25. 8. 1991)."]
    },
    {
      nadpis: "Distribuce",
      minuty: 2.5,
      body: [
        "Distribuce je ucelený systém: jádro Linux + systémové nástroje (GNU) + správce balíčků a repozitáře + instalátor + výchozí grafické prostředí a aplikace. Rozdíly jsou ve správě balíčků, vydávacím cyklu, cílové skupině a výchozím nastavení.",
        "Rodina Debian: Debian (1993, Ian Murdock, stabilní a komunitní, balíčky .deb, apt); Ubuntu (Canonical, vychází každých 6 měsíců, LTS verze každé 2 roky s podporou 5 let – 22.04, 24.04, 26.04), Linux Mint (přívětivý pro začátečníky), Raspberry Pi OS.",
        "Rodina Red Hat: RHEL (komerční firemní), Fedora (nový software, vydání zhruba po půl roce, sponzoruje Red Hat), AlmaLinux a Rocky Linux (bezplatné náhrady RHEL po CentOS), balíčky .rpm, nástroj dnf.",
        "Další: Arch Linux (rolling release, pacman, vlastní sestavení pro pokročilé; odvozené Manjaro, EndeavourOS), openSUSE a SUSE Linux Enterprise (zypper, YaST), Alpine (minimální, kontejnery), Gentoo (kompilace ze zdrojových kódů), Kali Linux (penetrační testování), Tails (anonymita).",
        "Výběr: desktop pro začátečníky – Ubuntu, Mint, Fedora; server – Debian, Ubuntu Server, RHEL/Rocky; starší HW – Xubuntu, Lubuntu, antiX; stabilita vs. novost (Debian Stable vs. rolling Arch). Distribuce můžeme sledovat na webu DistroWatch."
      ],
      priklady: [
        "Stejný software, různé nástroje: sudo apt install nginx (Debian/Ubuntu), sudo dnf install nginx (Fedora), sudo pacman -S nginx (Arch).",
        "Typy vydání: pevný cyklus (Ubuntu, Fedora), LTS (dlouhá podpora), rolling release (Arch, Tumbleweed – průběžné aktualizace bez nových verzí)."
      ]
    },
    {
      nadpis: "Instalace",
      minuty: 2.5,
      body: [
        "Příprava: stáhnout ISO obraz z oficiálního webu, ověřit kontrolní součet (sha256sum), vytvořit zaváděcí USB (Rufus, balenaEtcher, příkaz dd) a v UEFI/BIOS nastavit zavádění z USB; u Secure Boot většina hlavních distribucí funguje (podepsaný shim).",
        "Většina distribucí nabízí Live režim – vyzkoušení systému z USB bez instalace – a pak grafický instalátor (Ubuntu instalátor, Anaconda ve Fedoře, Calamares, Debian Installer): volba jazyka, klávesnice, časové zóny, aktualizací, vytvoření uživatele a hesla.",
        "Rozdělení disku: automatické (celý disk) nebo ruční – oddíly / (kořen), /home (data uživatelů), swap (odkládací prostor nebo soubor), EFI System Partition (FAT32, cca 512 MB, při UEFI) a /boot; souborový systém ext4 (výchozí), také btrfs, xfs; možnost šifrování disku (LUKS) a LVM.",
        "Dual boot: instalace vedle Windows – nejprve zmenšit oddíl Windows (a vypnout rychlé spuštění a BitLocker), zavaděč GRUB pak nabídne výběr systému; alternativy: virtuální stroj (VirtualBox, VMware, KVM) nebo WSL2 ve Windows 11, případně spuštění z USB.",
        "Po instalaci: aktualizace systému (apt update && apt upgrade), instalace ovladačů a kodeků, nastavení zálohování a firewallu, pravidelné aktualizace. Serverová instalace je často jen textová, bez grafiky, a vzdáleně se spravuje přes SSH."
      ],
      priklady: [
        "Ověření obrazu: sha256sum ubuntu-24.04-desktop-amd64.iso a porovnání s hodnotou z webu.",
        "Zápis na USB (pozor na správné zařízení!): sudo dd if=distro.iso of=/dev/sdX bs=4M status=progress; zařízení najdeme příkazem lsblk."
      ]
    },
    {
      nadpis: "Uživatelské prostředí",
      minuty: 2,
      body: [
        "Grafický zásobník má vrstvy: grafický server (X11 nebo modernější Wayland, který je dnes výchozí u GNOME a KDE) → správce oken (kompozitor) → desktopové prostředí (panely, nabídky, správce souborů, nastavení, aplikace).",
        "GNOME (výchozí v Ubuntu, Fedoře a Debianu; minimalistické, přehled činností), KDE Plasma (velmi přizpůsobitelné, podobné Windows), Xfce (lehké), Cinnamon (Linux Mint, klasické), MATE, LXQt (velmi lehké pro starší počítače); tzv. spiny a flavoury jako Kubuntu či Xubuntu mají stejné jádro, ale jiné prostředí.",
        "Přihlašování řeší správce displeje (GDM, SDDM, LightDM). Součástí prostředí je správce souborů (Nautilus/Soubory, Dolphin), centrum softwaru, nastavení sítě, zvuku, displejů, účtů a terminálový emulátor.",
        "Prostředí lze měnit (instalací jiného a výběrem při přihlášení), přizpůsobit motivy, ikony a rozšíření; kancelářský balík LibreOffice, prohlížeče Firefox/Chromium, GIMP, Inkscape, VLC; hry ze Steamu (Proton)."
      ],
      priklady: [
        "Přepnutí na textovou konzoli: Ctrl + Alt + F3 (návrat Ctrl + Alt + F1 nebo F2); echo $XDG_SESSION_TYPE ukáže, zda běží Wayland nebo X11.",
        "Instalace jiného prostředí: sudo apt install xfce4 → při přihlášení vybrat relaci Xfce."
      ]
    },
    {
      nadpis: "Režim příkazového řádku",
      minuty: 2,
      body: [
        "Příkazový řádek (CLI) je rychlý, skriptovatelný a nezbytný pro správu serverů; otevírá se v terminálu (Ctrl + Alt + T) nebo na textové konzoli. Příkazy interpretuje shell – nejčastěji Bash, dále Zsh, Fish; prompt vypadá jako uzivatel@pc:~$ (znak $ = běžný uživatel, # = root).",
        "Příkaz má tvar příkaz [volby] [argumenty]; volby krátké (-l) i dlouhé (--help). Nápověda: man příkaz (manuálová stránka), příkaz --help, info; systém rozlišuje velikost písmen.",
        "Základní příkazy: pwd (kde jsem), ls (výpis), cd (změna adresáře), cat/less (zobrazení souboru), echo, clear, date, whoami, history, sudo (provedení příkazu s právy správce), exit.",
        "Užitečné prvky: doplňování klávesou Tab, historie příkazů šipkou nahoru a Ctrl + R, zástupné znaky (*, ?), přesměrování (>, >>, <, 2>), roury (|) pro propojení příkazů, Ctrl + C ukončí příkaz, proměnné prostředí ($PATH, $HOME) a shellové skripty (.sh) s řídícími strukturami.",
        "Kombinace nástrojů dává velkou sílu: filtrování výstupu příkazem grep, třídění sort, počítání wc, vyhledávání find; automatizace pomocí skriptů a plánovače cron."
      ],
      priklady: [
        "ls -la /etc | grep conf > seznam.txt – vypíše podrobný obsah /etc, vybere řádky s „conf“ a uloží je do souboru.",
        "sudo apt update && sudo apt upgrade -y – obnoví seznam balíčků a nainstaluje aktualizace (operátor && spustí druhý příkaz jen po úspěchu prvního)."
      ]
    },
    {
      nadpis: "Závěr",
      minuty: 0.5,
      body: [
        "Linux je svobodný, stabilní a bezpečný systém, jehož kořeny sahají k Unixu, GNU a Linusi Torvaldsovi (1991); na jádře staví stovky distribucí s různými cíli.",
        "Instalace je dnes snadná (live USB, grafický instalátor, dual boot nebo virtualizace) a práci usnadňují moderní desktopová prostředí.",
        "Pro správce a vývojáře však zůstává příkazový řádek hlavním a nejrychlejším nástrojem díky rourám, přesměrování a skriptování."
      ],
      priklady: []
    }
  ],
  doplnujici: [
    "Jaký je rozdíl mezi Linuxem, GNU/Linuxem a distribucí?",
    "Čím se liší Debian, Fedora a Arch (správce balíčků, vydávací cyklus)? Co je rolling release a LTS?",
    "Jaké oddíly vytvoříte při ruční instalaci a k čemu slouží swap a EFI oddíl?",
    "Co je GPL a proč je Linux „zdarma“, ale přesto komerčně úspěšný?",
    "Jaký je rozdíl mezi X11 a Waylandem a mezi shellem a terminálem?"
  ]
});

/* ===================== 18. Linux – správa souborů, software, nastavení ===================== */
window.QUESTIONS.push({
  id: 18,
  skupina: "Linux",
  nazev: "Linux. Správa souborů, instalace a odstranění softwaru, uživatelská a systémová nastavení.",
  bloky: [
    {
      nadpis: "Úvod",
      minuty: 1,
      body: [
        "Správa systému v Linuxu stojí na třech pilířích: práce se soubory a oprávněními, správa softwaru přes balíčky a správa uživatelů a systému pomocí konfiguračních souborů a služeb.",
        "Většinu úloh lze provést jak graficky, tak příkazy; příkazy jsou rychlejší, skriptovatelné a fungují i na serverech bez grafiky přes SSH.",
        "Postupy si ukážeme především na Debianu a Ubuntu (apt) se srovnáním pro Fedoru (dnf) a Arch Linux (pacman)."
      ],
      priklady: []
    },
    {
      nadpis: "Souborový systém a struktura adresářů",
      minuty: 2.5,
      body: [
        "Linux má jeden strom adresářů s kořenem / (žádná písmena jednotek C:, D:); další disky a USB se připojují (mount) do stromu. Rozlišuje se velikost písmen (Soubor.txt ≠ soubor.txt), oddělovač je lomítko, skryté soubory začínají tečkou.",
        "Standard FHS: /bin a /sbin (základní příkazy), /etc (konfigurace), /home (domovské adresáře uživatelů), /root (domov správce), /var (proměnná data, logy – /var/log), /tmp (dočasné), /usr (programy a knihovny), /opt (volitelný software), /dev (zařízení), /proc a /sys (informace o jádře a procesech), /mnt a /media (připojená média), /boot (jádro a zavaděč).",
        "Cesty jsou absolutní (/home/jan/dokumenty) nebo relativní (../dokumenty; . je aktuální adresář, .. nadřazený, ~ domovský adresář).",
        "Souborové systémy: ext4 (výchozí), xfs, btrfs (snapshoty), FAT32/exFAT (výměnná média), NTFS (přes ntfs-3g/ jádro) a síťové NFS, SMB. Připojení: mount, odpojení umount, trvalé připojení v /etc/fstab (nejlépe přes UUID zjištěné příkazem blkid).",
        "Typy souborů: běžné, adresáře, symbolické odkazy, zařízení (blokové, znakové), roury a sockety; první znak ve výpisu ls -l (-, d, l, b, c) určuje typ."
      ],
      priklady: [
        "lsblk, df -h (volné místo), du -sh ~/Stažené (velikost adresáře).",
        "sudo mount /dev/sdb1 /mnt; sudo umount /mnt; v /etc/fstab: UUID=… /data ext4 defaults 0 2."
      ]
    },
    {
      nadpis: "Práce se soubory a oprávnění",
      minuty: 3,
      body: [
        "Navigace a výpis: pwd, cd, ls (-l podrobně, -a skryté, -h čitelné velikosti); vytváření: mkdir -p (včetně nadřazených), touch (prázdný soubor), nano/vim (editace).",
        "Kopírování a přesun: cp (-r rekurzivně), mv (přesun i přejmenování), mazání rm (-r adresáře, -f bez ptaní) a rmdir; mazání nejde vrátit a nemá koš – pozor na rm -rf. Odkazy: ln (pevný) a ln -s (symbolický).",
        "Zobrazení obsahu a hledání: cat, less, head, tail (-f sleduje log), grep (hledání textu), find (hledání souborů podle jména, velikosti, času), locate; archivace a komprese: tar (-czf vytvoření, -xzf rozbalení), gzip, zip, unzip.",
        "Oprávnění: každý soubor má vlastníka (user), skupinu (group) a ostatní (others), pro každého práva r (čtení = 4), w (zápis = 2), x (spuštění = 1); ls -l ukazuje např. -rwxr-xr-- (vlastník rwx, skupina r-x, ostatní r--). Pro adresář x znamená vstup.",
        "Změna: chmod (číselně chmod 755 soubor nebo symbolicky chmod u+x soubor), chown uzivatel:skupina soubor (jen root), umask určuje výchozí práva nových souborů; speciální bity SUID, SGID a sticky bit (/tmp). Pro administraci slouží sudo.",
        "Rychlé tipy: soubory pro hromadné operace – zástupné znaky (*.txt), přesměrování a roury; správce souborů v grafice (Nautilus, Dolphin) dělá totéž myší."
      ],
      priklady: [
        "mkdir -p ~/projekt/data && cd ~/projekt && touch a.txt && cp a.txt b.txt && mv b.txt data/",
        "chmod 640 tajne.txt (vlastník rw-, skupina r--, ostatní nic); chmod +x skript.sh; sudo chown jan:skola soubor.txt.",
        "tar -czf zaloha.tar.gz ~/dokumenty a rozbalení tar -xzf zaloha.tar.gz; find /home -name '*.pdf' -size +10M."
      ]
    },
    {
      nadpis: "Instalace a odstranění softwaru",
      minuty: 3,
      body: [
        "Software se instaluje hlavně z repozitářů pomocí správce balíčků: ten řeší stahování, ověření podpisu (GPG), závislosti, instalaci, aktualizaci i odinstalaci; je to bezpečnější a pohodlnější než stahování .exe z internetu.",
        "Debian/Ubuntu (balíčky .deb): apt update (obnoví seznam), apt upgrade (aktualizace), apt install balicek, apt remove (odstraní program, ponechá konfiguraci), apt purge (včetně konfigurace), apt autoremove (nepotřebné závislosti), apt search a apt show; nízkoúrovňově dpkg -i soubor.deb a dpkg -l. Repozitáře jsou v /etc/apt/sources.list(.d), třetí strany přidávají PPA.",
        "Fedora/RHEL (.rpm): dnf install, dnf remove, dnf upgrade, dnf search, rpm -qa; Arch: pacman -S (instalace), -Syu (aktualizace celého systému), -Rns (odstranění); openSUSE: zypper install. Grafickou variantou je Centrum softwaru (GNOME Software, Discover, Synaptic).",
        "Univerzální formáty nezávislé na distribuci: Flatpak (Flathub), Snap (Canonical) a AppImage – aplikace běží v izolovaném prostředí s vlastními knihovnami; výhodou jsou novější verze, nevýhodou větší velikost.",
        "Kompilace ze zdrojových kódů: tar.gz → ./configure → make → sudo make install (dnes méně časté); skripty ze sítě spouštět s opatrností. Před instalací kontrolovat zdroj, podpis a oprávnění; aktualizace systému provádět pravidelně (bezpečnostní záplaty, případně unattended-upgrades).",
        "Odstranění: apt remove / purge, dnf remove, pacman -Rns, flatpak uninstall, snap remove; čištění cache apt clean a autoremove; sledování obsazeného místa přes du a df."
      ],
      priklady: [
        "sudo apt update && sudo apt install vlc htop; sudo apt purge vlc && sudo apt autoremove.",
        "sudo dnf install gimp; sudo dnf remove gimp; sudo pacman -S firefox.",
        "flatpak install flathub org.videolan.VLC; flatpak run org.videolan.VLC; sudo snap install code --classic."
      ]
    },
    {
      nadpis: "Uživatelská nastavení a správa uživatelů",
      minuty: 2.5,
      body: [
        "Uživatelé a skupiny jsou v souborech /etc/passwd (jméno, UID, GID, domovský adresář, shell), /etc/shadow (hesla uložená jako hash; čte jen root) a /etc/group; root má UID 0. Systémoví uživatelé (UID < 1000) slouží službám.",
        "Příkazy: adduser/useradd (vytvoření), usermod (změna, např. usermod -aG sudo jan přidá do skupiny), userdel (smazání), passwd (změna hesla), groupadd, id, groups, whoami, su (přepnutí uživatele) a sudo (provedení jednoho příkazu jako správce dle /etc/sudoers, upravuje se příkazem visudo).",
        "Uživatelská nastavení se ukládají v domovském adresáři jako skryté soubory a složky (tzv. dotfiles: ~/.bashrc, ~/.profile, ~/.config/…); lze je snadno zálohovat a přenést. Grafická nastavení (jazyk, vzhled, klávesnice, zvuk, spořič) se mění v aplikaci Nastavení.",
        "Princip nejmenších oprávnění: běžná práce pod standardním účtem, root jen při nutnosti (sudo), silná hesla, případně zámek účtu (passwd -l) a politika hesel přes PAM."
      ],
      priklady: [
        "sudo adduser petr → sudo usermod -aG sudo petr → id petr; sudo passwd -l petr (zamknutí účtu).",
        "echo 'alias ll=\"ls -la\"' >> ~/.bashrc && source ~/.bashrc – vlastní zkratka příkazu."
      ]
    },
    {
      nadpis: "Systémová nastavení, služby a procesy",
      minuty: 2,
      body: [
        "Systémová konfigurace je v textových souborech v /etc (např. /etc/hostname, /etc/fstab, /etc/hosts, /etc/ssh/sshd_config); mění je správce (sudo nano …). Nastavení lze dělat i nástroji hostnamectl (název počítače), timedatectl (čas a časová zóna), localectl (jazyk, klávesnice).",
        "Většina moderních distribucí používá systemd; služby (démony) se spravují příkazem systemctl: start, stop, restart, enable (spouštět při startu), disable, status; logy zobrazuje journalctl, klasické textové záznamy jsou v /var/log (syslog, auth.log).",
        "Procesy: ps aux, top/htop (sledování zátěže), kill PID a killall jméno (ukončení procesu), příkaz & a jobs (běh na pozadí); plánování úloh pomocí cron (crontab -e) nebo systemd timerů; vypnutí a restart: shutdown, reboot, poweroff.",
        "Aktualizace jádra a systému, zálohování (rsync, tar, Timeshift), kontrola místa (df, du) a monitorování (free -h, uptime) patří k běžné údržbě."
      ],
      priklady: [
        "sudo systemctl enable --now ssh; systemctl status ssh; journalctl -u ssh -n 20.",
        "crontab -e a řádek 0 2 * * * rsync -a ~/dokumenty /mnt/zaloha/ – záloha každý den ve 2:00."
      ]
    },
    {
      nadpis: "Závěr",
      minuty: 1,
      body: [
        "Správa Linuxu je postavená na jednotném stromu souborů s jasnými oprávněními, centrální správě balíčků a textové konfiguraci; to z něj dělá předvídatelný a snadno automatizovatelný systém.",
        "Základní dovednosti správce zahrnují práci se soubory (ls, cd, cp, mv, rm), oprávnění (chmod, chown), instalaci a odinstalaci (apt/dnf), správu účtů (useradd, sudo) a služeb (systemctl).",
        "Při nejistotě má správce vždy k dispozici vestavěnou dokumentaci přes man a parametr --help, stejně jako systémové protokoly v journalctl a /var/log."
      ],
      priklady: []
    }
  ],
  doplnujici: [
    "Co znamená chmod 754 a jak to uvidíte ve výpisu ls -l?",
    "Jaký je rozdíl mezi apt remove, apt purge a apt autoremove?",
    "K čemu slouží /etc/passwd a /etc/shadow a proč jsou hesla zvlášť?",
    "Jak zajistíte, aby se služba spustila po startu systému a jak zjistíte, proč selhala?",
    "Jaký je rozdíl mezi su a sudo a mezi pevným a symbolickým odkazem?"
  ]
});

/* ===================== 19. Linux – hardware, ovladače, sítě, asistenční technologie ===================== */
window.QUESTIONS.push({
  id: 19,
  skupina: "Linux",
  nazev: "Linux. Hardware a ovladače, sítě, asistenční technologie.",
  bloky: [
    {
      nadpis: "Úvod",
      minuty: 1,
      body: [
        "Linux podporuje širokou škálu hardwaru od embedded zařízení a Raspberry Pi přes notebooky až po servery a superpočítače.",
        "Většinu ovladačů obsahuje přímo linuxové jádro, takže řada zařízení funguje ihned po instalaci bez ručního dohledávání ovladačů.",
        "V této otázce probereme práci s hardwarem a ovladači, konfiguraci a diagnostiku sítí a asistenční technologie pro uživatele se speciálními potřebami."
      ],
      priklady: []
    },
    {
      nadpis: "Hardware a ovladače",
      minuty: 3,
      body: [
        "Ovladače jsou ve většině případů součástí jádra, často jako zaváděné moduly (soubory .ko v /lib/modules/verze_jádra/); modul lze za běhu nahrát a odebrat. Při připojení zařízení je rozpozná jádro a démon udev, který vytvoří uzel v /dev a může spustit pravidla.",
        "Správa modulů: lsmod (seznam načtených), modinfo (informace), modprobe (načtení se závislostmi), modprobe -r / rmmod (odebrání); černá listina modulů v /etc/modprobe.d/; informace o jádru uname -r. Firmware (binární data pro Wi-Fi, grafiku) je v balíku linux-firmware.",
        "Výhoda otevřeného ovladače v jádře: aktualizuje se s jádrem, nemusí se instalovat zvlášť. Problémové oblasti: proprietární ovladače (NVIDIA – nouveau je open source, vlastní ovladač nvidia nabízí vyšší výkon; některé čipy Wi-Fi Broadcom), nové zařízení s dosud nepodporovaným čipem; AMD (amdgpu) a Intel mají ovladače otevřené a součástí jádra a Mesa.",
        "Instalace proprietárních ovladačů: v Ubuntu aplikace „Další ovladače“ nebo ubuntu-drivers autoinstall, ve Fedoře repozitář RPM Fusion, v Debianu non-free firmware; po instalaci restart. Vhodné je DKMS, které modul automaticky znovu přeloží při každé aktualizaci jádra.",
        "Periferie: tisk řeší CUPS (webové rozhraní http://localhost:631, podpora IPP Everywhere), skenery SANE, zvuk (ALSA, PulseAudio, dnes PipeWire), Bluetooth (BlueZ, bluetoothctl), úspora energie (TLP, power-profiles-daemon); souborové systémy USB se připojují automaticky.",
        "Diagnostika problému: dmesg (zprávy jádra), journalctl -k, lspci -k (ukáže použitý ovladač), vyhledání ID zařízení a řešení u výrobce nebo v dokumentaci distribuce."
      ],
      priklady: [
        "lspci -k | grep -A3 VGA – grafická karta a používaný ovladač (kernel driver in use).",
        "sudo modprobe -r iwlwifi && sudo modprobe iwlwifi – restart modulu Wi-Fi karty Intel; sudo ubuntu-drivers autoinstall – doporučené ovladače."
      ]
    },
    {
      nadpis: "Zjišťování informací o hardwaru",
      minuty: 2,
      body: [
        "Souhrnné nástroje: lshw (-short), inxi -F, hwinfo, a grafické Systém → Informace (GNOME Settings, HardInfo). Virtuální soubory /proc/cpuinfo, /proc/meminfo, /proc/partitions a /sys obsahují údaje přímo z jádra.",
        "Procesor a paměť: lscpu (model, jádra, frekvence, architektura), free -h (RAM a swap), lsmem; sběrnice a zařízení: lspci (PCI/PCIe – grafika, síťové karty) a lsusb (USB zařízení), lsblk a fdisk -l (disky a oddíly), df -h.",
        "Stav a teploty: sensors (balík lm-sensors), smartctl -a /dev/sda (zdraví disku S.M.A.R.T.), hdparm; baterie upower -i; dmidecode (BIOS, paměťové moduly, výrobce desky – vyžaduje sudo)."
      ],
      priklady: [
        "lscpu | head; lsusb (vypíše např. „Bus 001 Device 004: ID 046d:c52b Logitech…“); lsblk -f; sudo smartctl -H /dev/sda."
      ]
    },
    {
      nadpis: "Sítě – konfigurace a diagnostika",
      minuty: 3,
      body: [
        "Konfiguraci sítě spravuje nejčastěji NetworkManager (na desktopech; nástroje nmcli, nmtui, grafický applet), na serverech Ubuntu netplan (YAML v /etc/netplan/) s démonem systemd-networkd, v Debianu klasicky /etc/network/interfaces. Síťová rozhraní se dnes jmenují např. enp3s0 (Ethernet), wlp2s0 (Wi-Fi), lo (smyčka).",
        "IP adresu lze získat z DHCP nebo nastavit staticky (IP adresa s maskou, brána, DNS servery). Příkaz ip nahradil zastaralé ifconfig/route: ip a (adresy), ip link (rozhraní), ip r (směrování). Soubor /etc/resolv.conf (DNS) a /etc/hosts (lokální překlad jmen), hostnamectl nastaví jméno počítače.",
        "Diagnostika: ping (dosažitelnost), traceroute / tracepath (trasa), ss -tulpn (otevřené porty a naslouchající procesy, náhrada netstat), dig / nslookup (DNS), curl / wget (stahování), nmap (skenování), tcpdump a Wireshark (zachytávání paketů), mtr.",
        "Postup hledání chyby: kabel/Wi-Fi → rozhraní nahoře (ip link) → IP adresa → brána (ping brány) → internet (ping 1.1.1.1) → DNS (ping google.com); odpovídá vrstvám modelu ISO/OSI nebo TCP/IP.",
        "Wi-Fi a VPN: nmcli device wifi list/connect, WPA2/WPA3, WireGuard a OpenVPN; hotspot z notebooku, mostové a virtuální rozhraní pro virtualizaci (bridge, veth)."
      ],
      priklady: [
        "ip a; ip r; ping -c 4 8.8.8.8; resolvectl status; ss -tulpn.",
        "nmcli device wifi connect MojeSit password 'heslo'; statická adresa: nmcli con mod 'Wired connection 1' ipv4.method manual ipv4.addresses 192.168.1.50/24 ipv4.gateway 192.168.1.1 ipv4.dns 1.1.1.1 && nmcli con up 'Wired connection 1'."
      ]
    },
    {
      nadpis: "Síťové služby a zabezpečení sítě",
      minuty: 2.5,
      body: [
        "Vzdálená správa: OpenSSH (port 22, přihlášení heslem nebo klíčem; ssh uživatel@server, scp a rsync pro přenos souborů, ssh-keygen); sdílení souborů se systémem Windows přes Samba (SMB), mezi Unixy NFS; webové servery Apache a nginx, DNS BIND, DHCP, e-mail.",
        "Firewall: v jádru netfilter, nástroje nftables/iptables a jednodušší nadstavby – UFW (Ubuntu), firewalld (Fedora, RHEL); zásada: povolit jen potřebné porty a vše ostatní blokovat; sledovat otevřené porty (ss, nmap).",
        "Bezpečnost sítě: zakázat přihlášení root přes SSH, používat klíče a fail2ban, pravidelně aktualizovat, minimalizovat běžící služby, VPN při práci na veřejné Wi-Fi, SELinux (Fedora/RHEL) a AppArmor (Ubuntu, Debian) jako kontrola přístupu."
      ],
      priklady: [
        "sudo ufw allow 22/tcp && sudo ufw enable && sudo ufw status; sudo firewall-cmd --add-service=http --permanent.",
        "ssh-keygen -t ed25519 && ssh-copy-id jan@192.168.1.10; scp soubor.txt jan@192.168.1.10:/home/jan/."
      ]
    },
    {
      nadpis: "Asistenční technologie",
      minuty: 2.5,
      body: [
        "Asistenční technologie pomáhají lidem se zrakovým, sluchovým, motorickým nebo kognitivním postižením. V Linuxu je základem rozhraní AT-SPI, přes které aplikace zpřístupňují svůj obsah čtečkám a dalším nástrojům; nastavení je v GNOME v panelu Zpřístupnění (Universal Access), v KDE v Systémovém nastavení.",
        "Zrak: čtečka obrazovky Orca (GNOME, mluvený výstup přes Speech Dispatcher a espeak-ng/RHVoice, podpora češtiny, zapnutí zkratkou Alt + Super + S), podpora braillského řádku (BRLTTY a Orca), zvětšení obrazovky (Zoom), vysoký kontrast, velký text a kurzor, tmavé motivy, barevné filtry a čtení obrazovky i v instalátoru některých distribucí.",
        "Sluch: vizuální upozornění místo zvuku (blikání obrazovky), titulky, ovládání hlasitosti a mono zvuku. Motorika: Přilnavé klávesy (Sticky Keys), Pomalé klávesy, Odskakující klávesy, ovládání myši klávesnicí (Mouse Keys), virtuální klávesnice (Onboard, GNOME Screen Keyboard), prodleva a zvětšení při kliknutí, rozpoznávání řeči a diktování (hlasové ovládání, Vosk, Whisper), sledování očí a spínače.",
        "Kognitivní oblast: zjednodušení rozhraní, čitelné písmo (OpenDyslexic), nastavení nerušivých oznámení. Standardy přístupnosti: WCAG pro web, v EU Evropský akt přístupnosti (platný od června 2025). Open-source nástroje v Linuxu jsou dostupné zdarma, ale specializované čtečky pro Windows (NVDA, komerční JAWS) bývají vyspělejší – proto je Linux mezi nevidomými méně rozšířen.",
        "Praktický postup: při instalaci zapnout přístupnost (Ubuntu instalátor má čtečku), v Nastavení → Zpřístupnění aktivovat potřebné funkce a v terminálu využít textové nástroje, které jsou pro čtečky přirozeně vhodné."
      ],
      priklady: [
        "sudo apt install orca espeak-ng brltty; spuštění orca & nebo klávesová zkratka Alt+Super+S v GNOME.",
        "gsettings set org.gnome.desktop.a11y.applications screen-reader-enabled true – zapnutí čtečky z příkazového řádku."
      ]
    },
    {
      nadpis: "Závěr",
      minuty: 1,
      body: [
        "Linux nabízí rozsáhlou podporu hardwaru prostřednictvím modulárních ovladačů v jádře; zjištění stavu a diagnostiku zajišťují nástroje lspci, lsusb, lscpu, dmesg a další.",
        "Síť se konfiguruje přes NetworkManager nebo netplan a příkazem ip; diagnostika od fyzické vrstvy po DNS, zabezpečení firewallem a SSH s klíči.",
        "Asistenční technologie (Orca, lupa, přilnavé klávesy, virtuální klávesnice) zvyšují použitelnost pro všechny, přestože komerční řešení bývají vyspělejší."
      ],
      priklady: []
    }
  ],
  doplnujici: [
    "Co je jaderný modul a jak ho načtete či odeberete? Jak poznáte, jaký ovladač používá zařízení?",
    "Jaký je rozdíl mezi lspci a lsusb a kdy je použijete?",
    "Jak nastavíte statickou IP adresu a jak ověříte, že síť funguje (ping, ip, DNS)?",
    "Čím se liší NetworkManager, netplan a /etc/network/interfaces?",
    "Jaké asistenční technologie nabízí Linux pro nevidomého uživatele a jaké pro osobu s omezenou motorikou?"
  ]
});

/* ===================== 20. Operační systém pro mobilní zařízení ===================== */
window.QUESTIONS.push({
  id: 20,
  skupina: "Mobil",
  nazev: "Operační systém pro mobilní zařízení. Historie, ovládání, nastavení, aplikace.",
  bloky: [
    {
      nadpis: "Úvod",
      minuty: 1,
      body: [
        "Mobilní operační systém řídí hardware chytrého telefonu či tabletu (procesor ARM, dotykový displej, kamery, GPS, mobilní síť, senzory) a poskytuje platformu pro aplikace; je optimalizovaný na nízkou spotřebu, dotykové ovládání a stálé připojení.",
        "Dnes dominují dva systémy: Android (Google, otevřený základ na Linuxu) a iOS (Apple, uzavřený); celosvětově má Android zhruba 70 % trhu a iOS skoro všechen zbytek, v ČR je poměr podobný s převahou Androidu.",
        "Povím o historii, ovládání, nastavení a aplikacích, včetně bezpečnosti a rozdílů mezi systémy."
      ],
      priklady: ["V telefonu: Nastavení → O telefonu (Android) / Obecné → Informace (iOS) ukáže verzi systému, číslo sestavení a stav aktualizací."]
    },
    {
      nadpis: "Historie mobilních systémů",
      minuty: 2.5,
      body: [
        "Počátky: IBM Simon (1994) je považován za první smartphone; PDA s Palm OS (1996), Psion EPOC a Symbian (Nokia, 90. a 2000s), Windows CE / Windows Mobile (Pocket PC), BlackBerry OS (RIM, e-mail a fyzická klávesnice), Nokia 9000 Communicator (1996).",
        "Revoluce: Steve Jobs představil iPhone v lednu 2007 (prodej od června 2007) s multidotykovým displejem bez fyzické klávesnice; systém iPhone OS, od roku 2010 pod názvem iOS; App Store otevřen v červenci 2008.",
        "Android: firma Android Inc. (Andy Rubin, 2003), v roce 2005 ji koupil Google; 2007 vznikla aliance Open Handset Alliance; první telefon HTC Dream (T-Mobile G1) v říjnu 2008 s Androidem 1.0; Android Market (od 2012 Google Play).",
        "Verze Androidu mají do verze 9 pojmenování po sladkostech (Cupcake, Donut, Eclair, Froyo, Gingerbread, Honeycomb, Ice Cream Sandwich, Jelly Bean, KitKat, Lollipop, Marshmallow, Nougat, Oreo, Pie); od roku 2019 jen čísla – Android 10, 11, 12, 13, 14, 15, 16 (2025) a Android 17 (červen 2026). iOS od roku 2025 sjednotil označení podle roku: iOS 26 (2025), iOS 27 (září 2026).",
        "Zánik konkurentů: Symbian a Nokia ztratily trh kolem roku 2012–2013, Windows Phone (2010) a Windows 10 Mobile skončily v roce 2019, BlackBerry OS 2022; vedle duopolu existují HarmonyOS (Huawei), KaiOS (jednoduché telefony) a Linux telefony (Sailfish, postmarketOS)."
      ],
      priklady: [
        "Mezníky: 1994 IBM Simon → 2007 iPhone → 2008 App Store a první Android → 2012 Google Play → 2019 Android 10 → 2026 Android 17 a iOS 27.",
        "Android 6 Marshmallow (2015) zavedl oprávnění aplikací za běhu; Android 5 Lollipop (2014) Material Design."
      ]
    },
    {
      nadpis: "Architektura a rozdíly Android × iOS",
      minuty: 2,
      body: [
        "Android: jádro Linux, běhové prostředí ART, aplikace píšeme v Kotlinu a Javě; základ AOSP (Android Open Source Project, licence Apache 2.0) může upravit kdokoli, proto výrobci přidávají vlastní nadstavby – One UI (Samsung), HyperOS (Xiaomi), OxygenOS a další; služby Google (GMS) jsou přídavek.",
        "iOS: uzavřený systém s jádrem XNU (Darwin, společný základ s macOS), jazyky Swift a Objective-C, běží pouze na zařízeních Apple (iPhone; iPad má iPadOS), proto je integrace hardwaru a softwaru těsná a aktualizace dostávají všechny podporované modely najednou.",
        "Aktualizace: iOS dostává podporu obvykle 6–7 let; u Androidu záleží na výrobci (Pixel a Samsung až 7 let, levné telefony méně); aktualizace OTA (přes vzduch), bezpečnostní záplaty měsíčně; Android má Project Treble a Mainline pro snazší aktualizace.",
        "Další systémy a zařízení: Wear OS a watchOS (hodinky), Android Auto a CarPlay (auta), Android TV a tvOS; sdílené principy: sandbox aplikací, jedna aplikace v popředí, správa baterie, push notifikace."
      ],
      priklady: [
        "Android: otevřenost, volitelný launcher, možnost instalace mimo obchod; iOS: jednotnost, dlouhá podpora, uzavřenost – jedno z témat srovnání na maturitě."
      ]
    },
    {
      nadpis: "Ovládání",
      minuty: 2,
      body: [
        "Základem je multidotykový displej: klepnutí (tap), dvojité klepnutí, dlouhé podržení, tažení (swipe, scroll), přiblížení a oddálení dvěma prsty (pinch), otáčení; haptická odezva (vibrace), tlačítka hlasitosti a zapnutí, snímač otisků prstů nebo rozpoznání obličeje (Face ID).",
        "Navigace: gesta (Android – přejetí zespodu domů, ze strany zpět; iOS – přejetí zespodu domů, přepínač aplikací) nebo tříklávesová navigace (Zpět, Domů, Přehled) na Androidu; domovská obrazovka s ikonami, složkami a widgety, panel oznámení a rychlá nastavení (Wi-Fi, Bluetooth, jas, režim Letadlo) se vysouvá shora; iOS má Ovládací centrum a Dynamic Island.",
        "Hlasoví asistenti: Google Asistent / Gemini, Siri; diktování textu, hlasové vyhledávání; klávesnice s našeptávačem a gesty, kopírování a vkládání, multitasking (rozdělená obrazovka, plovoucí okna).",
        "Přístupnost: TalkBack (Android) a VoiceOver (iOS) čtečky, zvětšení, velké písmo, titulky, ovládání spínačem, Hlasové ovládání – přehled v kapitole Nastavení → Zpřístupnění."
      ],
      priklady: [
        "Snímek obrazovky: Android – tlačítko zapnutí + snížení hlasitosti; iPhone – boční tlačítko + zvýšení hlasitosti.",
        "Vypnutí zamrzlé aplikace: Android – přejetí v přehledu aplikací; iOS – přejetí nahoru z přepínače aplikací."
      ]
    },
    {
      nadpis: "Nastavení systému",
      minuty: 2.5,
      body: [
        "Připojení: Wi-Fi, mobilní data (APN, roaming, datový limit), Bluetooth, režim Letadlo, NFC a platby (Google Peněženka, Apple Pay), hotspot (sdílení připojení), VPN, USB tethering.",
        "Zobrazení a zvuk: jas, tmavý režim, velikost písmen, obnovovací frekvence, hlasitost, vyzvánění, vibrace, Nerušit / Soustředění, oznámení po aplikacích; Baterie: spotřeba podle aplikací, úsporný režim, optimalizace nabíjení.",
        "Účty a zálohování: účet Google (Android) nebo Apple ID/iCloud (iOS), synchronizace kontaktů, kalendáře, fotek; Zálohování (Google One, iCloud), přenos dat na nový telefon; Úložiště: správa místa a mazání cache; Jazyk a klávesnice, datum a čas.",
        "Zabezpečení: zámek obrazovky (PIN, vzor, heslo, otisk prstu, obličej), šifrování úložiště (na moderních telefonech zapnuto standardně), Najít moje zařízení (Find My Device / Najít), oprávnění aplikací (poloha, kamera, mikrofon, kontakty), ochrana soukromí a správa hesel; aktualizace systému: Nastavení → Aktualizace softwaru.",
        "Pokročilé: Možnosti pro vývojáře (na Androidu se zapnou sedmým klepnutím na Číslo sestavení; ladění USB), tovární nastavení (vymazání dat), Digitální pohoda / Čas u obrazovky (rodičovská kontrola, limity aplikací), rodinné sdílení; podnikové správy zařízení (MDM) ve školách a firmách."
      ],
      priklady: [
        "Zapnutí hotspotu: Nastavení → Síť a internet → Hotspot a tethering (Android) / Osobní hotspot (iOS).",
        "Obnovení továrního nastavení: Nastavení → Systém → Obnovit → Vymazat všechna data; před tím zálohovat a odhlásit se z účtu (zámek aktivace)."
      ]
    },
    {
      nadpis: "Aplikace",
      minuty: 2.5,
      body: [
        "Aplikace se instalují hlavně z oficiálních obchodů: Google Play (Android), App Store (iOS); alternativy na Androidu Samsung Galaxy Store, Huawei AppGallery, F-Droid (open source); obchody provádějí kontrolu aplikací (review, Google Play Protect) a automaticky aktualizují.",
        "Formáty: Android – APK a AAB (balík pro Google Play), instalace z jiných zdrojů (tzv. sideloading) je možná po povolení; iOS – IPA, dlouho jen přes App Store, v EU od iOS 17.4 (2024) i alternativní obchody podle zákona o digitálních trzích (DMA). Webové aplikace (PWA) fungují v prohlížeči jako aplikace.",
        "Vývoj: Android Studio, Kotlin/Java, Jetpack Compose; iOS Xcode (jen na Macu), Swift a SwiftUI; multiplatformní frameworky Flutter, React Native, Kotlin Multiplatform; každá aplikace běží v izolovaném prostředí (sandbox) a o přístup k citlivým údajům a senzorům (poloha, kamera, mikrofon, kontakty, fotky) musí požádat – uživatel jej může povolit jednorázově, při používání nebo zamítnout.",
        "Typické aplikace: komunikace (WhatsApp, Messenger, e-mail), mapy a navigace (Mapy.cz, Google Maps), prohlížeč, fotky a kamera, bankovnictví a platby, školní a kancelářské aplikace, hry, streamování; předinstalované aplikace od výrobce a Googlu/Applu.",
        "Správa aplikací: aktualizace, odinstalace (dlouhé podržení ikony), vymazání mezipaměti a dat, omezení běhu na pozadí, zakázání oznámení; model monetizace: placené, reklamy, předplatné, nákupy v aplikaci; poplatek obchodu typicky 15–30 %."
      ],
      priklady: [
        "Odebrání oprávnění: Nastavení → Aplikace → vybrat aplikaci → Oprávnění → Poloha → Nepovolit; instalace APK vyžaduje povolit „Instalovat neznámé aplikace“ jen pro konkrétní zdroj.",
        "Příklad bezpečné praxe: instalovat jen z oficiálního obchodu, číst požadovaná oprávnění, kontrolovat vývojáře a hodnocení."
      ]
    },
    {
      nadpis: "Bezpečnost a rizika",
      minuty: 1.5,
      body: [
        "Hrozby: malware a škodlivé aplikace (zejména mimo oficiální obchody), phishing a smishing (podvodné SMS a odkazy), falešné aplikace bank, sledování a stalkerware, krádež zařízení, nezabezpečená veřejná Wi-Fi, zastaralý systém bez záplat.",
        "Ochrana: aktualizace systému i aplikací, silný zámek obrazovky a biometrika, zálohování, dvoufázové ověření (2FA), Google Play Protect, instalace jen z důvěryhodných zdrojů, kontrola oprávnění, VPN, opatrnost u odkazů a QR kódů, vzdálené vymazání a vyhledání telefonu.",
        "Root (Android) a jailbreak (iOS) odstraní omezení systému, ale oslabují bezpečnost, ruší záruku a může být znemožněno používání bankovních aplikací; ve firmách se využívá MDM a oddělení pracovního profilu."
      ],
      priklady: ["Ověření: u podezřelé SMS „Vaše balíková služba…“ neklikat na odkaz, odkaz neotevírat a zprávu nahlásit; banku kontaktovat oficiální aplikací."]
    },
    {
      nadpis: "Závěr",
      minuty: 1,
      body: [
        "Mobilní systémy se od 90. let vyvinuly z jednoduchých PDA do dvou hlavních platforem, Androidu a iOS, s odlišnou filozofií – otevřenost a rozmanitost vs. uzavřenost a jednotnost.",
        "Uživatel systém ovládá dotykem, gesty či hlasem, konfiguruje připojení, účty a soukromí v Nastavení a rozšiřuje funkce aplikacemi z oficiálních obchodů.",
        "Pro bezpečné každodenní používání je klíčové pravidelně aktualizovat systém, hlídat oprávnění aplikací, používat silný zámek obrazovky a zálohovat data."
      ],
      priklady: []
    }
  ],
  doplnujici: [
    "Jaký je rozdíl mezi Androidem a iOS z hlediska architektury, aktualizací a obchodu s aplikacemi?",
    "Co jsou oprávnění aplikací a od které verze Androidu se žádají za běhu?",
    "Co je rootování a jailbreak a proč se nedoporučují?",
    "Jak zálohujete data a jak přenesete obsah na nový telefon?",
    "Co je sideloading a jak se liší na Androidu a iOS (zákon DMA v EU)?"
  ]
});
