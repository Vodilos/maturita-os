window.QUESTIONS = window.QUESTIONS || [];

/* ============================ 1. Operační systém ============================ */
window.QUESTIONS.push({
  id: 1,
  skupina: "Obecné",
  nazev: "Operační systém. Přehled, systémové požadavky, stavba, funkce, uživatelské rozhraní.",
  bloky: [
    {
      nadpis: "Úvod – co je operační systém",
      minuty: 1,
      body: [
        "Operační systém (OS) je základní systémový software, který řídí činnost hardwaru počítače a vytváří prostředí, ve kterém běží aplikace a pracuje uživatel. Spouští se jako první a běží po celou dobu provozu počítače.",
        "Je zprostředkovatelem mezi třemi vrstvami: hardware (procesor, paměť, disky, periferie) – operační systém – aplikace a uživatel. Aplikace nemusí znát detaily hardwaru, využívají služby OS přes systémová volání a API.",
        "Dvě hlavní role OS: správce prostředků (přiděluje procesor, paměť, disk a zařízení více programům spravedlivě a bezpečně) a rozšířený (virtuální) stroj (skrývá složitost hardwaru za jednoduché pojmy jako soubor, proces, okno).",
        "Osnova výkladu: přehled a typy OS, systémové požadavky, stavba, funkce a uživatelské rozhraní."
      ],
      priklady: [
        "Bez OS by každý textový editor musel sám umět ovládat konkrétní model disku a klávesnice – OS to řeší jednou pro všechny programy pomocí ovladačů."
      ]
    },
    {
      nadpis: "Přehled operačních systémů",
      minuty: 2.5,
      body: [
        "Rodina Windows (Microsoft): MS-DOS 1981 → Windows 1.0–3.x (grafická nadstavba nad DOSem) → Windows 95/98/Me (hybrid 16/32 bit) → řada Windows NT (1993, NT 4.0, 2000, XP 2001, Vista, 7, 8, 10, 11) s moderním 32/64bitovým jádrem. Windows 10 mělo podporu ukončenou v říjnu 2025, aktuální je Windows 11 (2021). Serverová řada: Windows Server 2019/2022/2025.",
        "Unixové systémy: Unix vznikl 1969 v Bell Labs (Ken Thompson, Dennis Ritchie), z něj BSD (FreeBSD, OpenBSD), komerční Solaris, AIX, HP-UX. Základ jsou jednoduché nástroje, víceuživatelský provoz a „všechno je soubor“.",
        "Linux: jádro vytvořil Linus Torvalds v roce 1991 (licence GPL, open source). Kompletní systém se skládá z jádra a GNU nástrojů a šíří se jako distribuce – Debian, Ubuntu, Fedora, Red Hat Enterprise Linux, Arch, Linux Mint. Dominuje na serverech, superpočítačích a v Androidu.",
        "Apple: macOS (dříve Mac OS X, od 2001, unixový základ Darwin/XNU) a iOS/iPadOS (2007). Google Android (od 2008, upravené linuxové jádro) je nejrozšířenějším mobilním OS na světě.",
        "Dělení podle určení a vlastností: jednouživatelské × víceuživatelské, jednoúlohové (DOS) × víceúlohové (multitasking), desktopové, serverové, mobilní, vestavěné (router, TV, auto) a systémy reálného času – RTOS (FreeRTOS, QNX), které garantují odezvu v daném čase. Dále dávkové, distribuované a síťové systémy.",
        "Podle licence: proprietární (Windows, macOS) × svobodné/open source (Linux, BSD). Podle architektury: 16bitové, 32bitové a 64bitové (x86, x86-64, ARM)."
      ],
      priklady: [
        "Stolní PC: Windows 11 nebo Ubuntu; webový server: Debian/Ubuntu Server nebo Windows Server; chytrý telefon: Android či iOS; průmyslový automat: RTOS."
      ]
    },
    {
      nadpis: "Systémové požadavky",
      minuty: 2,
      body: [
        "Systémové požadavky jsou minimální (a doporučené) parametry hardwaru, které výrobce OS uvádí pro jeho instalaci a rozumný chod: architektura a frekvence procesoru, velikost operační paměti (RAM), volné místo na disku, grafická karta/rozlišení, firmware (BIOS/UEFI), další prvky jako TPM.",
        "Windows 11: 64bitový procesor min. 1 GHz se 2 a více jádry, 4 GB RAM, 64 GB úložiště, firmware UEFI se Secure Boot, čip TPM 2.0 a grafika kompatibilní s DirectX 12/WDDM 2.0. Právě TPM 2.0 a UEFI vyřadily řadu starších počítačů.",
        "Windows 10: 1 GHz procesor, 1 GB RAM (32 bit) nebo 2 GB RAM (64 bit), 16 GB (32 bit) / 32 GB (64 bit) disku. Ubuntu Desktop 24.04 LTS: dvoujádrový 2 GHz procesor, 4 GB RAM, cca 25 GB disku.",
        "Lehké linuxové distribuce (Lubuntu, Puppy, Alpine) a servery bez grafiky mají požadavky řádově menší, desítky až stovky MB RAM. MS-DOS vystačil s 640 kB RAM a disketou.",
        "Rozlišujeme minimální požadavky (systém se spustí) a doporučené (pohodlná práce); skutečné nároky rostou s aplikacemi, antiviry a počtem otevřených programů. Před nákupem/instalací je nutné požadavky ověřit, u Windows např. nástrojem Kontrola stavu počítače (PC Health Check)."
      ],
      priklady: [
        "Počítač s 2 GB RAM, bez TPM a s 32bitovým procesorem nesplní Windows 11 – lze nasadit Linux (např. Xubuntu) nebo zůstat u staršího systému."
      ]
    },
    {
      nadpis: "Stavba operačního systému",
      minuty: 3,
      body: [
        "Jádro (kernel) je nejnižší, privilegovaná část OS. Běží v režimu jádra (kernel mode, ring 0 procesoru) s plným přístupem k hardwaru, aplikace běží v uživatelském režimu (user mode, ring 3) s omezenými právy. Chybná aplikace tak nezhroutí celý systém.",
        "Vrstvený model: hardware → firmware (BIOS/UEFI) → zavaděč (bootloader: Windows Boot Manager, GRUB) → vrstva abstrakce hardwaru (HAL) → jádro (správa procesů, paměti, I/O) → ovladače zařízení → systémová volání/API → systémové služby (Windows services, démoni v Linuxu) → shell a grafické rozhraní → aplikace.",
        "Typy architektury jádra: monolitické (celý OS včetně ovladačů v jednom prostoru jádra, rychlé – Linux, klasický Unix), mikrojádro (v jádře jen minimum – plánování, paměť, komunikace; ostatní jako samostatné procesy; stabilní, ale pomalejší – Minix, QNX) a hybridní (Windows NT, macOS/XNU).",
        "Hlavní komponenty jádra: správce procesů (plánovač), správce paměti, souborový systém (VFS), subsystém vstupu/výstupu s ovladači, síťový zásobník a bezpečnostní podsystém. Linux umí za běhu zavádět moduly jádra.",
        "Ovladač (driver) je software, který překládá obecné příkazy OS na instrukce konkrétního zařízení. Vrstva HAL u Windows umožňuje stejnému jádru běžet na různém hardwaru.",
        "Windows konkrétně: jádro ntoskrnl.exe, hal.dll, ovladače *.sys, služby spravuje Správce řízení služeb, konfigurace je v registrech, shell je Explorer; v Linuxu: jádro vmlinuz, init/systemd, shell bash, správa balíčků apt/dnf."
      ],
      priklady: [
        "Při startu: UEFI → zavaděč → jádro → ovladače → init/systemd či služby Windows → přihlašovací obrazovka → shell.",
        "Příkaz uname -r vypíše verzi jádra Linuxu; ve Windows ukazuje verzi příkaz ver nebo winver."
      ]
    },
    {
      nadpis: "Funkce operačního systému I – procesy, paměť, soubory",
      minuty: 2,
      body: [
        "Správa procesů: proces je běžící program s vlastním adresním prostorem, vlákno je jednotka vykonávání uvnitř procesu. OS vytváří a ukončuje procesy a plánovačem přiděluje procesoru čas. Stavy procesu: nový, připravený, běžící, čekající, ukončený. Algoritmy: round-robin, priority, fronty. Moderní OS používají preemptivní multitasking, kdy systém může úlohu přerušit.",
        "Správa paměti: přidělování a uvolňování RAM programům, ochrana adresních prostorů proti sobě a virtuální paměť – stránkování a odkládací soubor (pagefile.sys ve Windows, swap v Linuxu), takže programy mohou používat víc paměti, než je fyzicky k dispozici.",
        "Správa souborů: souborový systém, tvorba adresářů, jmen, atributů, práv, alokace místa na disku a přístup k datům (otevření, čtení, zápis, zamykání).",
        "Správa zařízení (I/O): ovladače, přerušení (IRQ), DMA, vyrovnávací paměti, fronty tisku (spooling), Plug and Play."
      ],
      priklady: [
        "Správce úloh (Ctrl+Shift+Esc) ve Windows nebo příkazy top/htop/ps v Linuxu ukazují procesy, zátěž CPU a RAM; příkaz kill/taskkill proces ukončí."
      ]
    },
    {
      nadpis: "Funkce operačního systému II – bezpečnost, síť, ostatní",
      minuty: 1,
      body: [
        "Bezpečnost a správa uživatelů: účty, hesla, skupiny, přístupová práva k souborům (ACL v NTFS, rwx v Linuxu), oddělení administrátora (UAC ve Windows, sudo v Linuxu), šifrování disku, firewall.",
        "Síťové služby: protokolový zásobník TCP/IP, sdílení souborů a tiskáren, vzdálená správa (RDP, SSH), DHCP klient, DNS.",
        "Další funkce: zavedení systému (boot), ošetření chyb a výjimek, ukládání logů (Prohlížeč událostí, journald, /var/log), správa napájení, aktualizace systému a poskytování uživatelského rozhraní."
      ],
      priklady: [
        "V Linuxu chmod 640 soubor nastaví vlastníkovi čtení a zápis, skupině čtení, ostatním nic."
      ]
    },
    {
      nadpis: "Uživatelské rozhraní",
      minuty: 2,
      body: [
        "Uživatelské rozhraní (UI) je způsob, jakým člověk komunikuje se systémem. Hlavní druhy: příkazový řádek (CLI), textové (TUI), grafické (GUI), dotykové a hlasové.",
        "CLI: uživatel píše příkazy interpretu (shellu) – cmd.exe, PowerShell, bash, zsh. Je efektivní, skriptovatelný a nenáročný na zdroje, ale vyžaduje znalost příkazů. Typické pro servery a MS-DOS.",
        "GUI: pracovní plocha, okna, ikony, nabídky a ukazatel myši (WIMP – Windows, Icons, Menus, Pointer). Pochází z Xerox PARC (Alto, 1973), rozšířil ho Apple Macintosh (1984) a Windows. Je intuitivní. V Linuxu jsou grafická prostředí oddělená od jádra: GNOME, KDE Plasma, Xfce, nad grafickým serverem X11 nebo Wayland.",
        "Dotykové a mobilní rozhraní (Android, iOS) – gesta, virtuální klávesnice; hlasoví asistenti a rozhraní pro handicapované (čtečky obrazovky, lupa, Narrátor, titulky) zajišťují přístupnost.",
        "Textové rozhraní s menu (TUI): Midnight Commander, nano, BIOS Setup. Každý typ je kompromis mezi snadností učení a efektivitou ovládání."
      ],
      priklady: [
        "Stejný úkol: zkopírovat soubory – v GUI myší v Průzkumníku, v CLI příkazem copy (Windows) nebo cp (Linux), v PowerShellu Copy-Item."
      ]
    },
    {
      nadpis: "Závěr",
      minuty: 1.5,
      body: [
        "Shrnutí: operační systém je základní software, který spravuje hardware, přiděluje prostředky aplikacím, zajišťuje bezpečnost a nabízí uživatelské rozhraní.",
        "Existují různé rodiny (Windows, Linux/Unix, macOS, mobilní) s rozdílnými nároky a architekturami (monolitické, mikro, hybridní jádro).",
        "Při výběru OS se rozhoduje podle účelu, hardwaru (systémové požadavky), licence, bezpečnosti, dostupnosti aplikací a ovladačů a znalostí uživatele.",
        "Trendy: virtualizace a kontejnery (Hyper-V, VirtualBox, Docker), cloudové a mobilní systémy, 64bitové ARM procesory, zvyšující se důraz na bezpečnost (TPM, Secure Boot)."
      ],
      priklady: []
    }
  ],
  doplnujici: [
    "Jaký je rozdíl mezi jádrem operačního systému a shellem?",
    "Čím se liší monolitické jádro od mikrojádra? Do které skupiny patří Linux a Windows?",
    "Co je virtuální paměť a k čemu slouží odkládací soubor?",
    "Co je preemptivní multitasking a čím se liší od kooperativního?",
    "Proč Windows 11 vyžaduje TPM 2.0 a UEFI s Secure Boot?"
  ]
});

/* ============================ 2. Souborový systém ============================ */
window.QUESTIONS.push({
  id: 2,
  skupina: "Obecné",
  nazev: "Souborový systém. Základní pojmy, typy a jejich charakteristiky (omezení, žurnálování, kvóty a další), organizace dat na disku.",
  bloky: [
    {
      nadpis: "Úvod – k čemu je souborový systém",
      minuty: 1,
      body: [
        "Souborový systém (file system, FS) je způsob, jakým operační systém ukládá, pojmenovává, organizuje a vyhledává data na paměťovém médiu (HDD, SSD, flash disk, optický disk). Bez něj by disk byl jen posloupnost bajtů.",
        "Zajišťuje: pojmenování souborů, hierarchii adresářů, evidenci volného a obsazeného místa, metadata (velikost, časy, atributy, práva) a často též ochranu dat a spolehlivost.",
        "Osnova: základní pojmy, organizace dat na disku, přehled typů (FAT, exFAT, NTFS, ext, další) a jejich charakteristiky – omezení, žurnálování, kvóty a další vlastnosti."
      ],
      priklady: [
        "Každý svazek je naformátován jedním FS; flash disk obvykle exFAT či FAT32, systémový disk Windows NTFS, Linuxu ext4."
      ]
    },
    {
      nadpis: "Základní pojmy",
      minuty: 2,
      body: [
        "Soubor je pojmenovaná posloupnost dat uložená na médiu; má jméno, příponu (typ), velikost a atributy. Adresář (složka) je soubor/struktura obsahující seznam jiných souborů a adresářů – vzniká stromová hierarchie s kořenovým adresářem (C:\\ ve Windows, / v Linuxu).",
        "Cesta určuje umístění souboru: absolutní (od kořene, C:\\Users\\Jan\\text.txt, /home/jan/text.txt) nebo relativní (vzhledem k aktuálnímu adresáři, např. ..\\obrazky). Windows používají zpětné lomítko a písmena jednotek, Linux lomítko a jeden strom, do něhož se připojují (mountují) disky.",
        "Metadata: velikost, datum vytvoření/změny/přístupu, atributy (R – jen pro čtení, H – skrytý, S – systémový, A – archivní), vlastník a přístupová práva (ACL v NTFS, rwx v Linuxu).",
        "Sektor je nejmenší fyzická jednotka disku (512 B, u novějších disků 4 kB). Cluster (alokační jednotka, blok) je nejmenší jednotka, kterou FS přiděluje souborům – násobek sektorů (typicky 4 kB). Soubor vždy zabere celý počet clusterů, takže vzniká „slack“ – nevyužitý zbytek posledního clusteru.",
        "Další pojmy: formátování (vytvoření FS na oddílu), oddíl (partition), svazek (volume), fragmentace (soubor rozložený do nesouvislých clusterů), odkazy (pevné a symbolické; zástupce .lnk), kořenový adresář, přípojný bod (mount point), i-uzel (inode) v Unixu."
      ],
      priklady: [
        "Soubor o velikosti 1 kB na disku s clusterem 4 kB zabere 4 kB; 10 000 takových souborů plýtvá ~30 MB.",
        "Podle jména: CON, PRN a NUL jsou ve Windows rezervovaná jména zařízení; Linux rozlišuje malá a velká písmena (a.txt ≠ A.txt), Windows ne."
      ]
    },
    {
      nadpis: "Organizace dat na disku",
      minuty: 3,
      body: [
        "Fyzická struktura: u HDD plotny, stopy, sektory (a válce); SSD používá flash buňky, stránky a bloky, o mapování se stará řadič (FTL) a použít se má příkaz TRIM. Logicky vidí OS disk jako pole číslovaných sektorů (LBA).",
        "Rozdělení disku na oddíly: MBR (Master Boot Record, 1. sektor disku, 512 B = 446 B zaváděcí kód + 64 B tabulka 4 oddílů + podpis 55AA; max. 4 primární oddíly nebo 3 primární + 1 rozšířený s logickými disky; limit 2 TB). GPT (GUID Partition Table, součást UEFI; záloha tabulky na konci disku, standardně 128 oddílů, kapacity v řádu zettabajtů, kontrolní součty CRC).",
        "Formátování: nízkoúrovňové (výrobce, vytvoření sektorů) a vysokoúrovňové (vytvoření FS – boot sektor, tabulky alokace, kořenový adresář). Rychlé formátování jen vytvoří prázdné struktury, data zůstávají fyzicky na disku.",
        "Evidence obsazení místa: bitmapa volných clusterů (NTFS $Bitmap, ext4), nebo tabulka FAT, jejíž položky tvoří řetězec clusterů souboru. Metody alokace: souvislá (rychlá, ale vzniká externí fragmentace), zřetězená (FAT, spojový seznam) a indexovaná (i-uzly v ext, MFT v NTFS).",
        "Adresářová položka obsahuje jméno a odkaz na první cluster (FAT) nebo na i-uzel/záznam MFT. U FAT má položka 32 B (jméno 8.3, atributy, čas, první cluster, velikost).",
        "Fragmentace zpomaluje HDD (pohyb hlav) – řeší ji defragmentace; u SSD se nedefragmentuje (zbytečně opotřebovává), pouze TRIM. Ukládání dat podporuje i vyrovnávací paměť (cache) – proto je nutné zařízení „bezpečně odebrat“."
      ],
      priklady: [
        "Disk 4 TB nelze celý využít s MBR (limit 2 TB při sektoru 512 B) – použije se GPT.",
        "Linux: lsblk, fdisk -l, parted; Windows: diskpart, Správa disků (diskmgmt.msc)."
      ]
    },
    {
      nadpis: "Souborové systémy FAT, FAT32 a exFAT",
      minuty: 2,
      body: [
        "FAT (File Allocation Table) – vznikl koncem 70. let pro MS-DOS. Struktura svazku: boot sektor, dvě kopie tabulky FAT (záloha), kořenový adresář (u FAT12/16 pevné velikosti) a datová oblast rozdělená na clustery. Položka FAT říká, který cluster následuje (zřetězený seznam) či konec souboru.",
        "FAT12 (diskety, 1,44 MB; 12bitové položky), FAT16 (max. 2 GB oddíl u standardního clusteru 32 kB, soubor max. 2 GB, jména 8.3 – 8 znaků + 3 přípona) a FAT32 (28 bitů pro adresaci clusteru, Windows 95 OSR2; max. soubor 4 GiB − 1 B, dlouhá jména až 255 znaků (VFAT), Windows ale umí formátovat jen do 32 GB, teoreticky až 2 TB).",
        "exFAT (2006, Windows Vista SP1/XP SP2): určený pro flash disky a SD karty, soubory prakticky bez omezení (teoreticky 16 EiB), vhodný pro velké video; podporují ho Windows, macOS, Linux i fotoaparáty. Nemá žurnálování ani práva.",
        "Vlastnosti FAT: jednoduchost, vysoká kompatibilita (přenosná média, UEFI oddíl ESP je FAT32), ale chybí oprávnění, žurnálování, šifrování i kvóty, vyšší fragmentace, malá odolnost proti chybám."
      ],
      priklady: [
        "Film 6 GB nelze zkopírovat na flash disk s FAT32 (limit 4 GiB) – je potřeba exFAT nebo NTFS."
      ]
    },
    {
      nadpis: "Souborový systém NTFS",
      minuty: 2,
      body: [
        "NTFS (New Technology File System) – od Windows NT 3.1 (1993), standard moderních Windows. Základem je hlavní tabulka souborů MFT ($MFT), kde má každý soubor/adresář záznam (typicky 1 kB) s atributy; malé soubory se vejdou přímo do záznamu. Systémové metasoubory: $MFT, $MFTMirr (záloha), $LogFile (žurnál), $Bitmap, $Boot, $Volume.",
        "Limity: názvy do 255 znaků (Unicode, UTF-16), cesta až 32 767 znaků, velikost svazku i souboru teoreticky až 16 EiB, v praxi omezeno implementací (u clusteru 64 kB kolem 256 TB). Rozlišuje velikost písmen jen volitelně.",
        "Funkce: žurnálování metadat, přístupová práva (ACL) pro uživatele a skupiny, kvóty, komprese, šifrování souborů (EFS), pevné odkazy, symbolické odkazy a junctions, alternativní datové proudy (ADS), řídké soubory, stínové kopie (VSS) a sledování změn (USN journal).",
        "Nevýhody: ve Windows plná podpora, na macOS pouze čtení (bez ovladače třetí strany), v Linuxu přes ovladač ntfs-3g/ntfs3; fragmentace, režie pro malá média."
      ],
      priklady: [
        "Příkaz icacls soubor ukáže přístupová práva (ACL); fsutil, chkdsk /f kontrola; compact, cipher pro kompresi/šifrování."
      ]
    },
    {
      nadpis: "Linuxové a další souborové systémy",
      minuty: 2,
      body: [
        "ext2 (1993, bez žurnálu) → ext3 (2001, přidává žurnál, max. soubor 2 TiB, svazek 16 TiB) → ext4 (2008, výchozí pro většinu distribucí): extenty (souvislé úseky místo seznamu bloků), zpožděná alokace, soubor až 16 TiB, svazek až 1 EiB, jméno 255 bajtů, žurnálování s více režimy.",
        "Struktura ext: svazek je rozdělen na skupiny bloků, každá má bitmapy, tabulku i-uzlů (inode) a datové bloky; superblok obsahuje parametry FS. I-uzel nese metadata (vlastník, práva rwx, časy, odkazy na bloky) – ale ne jméno souboru, to je v adresáři. Počet i-uzlů je určen při formátování.",
        "Další systémy: XFS (výkonný na velkých datech), Btrfs a ZFS (copy-on-write, snímky, kontrolní součty, RAID, komprese), APFS (Apple, od 2017), HFS+, ReFS (Windows Server, odolnost), ISO 9660/UDF (CD, DVD, Blu-ray), tmpfs (v RAM), síťové NFS, SMB/CIFS.",
        "Linux používá jednotný strom adresářů (/, /home, /etc, /var, /usr, /boot) a vrstvu VFS, díky níž lze připojit různé FS příkazem mount. Rozlišuje malá a velká písmena, soubory se skrytým jménem začínají tečkou."
      ],
      priklady: [
        "Linux: mkfs.ext4 /dev/sdb1, mount /dev/sdb1 /mnt, df -h, fsck, tune2fs.",
        "Snímek (snapshot) v Btrfs vznikne okamžitě a nezabere místo, dokud se data nezmění."
      ]
    },
    {
      nadpis: "Žurnálování, kvóty a další vlastnosti",
      minuty: 2,
      body: [
        "Žurnálování: před provedením změny metadat (případně i dat) FS zapíše záměr do žurnálu (logu). Při pádu nebo výpadku proudu se po startu žurnál přehraje či zahodí a FS se vrátí do konzistentního stavu během sekund, bez zdlouhavé kontroly (chkdsk, fsck) celého disku. Mají ho NTFS, ext3/ext4, XFS, JFS, HFS+; FAT ne.",
        "Režimy ext4: journal (loguje data i metadata, nejbezpečnější, pomalý), ordered (výchozí – metadata po zápisu dat) a writeback (nejrychlejší, nejméně bezpečný). Žurnál zajišťuje konzistenci FS, ale nezaručuje zálohu uživatelských dat.",
        "Kvóty omezují prostor, který může zabrat uživatel nebo skupina. V NTFS se nastavují per svazek a uživatele (Vlastnosti disku → Kvóta, soft limit s varováním, hard limit s blokací zápisu); v Linuxu usrquota/grpquota, nástroje quota, edquota, repquota. Využití: servery, sdílené disky, domovské adresáře.",
        "Další vlastnosti: komprese (NTFS, Btrfs, ZFS), šifrování (EFS, BitLocker na úrovni svazku, LUKS), přístupová práva a ACL, odkazy, snímky a stínové kopie, deduplikace, kontrolní součty dat, podpora TRIM pro SSD, rozlišování velikosti písmen, nastavitelná velikost clusteru.",
        "Srovnání omezení: FAT32 – soubor < 4 GiB, bez práv; exFAT – bez omezení v praxi, bez žurnálu; NTFS – žurnál, práva, kvóty, EFS; ext4 – žurnál, práva rwx, kvóty, extenty."
      ],
      priklady: [
        "Po výpadku proudu s NTFS/ext4 počítač naběhne do pár sekund; s FAT32 často spustí kontrolu disku a mohou vzniknout ztracené řetězce clusterů (soubory FILE0000.CHK).",
        "Správce nastaví studentům kvótu 5 GB; po překročení hard limitu systém další zápis odmítne."
      ]
    },
    {
      nadpis: "Závěr",
      minuty: 1,
      body: [
        "Souborový systém určuje, jak jsou data na disku organizována, jak velké soubory a svazky lze použít a jak jsou data chráněna.",
        "Volba závisí na účelu: FAT32/exFAT pro přenosná média a kompatibilitu, NTFS pro Windows, ext4 (případně Btrfs, XFS) pro Linux, APFS pro macOS.",
        "Moderní FS přidávají žurnálování, práva, kvóty, šifrování, snímky a kontrolní součty; jejich správné použití spolu se zálohováním chrání data."
      ],
      priklady: []
    }
  ],
  doplnujici: [
    "Proč nelze na flash disk s FAT32 uložit soubor větší než 4 GB a čím to nahradit?",
    "Čím se liší MBR a GPT? Jaká jsou omezení MBR?",
    "Co je žurnálování a jak pomáhá po výpadku napájení? Zaručuje, že neztratím data?",
    "Co je to cluster, i-uzel (inode) a MFT?",
    "Jak funguje fragmentace a proč se u SSD nedefragmentuje?"
  ]
});

/* ============================ 3. MS DOS ============================ */
window.QUESTIONS.push({
  id: 3,
  skupina: "DOS",
  nazev: "MS DOS. Základní vlastnosti, historie, struktura, hlášení systému, konfigurační soubory config.sys a autoexec.bat, práce v příkazovém řádku.",
  bloky: [
    {
      nadpis: "Úvod a základní vlastnosti",
      minuty: 1.5,
      body: [
        "MS-DOS (Microsoft Disk Operating System) je jednouživatelský a jednoúlohový (single-tasking) operační systém s textovým příkazovým řádkem pro počítače IBM PC a kompatibilní s procesory x86. Dominoval osobním počítačům v letech 1981–1995.",
        "Pracuje v 16bitovém reálném režimu procesoru; adresuje jen 1 MB paměti, z toho pro programy pouze 640 kB (konvenční paměť). Neumí multitasking, nemá ochranu paměti ani uživatelské účty a oprávnění.",
        "Ovládání: příkazy v příkazovém řádku (interpret COMMAND.COM) a dávkové soubory .BAT. Disky se značí písmeny (A:, B: diskety, C: pevný disk), souborové systémy FAT12/FAT16, jména souborů ve formátu 8.3 (8 znaků jména + 3 znaky přípony), nerozlišuje velká a malá písmena.",
        "Výhody: velmi malé nároky (jádro v desítkách kB, stačí disketa a 64–640 kB RAM), rychlost a přímý přístup k hardwaru; nevýhody: žádný multitasking, omezení paměti, nulová bezpečnost, textové ovládání. Dnes se používá ve vestavěných zařízeních, pro firmware aktualizace a emulaci (DOSBox, FreeDOS)."
      ],
      priklady: [
        "Typický příkaz: C:\\> DIR /P vypíše obsah adresáře po stránkách."
      ]
    },
    {
      nadpis: "Historie MS-DOS",
      minuty: 2,
      body: [
        "Původ: v roce 1980 hledala IBM operační systém pro svůj první osobní počítač IBM PC (1981). Microsoft (Bill Gates) koupil systém QDOS/86-DOS, který napsal Tim Paterson ze Seattle Computer Products, upravil jej a dodával jako PC DOS (pro IBM) a MS-DOS (pro ostatní výrobce klonů). Microsoft si ponechal právo licencovat systém i jiným firmám, což vedlo k rozmachu klonů PC.",
        "Verze: 1.0 (1981; 160 kB diskety, bez adresářů), 2.0 (1983; hierarchické adresáře, pevné disky, IBM PC/XT, FAT12, ovladače v CONFIG.SYS), 3.0 (1984; PC/AT, diskety 1,2 MB), 3.1 (síť), 3.3 (1987; více oddílů, kódové stránky, Czech/Slovak podpora), 4.0 (1988; DOS Shell, oddíly > 32 MB), 5.0 (1991; HIMEM, využití horní a vysoké paměti, DOS=HIGH, UNDELETE, QBasic, EDIT), 6.0 (1993; DoubleSpace komprese disku, MemMaker, antivir MSAV), 6.22 (1994; poslední samostatná verze, DriveSpace).",
        "Konkurence: DR-DOS (Digital Research), Novell DOS, PC DOS (IBM), později open source FreeDOS (od 1994). Nad DOSem vznikla grafická nadstavba Windows 1.0–3.x (1985–1992), které byly spouštěny z DOSu příkazem WIN.",
        "Konec éry: Windows 95 (1995) integrovaly DOS 7.0 a startovaly jej při zavádění; Windows 98 (DOS 7.1) a Me (DOS 8.0, 2000) – hybridní systémy. Od Windows NT/2000/XP už DOS není základem, zůstal jen emulovaný příkazový řádek cmd.exe (ntvdm pro 16bitové aplikace u 32bitových verzí)."
      ],
      priklady: [
        "Při zavedení počítače s Windows 98 lze stisknout F8 a vybrat „Pouze příkazový řádek“ nebo spustit záchrannou disketu."
      ]
    },
    {
      nadpis: "Struktura systému, zavádění a paměť",
      minuty: 3,
      body: [
        "Základní soubory systému: IO.SYS (v PC DOS IBMBIO.COM) – rozšíření BIOSu, ovladače základních zařízení, zavádí se z disku jako první; MSDOS.SYS (IBMDOS.COM) – jádro (služby přerušení INT 21h, správa souborů a paměti); COMMAND.COM – příkazový interpret (shell) s vnitřními příkazy. Soubory IO.SYS a MSDOS.SYS mají atributy skrytý, systémový a jen pro čtení.",
        "Průběh startu: zapnutí → BIOS provede POST → načte zaváděcí sektor (MBR a boot sector aktivního oddílu) → zavede se IO.SYS → MSDOS.SYS → zpracuje se CONFIG.SYS (ovladače, nastavení) → načte se COMMAND.COM → provede se AUTOEXEC.BAT → zobrazí se výzva (prompt) C:\\>. Při startu lze klávesou F5 přeskočit konfigurační soubory, F8 je procházet po krocích.",
        "Systémová disketa se vytvoří příkazem FORMAT A: /S nebo SYS A:. Z ní lze počítač zavést při poruše disku; potřebuje alespoň IO.SYS, MSDOS.SYS a COMMAND.COM.",
        "Struktura paměti: konvenční paměť (0–640 kB, pro DOS a programy), horní paměťová oblast UMA (640 kB–1 MB, video, BIOS ROM, zde lze po použití EMM386 načíst ovladače – UMB), vysoká paměť HMA (prvních 64 kB minus 16 B nad 1 MB, kam se zavádí část DOSu příkazem DOS=HIGH), rozšířená paměť XMS (nad 1 MB, spravuje HIMEM.SYS) a expandovaná paměť EMS (stránkování po 16 kB do okna v UMA, EMM386).",
        "Programy mají přípony .COM (jednoduché, do 64 kB), .EXE (spustitelné) a .BAT (dávkové). Při zadání jména se hledá postupně v aktuálním adresáři a v adresářích z PATH, v pořadí COM, EXE, BAT.",
        "Vnitřní příkazy (součást COMMAND.COM, např. DIR, COPY, CD, DEL, TYPE) × vnější příkazy (samostatné programy na disku, např. FORMAT, FDISK, CHKDSK, XCOPY, MEM) – ty se hledají podle PATH."
      ],
      priklady: [
        "MEM /C ukáže obsazení konvenční a vyšší paměti, MEM /C /P po stránkách. Optimalizaci provedl MemMaker.",
        "Adresářová struktura: C:\\DOS (systémové nástroje), C:\\WINDOWS, C:\\TEMP, kořen obsahuje CONFIG.SYS a AUTOEXEC.BAT."
      ]
    },
    {
      nadpis: "Hlášení systému",
      minuty: 1.5,
      body: [
        "Zprávy DOSu informují o chybách v příkazech a stavu zařízení. Nejčastější: „Bad command or file name“ (Neplatný příkaz nebo jméno souboru – špatně napsaný příkaz, program není v PATH), „File not found“ (soubor nenalezen), „Access denied“ (Přístup odepřen – soubor jen pro čtení nebo adresář není prázdný), „Invalid directory“ / „Path not found“ (neplatný adresář/cesta), „Invalid drive specification“ (neplatná jednotka).",
        "Chyby disku: „Abort, Retry, Fail?“ (Přerušit, Opakovat, Selhat?) po chybě čtení/zápisu, „Not ready reading drive A:“ (jednotka není připravena – chybí disketa), „General failure reading drive A:“ (obecná chyba – nenaformátovaná nebo poškozená disketa), „Sector not found“, „Data error reading drive“, „Write protect error“ (disketa chráněna proti zápisu), „Invalid media type“, „Insufficient disk space“.",
        "Chyby při startu: „Non-system disk or disk error – Replace and strike any key when ready“ (v mechanice je disketa bez systému), „Missing operating system“ (na disku nenalezen zaváděcí kód/systém), „Bad or missing Command Interpreter“ (COMMAND.COM chybí nebo je špatně určen v SHELL), „Error in CONFIG.SYS line n“, „Bad or missing filename“ (ovladač v CONFIG.SYS nenalezen), „Insufficient memory“ / „Out of memory“, „Divide overflow“, „Packed file corrupt“.",
        "Systém také vydává pípnutí a zprávy o stavu: „Current drive is no longer valid>“, chybové kódy ERRORLEVEL lze testovat v dávkách příkazem IF ERRORLEVEL."
      ],
      priklady: [
        "Po zadání „dri“ místo „dir“ se objeví: Bad command or file name.",
        "Po startu z diskety bez systému: Non-system disk or disk error."
      ]
    },
    {
      nadpis: "Soubor CONFIG.SYS",
      minuty: 2,
      body: [
        "CONFIG.SYS je textový konfigurační soubor v kořenovém adresáři zaváděcí jednotky. DOS jej zpracuje během startu hned po jádře, před COMMAND.COM. Nastavuje parametry systému a zavádí ovladače zařízení. Každý řádek je jedna direktiva ve tvaru PŘÍKAZ=hodnota; lze psát i komentář REM.",
        "FILES=30 (kolik souborů může být současně otevřeno), BUFFERS=20 (počet diskových vyrovnávacích pamětí), LASTDRIVE=Z (poslední povolené písmeno jednotky), STACKS=9,256 (zásobníky pro hardwarová přerušení), SHELL=C:\\DOS\\COMMAND.COM C:\\DOS\\ /E:512 /P (jiný interpret nebo velikost prostředí), COUNTRY=042,852,C:\\DOS\\COUNTRY.SYS (národní nastavení – 042 pro ČSFR/ČR, později 420, 852 kódová stránka Latin-2).",
        "Paměť: DEVICE=C:\\DOS\\HIMEM.SYS (správce rozšířené paměti XMS, zpřístupní HMA), DEVICE=C:\\DOS\\EMM386.EXE NOEMS (správce UMB, případně emulace EMS), DOS=HIGH,UMB (zavede jádro DOSu do HMA a povolí UMB), DEVICEHIGH=C:\\DOS\\ANSI.SYS (ovladač zavedený do horní paměti).",
        "Ovladače: DEVICE=… načte ovladač zařízení do konvenční paměti (např. ANSI.SYS – řídicí sekvence obrazovky, MOUSE.SYS, RAMDRIVE.SYS – RAM disk, SMARTDRV.SYS – cache disku v DOSu 5, SETVER.EXE). INSTALL= spustí rezidentní program (např. SMARTDRV.EXE nebo FASTOPEN).",
        "Od DOS 6.0 lze vytvářet více konfigurací s menu: sekce [MENU] s položkami MENUITEM=nazev,popis a MENUDEFAULT, dále sekce pojmenované jako položky a [COMMON] pro společná nastavení; zvolená konfigurace je v proměnné %CONFIG% pro AUTOEXEC.BAT."
      ],
      priklady: [
        "DEVICE=C:\\DOS\\HIMEM.SYS\nDEVICE=C:\\DOS\\EMM386.EXE NOEMS\nDOS=HIGH,UMB\nFILES=30\nBUFFERS=20\nLASTDRIVE=Z\nCOUNTRY=042,852,C:\\DOS\\COUNTRY.SYS\nDEVICEHIGH=C:\\DOS\\ANSI.SYS"
      ]
    },
    {
      nadpis: "Soubor AUTOEXEC.BAT",
      minuty: 1.5,
      body: [
        "AUTOEXEC.BAT je dávkový soubor v kořenovém adresáři, který se automaticky provede po zavedení COMMAND.COM na konci startu. Obsahuje běžné příkazy DOSu: nastavení prostředí, cest, rezidentních programů a případné spuštění programu.",
        "Typické příkazy: @ECHO OFF (vypne výpis příkazů), PATH C:\\DOS;C:\\WINDOWS;C:\\UTIL (cesty, kde hledat spustitelné soubory), PROMPT $P$G (výzva s aktuální cestou a znakem >), SET TEMP=C:\\TEMP (proměnné prostředí), SET BLASTER=A220 I5 D1 (zvuková karta).",
        "Rezidentní programy: LH (LOADHIGH) C:\\DOS\\MOUSE.COM (myš do horní paměti), LH DOSKEY (historie příkazů), LH MSCDEX.EXE /D:CD1 (přístup k CD-ROM), SMARTDRV.EXE (disková cache v DOSu 6.x), KEYB (česká klávesnice) a MODE CON CP PREPARE=((852) C:\\DOS\\EGA.CPI) – kódová stránka. Nakonec lze spustit menu či program (např. WIN).",
        "Rozdíl proti CONFIG.SYS: CONFIG.SYS se čte dřív, jen nastavuje systém a zavádí ovladače, má vlastní direktivy; AUTOEXEC.BAT je normální dávka, provádí příkazy shellu. Při změně nutný restart (Ctrl+Alt+Del)."
      ],
      priklady: [
        "@ECHO OFF\nPATH C:\\DOS;C:\\WINDOWS\nPROMPT $P$G\nSET TEMP=C:\\TEMP\nLH C:\\DOS\\DOSKEY\nLH C:\\DOS\\MOUSE.COM\nKEYB CZ"
      ]
    },
    {
      nadpis: "Práce v příkazovém řádku",
      minuty: 3,
      body: [
        "Výzva (prompt) C:\\> udává aktuální jednotku a adresář. Změna jednotky: A: či C:. Příkaz se píše a potvrdí klávesou Enter; syntaxe: PŘÍKAZ [parametry] [/přepínače]. Nápověda: HELP příkaz nebo příkaz /?. Historie: šipky, F3 (poslední příkaz), DOSKEY.",
        "Práce s adresáři: DIR (výpis; přepínače /P po stránkách, /W široce, /S včetně podadresářů, /A:atributy, /O:řazení), CD (CHDIR) změna adresáře (CD .. o úroveň výš, CD \\ do kořene), MD (MKDIR) vytvoření, RD (RMDIR) smazání prázdného, DELTREE smazání včetně obsahu, TREE strom adresářů.",
        "Práce se soubory: COPY (kopírování; COPY a.txt b.txt, COPY *.txt A:\\), XCOPY (kopírování stromů, /S /E), MOVE (přesun), REN (RENAME) přejmenování, DEL (ERASE) mazání, TYPE zobrazení textu, EDIT editor, ATTRIB (atributy R, A, H, S, např. ATTRIB +R soubor), MORE, FIND, SORT.",
        "Zástupné znaky: * (libovolný počet znaků) a ? (jeden znak), např. DIR *.EXE, DEL A?C.*. Přesměrování a roury: > zápis do souboru, >> připojení, < vstup ze souboru, | předání výstupu dalšímu příkazu (DIR | SORT; TYPE a.txt | MORE).",
        "Disky: FDISK (rozdělení disku na oddíly), FORMAT A: (formátování, /S systémová, /Q rychlé, /U bezpodmínečné), SYS (přenos systému), CHKDSK / SCANDISK (kontrola a oprava), DEFRAG (defragmentace), LABEL/VOL (jmenovka), DISKCOPY, UNDELETE, MSAV (antivir). Systém: DATE, TIME, VER, MEM, CLS, SET, PATH, PROMPT.",
        "Dávkové soubory (.BAT): textový soubor s příkazy; příkazy ECHO, REM, PAUSE, GOTO návěští, IF (EXIST, ERRORLEVEL, řetězce), FOR %%A IN (…) DO, CALL, SHIFT, parametry %0–%9, proměnné %PROMPT%. Spuštění zadáním jména."
      ],
      priklady: [
        "MD C:\\PRACE → CD C:\\PRACE → COPY A:\\*.DOC → DIR /W",
        "FORMAT A: /S /Q vytvoří rychle naformátovanou systémovou disketu.",
        "Dávka ZALOHA.BAT: @ECHO OFF / XCOPY C:\\DATA A:\\DATA /S /E /Y / ECHO Hotovo / PAUSE"
      ]
    },
    {
      nadpis: "Závěr",
      minuty: 0.5,
      body: [
        "MS-DOS byl jednoduchý jednouživatelský a jednoúlohový OS s příkazovým řádkem, historicky klíčový pro rozšíření platformy PC.",
        "Jeho principy (jádro + shell, cesta PATH, přesměrování a dávkové skripty) přežívají dodnes v cmd.exe i PowerShellu.",
        "Znalost CONFIG.SYS a AUTOEXEC.BAT ilustruje práci se zaváděním ovladačů a správou konvenční, horní a rozšířené paměti."
      ],
      priklady: []
    }
  ],
  doplnujici: [
    "Čím se liší vnitřní a vnější příkazy DOSu? Uveďte příklady.",
    "Jak proběhne start MS-DOSu krok za krokem a jaké soubory se při něm zpracují?",
    "Jak je členěna paměť v MS-DOSu (conventional, UMA, HMA, XMS, EMS) a k čemu je HIMEM.SYS a EMM386.EXE?",
    "K čemu slouží direktiva DOS=HIGH,UMB, FILES, BUFFERS a LASTDRIVE v CONFIG.SYS?",
    "Co znamená hlášení „Non-system disk or disk error“ a jak ho vyřešíte?"
  ]
});

/* ============================ 4. Konfigurace počítače ============================ */
window.QUESTIONS.push({
  id: 4,
  skupina: "Obecné",
  nazev: "Konfigurace počítače. BIOS, POST, setup, registrační databáze.",
  bloky: [
    {
      nadpis: "Úvod – konfigurace počítače",
      minuty: 1,
      body: [
        "Konfigurace počítače je souhrn nastavení hardwaru a softwaru, které určují, jak počítač pracuje. Rozlišujeme konfiguraci na úrovni firmwaru základní desky (BIOS/UEFI Setup) a konfiguraci operačního systému (ovladače, registry, nastavení uživatele a aplikací).",
        "Pořadí při zapnutí: napájení → firmware (BIOS/UEFI) → POST → načtení zavaděče → operační systém, který čte svou konfiguraci (registry).",
        "Osnova: BIOS (funkce, paměť CMOS, výrobci), POST (průběh, chybová hlášení), Setup (nastavení), UEFI jako nástupce a registrační databáze Windows."
      ],
      priklady: []
    },
    {
      nadpis: "BIOS",
      minuty: 3,
      body: [
        "BIOS (Basic Input/Output System) je firmware uložený v paměti na základní desce (dříve ROM/EPROM, dnes flash EEPROM/SPI). Je to první program, který procesor po zapnutí spustí. Poskytuje základní vstupně-výstupní služby (přerušení INT 10h video, INT 13h disk, INT 16h klávesnice), které využíval např. MS-DOS.",
        "Hlavní úlohy: 1) provést test hardwaru (POST), 2) inicializovat základní zařízení (procesor, paměť, grafika, disky, klávesnice), 3) umožnit nastavení parametrů (Setup), 4) najít zaváděcí zařízení a předat řízení zavaděči (bootstrap loader) – načte se první sektor (MBR) z disku na adresu 0000:7C00, 5) poskytovat služby pro starší systémy.",
        "Nastavení se ukládá do paměti CMOS RAM (cca 64–256 B), napájené knoflíkovou baterií na desce (CR2032, 3 V, výdrž několik let). S obvodem reálného času RTC drží datum a čas. Když baterie dojde, počítač ztratí čas a nastavení a hlásí chybu (např. „CMOS checksum error“, „CMOS battery failed“).",
        "Výrobci BIOSu: AMI (American Megatrends), Award (později Phoenix-Award) a Phoenix. Podle výrobce se liší vzhled Setupu a pípací kódy.",
        "Aktualizace (flash) BIOSu – opravuje chyby, přidává podporu nových procesorů a pamětí; provádí se utilitou výrobce desky (např. z UEFI Setupu, USB flash, Windows). Je rizikové – výpadek proudu v průběhu může desku zničit; některé desky mají dvojitý BIOS (DualBIOS) nebo funkci Flashback.",
        "Reset nastavení BIOSu (Clear CMOS): propojka CLR_CMOS na desce, tlačítko, nebo vyjmutí baterie na několik minut – využije se při zapomenutém heslu nebo špatném nastavení (např. přetaktování), po které počítač nenaběhne."
      ],
      priklady: [
        "Po výměně vybité baterie CR2032 počítač opět drží čas a datum."
      ]
    },
    {
      nadpis: "POST",
      minuty: 2.5,
      body: [
        "POST (Power-On Self Test) je automatický test hardwaru, který BIOS provede po zapnutí napájení nebo restartu, ještě před zavedením OS. Ověřuje, že komponenty nutné ke spuštění fungují.",
        "Průběh: test procesoru a registrů, kontrolní součet samotného BIOSu, inicializace řadiče DMA/přerušení a časovače, test a inicializace operační paměti (počítání RAM na obrazovce), inicializace grafické karty a zobrazení, test klávesnice, detekce disků, mechanik a dalších zařízení (ISA/PCI/PCIe), poté hledání zaváděcího zařízení.",
        "Chyby POST se signalizují třemi způsoby: pípáním reproduktoru (pípací kódy), textovou hláškou na obrazovce nebo číselným kódem na diagnostické POST kartě či LED/displeji na základní desce (kódy portu 80h). Pokud selže kritická část (procesor, paměť, grafika), počítač nenaběhne.",
        "Pípací kódy (liší se podle výrobce!). Award/Phoenix: jedno krátké pípnutí = vše v pořádku, jedno dlouhé + dvě krátké = chyba grafické karty, opakované dlouhé = chyba paměti, nepřetržitý tón = napájení/paměť. AMI (starší verze): 1 krátké = chyba obnovování DRAM (u novějších AMI/UEFI 1 krátké = POST OK), 3 krátká = chyba základní 64 kB paměti, 5 = chyba procesoru, 6 = chyba klávesnicového řadiče (brány A20), 8 krátkých = chyba paměti grafické karty, 9 = chyba kontrolního součtu BIOS ROM. Přesný význam se vždy ověřuje v manuálu základní desky.",
        "Typická textová hlášení: „Keyboard error or no keyboard present“, „Press F1 to continue, DEL to enter Setup“, „CMOS checksum error – Defaults loaded“, „CMOS battery failed“, „Memory test failed“, „No boot device found / Operating system not found“ (nenalezeno zaváděcí zařízení), „Disk boot failure, insert system disk and press Enter“, „CPU fan error“.",
        "Moderní počítače s UEFI často pípají jen při chybě a po rychlém startu (Fast Boot) se POST zkracuje; základní desky mají diagnostické LED (CPU, DRAM, VGA, BOOT) označující, kde start selhal."
      ],
      priklady: [
        "Počítač se nezapne a opakovaně pípá dlouze – vyjmutí a zpětné zasunutí paměťových modulů často chybu odstraní.",
        "„Operating system not found“ – chybí zaváděcí disk, špatné pořadí bootování nebo poškozený MBR."
      ]
    },
    {
      nadpis: "UEFI jako nástupce BIOSu",
      minuty: 1.5,
      body: [
        "UEFI (Unified Extensible Firmware Interface) nahrazuje klasický BIOS (od roku 2010, dominantní od Windows 8). Je modulární, 32/64bitové, má grafické rozhraní s myší, vestavěný správce zavádění a umí zavádět z disků větších než 2 TB díky GPT.",
        "Vlastnosti: Secure Boot (kontrola digitálního podpisu zavaděče a ovladačů proti rootkitům), Fast Boot, síťové zavádění (PXE), aktualizace přímo z firmwaru, UEFI aplikace a ovladače; zaváděcí soubory leží v oddílu ESP (EFI System Partition, FAT32). Režim CSM (Compatibility Support Module) emuluje starší BIOS pro MBR disky.",
        "Windows 11 vyžaduje UEFI se Secure Boot a TPM 2.0. V praxi se stále říká „BIOS“ nastavením UEFI."
      ],
      priklady: []
    },
    {
      nadpis: "Setup – nastavení BIOSu/UEFI",
      minuty: 3,
      body: [
        "Vstup do Setupu: při startu stisknout určitou klávesu – nejčastěji Delete (stolní PC), F2 (notebooky, Dell, ASUS), F10 (HP), Esc, F1, F12 nebo F8 pro jednorázové boot menu. Klávesa se zobrazí na úvodní obrazovce (např. „Press DEL to enter SETUP“). U Windows lze i přes Nastavení → Obnovení → Upřesněný start → Nastavení firmwaru UEFI.",
        "Standardní nastavení (Main/Standard CMOS): datum a čas, popis a detekce disků, mechanik a velikost paměti. Boot: pořadí zaváděcích zařízení (HDD, SSD, USB, CD/DVD, síť), jednorázové boot menu, Secure Boot, režim UEFI/Legacy (CSM).",
        "Advanced: nastavení procesoru (virtualizace Intel VT-x/AMD-V, Hyper-Threading, Turbo), paměti (frekvence, časování, profily XMP/EXPO), režim SATA řadiče (AHCI × IDE × RAID – po změně na již nainstalovaném Windows hrozí nenabootování), integrovaná zařízení (zvuk, LAN, USB, sériové porty), Wake-on-LAN.",
        "Power Management / PC Health: ACPI, režimy spánku, chování po obnovení napájení, sledování teplot, napětí a otáček ventilátorů, křivky ventilátorů. Overclocking: změna taktu a napětí (na vlastní riziko, vyžaduje chlazení).",
        "Zabezpečení: heslo správce (Supervisor/Administrator – brání vstupu do Setupu) a heslo uživatele (při startu), zámek zaváděcích zařízení, TPM/fTPM, Secure Boot klíče. Zapomenuté heslo lze odstranit vymazáním CMOS.",
        "Ukončení: Save & Exit (F10) uloží změny a restartuje, Discard Changes zahodí změny, Load Optimized/Setup Defaults vrátí výchozí hodnoty. Změny se ukládají do CMOS; po špatném nastavení pomůže Clear CMOS."
      ],
      priklady: [
        "Instalace Windows z USB flash disku: v Setupu nastavit boot z USB nebo při startu stisknout F12 a z boot menu vybrat flash disk.",
        "Virtuální stroje (VirtualBox, Hyper-V) vyžadují zapnutou virtualizaci VT-x/AMD-V v Setupu."
      ]
    },
    {
      nadpis: "Registrační databáze Windows",
      minuty: 3,
      body: [
        "Registrační databáze (registry, registr) je hierarchická databáze, ve které Windows a aplikace ukládají konfiguraci – nastavení hardwaru, ovladačů, služeb, uživatelských profilů, aplikací, asociace souborů a politiky. Nahradila konfigurační soubory .INI (WIN.INI, SYSTEM.INI), CONFIG.SYS a AUTOEXEC.BAT. Zavedena ve Windows 3.1 (REG.DAT), plně od Windows 95/NT.",
        "Struktura: stromová, podobná souborovému systému – klíče (keys, jako složky), podklíče a hodnoty (values) s názvem, typem a daty. Pět kořenových větví (hive): HKEY_CLASSES_ROOT (HKCR – asociace souborů a COM), HKEY_CURRENT_USER (HKCU – nastavení přihlášeného uživatele), HKEY_LOCAL_MACHINE (HKLM – nastavení počítače, hardware, software, služby), HKEY_USERS (HKU – profily všech uživatelů) a HKEY_CURRENT_CONFIG (HKCC – aktuální hardwarový profil). Fyzicky jsou skutečné jen HKLM a HKU, ostatní jsou odkazy.",
        "Typy hodnot: REG_SZ (řetězec), REG_EXPAND_SZ (řetězec s proměnnými prostředí), REG_MULTI_SZ (více řetězců), REG_DWORD (32bitové číslo), REG_QWORD (64bitové), REG_BINARY (binární data).",
        "Uložení: soubory (hives) v C:\\Windows\\System32\\config – SYSTEM, SOFTWARE, SAM (účty), SECURITY, DEFAULT; profil uživatele NTUSER.DAT v domovském adresáři.",
        "Práce s registry: Editor registru regedit.exe (Win+R → regedit), příkazy reg (reg query, reg add, reg export), PowerShell (HKCU:\\, HKLM:\\), skupinové zásady gpedit.msc, msconfig. Před změnou je nutné zálohovat (Soubor → Exportovat, soubor .reg, nebo bod obnovení) – chybná změna může zničit systém, a vyžaduje práva správce.",
        "Využití: automatické spouštění programů (klíč Run), asociace přípon, nastavení vzhledu a chování systému, instalované programy (Uninstall), ovladače a služby (HKLM\\SYSTEM\\CurrentControlSet\\Services). Škodlivý software ho zneužívá k perzistenci. V Linuxu obdobu tvoří textové soubory v /etc a skryté soubory v domovském adresáři (dotfiles), v GNOME dconf."
      ],
      priklady: [
        "HKEY_CURRENT_USER\\Software\\Microsoft\\Windows\\CurrentVersion\\Run – programy spouštěné při přihlášení uživatele.",
        "reg export HKCU\\Software\\MojeApp zaloha.reg"
      ]
    },
    {
      nadpis: "Závěr",
      minuty: 1,
      body: [
        "Konfigurace počítače probíhá ve dvou úrovních: firmware (BIOS/UEFI) – základní hardware, boot a bezpečnost; operační systém – ovladače, služby a uživatelské nastavení uložené v registrech.",
        "POST kontroluje při každém startu funkčnost základních komponent a chyby hlásí pípáním nebo zprávou; Setup umožňuje změnit parametry, hesla a pořadí zavádění.",
        "Správná konfigurace a záloha nastavení (export registrů, bod obnovení) zajišťuje stabilitu, výkon a bezpečnost systému."
      ],
      priklady: []
    }
  ],
  doplnujici: [
    "K čemu slouží baterie na základní desce a co se stane, když se vybije?",
    "Čím se liší BIOS od UEFI? Co je Secure Boot a GPT?",
    "Co znamená pípání počítače při startu a jak zjistíte jeho význam?",
    "Jak resetujete zapomenuté heslo do BIOSu?",
    "Co jsou větve HKLM a HKCU a jak bezpečně upravit registry?"
  ]
});

/* ============================ 5. Zálohování, antivir, heslo, šifrování ============================ */
window.QUESTIONS.push({
  id: 5,
  skupina: "Obecné",
  nazev: "Zálohování dat, antivirová ochrana, bezpečné heslo, šifrování.",
  bloky: [
    {
      nadpis: "Úvod – ochrana dat a bezpečnost",
      minuty: 1,
      body: [
        "Data jsou často cennější než hardware. Chráníme je před třemi hlavními hrozbami: ztrátou nebo poškozením (porucha disku, chyba uživatele, požár, krádež), škodlivým softwarem (viry, ransomware) a neoprávněným přístupem (prozrazené heslo, odcizené zařízení).",
        "Bezpečnost se opírá o trojici CIA: důvěrnost (Confidentiality – šifrování, hesla), integrita (Integrity – data nejsou změněna) a dostupnost (Availability – zálohy, redundance).",
        "Osnova: zálohování, antivirová ochrana, bezpečné heslo a šifrování – čtyři vzájemně se doplňující vrstvy ochrany."
      ],
      priklady: []
    },
    {
      nadpis: "Zálohování dat",
      minuty: 4,
      body: [
        "Záloha (backup) je kopie dat uložená odděleně od originálu, ze které je možné data obnovit (restore). Důvody: selhání disku, smazání či přepsání souboru, ransomware, živelná pohroma, krádež, chyba aktualizace. Pozor: RAID ani synchronizace (OneDrive, Google Drive) nejsou záloha – RAID chrání proti selhání disku, ale ne proti smazání, ransomwaru ani požáru.",
        "Typy záloh: úplná (full – všechna vybraná data, největší a nejpomalejší, nejjednodušší obnova), rozdílová (differential – změny od poslední úplné zálohy; obnova = úplná + poslední rozdílová), přírůstková (incremental – změny od poslední jakékoli zálohy; nejmenší a nejrychlejší, obnova vyžaduje úplnou i všechny přírůstky ve správném pořadí). Dále zrcadlení (mirror), syntetická záloha a snímek (snapshot).",
        "Podle rozsahu a stavu: záloha vybraných souborů × obraz celého disku či systému (image – např. Clonezilla, Acronis, Veeam, Windows wbadmin) × záloha databází a virtuálních strojů; studená (offline) × horká (za běhu, např. pomocí stínových kopií VSS).",
        "Pravidlo 3-2-1: mít alespoň 3 kopie dat (originál + 2 zálohy), na 2 různých typech médií (např. interní disk + NAS/externí HDD nebo páska LTO) a 1 kopii mimo pracoviště (offsite – cloud, jiná budova). Rozšíření 3-2-1-1-0: 1 kopie offline či neměnná (immutable – proti ransomwaru) a 0 chyb při ověření obnovy.",
        "Plánování a parametry: RPO (kolik dat v čase se smí ztratit) a RTO (za jak dlouho je nutno obnovit), automatický plán (denně/týdně), doba uchování (retence), šifrování zálohy (zvlášť pro cloud) a hlavně pravidelný test obnovy – nezkoušená záloha je jen domněnka.",
        "Nástroje: Windows – Historie souborů (File History), Zálohování a obnovení (Windows 7), robocopy, wbadmin, bod obnovení; Linux – rsync, tar, Timeshift, restic, BorgBackup, Bacula; macOS – Time Machine; firemní řešení Veeam, Acronis. Příklad: rsync -a --delete /data/ /mnt/zaloha/."
      ],
      priklady: [
        "Plán: v neděli úplná záloha na NAS, od pondělí do soboty přírůstkové; měsíční kopie odeslána/odvezena mimo budovu.",
        "Obnova 3. den po úplné záloze: přírůstkově = úplná + 3 přírůstky, rozdílově = úplná + 1 rozdílová."
      ]
    },
    {
      nadpis: "Antivirová ochrana",
      minuty: 3.5,
      body: [
        "Malware (škodlivý software) je program určený ke škodě. Druhy: virus (infikuje soubory a šíří se spuštěním), červ (šíří se sám sítí), trojský kůň (tváří se jako užitečný program), ransomware (zašifruje data a žádá výkupné – WannaCry, Petya), spyware a keylogger (špehují), adware, backdoor (zadní vrátka), rootkit (skrývá se hluboko v systému), botnet (síť napadených počítačů), makroviry v dokumentech Office, bootviry.",
        "Cesty nákazy: přílohy a odkazy v e-mailech (phishing), nelegální nebo podvržený software, infikované weby, USB disky, neaktualizované systémy s bezpečnostními dírami, sociální inženýrství.",
        "Antivirový program zjišťuje hrozby: signaturami (databáze otisků známých virů), heuristikou (podezřelé vlastnosti kódu), behaviorální analýzou (sledování chování), reputací/cloudem a sandboxem (izolované spuštění). Funguje v reálném čase (rezidentní štít) a při plánovaném či ručním prověření; nalezený soubor smaže, vyléčí nebo přesune do karantény.",
        "Důležité: pravidelné aktualizace virové databáze a systému, kombinace s firewallem, jen jedna aktivní antivirová ochrana, pozor na falešné poplachy (false positive) i falešné antiviry. Produkty: Microsoft Defender (součást Windows), ESET, Avast, AVG, Bitdefender, Kaspersky, Malwarebytes, ClamAV (open source). Test: soubor EICAR – neškodný testovací řetězec, který každý antivir hlásí jako virus.",
        "Prevence: aktualizovat OS a aplikace, nepoužívat účet správce na běžnou práci (UAC), neotvírat podezřelé přílohy, stahovat ze spolehlivých zdrojů, zálohovat, zapnout firewall, vzdělávat uživatele. Při nákaze: odpojit od sítě, spustit prověření (např. z bootovacího média), obnovit data ze zálohy."
      ],
      priklady: [
        "Ransomware zašifruje fotky na disku – bez zálohy je obnova nemožná; offline záloha problém vyřeší.",
        "Phishingový e-mail „Váš balíček čeká na vyzvednutí“ s odkazem na podvrženou stránku."
      ]
    },
    {
      nadpis: "Bezpečné heslo",
      minuty: 2.5,
      body: [
        "Heslo je nejběžnější způsob ověření identity. Útoky: hádání (nejčastější hesla 123456, password, qwerty), slovníkový útok, hrubá síla (brute force – zkouší všechny kombinace), rainbow tables (předpočítané hashe), credential stuffing (použití uniklých hesel na dalších službách), phishing a keylogger.",
        "Zásady: dostatečná délka (min. 12–16 znaků – délka je důležitější než složitost), náhodnost, žádné osobní údaje (jména, data narození), nepoužívat stejné heslo pro více služeb, nesdílet a nezapisovat na viditelné místo. Dobrá je passphrase – několik náhodných slov (např. čtyři a více slov), snadno zapamatovatelná a dlouhá.",
        "Síla hesla se měří entropií: H = L · log2(N), kde L je délka a N velikost abecedy. 8 malých písmen: 26^8 ≈ 2·10^11, tj. ≈ 38 bitů (prolomitelné za minuty až hodiny); 12 znaků z 94 tisknutelných: ≈ 79 bitů; 4 slova ze slovníku o 7776 slovech (Diceware) ≈ 52 bitů, 6 slov ≈ 78 bitů.",
        "Správce hesel (KeePass, Bitwarden, 1Password) generuje a ukládá unikátní hesla, pamatujete si jedno hlavní. Dvoufázové ověření (2FA/MFA): něco, co znáte (heslo) + něco, co máte (aplikace TOTP, SMS, bezpečnostní klíč FIDO2/YubiKey) + něco, čím jste (biometrie).",
        "Hesla se na serverech nemají ukládat v čitelné podobě, ale jako hash se solí (bcrypt, scrypt, Argon2, PBKDF2). Podle doporučení NIST (SP 800-63B) není vhodné vynucovat pravidelnou změnu hesel bez důvodu, kontroluje se výskyt v uniklých databázích (haveibeenpwned.com) a heslo se mění při podezření na prozrazení."
      ],
      priklady: [
        "Slabé: Jan1990!, heslo123. Silné: kombinace čtyř až šesti náhodných slov „plot-zima-kvetina-lod-mesto-pila“ nebo náhodných 16 znaků ze správce hesel."
      ]
    },
    {
      nadpis: "Šifrování",
      minuty: 3,
      body: [
        "Šifrování (encryption) převádí čitelná data (otevřený text) na nečitelná (šifrový text) pomocí algoritmu a klíče; dešifrování je zpětný proces. Chrání důvěrnost dat při uložení i přenosu. Kerckhoffsův princip: bezpečnost musí spočívat v tajnosti klíče, ne algoritmu. Historie: Caesarova šifra (posun písmen), Enigma, dnes matematicky založené algoritmy.",
        "Symetrická šifra používá jeden tajný klíč pro šifrování i dešifrování; je rychlá. Příklady: AES (128/192/256 bitů, současný standard), dříve DES/3DES (zastaralé), ChaCha20. Problém: bezpečná výměna klíče.",
        "Asymetrická šifra používá dvojici klíčů – veřejný (šifrování, ověření podpisu) a soukromý (dešifrování, vytvoření podpisu); pomalejší. RSA (min. 2048 bitů), eliptické křivky (ECC). Využití: výměna klíčů, elektronický podpis, certifikáty. V praxi hybridní šifrování: asymetricky se předá klíč, data šifruje symetrická šifra (HTTPS/TLS, PGP/GPG).",
        "Hašovací funkce (SHA-256, SHA-3; MD5 a SHA-1 jsou prolomené) vytvářejí z dat otisk pevné délky; není to šifrování (nelze vrátit zpět) – slouží k ověření integrity a ukládání hesel.",
        "Praktické použití: šifrování disku (BitLocker ve Windows s čipem TPM a obnovovacím klíčem, VeraCrypt, LUKS v Linuxu, FileVault na macOS), šifrování souborů (EFS, 7-Zip/ZIP s AES-256, GPG), komunikace (HTTPS, SSH, VPN, Wi-Fi WPA2/WPA3), e-mail (S/MIME, PGP), zprávy (Signal, WhatsApp – end-to-end), šifrování záloh a cloudu.",
        "Rizika: ztracené heslo nebo klíč znamená ztrátu dat – nutno bezpečně uschovat obnovovací klíč; šifrování nechrání proti malwaru na spuštěném počítači; záleží na kvalitě hesla a aktuálních algoritmech (kvantové počítače ohrožují RSA/ECC)."
      ],
      priklady: [
        "Notebook se zapnutým BitLockerem: po krádeži nelze číst data z vyjmutého disku bez klíče.",
        "7z a -pHESLO -mhe=on archiv.7z slozka/ vytvoří archiv s AES-256 včetně šifrování názvů souborů."
      ]
    },
    {
      nadpis: "Závěr",
      minuty: 1,
      body: [
        "Ochrana dat je vrstvená: záloha chrání dostupnost, antivir proti malwaru, silné heslo a 2FA proti neoprávněnému přístupu, šifrování zajišťuje důvěrnost při ztrátě zařízení nebo odposlechu.",
        "Žádná jednotlivá metoda nestačí. Základní doporučení: zálohovat podle pravidla 3-2-1 a zkoušet obnovu, aktualizovat systém, používat antivir a firewall, unikátní dlouhá hesla ve správci hesel s 2FA, šifrovat přenosná zařízení.",
        "Největším rizikem zůstává uživatel – vzdělávání a opatrnost jsou stejně důležité jako technika."
      ],
      priklady: []
    }
  ],
  doplnujici: [
    "Jaký je rozdíl mezi úplnou, rozdílovou a přírůstkovou zálohou a jak probíhá obnova?",
    "Co říká pravidlo 3-2-1 a proč není RAID zálohou?",
    "Jak antivir rozpozná neznámý malware a co je falešný poplach?",
    "Proč je dlouhé heslo lepší než krátké složité a co je dvoufázové ověření?",
    "Jaký je rozdíl mezi symetrickým a asymetrickým šifrováním a mezi šifrováním a hašováním?"
  ]
});
