window.QUIZ = window.QUIZ || [];

/* ===================== 16. Windows 11 ===================== */
window.QUIZ.push({
  qid: 16,
  items: [
    {
      id: "16-01",
      typ: "abcd",
      otazka: "Jaké jsou minimální hardwarové požadavky pro instalaci standardních Windows 11 (RAM, úložiště a kryptografický čip)?",
      moznosti: [
        "2 GB RAM, 32 GB úložiště a `TPM 1.2`",
        "4 GB RAM, 64 GB úložiště a `TPM 2.0`",
        "8 GB RAM, 128 GB úložiště a `NPU` 40 TOPS",
        "4 GB RAM, 32 GB úložiště a režim `BIOS Legacy`"
      ],
      spravne: 1,
      vysvetleni: "Windows 11 vyžadují 64bitový procesor (min. 2 jádra, 1 GHz), 4 GB RAM, 64 GB úložiště, firmware `UEFI` se `Secure Boot` a čip `TPM 2.0`. Jednotka `NPU` nad 40 TOPS je nutná jen pro funkce `Copilot+ PC`.",
      blok: 0
    },
    {
      id: "16-02",
      typ: "abcd",
      otazka: "Která z následujících funkcí je dostupná od edice Windows 11 `Pro` výše, ale v edici `Home` chybí?",
      moznosti: [
        "`Windows Terminal` a rozložení oken `Snap Layouts`",
        "Virtuální plochy a aplikace `Nastavení` (`Win + I`)",
        "Šifrování `BitLocker`, hypervizor `Hyper-V` a konzole `secpol.msc`",
        "`Microsoft Defender Antivirus` a filtr `SmartScreen`"
      ],
      spravne: 2,
      vysvetleni: "Edice `Pro` oproti `Home` přidává `BitLocker`, `Hyper-V`, hostování vzdálené plochy `RDP`, připojení do domény Active Directory a editory `secpol.msc` i `gpedit.msc`.",
      blok: 0
    },
    {
      id: "16-03",
      typ: "abcd",
      otazka: "Který nástroj a jaká ID událostí slouží k dohledání neočekávané ztráty napájení a neúspěšného pokusu o přihlášení?",
      moznosti: [
        "`Prohlížeč událostí` (`eventvwr.msc`) – ID `41` a ID `4625`",
        "`Správa počítače` (`compmgmt.msc`) – ID `100` a ID `200`",
        "`Sledování výkonu` (`perfmon.msc`) – ID `41` a ID `3389`",
        "`Editor registru` (`regedit.exe`) – ID `4625` a ID `1000`"
      ],
      spravne: 0,
      vysvetleni: "V `eventvwr.msc` značí událost ID `41` (`Kernel-Power`) neočekávanou ztrátu napájení v protokolu `Systém` a ID `4625` chybné přihlášení v protokolu `Zabezpečení`.",
      blok: 1
    },
    {
      id: "16-04",
      typ: "abcd",
      otazka: "Proč se při opravě poškozených systémových souborů Windows 11 spouští `DISM /Online /Cleanup-Image /RestoreHealth` před příkazem `sfc /scannow`?",
      moznosti: [
        "Příkaz `DISM` nejprve otestuje operační paměť RAM a uvolní místo na disku",
        "Příkaz `DISM` nejprve opraví úložiště komponent `WinSxS`, ze kterého následně `sfc` čerpá zdravé kopie",
        "Příkaz `sfc /scannow` funguje pouze po úpravě zavaděče `BCD` nástrojem `DISM`",
        "Příkaz `DISM` nahrazuje `chkdsk` pro opravu vadných sektorů oddílu `NTFS`"
      ],
      spravne: 1,
      vysvetleni: "Nástroj `sfc /scannow` nahrazuje poškozené soubory OS kopiemi z mezipaměti `%SystemRoot%\\WinSxS`. Pokud je poškozené samotné úložiště `WinSxS`, musí ho nejprve opravit `DISM`.",
      blok: 2
    },
    {
      id: "16-05",
      typ: "abcd",
      otazka: "Jaký přepínač příkazu `robocopy` zajistí zrcadlení zdrojové složky do cíle včetně smazání přebytečných položek v cíli?",
      moznosti: [
        "`/Z`",
        "`/MT:16`",
        "`/COPYALL`",
        "`/MIR`"
      ],
      spravne: 3,
      vysvetleni: "Přepínač `/MIR` v `robocopy` provádí zrcadlení adresářů, zatímco `/MT:16` zapíná 16 vláken, `/Z` přerušitelný síťový přenos a `/COPYALL` zachová NTFS oprávnění i časové značky.",
      blok: 2
    },
    {
      id: "16-06",
      typ: "abcd",
      otazka: "Jak se chovají místní zásady zabezpečení ze `secpol.msc`, pokud je stanice s Windows 11 `Pro` připojena do domény Active Directory?",
      moznosti: [
        "Místní zásady ze `secpol.msc` mají vždy nejvyšší prioritu nad doménou",
        "Uplatňuje se model `LSDOU`, takže doménové zásady `GPO` přepisují místní nastavení",
        "Konzole `secpol.msc` se po připojení do domény zcela odinstaluje",
        "Pořadí vyhodnocení zásad se mění pouze při spuštění nástroje `secedit`"
      ],
      spravne: 1,
      vysvetleni: "V doméně Active Directory platí pořadí vyhodnocení `LSDOU` (Local → Site → Domain → Organizational Unit), takže nadřazené doménové objekty `GPO` přepisují místní zásady.",
      blok: 3
    },
    {
      id: "16-07",
      typ: "abcd",
      otazka: "Co provádí nástroj `Optimalizovat jednotky` (`dfrgui.exe`) na jednotce `SSD` a proč na ní nespouští klasickou defragmentaci?",
      moznosti: [
        "Odesílá příkaz `TRIM` řadiči k uvolnění neplatných stránek, protože zbytečné přepisování by snižovalo životnost pamětí NAND",
        "Slučuje soubory do souvislých bloků na magnetických stopách pro snížení `seek time`",
        "Pravidelně převádí svazek `NTFS` na `exFAT`, aby se předešlo chybám tabulky `MFT`",
        "Vypíná vyrovnávání opotřebení `wear leveling` pro zvýšení rychlosti zápisu"
      ],
      spravne: 0,
      vysvetleni: "Jednotka `SSD` nemá mechanické hlavy a fragmentace jí při čtení nevadí, zatímco zbytečné zápisy by opotřebovávaly buňky NAND. Příkaz `TRIM` označí smazané bloky pro interní `Garbage Collection`.",
      blok: 4
    },
    {
      id: "16-08",
      typ: "abcd",
      otazka: "Která funkce Windows 11 (od edice `Pro` výše) slouží k bezpečnému jednorázovému otestování neznámých souborů v čisté izolované relaci, která se po zavření smaže?",
      moznosti: [
        "`Windows Recovery Environment` (`WinRE`)",
        "`Řízený přístup ke složkám`",
        "`Windows Sandbox`",
        "`Body obnovení systému` (`rstrui.exe`)"
      ],
      spravne: 2,
      vysvetleni: "`Windows Sandbox` spustí jednorázovou čistou izolovanou relaci Windows pro testování neznámých programů. Po zavření okna se celý její stav bezpečně zahodí.",
      blok: 5
    },
    {
      id: "16-09",
      typ: "pn",
      otazka: "Windows 11 existují jak v 64bitové verzi (`x64`/`ARM64`), tak i v 32bitové verzi pro starší počítače s méně než 4 GB RAM.",
      spravne: false,
      vysvetleni: "Windows 11 vyžadují 64bitový procesor (`x64` nebo `ARM64`) a alespoň 4 GB RAM. 32bitová verze Windows 11 neexistuje.",
      blok: 0
    },
    {
      id: "16-10",
      typ: "pn",
      otazka: "Konzole `secpol.msc` a `gpedit.msc` jsou dostupné v edicích `Pro`, `Enterprise` a `Education`, zatímco v edici `Home` chybí.",
      spravne: true,
      vysvetleni: "Místní zásady zabezpečení (`secpol.msc`) i Editor místních zásad skupiny (`gpedit.msc`) jsou součástí edic `Pro` a vyšších, v edici `Home` obě konzoly chybí.",
      blok: 3
    },
    {
      id: "16-11",
      typ: "pn",
      otazka: "Tabulka oddílů `GPT` překonává limit 2 TB staršího `MBR` a dovoluje vytvořit až 128 primárních oddílů.",
      spravne: true,
      vysvetleni: "Moderní `UEFI` počítače využívají tabulku `GPT`, která odstraňuje limit 2 TB u `MBR` a podporuje až 128 primárních oddílů.",
      blok: 4
    },
    {
      id: "16-12",
      typ: "karta",
      otazka: "Jakou klávesovou zkratkou ve Windows 11 přímo spustíte `Správce úloh` (`Task Manager`) a jakou otevřete `Nastavení`?",
      odpoved: "`Správce úloh`: `Ctrl + Shift + Esc`; aplikace `Nastavení`: `Win + I`.",
      blok: 1
    },
    {
      id: "16-13",
      typ: "karta",
      otazka: "Jaký parametr příkazu `chkdsk` opraví logické chyby souborového systému `NTFS` a jaký navíc otestuje povrch na vadné sektory?",
      odpoved: "`/f` opraví logické chyby a ztracené clustery; `/r` navíc vyhledá a otestuje vadné sektory (např. `chkdsk C: /f /r`).",
      blok: 2
    },
    {
      id: "16-14",
      typ: "karta",
      otazka: "Co přesně znamená zálohovací pravidlo `3-2-1`?",
      odpoved: "Udržovat 3 kopie dat, na 2 různých typech médií, z toho alespoň 1 kopii mimo budovu nebo v offline úložišti chráněném před zašifrováním ransomwarem.",
      blok: 5
    }
  ]
});

/* ===================== 17. Linux – charakteristika, historie, distribuce, instalace ===================== */
window.QUIZ.push({
  qid: 17,
  items: [
    {
      id: "17-01",
      typ: "abcd",
      otazka: "Jaký typ jádra má Linux a jakým způsobem se za běhu rozšiřuje o nové ovladače?",
      moznosti: [
        "Mikrojádro, které spouští všechny ovladače výhradně v uživatelském prostoru",
        "Monolitické modulární jádro, které lze za běhu rozšiřovat pomocí jaderných modulů (`.ko`)",
        "Hybridní jádro založené na souboru `ntoskrnl.exe` a registru",
        "Statické jádro bez možnosti načíst ovladač bez opětovné kompilace a restartu"
      ],
      spravne: 1,
      vysvetleni: "Linuxové jádro je monolitické (správa procesů, paměti, VFS i sítě běží v jednom privilegovaném prostoru), ale díky zaváděným modulům (`.ko`) jej lze rozšiřovat za běhu bez restartu.",
      blok: 1
    },
    {
      id: "17-02",
      typ: "abcd",
      otazka: "Co umožnilo v roce 1992 spojení jádra Linux s nástroji projektu `GNU` do kompletního svobodného operačního systému?",
      moznosti: [
        "Přijetí licence `GNU GPL v2` Linusem Torvaldsem",
        "Odkoupení projektu `GNU` společností AT&T Bell Labs",
        "Vydání výukového systému `Minix` pod uzavřenou komerční licencí",
        "Vytvoření distribuovaného verzovacího systému `Git`"
      ],
      spravne: 0,
      vysvetleni: "Linus Torvalds oznámil vývoj jádra 25. srpna 1991 a v roce 1992 přijal licenci `GNU GPL v2`. Tím bylo možné spojit jádro Linux s nástroji `GNU` do kompletního OS.",
      blok: 2
    },
    {
      id: "17-03",
      typ: "abcd",
      otazka: "Která kombinace linuxové distribuce, formátu či modelu a správce balíčků je správná?",
      moznosti: [
        "Fedora – balíčky `.deb`, správce `apt`",
        "Ubuntu – balíčky `.rpm`, správce `pacman`",
        "`Arch Linux` – průběžné vydávání (`rolling release`), správce `pacman`",
        "Debian – balíčky `.rpm`, správce `zypper`"
      ],
      spravne: 2,
      vysvetleni: "`Arch Linux` používá správce `pacman` a model `rolling release`. Větev Debian/Ubuntu používá `.deb` (`apt`), Fedora/RHEL `.rpm` (`dnf`/`dnf5`) a openSUSE `zypper`.",
      blok: 3
    },
    {
      id: "17-04",
      typ: "abcd",
      otazka: "Která specializovaná distribuce je díky velikosti jen v řádu desítek MB, knihovně `musl` a nástroji `BusyBox` nejrozšířenějším základem pro kontejnery Docker?",
      moznosti: [
        "`Kali Linux`",
        "`Gentoo`",
        "`Tails`",
        "`Alpine Linux`"
      ],
      spravne: 3,
      vysvetleni: "`Alpine Linux` používá úspornou knihovnu `musl`, `BusyBox` a správce `apk`, díky čemuž má jen desítky megabajtů a vládne kontejnerům Docker.",
      blok: 3
    },
    {
      id: "17-05",
      typ: "abcd",
      otazka: "Proč je při instalaci Linuxu do režimu `dual boot` vedle Windows 11 nutné ve Windows vypnout funkci Rychlé spuštění?",
      moznosti: [
        "Jinak Windows zanechají svůj oddíl `NTFS` při vypnutí uzamčený",
        "Rychlé spuštění brání spuštění zavaděče `GRUB2` z oddílu `/boot/efi`",
        "Bez jeho vypnutí nelze na disku `GPT` vytvořit souborový systém `ext4`",
        "Rychlé spuštění automaticky šifruje oddíl `swap` pomocí `LUKS`"
      ],
      spravne: 0,
      vysvetleni: "Pokud zůstane ve Windows zapnuté Rychlé spuštění, Windows svůj diskový oddíl uzamknou a znemožní jeho bezpečné připojení nebo úpravu z Linuxu.",
      blok: 4
    },
    {
      id: "17-06",
      typ: "abcd",
      otazka: "Jaký je hlavní bezpečnostní a technický přínos protokolu `Wayland` oproti staršímu zobrazovacímu serveru `X11`?",
      moznosti: [
        "`Wayland` běží přímo uvnitř jádra Linux a zakazuje grafické akcelerace",
        "`Wayland` izoluje okna aplikací od sebe, odstraňuje trhání obrazu a lépe škáluje více monitorů",
        "`Wayland` umožňuje každé aplikaci číst stisky kláves i obsah cizích oken",
        "`Wayland` je určen výhradně pro `KDE Plasma`, zatímco `GNOME 50` zůstává na `X11`"
      ],
      spravne: 1,
      vysvetleni: "`Wayland` odstraňuje bezpečnostní slabinu `X11`, kde si aplikace mohly číst cizí okna a vstupy, a eliminuje trhání obrazu. Starší aplikace pod ním zajišťuje vrstva `XWayland`.",
      blok: 5
    },
    {
      id: "17-07",
      typ: "abcd",
      otazka: "Co provede v shellu `Bash` operátor `2>` v příkazu `find /etc -name \"*.conf\" 2>/dev/null`?",
      moznosti: [
        "Připojí standardní výstup `stdout` na konec souboru `/dev/null`",
        "Spustí druhý příkaz dvakrát, pokud první skončí chybou",
        "Přesměruje standardní chybový proud (`stderr`, deskriptor `2`) do `/dev/null` a potlačí chybová hlášení",
        "Spojí `stdout` i `stderr` do jedné roury pro další filtr"
      ],
      spravne: 2,
      vysvetleni: "Číslo `2` označuje standardní chybový proud (`stderr`). Zápis `2>/dev/null` potlačí chybové zprávy (např. odepřený přístup), aniž by ovlivnil běžný výstup `stdout`.",
      blok: 6
    },
    {
      id: "17-08",
      typ: "abcd",
      otazka: "Který textový filtr v Linuxu zpracovává vstup primárně po sloupcích a který vyhledává řádky podle regulárního výrazu?",
      moznosti: [
        "`awk` zpracovává text po sloupcích; `grep` vyhledává řádky podle regulárních výrazů",
        "`sed` počítá řádky; `wc` nahrazuje řetězce v proudu",
        "`uniq` třídí řádky podle abecedy; `sort` pouze maže soubory",
        "`grep` zpracovává text po sloupcích; `awk` pouze mění oprávnění souborů"
      ],
      spravne: 0,
      vysvetleni: "`awk` je navržen pro zpracování textu po sloupcích, zatímco `grep` vyhledává řádky odpovídající regulárnímu výrazu (a `sed` provádí náhrady v textovém proudu).",
      blok: 6
    },
    {
      id: "17-09",
      typ: "pn",
      otazka: "Operační systém Linux běží na všech 500 nejvýkonnějších superpočítačích světa ze žebříčku `TOP500`.",
      spravne: true,
      vysvetleni: "Od roku 2017 používá Linux 100 % všech 500 nejvýkonnějších superpočítačů světa (`TOP500`).",
      blok: 0
    },
    {
      id: "17-10",
      typ: "pn",
      otazka: "Výchozí správce přihlášení (`Display Manager`) pro prostředí `KDE Plasma` je `GDM`, zatímco prostředí `GNOME` používá `SDDM`.",
      spravne: false,
      vysvetleni: "Je to naopak: `GDM` patří ke `GNOME` a `SDDM` je standardní správce displeje pro `KDE Plasma` (zatímco `LightDM` se používá u lehčích prostředí).",
      blok: 5
    },
    {
      id: "17-11",
      typ: "pn",
      otazka: "V shellu `Bash` spustí logický operátor `&&` následující příkaz bez ohledu na to, zda předchozí příkaz uspěl nebo selhal.",
      spravne: false,
      vysvetleni: "Operátor `&&` spustí další příkaz pouze tehdy, když předchozí příkaz skončil úspěchem; bez ohledu na výsledek řetězí příkazy středník `;`.",
      blok: 6
    },
    {
      id: "17-12",
      typ: "karta",
      otazka: "Jaký je rozdíl mezi výstupem příkazu `uname -a` a příkazu `cat /etc/os-release`?",
      odpoved: "`uname -a` vypíše verzi linuxového jádra a architekturu procesoru, zatímco `cat /etc/os-release` zobrazí přesný název a verzi distribuce.",
      blok: 0
    },
    {
      id: "17-13",
      typ: "karta",
      otazka: "K čemu při instalaci Linuxu slouží pojmy `ESP`, `LUKS` a `zram`?",
      odpoved: "`ESP` (`FAT32` v `/boot/efi`) uchovává zavaděč pro `UEFI`, `LUKS` zajišťuje celodiskové šifrování oddílů a `zram` vytváří komprimovaný odkládací prostor (`swap`) přímo v RAM.",
      blok: 4
    },
    {
      id: "17-14",
      typ: "karta",
      otazka: "Jakou funkci plní příkaz `tee` v rouře (např. `find /etc -name \"*.conf\" 2>/dev/null | tee seznam.txt | wc -l`)?",
      odpoved: "Současně zapíše proud dat ze `stdout` do zadaného souboru a zároveň jej pošle dál rourou do následujícího příkazu (nebo na obrazovku).",
      blok: 6
    }
  ]
});

/* ===================== 18. Linux – správa souborů, software, nastavení ===================== */
window.QUIZ.push({
  qid: 18,
  items: [
    {
      id: "18-01",
      typ: "abcd",
      otazka: "Který adresář podle standardu `FHS` uchovává konfiguraci systému a který ukládá proměnná data a protokoly?",
      moznosti: [
        "`/bin` pro konfiguraci a `/usr` pro protokoly",
        "`/etc` pro konfiguraci a `/var` (zejména `/var/log`) pro proměnná data a protokoly",
        "`/proc` pro konfiguraci a `/opt` pro systémové protokoly",
        "`/dev` pro konfiguraci a `/tmp` pro trvalé databáze služeb"
      ],
      spravne: 1,
      vysvetleni: "Adresář `/etc` uchovává konfigurační soubory systému a služeb, zatímco `/var` ukládá proměnná data včetně systémových protokolů v `/var/log`.",
      blok: 1
    },
    {
      id: "18-02",
      typ: "abcd",
      otazka: "Jaký identifikátor oddílu se doporučuje zapsat do `/etc/fstab` pro trvalé připojení disku a jakým příkazem záznam otestujete bez restartu?",
      moznosti: [
        "Písmeno jednotky (`D:`) z `df -h` a test příkazem `umount -a`",
        "Název zařízení (`/dev/sdb1`) a test příkazem `lsblk -a`",
        "Unikátní `UUID` zjištěné příkazem `blkid` a test příkazem `sudo mount -a`",
        "Číslo `inode` z `df -i` a test příkazem `touch /etc/fstab`"
      ],
      spravne: 2,
      vysvetleni: "Zápis pomocí `UUID` (zjištěného přes `blkid` nebo `lsblk -f`) v `/etc/fstab` je odolný vůči změně pořadí disků a příkaz `sudo mount -a` připojení ihned ověří.",
      blok: 1
    },
    {
      id: "18-03",
      typ: "abcd",
      otazka: "Jakou funkci má nastavení speciálního bitu `SGID` (číselná předpona `2`, např. `chmod 2770 /srv/tym`) na sdíleném adresáři?",
      moznosti: [
        "Spustí všechny textové soubory uvnitř adresáře s právy účtu `root`",
        "Zabrání běžným uživatelům do adresáře vstoupit příkazem `cd`",
        "Odebere nově vytvořeným souborům právo zápisu pro skupinu",
        "Zajistí, že nově vytvořené soubory uvnitř automaticky zdědí skupinu nadřazeného adresáře"
      ],
      spravne: 3,
      vysvetleni: "Bit `SGID` (`2000`) na adresáři způsobí dědění vlastnické skupiny u všech nově vzniklých položek, což usnadňuje týmovou spolupráci ve sdílené složce.",
      blok: 2
    },
    {
      id: "18-04",
      typ: "abcd",
      otazka: "Jak se liší pevný odkaz (`ln`) od symbolického odkazu (`ln -s`) v linuxovém souborovém systému?",
      moznosti: [
        "Pevný odkaz sdílí stejný `inode` na jednom svazku a data přežijí smazání původního jména; symbolický odkaz ukazuje na cestu a funguje i na adresáře či napříč disky",
        "Pevný odkaz funguje na adresáře i napříč různými disky, kdežto symbolický pouze na jednom svazku",
        "Po smazání původního souboru přestane fungovat pevný odkaz, zatímco symbolický odkaz uchová kopii dat",
        "Symbolický odkaz má vždy stejné číslo `inode` jako cílový soubor"
      ],
      spravne: 0,
      vysvetleni: "Pevný odkaz je další jméno téhož i-uzlu (`inode`) na jednom svazku, takže data zůstanou i po smazání původního odkazu. `Symlink` (`ln -s`) odkazuje na cestu a funguje i napříč oddíly či na složky.",
      blok: 2
    },
    {
      id: "18-05",
      typ: "abcd",
      otazka: "Jaký je rozdíl mezi příkazy `sudo apt remove balicek` a `sudo apt purge balicek` v Debianu a Ubuntu?",
      moznosti: [
        "`apt remove` balíček aktualizuje, zatímco `apt purge` ho zablokuje příkazem `hold`",
        "`apt remove` smaže program se zachováním jeho konfigurace, zatímco `apt purge` smaže program i s konfiguračními soubory",
        "`apt purge` smaže i domovské složky uživatelů, kdežto `apt remove` pouze manuálové stránky",
        "`apt remove` pracuje jen se zdroji `PPA` a `apt purge` jen s lokálními `.deb` soubory"
      ],
      spravne: 1,
      vysvetleni: "`apt remove` ponechá konfigurační soubory (např. v `/etc`) pro případné další použití, zatímco `apt purge` odstraní balíček včetně jeho konfigurace.",
      blok: 3
    },
    {
      id: "18-06",
      typ: "abcd",
      otazka: "Který univerzální formát distribuce aplikací představuje jediný samostatný spustitelný soubor bez nutnosti instalace do systému?",
      moznosti: [
        "`Flatpak`",
        "`Snap`",
        "`AppImage`",
        "`.deb` balíček"
      ],
      spravne: 2,
      vysvetleni: "`AppImage` je jediný spustitelný soubor obsahující vlastní knihovny, který nevyžaduje instalaci — stačí mu přidat právo spuštění (`chmod +x`).",
      blok: 3
    },
    {
      id: "18-07",
      typ: "abcd",
      otazka: "Proč se při přidání stávajícího uživatele do další skupiny používá příkaz `usermod -aG skupina uzivatel` s oběma přepínači `-a` i `-G`?",
      moznosti: [
        "Bez přepínače `-a` (append) by volba `-G` uživatele ze všech dosavadních vedlejších skupin odebrala",
        "Přepínač `-a` zkopíruje nové šablony ze složky `/etc/skel`",
        "Přepínač `-G` vymaže záznam uživatele ze souboru `/etc/shadow`",
        "Kombinace `-aG` změní přihlašovací shell na `/usr/sbin/nologin`"
      ],
      spravne: 0,
      vysvetleni: "Samotná volba `-G` v `usermod` přepíše celý seznam vedlejších skupin uživatele. Přidání `-a` zaručí pouze připojení nové skupiny bez ztráty předchozích členství.",
      blok: 4
    },
    {
      id: "18-08",
      typ: "abcd",
      otazka: "Co musíte v `systemd` provést po úpravě konfiguračního souboru jednotky `.service`, než službu znovu spustíte nebo restartujete?",
      moznosti: [
        "Spustit `systemctl mask` a následně `visudo`",
        "Spustit `systemctl daemon-reload`, aby `systemd` znovu načetl upravené soubory jednotek",
        "Spustit `journalctl -p err` pro vymazání starého logu služby",
        "Změnit práva adresáře `/etc/systemd/system` pomocí `umask 002`"
      ],
      spravne: 1,
      vysvetleni: "Po každé ruční úpravě souboru `.service` je nutné spustit `sudo systemctl daemon-reload`, aby `systemd` (`PID 1`) načetl novou definici jednotky.",
      blok: 5
    },
    {
      id: "18-09",
      typ: "pn",
      otazka: "Při výchozí masce práv `umask 022` vznikají nově vytvořené běžné soubory s právy `644` (`rw-r--r--`) a nové adresáře s právy `755` (`rwxr-xr-x`).",
      spravne: true,
      vysvetleni: "Maska `022` odebírá právo zápisu (`2`) skupině a ostatním ze základu `666` u souborů (výsledek `644`) a `777` u adresářů (výsledek `755`).",
      blok: 2
    },
    {
      id: "18-10",
      typ: "pn",
      otazka: "Soubor `/etc/passwd` ukládá zašifrované otisky hesel uživatelů a smí jej číst výhradně uživatel `root`.",
      spravne: false,
      vysvetleni: "Soubor `/etc/passwd` je čitelný všem (obsahuje jména, `UID`, `GID`, domovskou složku a shell); zašifrované otisky hesel chrání `/etc/shadow`, který smí číst jen `root` (`UID 0`).",
      blok: 4
    },
    {
      id: "18-11",
      typ: "pn",
      otazka: "Signál `kill -15` (`SIGTERM`) proces okamžitě sestřelí bez možnosti úklidu, zatímco `kill -9` (`SIGKILL`) jej slušně požádá o ukončení.",
      spravne: false,
      vysvetleni: "Je to naopak: `kill -15` (`SIGTERM`) proces slušně požádá o ukončení a uložení dat, zatímco `kill -9` (`SIGKILL`) jej okamžitě ukončí bez možnosti zachycení signálu.",
      blok: 5
    },
    {
      id: "18-12",
      typ: "karta",
      otazka: "K čemu slouží příkazy `setfacl` a `getfacl` v systému Linux?",
      odpoved: "Ke správě a zobrazení rozšířených práv `POSIX ACL`, která dovolují přidělit oprávnění dalším jednotlivým uživatelům či skupinám nad rámec jednoho vlastníka a jedné skupiny.",
      blok: 2
    },
    {
      id: "18-13",
      typ: "karta",
      otazka: "Proč se soubor `/etc/sudoers` edituje výhradně příkazem `visudo` místo běžného otevření v editoru?",
      odpoved: "`visudo` před uložením provede syntaktickou kontrolu souboru, čímž zabrání chybě zápisu, která by zablokovala používání `sudo` na celém systému.",
      blok: 4
    },
    {
      id: "18-14",
      typ: "karta",
      otazka: "Jakou výhodu mají `.timer` jednotky v `systemd` s volbou `Persistent=true` oproti klasickému `cronu`?",
      odpoved: "Pokud byl počítač v plánovaný čas vypnutý, `systemd` timer s `Persistent=true` zmeškanou úlohu po spuštění dodatečně dožene a integruje výstupy do `journalctl`.",
      blok: 5
    }
  ]
});

/* ===================== 19. Linux – hardware, ovladače, sítě, asistenční technologie ===================== */
window.QUIZ.push({
  qid: 19,
  items: [
    {
      id: "19-01",
      typ: "abcd",
      otazka: "Jakou úlohu plní systém `DKMS` při používání proprietárního ovladače (např. `nvidia`) v Linuxu?",
      moznosti: [
        "Stahuje nesvobodný mikrokód pro Wi-Fi karty do `/lib/firmware`",
        "Automaticky překompiluje externí jaderný modul při každé aktualizaci linuxového jádra",
        "Dynamicky vytváří uzly USB zařízení v adresáři `/dev` při připojení",
        "Nahrazuje zastaralý zvukový server `PulseAudio` nad vrstvou `ALSA`"
      ],
      spravne: 1,
      vysvetleni: "`DKMS` (Dynamic Kernel Module Support) zajistí, že po aktualizaci linuxového jádra se externí proprietární modul (například `nvidia`) automaticky znovu přeloží.",
      blok: 1
    },
    {
      id: "19-02",
      typ: "abcd",
      otazka: "Který moderní multimediální server v Linuxu sjednotil správu zvuku i videa nad jadernou vrstvou `ALSA` a nahradil starší `PulseAudio` i `JACK`?",
      moznosti: [
        "`CUPS`",
        "`SANE`",
        "`PipeWire`",
        "`BlueZ`"
      ],
      spravne: 2,
      vysvetleni: "`PipeWire` sjednotil směrování zvuku i videa (včetně sdílení obrazovky pod `Waylandem`) a nahradil jak `PulseAudio`, tak nízkoolatenční `JACK`.",
      blok: 1
    },
    {
      id: "19-03",
      typ: "abcd",
      otazka: "Kterým příkazem zobrazíte zařízení na sběrnici `PCI/PCIe` spolu s jejich hexadecimálním ID a názvem aktuálně používaného modulu jádra?",
      moznosti: [
        "`lspci -nnk`",
        "`lsblk -f`",
        "`dmidecode -t memory`",
        "`smartctl -H`"
      ],
      spravne: 0,
      vysvetleni: "Příkaz `lspci -nnk` vypíše zařízení na sběrnici PCI/PCIe včetně hexadecimálního ID výrobce a produktu (`-nn`) i řádku `Kernel driver in use` (`-k`).",
      blok: 2
    },
    {
      id: "19-04",
      typ: "abcd",
      otazka: "Který moderní příkaz nahradil zastaralý `netstat` pro rychlý výpis naslouchajících TCP/UDP portů včetně procesů (`PID`)?",
      moznosti: [
        "`ip neigh`",
        "`mtr`",
        "`dig`",
        "`ss -tulpen` (příp. `ss -tulpn`)"
      ],
      spravne: 3,
      vysvetleni: "Nástroj `ss` ze sady `iproute2` nahradil `netstat`; přepínače `-tulpen` vypíší naslouchající TCP i UDP sokety s číselnými porty a informacemi o procesech.",
      blok: 3
    },
    {
      id: "19-05",
      typ: "abcd",
      otazka: "Pokud příkaz `ping 1.1.1.1` prochází bez ztráty paketů, ale `ping seznam.cz` nebo `dig seznam.cz` selže, kde se nachází problém?",
      moznosti: [
        "Síťový kabel je odpojený nebo síťové rozhraní nemá stav `UP`",
        "Nefunguje překlad doménových jmen (`DNS`), zatímco IP konektivita do internetu funguje",
        "Chybí výchozí brána ve směrovací tabulce `ip route`",
        "Firewall blokuje veškerý odchozí ICMP provoz na rozhraní `lo`"
      ],
      spravne: 1,
      vysvetleni: "Úspěšný `ping 1.1.1.1` dokazuje funkční fyzický link, IP adresu i směrování do internetu; selhání při použití doménového jména ukazuje na nefunkční `DNS` (`systemd-resolved` / `/etc/resolv.conf`).",
      blok: 3
    },
    {
      id: "19-06",
      typ: "abcd",
      otazka: "Jaký stav má firewall `UFW` (Uncomplicated Firewall) na Ubuntu a Debianu ihned po instalaci a co je třeba udělat po nastavení pravidel?",
      moznosti: [
        "Je ve výchozím stavu zapnutý a blokuje veškerý provoz včetně portu `22`",
        "Je ve výchozím stavu vypnutý — po přidání pravidel je nutné jej aktivovat příkazem `sudo ufw enable`",
        "Automaticky maže pravidla při restartu, dokud se nezapne `iptables`",
        "Funguje výhradně na Fedoře, kde nahrazuje `firewall-cmd`"
      ],
      spravne: 1,
      vysvetleni: "`UFW` je po instalaci vypnutý, aby se správce neodřízl od vzdálené správy. Po přidání potřebných pravidel (např. `allow 22/tcp`) se zapíná příkazem `sudo ufw enable`.",
      blok: 4
    },
    {
      id: "19-07",
      typ: "abcd",
      otazka: "Jak se liší systémy povinného řízení přístupu `AppArmor` (Ubuntu/Debian) a `SELinux` (Fedora/RHEL)?",
      moznosti: [
        "`AppArmor` používá kontexty ve výpisu `ls -Z`, zatímco `SELinux` jen cesty k souborům",
        "`AppArmor` chrání pouze firewall a `SELinux` šifruje disky",
        "`AppArmor` omezuje služby pomocí profilů podle cest k souborům (`aa-status`), zatímco `SELinux` využívá kontextové štítky na objektech (`ls -Z`, `getenforce`)",
        "Oba nástroje zcela ruší standardní oprávnění `chmod` a `chown`"
      ],
      spravne: 2,
      vysvetleni: "`AppArmor` řídí přístup aplikací podle cest k souborům, kdežto `SELinux` pracuje s bezpečnostními kontexty (štítky) přiřazenými každému souboru i procesu v jádře.",
      blok: 4
    },
    {
      id: "19-08",
      typ: "abcd",
      otazka: "K čemu v linuxovém desktopu slouží rozhraní `AT-SPI2` a který nástroj nad ním zajišťuje hlasovou čtečku obrazovky?",
      moznosti: [
        "`AT-SPI2` zpřístupňuje sémantickou strukturu oken přes `D-Bus` asistenčním nástrojům, jako je čtečka obrazovky `Orca`",
        "`AT-SPI2` je protokol tiskového serveru `CUPS` a hlasový výstup zajišťuje `BRLTTY`",
        "`AT-SPI2` šifruje VPN tunely a `Orca` je grafické rozhraní firewallu",
        "`AT-SPI2` je ovladač grafiky NVIDIA a `Orca` nahrazuje `PipeWire`"
      ],
      spravne: 0,
      vysvetleni: "Sběrnice `AT-SPI2` nad `D-Bus` předává role a popisky ovládacích prvků čtečce obrazovky `Orca` (v GNOME spouštěné zkratkou `Alt + Super + S`) nebo braillskému démonu `BRLTTY`.",
      blok: 5
    },
    {
      id: "19-09",
      typ: "pn",
      otazka: "Příkaz `modprobe` načte jaderný modul včetně jeho závislostí, a problémový modul lze zakázat zápisem `blacklist` do `/etc/modprobe.d/*.conf`.",
      spravne: true,
      vysvetleni: "`modprobe` automaticky vyřeší závislosti modulů a soubory v `/etc/modprobe.d/*.conf` umožňují nechtěný ovladač pomocí `blacklist` zablokovat.",
      blok: 1
    },
    {
      id: "19-10",
      typ: "pn",
      otazka: "V předvídatelném pojmenování síťových rozhraní označuje prefix `en` (např. `enp3s0`) bezdrátovou Wi-Fi a prefix `wl` (např. `wlp2s0`) drátový Ethernet.",
      spravne: false,
      vysvetleni: "Je to naopak: `en` označuje drátový Ethernet (`enp3s0`) a `wl` bezdrátovou síť Wi-Fi (`wlp2s0`); `lo` je místní smyčka (`127.0.0.1`).",
      blok: 3
    },
    {
      id: "19-11",
      typ: "pn",
      otazka: "`Evropský akt o přístupnosti` (`EAA`), jenž ukládá povinnou bezbariérovost OS, bankovních aplikací i e-shopů, vstoupil v EU v plnou účinnost 28. června 2025.",
      spravne: true,
      vysvetleni: "Evropský akt o přístupnosti (`EAA`) nabyl v EU plné účinnosti 28. června 2025 a opírá se o technická pravidla přístupnosti jako `WCAG 2.2`.",
      blok: 5
    },
    {
      id: "19-12",
      typ: "karta",
      otazka: "Které dva příkazy slouží ke kontrole celkového zdraví `S.M.A.R.T.` disku a aktuálních teplot procesoru?",
      odpoved: "`smartctl -a` (nebo `smartctl -H`) z balíku `smartmontools` pro stav disku a `sensors` (`lm-sensors`) pro teploty a otáčky ventilátorů.",
      blok: 2
    },
    {
      id: "19-13",
      typ: "karta",
      otazka: "Proč je při úpravě síťové konfigurace na vzdáleném serveru Ubuntu bezpečnější použít `sudo netplan try` než rovnou `sudo netplan apply`?",
      odpoved: "`netplan try` aplikuje nastavení jen dočasně a pokud je správce v časovém limitu nepotvrdí (např. kvůli ztrátě SSH spojení), automaticky vrátí předchozí funkční konfiguraci.",
      blok: 3
    },
    {
      id: "19-14",
      typ: "karta",
      otazka: "Jaký je rozdíl mezi funkcemi `Přilnavé klávesy`, `Pomalé klávesy` a `Odskakující klávesy` pro uživatele s motorickým postižením?",
      odpoved: "`Přilnavé klávesy` dovolují postupný stisk modifikátorů (`Ctrl`/`Alt`/`Shift`) jedním prstem, `Pomalé klávesy` ignorují nechtěné letmé dotyky a `Odskakující klávesy` potlačují nechtěné dvojstisky.",
      blok: 5
    }
  ]
});

/* ===================== 20. Operační systém pro mobilní zařízení ===================== */
window.QUIZ.push({
  qid: 20,
  items: [
    {
      id: "20-01",
      typ: "abcd",
      otazka: "Co znamená koncept `SoC` (System on a Chip) u mobilních zařízení a proč v nich dominuje architektura `ARM64`?",
      moznosti: [
        "Označuje samostatnou grafickou kartu připojovanou externě přes USB-C",
        "Spojuje CPU (`big.LITTLE`), GPU, `NPU`, 5G modem, `ISP` i paměťový řadič na jediný úsporný čip",
        "Jde o název bezpečnostního čipu výhradně pro stolní procesory x86",
        "Označuje rychlou operační paměť `LPDDR5X` nahrazující flash úložiště `UFS`"
      ],
      spravne: 1,
      vysvetleni: "Mobilní čipy `SoC` integrují všechny hlavní výpočetní a komunikační jednotky na jeden čip a díky RISC architektuře `ARM64` s jádry `big.LITTLE` šetří baterii bez ventilátoru.",
      blok: 0
    },
    {
      id: "20-02",
      typ: "abcd",
      otazka: "Jakým způsobem změnil Apple od roku 2025 číslování systému `iOS` (po verzi `iOS 18`)?",
      moznosti: [
        "Přešel na pojmenování podle sladkostí po vzoru starších verzí Androidu",
        "Přejmenoval systém zpět na `iPhone OS` a zavedl průběžné vydávání",
        "Sjednotil číslování svých systémů podle nadcházejícího kalendářního roku (`iOS 26` v roce 2025, `iOS 27` v roce 2026)",
        "Zrušil čísla verzí a označuje systém pouze datem bezpečnostní záplaty"
      ],
      spravne: 2,
      vysvetleni: "Po verzi `iOS 18` (2024) Apple na konferenci WWDC 2025 sjednotil číslování systémů `iOS`, `iPadOS`, `macOS` a `watchOS` podle nadcházejícího roku (`iOS 26` a `iOS 27`).",
      blok: 1
    },
    {
      id: "20-03",
      typ: "abcd",
      otazka: "Jak se liší základní softwarová architektura systémů `Android` a `iOS`?",
      moznosti: [
        "`Android` používá upravené jádro `Linux` a prostředí `ART`, kdežto `iOS` staví na hybridním jádře `XNU` (`Darwin`) a jazyce `Swift`",
        "Oba systémy sdílejí otevřený základ `AOSP` pod licencí Apache 2.0",
        "`iOS` běží na upraveném linuxovém jádře s prostředím `ART` a jazykem `Kotlin`",
        "`Android` využívá výhradně jádro `XNU` a grafické rozhraní `Metal`"
      ],
      spravne: 0,
      vysvetleni: "`Android` staví na jádře `Linux`, vrstvě `HAL` (`Project Treble`) a běhovém prostředí `ART`, zatímco `iOS` používá uzavřené hybridní jádro `XNU`, grafiku `Metal` a jazyk `Swift`.",
      blok: 2
    },
    {
      id: "20-04",
      typ: "abcd",
      otazka: "Jak se jmenují vestavěné hlasové čtečky obrazovky pro nevidomé uživatele v systémech `Android` a `iOS`?",
      moznosti: [
        "`Orca` na Androidu a `NVDA` na iOS",
        "`JAWS` na Androidu a `BRLTTY` na iOS",
        "`Gemini` na Androidu a `Siri` na iOS",
        "`TalkBack` na Androidu a `VoiceOver` na iOS"
      ],
      spravne: 3,
      vysvetleni: "Oba mobilní systémy obsahují vestavěnou čtečku obrazovky se speciálními dotykovými gesty přímo v nastavení přístupnosti: na Androidu `TalkBack` a na iOS `VoiceOver`.",
      blok: 3
    },
    {
      id: "20-05",
      typ: "abcd",
      otazka: "Co je nutné udělat těsně před spuštěním továrního resetu při prodeji telefonu, aby nový majitel nenarazil na ochranu `FRP` nebo `Zámek aktivace`?",
      moznosti: [
        "Sedmkrát klepnout na `Číslo sestavení` a povolit `Ladění USB`",
        "Ručně se odhlásit z účtu `Google` nebo `Apple Účtu` (čímž se vypne ochrana `Najít`)",
        "Zapnout limit nabíjení na `80 %` a deaktivovat režim `Doze`",
        "Nastavit v síti `Soukromý DNS` na adresu `one.one.one.one`"
      ],
      spravne: 1,
      vysvetleni: "Neodhlásí-li se původní majitel před resetem z účtu Google nebo Apple, aktivuje se ochrana proti krádeži (`FRP` / `Zámek aktivace`), která bez původního hesla telefon zablokuje.",
      blok: 4
    },
    {
      id: "20-06",
      typ: "abcd",
      otazka: "Proč vývojáři nahrávají do obchodu `Google Play` formát `AAB` (Android App Bundle) místo jednoho univerzálního balíku `APK`?",
      moznosti: [
        "`AAB` umožňuje spouštět stejnou aplikaci bez úprav také na telefonech s `iOS`",
        "Obchod z `AAB` vygeneruje a uživateli pošle jen součásti pro jeho konkrétní CPU a displej, čímž zmenší objem stahování",
        "`AAB` obchází kontrolu `Google Play Protect` a izolaci v `sandboxu`",
        "`AAB` slouží výhradně pro instalaci aplikací přes `AltStore PAL` v rámci EU `DMA`"
      ],
      spravne: 1,
      vysvetleni: "Na rozdíl od univerzálního `APK` se zdroji pro všechny architektury sestaví Google Play z `AAB` pro konkrétní telefon jen potřebný zlomek dat (např. pro `ARM64` a dané rozlišení).",
      blok: 5
    },
    {
      id: "20-07",
      typ: "abcd",
      otazka: "Jakým způsobem izoluje `Android` v rámci `sandboxu` jednotlivé nainstalované aplikace od sebe?",
      moznosti: [
        "Každá aplikace běží v samostatném hypervizoru `Hyper-V`",
        "Aplikace jsou od sebe odděleny pouze PIN kódem v `Možnostech pro vývojáře`",
        "Každá aplikace dostane vlastní unikátní linuxové `UID` a soukromý datový adresář",
        "Všechny aplikace sdílejí stejné `UID`, ale používají vlastní `Soukromý DNS`"
      ],
      spravne: 2,
      vysvetleni: "Android využívá linuxový model izolace: každé aplikaci přidělí vlastní `UID` a soukromý datový adresář, takže bez výslovného souhlasu nemůže číst data jiné aplikace.",
      blok: 5
    },
    {
      id: "20-08",
      typ: "abcd",
      otazka: "Co je hlavním účelem podnikové správy `MDM` (např. `Android Enterprise` nebo `Apple Business Manager`) na pracovním telefonu?",
      moznosti: [
        "Oddělit šifrovaný pracovní profil od soukromých dat a umožnit vzdálené vymazání pouze firemního kontejneru",
        "Odemknout práva `root` a `jailbreak` pro neomezenou instalaci souborů `.apk`",
        "Vypnout souborové šifrování `FBE`, aby měl správce přístup k soukromým zprávám",
        "Deaktivovat dvoufázové ověřování `2FA` u všech firemních účtů"
      ],
      spravne: 0,
      vysvetleni: "Nástroje `MDM` (např. Microsoft Intune, Jamf) oddělují šifrovaný pracovní kontejner od soukromého prostoru uživatele a při ztrátě zařízení či odchodu zaměstnance dovolují smazat jen firemní data.",
      blok: 6
    },
    {
      id: "20-09",
      typ: "pn",
      otazka: "První telefon se systémem `Android 1.0` (`HTC Dream` / `T-Mobile G1`) vyšel v roce 2008, tedy ve stejném roce, kdy Apple spustil obchod `App Store`.",
      spravne: true,
      vysvetleni: "Apple otevřel `App Store` v červenci 2008 (rok po prvním iPhonu) a v říjnu 2008 byl uveden první smartphone s `Androidem 1.0` (`HTC Dream` / `T-Mobile G1`).",
      blok: 1
    },
    {
      id: "20-10",
      typ: "pn",
      otazka: "Na Androidu lze v systémovém nastavení sítě zapnout `Soukromý DNS` (`DNS-over-TLS`) bez nutnosti instalovat aplikaci třetí strany.",
      spravne: true,
      vysvetleni: "Android podporuje `Soukromý DNS` (`DNS-over-TLS`, např. `one.one.one.one` nebo `dns.quad9.net`) přímo v `Nastavení → Síť a internet`.",
      blok: 4
    },
    {
      id: "20-11",
      typ: "pn",
      otazka: "Získání práv `root` na Androidu nebo provedení `jailbreaku` na iOS zvyšuje důvěryhodnost zařízení pro bankovní aplikace díky posílení kontroly `Play Integrity`.",
      spravne: false,
      vysvetleni: "`Root` a `jailbreak` vypínají ochranu `sandboxu` a obcházejí ověřování integrity (`Play Integrity`), kvůli čemuž bankovní aplikace a mobilní platby přestávají fungovat.",
      blok: 6
    },
    {
      id: "20-12",
      typ: "karta",
      otazka: "Jaký je rozdíl mezi otevřeným základem `AOSP` a licencovaným balíkem `GMS` v ekosystému Android?",
      odpoved: "`AOSP` (Android Open Source Project) je bezplatný otevřený základ systému pod licencí Apache 2.0, zatímco `GMS` je licencovaný proprietární balík služeb Googlu (Google Play, Mapy, Gmail).",
      blok: 2
    },
    {
      id: "20-13",
      typ: "karta",
      otazka: "Jak na telefonu s Androidem odemknete nabídku `Možnosti pro vývojáře` (pro zapnutí `Ladění USB` a práci s `ADB`)?",
      odpoved: "V `Nastavení → Informace o telefonu` sedmkrát klepnete na `Číslo sestavení` a zadáte PIN zámku obrazovky.",
      blok: 4
    },
    {
      id: "20-14",
      typ: "karta",
      otazka: "Jaký je rozdíl mezi instalačními formáty `APK`, `AAB` a `IPA`?",
      odpoved: "`APK` je tradiční instalační balík pro Android, `AAB` (Android App Bundle) je modulární formát pro Google Play generující menší stažení na míru zařízení a `IPA` je instalační formát aplikací pro `iOS`.",
      blok: 5
    }
  ]
});
