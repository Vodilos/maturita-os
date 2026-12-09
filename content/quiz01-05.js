window.QUIZ = window.QUIZ || [];

/* ============================ 1. Operační systém ============================ */
window.QUIZ.push({
  qid: 1,
  items: [
    {
      id: "1-01",
      typ: "abcd",
      otazka: "Jak aplikace v moderním operačním systému komunikují s fyzickým hardwarem?",
      moznosti: [
        "Přímo zápisem do registrů řadiče bez účasti jádra OS.",
        "Prostřednictvím služeb OS pomocí systémových volání a `API`.",
        "Výhradně přes textový příkazový řádek a dávkové soubory.",
        "Pokaždé voláním 16bitových rutin firmwaru `BIOS`/`UEFI`."
      ],
      spravne: 1,
      vysvetleni: "V třívrstvém modelu tvoří OS zprostředkovatele mezi hardwarem a aplikacemi. Programy využívají služby OS přes systémová volání a `API`, aby se zajistila bezpečnost a přenositelnost.",
      blok: 0
    },
    {
      id: "1-02",
      typ: "abcd",
      otazka: "Kdo vytvořil v roce 1991 jádro `Linux` a pod jakou licencí je šířeno?",
      moznosti: [
        "Linus Torvalds pod svobodnou licencí `GPLv2`.",
        "Ken Thompson a Dennis Ritchie pod komerční licencí `IBM`.",
        "Bill Gates pod proprietární licencí `OEM`.",
        "Richard Stallman pod licencí `Darwin`."
      ],
      spravne: 0,
      vysvetleni: "Samotné jádro `Linux` vytvořil Linus Torvalds roku 1991 pod licencí `GPLv2`. Spolu s nástroji projektu `GNU` tvoří kompletní distribuce.",
      blok: 1
    },
    {
      id: "1-03",
      typ: "pn",
      otazka: "Operační systémy reálného času (`RTOS`, např. `FreeRTOS` nebo `QNX`) garantují maximální dobu odezvy v řádu mikrosekund a tvrdý časový limit (`deadline`) každého přerušení.",
      spravne: true,
      vysvetleni: "Na rozdíl od desktopových OS optimalizovaných pro průměrnou propustnost musí `RTOS` v průmyslových či lékařských zařízeních zaručit deterministickou odezvu v přesném časovém limitu.",
      blok: 1
    },
    {
      id: "1-04",
      typ: "abcd",
      otazka: "Která sada parametrů odpovídá oficiálním minimálním požadavkům `Windows 11` na paměť `RAM`, úložiště a bezpečnostní prvky?",
      moznosti: [
        "`2 GB RAM`, `32 GB` úložiště, `UEFI` bez modulu `TPM`",
        "`4 GB RAM`, `25 GB` úložiště, klasický `BIOS`",
        "`4 GB RAM`, `64 GB` úložiště, `UEFI` se `Secure Boot` a `TPM 2.0`",
        "`8 GB RAM`, `128 GB` úložiště, `TPM 1.2` a `DirectX 11`"
      ],
      spravne: 2,
      vysvetleni: "`Windows 11` oproti `Windows 10` zdvojnásobil minimum `RAM` i úložiště na `4 GB` / `64 GB` a zavedl povinný `UEFI` se `Secure Boot` a čipem `TPM 2.0`.",
      blok: 2
    },
    {
      id: "1-05",
      typ: "abcd",
      otazka: "Jaký je dopad chyby paměti v běžné aplikaci oproti chybě v jaderném ovladači `*.sys` na architektuře `x86`?",
      moznosti: [
        "Obě chyby vždy ukončí pouze daný proces bez vlivu na zbytek OS.",
        "Chyba v aplikaci (`ring 3`) vyvolá jen její pád, kdežto chyba v ovladači (`ring 0`) může způsobit `BSOD` či `Kernel Panic`.",
        "Chyba v aplikaci (`ring 0`) shodí celý OS, zatímco ovladač (`ring 3`) je plně izolovaný.",
        "Ovladače v `ring 0` nemají přímý přístup k hardwaru, takže nemohou systém ohrozit."
      ],
      spravne: 1,
      vysvetleni: "Běžné aplikace běží v izolovaném uživatelském režimu (`ring 3`). Ovladače jádra běží v privilegovaném režimu (`ring 0`), takže jejich chyba zasáhne celý operační systém.",
      blok: 3
    },
    {
      id: "1-06",
      typ: "abcd",
      otazka: "Který operační systém používá čisté mikrojádro (`microkernel`), kde ovladače i souborové systémy běží jako běžné procesy v `ring 3`?",
      moznosti: [
        "`Linux` (`vmlinuz`)",
        "`Windows NT` (`ntoskrnl.exe`)",
        "`macOS` (`XNU`)",
        "`Minix` a `QNX`"
      ],
      spravne: 3,
      vysvetleni: "`Linux` má monolitické jádro s moduly `LKM`, zatímco `Windows NT` a `macOS` (`XNU`) používají hybridní jádro. Čisté mikrojádro reprezentují `Minix`, `QNX` a `L4`.",
      blok: 3
    },
    {
      id: "1-07",
      typ: "karta",
      otazka: "Jakou úlohu plní vrstva `HAL` (`hal.dll`) v jádru operačního systému?",
      odpoved: "Vrstva abstrakce hardwaru (`HAL`) odstiňuje rozdíly konkrétních základních desek, časovačů a řadičů přerušení od zbytku jádra.",
      blok: 3
    },
    {
      id: "1-08",
      typ: "pn",
      otazka: "V moderním preemptivním multitaskingu musí běžící program sám dobrovolně uvolnit procesor, jinak zablokuje celý počítač.",
      spravne: false,
      vysvetleni: "Dobrovolné předávání řízení platilo u zastaralého kooperativního multitaskingu (např. `Windows 3.x`). U preemptivního multitaskingu proces po uplynutí časového kvanta přeruší časovač a řízení převezme plánovač.",
      blok: 4
    },
    {
      id: "1-09",
      typ: "abcd",
      otazka: "Jak se nazývá stav, kdy součet aktivní paměti programů výrazně převýší fyzickou `RAM` a OS neustále přesouvá stránky na disk a zpět?",
      moznosti: [
        "`Spooling`",
        "`Deadlock`",
        "`Thrashing`",
        "`Shadowing`"
      ],
      spravne: 2,
      vysvetleni: "Při přehlcení paměti (`thrashing`) tráví systém většinu času výměnou stránek mezi `RAM` a odkládacím prostorem (`pagefile.sys` / `swap`), což dramaticky zpomalí odezvu.",
      blok: 4
    },
    {
      id: "1-10",
      typ: "karta",
      otazka: "Co zajišťuje přímý přístup do paměti `DMA` při práci s I/O zařízeními?",
      odpoved: "Přenos dat mezi periferií (např. diskem `NVMe SSD`) a operační pamětí `RAM` bez neustálého zatěžování procesoru `CPU`.",
      blok: 4
    },
    {
      id: "1-11",
      typ: "abcd",
      otazka: "Které mechanismy zajišťují dočasné zvýšení oprávnění správce při zachování principu nejmenších privilegií?",
      moznosti: [
        "`UAC` ve Windows a `sudo` či `polkit` v Linuxu",
        "`ACL` ve Windows a `chmod` v Linuxu",
        "`BitLocker` ve Windows a `LUKS` v Linuxu",
        "`RDP` ve Windows a `SSH` v Linuxu"
      ],
      spravne: 0,
      vysvetleni: "Běžná práce probíhá pod standardním účtem a práva správce se udělují dočasně na vyžádání přes dialog `UAC` (rozdělený token) nebo pomocí `sudo` / `polkit`.",
      blok: 5
    },
    {
      id: "1-12",
      typ: "abcd",
      otazka: "Která dvojice příkazů v Linuxu vypíše naslouchající síťové porty a chybové události z předchozího startu systému?",
      moznosti: [
        "`ipconfig /all` a `eventvwr.msc`",
        "`lsmod` a `vmstat 1`",
        "`htop` a `uname -r`",
        "`ss -tulnp` a `journalctl -b -1 -p err`"
      ],
      spravne: 3,
      vysvetleni: "Nástroj `ss -tulnp` zobrazí naslouchající porty a `journalctl -b -1 -p err` vypíše chyby z předchozího bootu v `systemd-journald`.",
      blok: 5
    },
    {
      id: "1-13",
      typ: "pn",
      otazka: "V Linuxu je grafické rozhraní volitelnou vrstvou nad grafickým serverem `X11` nebo `Wayland`, na němž mohou běžet různá prostředí jako `GNOME`, `KDE Plasma` či `Xfce`.",
      spravne: true,
      vysvetleni: "Na rozdíl od Windows, kde je `DWM` pevně spjat se systémem, odděluje Linux jádro od grafického serveru (`X11` / `Wayland`) a výběru desktopového prostředí.",
      blok: 6
    },
    {
      id: "1-14",
      typ: "karta",
      otazka: "Co znamená zkratka `WIMP` u grafického rozhraní (`GUI`) a uveďte alespoň dva zástupce rozhraní `TUI`.",
      odpoved: "`Windows, Icons, Menus, Pointer` (okna, ikony, nabídky, ukazatel); typickými zástupci `TUI` jsou Midnight Commander (`mc`), `htop`, `nano` nebo `ncdu`.",
      blok: 6
    }
  ]
});

/* ============================ 2. Souborový systém ============================ */
window.QUIZ.push({
  qid: 2,
  items: [
    {
      id: "2-01",
      typ: "abcd",
      otazka: "Jakou roli plní vrstva virtuálního souborového systému (`VFS`) v jádru OS?",
      moznosti: [
        "Poskytuje aplikacím jednotná systémová volání bez ohledu na konkrétní FS (`NTFS`, `ext4`, `exFAT`, `SMB`).",
        "Automaticky konvertuje tabulku oddílů `MBR` na `GPT` při startu počítače.",
        "Odstraňuje potřebu ovladačů pro pevné disky a paměťové karty.",
        "Šifruje síťový provoz mezi klientem a serverem přes `SMB`."
      ],
      spravne: 0,
      vysvetleni: "`VFS` vytváří v jádru společnou abstrakci, takže aplikace otevírají soubory stejným způsobem na lokálním `NTFS`/`ext4`, flash disku i síťovém sdílení.",
      blok: 0
    },
    {
      id: "2-02",
      typ: "abcd",
      otazka: "Kolik místa na disku zabere `10 000` souborů o velikosti `500 B` na svazku se `4 KiB` clustery (bez rezidentního ukládání v MFT)?",
      moznosti: [
        "Přibližně `4,8 MiB`, protože zbylé místo v clusteru sdílí více malých souborů.",
        "Přibližně `39,1 MiB`, protože každý soubor obsadí celý `4 KiB` cluster (interní fragmentace `slack`).",
        "Přesně `5 MiB`, protože se ukládají po `512 B` sektorech.",
        "Přibližně `19,5 MiB` díky automatické kompresi prázdných míst."
      ],
      spravne: 1,
      vysvetleni: "Cluster je nejmenší alokační jednotka souborového systému. Každý z `10 000` souborů obsadí celý `4 KiB` blok, takže zaberou celkem `39,1 MiB` místo `4,8 MiB` čistých dat.",
      blok: 1
    },
    {
      id: "2-03",
      typ: "pn",
      otazka: "Po smazání původního souboru zůstane symbolický odkaz (`symlink`) v Linuxu plně čitelný, zatímco pevný odkaz (`hard link`) přestane fungovat.",
      spravne: false,
      vysvetleni: "Je to přesně naopak: pevný odkaz ukazuje přímo na stejný `inode` (data zůstanou dostupná i po smazání původního jména). Symbolický odkaz uchovává pouze cestu a po smazání cíle se stane neplatným.",
      blok: 1
    },
    {
      id: "2-04",
      typ: "abcd",
      otazka: "Které omezení platí pro tabulku oddílů `MBR` (Master Boot Record) při standardním `512B` sektoru?",
      moznosti: [
        "Umožňuje až `128` oddílů a ukládá záložní kopii hlavičky na konec disku.",
        "Využívá `64bitové` adresování sektorů s kontrolním součtem `CRC32`.",
        "Podporuje nejvýše `4` primární oddíly (nebo `3` + `1` rozšířený) a kapacitu max. `2 TiB`.",
        "Je povinně vyžadována pro bootování z oddílu `ESP` v režimu `UEFI`."
      ],
      spravne: 2,
      vysvetleni: "`MBR` leží v `LBA 0`, má `64 B` pro 4 záznamy oddílů a kvůli 32bitovému počtu sektorů končí u `2 TiB` bez zálohy či kontrolního součtu. `128` oddílů a `CRC32` má moderní `GPT`.",
      blok: 2
    },
    {
      id: "2-05",
      typ: "karta",
      otazka: "Proč je klasická defragmentace nevhodná na `SSD` a jaký příkaz ji nahrazuje?",
      odpoved: "Defragmentace způsobuje zbytečné zápisy opotřebovávající buňky `NAND`; místo ní OS posílá příkaz `TRIM`, kterým řadiči oznamuje smazané bloky k předmazání.",
      blok: 2
    },
    {
      id: "2-06",
      typ: "abcd",
      otazka: "Jaká je maximální možná velikost jednoho souboru na souborovém systému `FAT32`?",
      moznosti: [
        "`2 GiB`",
        "`32 GiB`",
        "`16 TiB`",
        "`4 GiB − 1 B` (`4 294 967 295 B`)"
      ],
      spravne: 3,
      vysvetleni: "Velikost souboru je v `FAT32` uložena v 32bitovém poli, takže jeden soubor nemůže přesáhnout `4 GiB − 1 B` (např. 5,8GB obraz ISO na `FAT32` neuložíte).",
      blok: 3
    },
    {
      id: "2-07",
      typ: "abcd",
      otazka: "Který souborový systém je vyžadován pro spouštěcí oddíl `ESP` u `UEFI` a který se hodí na přenosný flash disk pro soubory nad `4 GiB` napříč Windows, macOS a Linuxem?",
      moznosti: [
        "`FAT32` pro oddíl `ESP` a `exFAT` pro přenosný flash disk",
        "`NTFS` pro oddíl `ESP` a `ext4` pro přenosný flash disk",
        "`exFAT` pro oddíl `ESP` a `FAT16` pro přenosný flash disk",
        "`FAT16` pro oddíl `ESP` a `FAT32` pro přenosný flash disk"
      ],
      spravne: 0,
      vysvetleni: "Firmware `UEFI` vyžaduje na oddílu `ESP` univerzální `FAT32`. Pro externí flash disky s velkými soubory napříč OS je určen `exFAT`.",
      blok: 3
    },
    {
      id: "2-08",
      typ: "abcd",
      otazka: "Jakou velikost má záznam v hlavní tabulce `$MFT` souborového systému `NTFS` a co jsou rezidentní data?",
      moznosti: [
        "`512 B`; rezidentní data jsou dočasné stránky virtuální paměti.",
        "`4096 B`; rezidentní data jsou výhradně systémové metasoubory.",
        "`1024 B`; velmi malé soubory (cca do `700 B`) se uloží přímo do záznamu `$MFT` bez samostatného clusteru.",
        "`32 B`; rezidentní data označují soubory komprimované metodou `LZ77`."
      ],
      spravne: 2,
      vysvetleni: "Každý soubor či složka má v `$MFT` pevný `1024B` záznam. Velmi malé soubory se vejdou přímo do něj jako rezidentní data a nevyžadují zvláštní datové clustery.",
      blok: 4
    },
    {
      id: "2-09",
      typ: "karta",
      otazka: "K čemu slouží v `NTFS` skryté metasoubory `$LogFile`, `$Bitmap` a `$BadClus`?",
      odpoved: "`$LogFile` je transakční žurnál metadat, `$Bitmap` je mapa volných a obsazených clusterů a `$BadClus` vede evidenci vadných sektorů.",
      blok: 4
    },
    {
      id: "2-10",
      typ: "pn",
      otazka: "Na linuxovém souborovém systému `ext4` může zápis selhat s hláškou o plném disku i při 40 % volného místa podle `df -h`, pokud dojde k vyčerpání všech `inode` (zjistitelných přes `df -i`).",
      spravne: true,
      vysvetleni: "Počet i-uzlů v `ext4` bývá pevně stanoven při formátování. Miliony drobných souborů mohou obsadit 100 % `inode` dříve, než se zaplní datové bloky disku.",
      blok: 5
    },
    {
      id: "2-11",
      typ: "abcd",
      otazka: "Které souborové systémy pracují metodou `Copy-on-Write` (`CoW`) s podporou okamžitých snímků (`snapshots`) a kontrolních součtů proti `bit rot`?",
      moznosti: [
        "`FAT32` a `exFAT`",
        "`Btrfs` a `ZFS`",
        "`ext2` a `ext3`",
        "`ISO 9660` a `tmpfs`"
      ],
      spravne: 1,
      vysvetleni: "`Btrfs` a `ZFS` (obdobou ve Windows Serveru je `ReFS`) využívají `Copy-on-Write`: starý blok nepřepisují, nová data zapíšou jinam a chrání integritu kontrolními součty.",
      blok: 5
    },
    {
      id: "2-12",
      typ: "abcd",
      otazka: "Jak postupuje výchozí režim žurnálování `ordered` v souborovém systému `ext4`?",
      moznosti: [
        "Do žurnálu zapisuje dvakrát kompletní data i metadata.",
        "Žurnál vypne a spoléhá výhradně na kontrolu při startu.",
        "Zapíše nejprve metadata do žurnálu bez hlídání pořadí samotných dat.",
        "Nejprve zapíše nová data na disk a teprve poté zapíše metadata do žurnálu."
      ],
      spravne: 3,
      vysvetleni: "Výchozí režim `ordered` zapsáním dat před metadaty zabraňuje tomu, aby po pádu systému nový soubor obsahoval cizí stará data. Dvojí zápis dat i metadat dělá pouze režim `journal`.",
      blok: 6
    },
    {
      id: "2-13",
      typ: "pn",
      otazka: "Žurnálování v `NTFS` nebo `ext4` samo o sobě obnoví omylem smazaný uživatelský soubor a chrání před hardwarovým selháním disku.",
      spravne: false,
      vysvetleni: "Žurnál zajišťuje strukturální konzistenci tabulek a adresářů po výpadku napájení či pádu OS. Omylem smazané soubory neobnoví ani nenahrazuje zálohování proti poruše disku.",
      blok: 6
    },
    {
      id: "2-14",
      typ: "karta",
      otazka: "Jaký je rozdíl mezi `soft limit` a `hard limit` u diskových kvót?",
      odpoved: "Po překročení `soft limit` (měkkého limitu) běží uživateli odkladná lhůta (`grace period`) s varováním; dosažení `hard limit` (tvrdého limitu) zápis okamžitě zablokuje.",
      blok: 6
    }
  ]
});

/* ============================ 3. MS DOS ============================ */
window.QUIZ.push({
  qid: 3,
  items: [
    {
      id: "3-01",
      typ: "abcd",
      otazka: "Jakou kapacitu paměti dokázal `MS-DOS` v reálném režimu adresovat přímo a kolik tvořila konvenční paměť pro běžné aplikace?",
      moznosti: [
        "Adresoval `1 MiB` (20bitová sběrnice), z toho aplikacím náleželo nejvýše `640 KiB` konvenční paměti.",
        "Adresoval `640 KiB`, z toho aplikacím náleželo `384 KiB` konvenční paměti.",
        "Adresoval `4 GiB`, z toho aplikacím náleželo `1 MiB` konvenční paměti.",
        "Adresoval `16 MiB`, z toho aplikacím náleželo `64 KiB` konvenční paměti."
      ],
      spravne: 0,
      vysvetleni: "V reálném režimu měl `MS-DOS` 20bitovou adresaci do `1 MiB`, přičemž horních `384 KiB` (`UMA`) bylo rezervováno pro hardware a `BIOS ROM` a spodních `640 KiB` tvořilo konvenční paměť.",
      blok: 0
    },
    {
      id: "3-02",
      typ: "abcd",
      otazka: "Z jakého systému zakoupeného od Seattle Computer Products vycházel `PC DOS 1.0` / `MS-DOS` (1981) a která verze byla poslední samostatná (1994)?",
      moznosti: [
        "Z `DR-DOS`; poslední samostatná verze byla `MS-DOS 5.0`.",
        "Z `CP/M`; poslední samostatná verze byla `MS-DOS 8.0`.",
        "Z `86-DOS` (`QDOS`); poslední samostatná verze byla `MS-DOS 6.22`.",
        "Z `Minixu`; poslední samostatná verze byla `MS-DOS 7.1`."
      ],
      spravne: 2,
      vysvetleni: "Microsoft odkoupil systém `86-DOS` (`QDOS`) od Tima Patersona a uvedl jej jako `PC DOS 1.0` / `MS-DOS`. Poslední samostatnou verzí byl roku 1994 `MS-DOS 6.22` s kompresí `DriveSpace`.",
      blok: 1
    },
    {
      id: "3-03",
      typ: "pn",
      otazka: "První verze `Windows 1.0–3.11` byly grafickou nadstavbou spouštěnou z běžícího DOSu příkazem `WIN`, kdežto až řada `Windows NT` se od jádra DOSu zcela oprostila.",
      spravne: true,
      vysvetleni: "`Windows 1.0–3.11` vyžadovaly ke startu běžící DOS a i `Windows 95/98/Me` startovaly z jeho jádra. Až řada `Windows NT` byla čistě novým systémem s pouhým terminálem `cmd.exe`.",
      blok: 1
    },
    {
      id: "3-04",
      typ: "abcd",
      otazka: "Které tři klíčové systémové soubory tvoří základ `MS-DOSu` a v jakém pořadí se zpracovávají konfigurační soubory při startu?",
      moznosti: [
        "`COMMAND.COM`, `CONFIG.SYS`, `AUTOEXEC.BAT`; nejprve se spustí `AUTOEXEC.BAT`, pak `CONFIG.SYS`.",
        "`IO.SYS`, `MSDOS.SYS`, `COMMAND.COM`; nejprve se zpracuje `CONFIG.SYS`, poté po startu `COMMAND.COM` i `AUTOEXEC.BAT`.",
        "`HIMEM.SYS`, `EMM386.EXE`, `IO.SYS`; oba konfigurační soubory se čtou až po příkazu `WIN`.",
        "`NTLDR`, `MSDOS.SYS`, `CMD.EXE`; `CONFIG.SYS` se zpracovává až po zobrazení výzvy `C:\\>`."
      ],
      spravne: 1,
      vysvetleni: "Zavaděč zavede `IO.SYS` a jádro `MSDOS.SYS`, poté se zpracuje `CONFIG.SYS`, spustí interpret `COMMAND.COM` a ten nakonec vykoná dávku `AUTOEXEC.BAT`.",
      blok: 2
    },
    {
      id: "3-05",
      typ: "abcd",
      otazka: "Pokud ve složce existují soubory `TEST.COM`, `TEST.EXE` i `TEST.BAT` a uživatel zadá příkaz `TEST` bez přípony, co se stane?",
      moznosti: [
        "Spustí se `TEST.EXE`.",
        "Spustí se `TEST.BAT`.",
        "DOS vypíše chybu o nejednoznačném názvu příkazu.",
        "Spustí se `TEST.COM`."
      ],
      spravne: 3,
      vysvetleni: "Při zadání jména bez přípony hledá `MS-DOS` spustitelný soubor vždy v pevném pořadí `.COM → .EXE → .BAT`.",
      blok: 2
    },
    {
      id: "3-06",
      typ: "karta",
      otazka: "Jaký je rozdíl mezi stiskem kláves `F5` a `F8` při zobrazení hlášky „Starting MS-DOS…“?",
      odpoved: "`F5` oba konfigurační soubory (`CONFIG.SYS` i `AUTOEXEC.BAT`) úplně přeskočí; `F8` umožní potvrzovat jejich jednotlivé řádky krok po kroku.",
      blok: 2
    },
    {
      id: "3-07",
      typ: "abcd",
      otazka: "Co způsobuje startovací chybu `Non-system disk or disk error – Replace and strike any key when ready`?",
      moznosti: [
        "V disketové mechanice `A:` zůstala datová disketa bez systémových souborů `IO.SYS`/`MSDOS.SYS`.",
        "Na prvním řádku `CONFIG.SYS` je neplatná direktiva.",
        "Aplikaci došla konvenční paměť pod `640 KiB`.",
        "Soubor `AUTOEXEC.BAT` má nastaven atribut `R` (jen pro čtení)."
      ],
      spravne: 0,
      vysvetleni: "Pokud zůstane v mechanice `A:` nespouštěcí disketa, boot sektor nenajde `IO.SYS` a `MSDOS.SYS`. Po vyjmutí diskety a stisku klávesy start pokračuje z pevného disku.",
      blok: 3
    },
    {
      id: "3-08",
      typ: "pn",
      otazka: "Návratový kód `ERRORLEVEL` má rozsah `0–255`, přičemž hodnota `0` zpravidla označuje úspěšné ukončení programu.",
      spravne: true,
      vysvetleni: "Každý program po ukončení předá `MS-DOSu` číselný kód `0–255` (`0` = bez chyby), na který lze v dávkách `.BAT` reagovat konstrukcí `IF ERRORLEVEL`.",
      blok: 3
    },
    {
      id: "3-09",
      typ: "abcd",
      otazka: "Která sestava direktiv v `CONFIG.SYS` zpřístupní paměť `XMS`, aktivuje bloky `UMB` bez emulace `EMS` a přesune jádro DOSu do `HMA`?",
      moznosti: [
        "`LH C:\\DOS\\HIMEM.SYS`, `DEVICEHIGH=C:\\DOS\\EMM386.EXE RAM`, `FILES=40`",
        "`DEVICE=C:\\DOS\\SMARTDRV.EXE`, `LH MOUSE.COM`, `DOS=LOW`",
        "`DEVICE=C:\\DOS\\HIMEM.SYS`, `DEVICE=C:\\DOS\\EMM386.EXE NOEMS`, `DOS=HIGH,UMB`",
        "`SHELL=C:\\DOS\\COMMAND.COM`, `COUNTRY=042,852`, `DEVICE=C:\\DOS\\KEYB.SYS`"
      ],
      spravne: 2,
      vysvetleni: "`HIMEM.SYS` spravuje `XMS` a `HMA`, `EMM386.EXE NOEMS` zpřístupní `UMB` bez vyhrazení 64KiB okna pro `EMS` a `DOS=HIGH,UMB` přesune jádro do `HMA` a povolí `UMB`.",
      blok: 4
    },
    {
      id: "3-10",
      typ: "karta",
      otazka: "Jakou kódovou stránku používala oficiální česká lokalizace v `CONFIG.SYS` (`COUNTRY=042,...`) a jaké neoficiální kódování se v ČR paralelně šířilo?",
      odpoved: "Oficiální kódová stránka byla `852` (`IBM Latin-2`); paralelně se šířilo neoficiální kódování bratří Kamenických `CP895`.",
      blok: 4
    },
    {
      id: "3-11",
      typ: "pn",
      otazka: "V dávkovém souboru `AUTOEXEC.BAT` se ovladače `.SYS` zavádějí do horní paměti `UMB` direktivou `DEVICEHIGH=`, zatímco v `CONFIG.SYS` slouží příkaz `LH`.",
      spravne: false,
      vysvetleni: "Je to obráceně: `DEVICEHIGH=` patří do `CONFIG.SYS` pro ovladače `.SYS`, kdežto `LH` (`LOADHIGH`) se zapisuje do `AUTOEXEC.BAT` pro rezidentní programy `TSR` (`.COM`/`.EXE`).",
      blok: 5
    },
    {
      id: "3-12",
      typ: "abcd",
      otazka: "Co v souboru `AUTOEXEC.BAT` vykoná kombinace úvodního řádku `@ECHO OFF` a příkazu `PROMPT $P$G`?",
      moznosti: [
        "Skryje vypisování prováděných řádků včetně sebe sama (díky `@`) a nastaví výzvu obsahující aktuální cestu a znak `>`.",
        "Zakáže přerušení `Ctrl+C` a načte české rozložení klávesnice.",
        "Přesune `COMMAND.COM` do `HMA` a vymaže obrazovku po startu.",
        "Spustí výběrové bootovací menu z `CONFIG.SYS`."
      ],
      spravne: 0,
      vysvetleni: "`@ECHO OFF` potlačí zobrazování vykonávaných příkazů v dávce a `$P$G` zobrazí v příkazovém řádku aktuální cestu (`$P`) následovanou znakem `>` (`$G`).",
      blok: 5
    },
    {
      id: "3-13",
      typ: "abcd",
      otazka: "Který z uvedených příkazů `MS-DOSu` je vnitřním příkazem vestavěným přímo v `COMMAND.COM` (funguje i bez složky `C:\\DOS`)?",
      moznosti: [
        "`FORMAT`",
        "`XCOPY`",
        "`CHKDSK`",
        "`DIR`"
      ],
      spravne: 3,
      vysvetleni: "`DIR` (stejně jako `CD`, `COPY`, `DEL`, `TYPE` a `CLS`) je vnitřní příkaz v `COMMAND.COM`. `FORMAT.COM`, `XCOPY.EXE` a `CHKDSK.EXE` jsou samostatné vnější příkazy.",
      blok: 6
    },
    {
      id: "3-14",
      typ: "karta",
      otazka: "Jaký je rozdíl mezi operátory přesměrování `>`, `>>` a roury `|` v příkazovém řádku `MS-DOSu`?",
      odpoved: "`>` přesměruje výstup do souboru a přepíše jej, `>>` připojí výstup na konec souboru a roura `|` předá výstup jednoho příkazu jako vstup filtru (např. `MORE`, `SORT`, `FIND`).",
      blok: 6
    }
  ]
});

/* ============================ 4. Konfigurace počítače ============================ */
window.QUIZ.push({
  qid: 4,
  items: [
    {
      id: "4-01",
      typ: "abcd",
      otazka: "Jaké je správné pořadí kroků startovního řetězce počítače od zapnutí napájení?",
      moznosti: [
        "`Napájení → Firmware (BIOS/UEFI) → Autotest POST → Bootloader zavaděč → Jádro OS → Načtení registrů`",
        "`Napájení → Bootloader zavaděč → Autotest POST → Firmware (BIOS/UEFI) → Jádro OS`",
        "`Napájení → Načtení registrů → Autotest POST → Firmware (BIOS/UEFI) → Bootloader`",
        "`Napájení → Autotest POST → Jádro OS → Firmware (BIOS/UEFI) → Bootloader`"
      ],
      spravne: 0,
      vysvetleni: "Nejprve se spustí firmware základní desky, provede hardwarovou diagnostiku `POST`, předá řízení zavaděči OS, ten nahraje jádro a OS načte konfiguraci z registrů (či `/etc`).",
      blok: 0
    },
    {
      id: "4-02",
      typ: "abcd",
      otazka: "Kde leží programový kód klasického `BIOSu` a kam se ukládají uživatelská nastavení `Setupu` zálohovaná knoflíkovou baterií `CR2032`?",
      moznosti: [
        "Kód je v energeticky závislé `CMOS RAM`, nastavení v `SPI EEPROM`.",
        "Kód je v energeticky nezávislé flash paměti (`SPI EEPROM`), nastavení v malé statické paměti `CMOS RAM` (`64–256 B`).",
        "Obojí je uloženo na pevném disku v oddílu `ESP`.",
        "Kód je v `NVRAM` grafické karty a nastavení v souboru `NTUSER.DAT`."
      ],
      spravne: 1,
      vysvetleni: "Samotný `BIOS` je uložen v nezávislé flash paměti (`SPI EEPROM`), zatímco uživatelské volby `Setupu` a hodiny `RTC` drží pod napětím baterie `CR2032` malá paměť `CMOS RAM`.",
      blok: 1
    },
    {
      id: "4-03",
      typ: "pn",
      otazka: "Vybitá knoflíková baterie `CR2032` na základní desce způsobí po odpojení ze zásuvky ztrátu nastavení `Setupu`, vynulování hodin `RTC` a v OS i chyby zabezpečených webů `HTTPS` kvůli neplatnému datu certifikátů.",
      spravne: true,
      vysvetleni: "Bez napětí baterie `CR2032` se smaže `CMOS RAM` i čas v obvodu `RTC` (hlásí `CMOS checksum error`). Starý rok z výroby desky pak způsobí odmítání platnosti `TLS` certifikátů webů.",
      blok: 1
    },
    {
      id: "4-04",
      typ: "abcd",
      otazka: "Co signalizuje u firmwaru `Award` pípací kód `1 dlouhé + 2 krátké` pípnutí během testu `POST`?",
      moznosti: [
        "Bezchybný start systému",
        "Zastavený ventilátor procesoru",
        "Chybu grafické karty",
        "Vybitou baterii `CMOS`"
      ],
      spravne: 2,
      vysvetleni: "U `Award` značí `1 krátké` bezchybný start a `1 dlouhé + 2 krátké` chybu grafického adaptéru (např. nedoraženou kartu ve slotu `PCIe` nebo nepřipojené napájení).",
      blok: 2
    },
    {
      id: "4-05",
      typ: "karta",
      otazka: "Jakými třemi způsoby signalizuje základní deska chyby během testu `POST` ještě před načtením OS?",
      odpoved: "Akustickými pípacími kódy (`speaker`), textovými hlášeními na monitoru a hexadecimálními kódy na diagnostickém portu `80h` (7segmentový displej či stavové LED `CPU / DRAM / VGA / BOOT`).",
      blok: 2
    },
    {
      id: "4-06",
      typ: "abcd",
      otazka: "V jakém formátu jsou u firmwaru `UEFI` uloženy zavaděče operačních systémů na společném `FAT32` oddílu `ESP`?",
      moznosti: [
        "Jako spustitelné `.efi` soubory (např. `bootmgfw.efi` či `grubx64.efi`)",
        "Jako skrytý sektor `LBA 0` tabulky `MBR`",
        "Jako 16bitové programy `.com` do `64 KiB`",
        "Jako větve v binárním souboru `SYSTEM`"
      ],
      spravne: 0,
      vysvetleni: "Na sdíleném `FAT32` oddílu `ESP` (typicky `100–512 MB`) leží v podadresářích zavaděče všech systémů jako soubory `.efi` a jejich záznamy udržuje `NVRAM`.",
      blok: 3
    },
    {
      id: "4-07",
      typ: "abcd",
      otazka: "Kterou čtveřici klíčů používá `Secure Boot` v `NVRAM` a jaký vliv má zapnutí modulu zpětné kompatibility `CSM`?",
      moznosti: [
        "`AES`, `RSA`, `SHA`, `ECC`; zapnutí `CSM` zrychluje `Secure Boot`.",
        "`HKLM`, `HKCU`, `HKU`, `HKCR`; `CSM` je povinný pro `GPT` disky.",
        "`TPM`, `RTC`, `DMA`, `IRQ`; `CSM` šifruje oddíl `ESP`.",
        "`PK`, `KEK`, `db`, `dbx`; zapnutí `CSM` vyřazuje `Secure Boot` a porušuje požadavky `Windows 11`."
      ],
      spravne: 3,
      vysvetleni: "`Secure Boot` ověřuje podpisy zavaděčů a jádra pomocí hierarchie klíčů `PK`, `KEK`, `db` a seznamu odvolaných certifikátů `dbx`. Režim `CSM` emuluje starý BIOS pro `MBR` a `Secure Boot` deaktivuje.",
      blok: 3
    },
    {
      id: "4-08",
      typ: "pn",
      otazka: "Přepnutí režimu SATA řadiče v `Setupu` z `RAID On`/`IRST` na `AHCI` u již nainstalovaného systému Windows proběhne při dalším startu vždy bez potíží a bez nutnosti měnit ovladače.",
      spravne: false,
      vysvetleni: "Po přepnutí režimu řadiče u již nainstalovaných Windows nastane při bootu modrá obrazovka `INACCESSIBLE_BOOT_DEVICE`, protože v registrech není aktivní příslušný ovladač.",
      blok: 4
    },
    {
      id: "4-09",
      typ: "karta",
      otazka: "Jakým příkazem ve Windows restartujete PC přímo do `UEFI Setupu` a k čemu v Setupu slouží profily `Intel XMP` / `AMD EXPO`?",
      odpoved: "Příkazem `shutdown /r /fw /t 0`; profily `XMP` / `EXPO` aktivují výrobcem deklarovanou vyšší frekvenci a časování pamětí `RAM` místo pomalejšího základního taktu `JEDEC`.",
      blok: 4
    },
    {
      id: "4-10",
      typ: "abcd",
      otazka: "Které dvě kořenové větve registrační databáze Windows existují fyzicky samostatně (zbylé tři jsou pouze dynamické aliasy)?",
      moznosti: [
        "`HKEY_CURRENT_USER` (`HKCU`) a `HKEY_CLASSES_ROOT` (`HKCR`)",
        "`HKEY_LOCAL_MACHINE` (`HKLM`) a `HKEY_USERS` (`HKU`)",
        "`HKEY_LOCAL_MACHINE` (`HKLM`) a `HKEY_CURRENT_CONFIG` (`HKCC`)",
        "`HKEY_CLASSES_ROOT` (`HKCR`) a `HKEY_USERS` (`HKU`)"
      ],
      spravne: 1,
      vysvetleni: "Fyzicky existují pouze `HKLM` (globální nastavení stroje) a `HKU` (profily všech uživatelů). Větve `HKCU`, `HKCR` a `HKCC` jsou pouze dynamické odkazy do nich.",
      blok: 5
    },
    {
      id: "4-11",
      typ: "abcd",
      otazka: "Který datový typ registrů Windows uchovává řetězec s proměnnou prostředí (např. `%SystemRoot%`) a který 32bitové celé číslo pro přepínače `0/1`?",
      moznosti: [
        "`REG_SZ` a `REG_QWORD`",
        "`REG_MULTI_SZ` a `REG_BINARY`",
        "`REG_EXPAND_SZ` a `REG_DWORD`",
        "`REG_BINARY` a `REG_SZ`"
      ],
      spravne: 2,
      vysvetleni: "`REG_EXPAND_SZ` automaticky vyhodnocuje proměnné prostředí jako `%SystemRoot%`, zatímco `REG_DWORD` slouží pro 32bitové celočíselné hodnoty a přepínače.",
      blok: 5
    },
    {
      id: "4-12",
      typ: "karta",
      otazka: "Kde jsou fyzicky na disku uloženy systémové a uživatelské soubory registrů Windows a k čemu slouží `HKLM\\SOFTWARE\\WOW6432Node`?",
      odpoved: "Systémové soubory (`SYSTEM`, `SOFTWARE`, `SAM`, `SECURITY`, `DEFAULT`) leží v `C:\\Windows\\System32\\config\\`, uživatelský profil v `C:\\Users\\<jméno>\\NTUSER.DAT`; `WOW6432Node` odděluje nastavení starších 32bitových aplikací na 64bitových Windows.",
      blok: 5
    },
    {
      id: "4-13",
      typ: "abcd",
      otazka: "Jakým příkazem v CMD zálohujete větev registru do čitelného `.reg` souboru a kde uchovává systémovou konfiguraci Linux?",
      moznosti: [
        "`reg export` v CMD; Linux ukládá systémovou konfiguraci do textových souborů v `/etc/` (uživatelskou do `.config` v `/home/`).",
        "`regedit /save` v CMD; Linux používá binární databázi `NTUSER.DAT`.",
        "`gpedit.msc` v CMD; Linux ukládá konfiguraci výhradně do souborů `.plist`.",
        "`reg query` v CMD; Linux má centrální databázi v `C:\\System32\\config`."
      ],
      spravne: 0,
      vysvetleni: "V příkazové řádce Windows zálohuje klíč příkaz `reg export`. Linux nemá centrální registry a konfiguraci ukládá do textových souborů v `/etc/` (a prostředí `GNOME` doplňuje `dconf`).",
      blok: 6
    },
    {
      id: "4-14",
      typ: "pn",
      otazka: "Změny provedené v grafickém Editoru registru (`regedit.exe`) se do databáze uloží až po potvrzení tlačítkem „Uložit“, takže případný omyl lze před zavřením okna snadno zrušit.",
      spravne: false,
      vysvetleni: "Úpravy v `regedit.exe` se zapisují okamžitě bez tlačítka „Uložit“ a chybný zásah v `HKLM\\SYSTEM` či `SAM` může znemožnit start OS. Před změnou je nutné vyexportovat zálohu `.reg` nebo vytvořit bod obnovení.",
      blok: 6
    }
  ]
});

/* ============================ 5. Zálohování, antivir, heslo, šifrování ============================ */
window.QUIZ.push({
  qid: 5,
  items: [
    {
      id: "5-01",
      typ: "abcd",
      otazka: "Která trojice vlastností tvoří bezpečnostní triádu `CIA` v informační bezpečnosti?",
      moznosti: [
        "Důvěrnost (`Confidentiality`), Integrita (`Integrity`), Dostupnost (`Availability`)",
        "Kontrola (`Control`), Identifikace (`Identification`), Autentizace (`Authentication`)",
        "Kryptografie (`Cryptography`), Izolace (`Isolation`), Archivace (`Archiving`)",
        "Certifikát (`Certificate`), Rozhraní (`Interface`), Audit (`Audit`)"
      ],
      spravne: 0,
      vysvetleni: "Triádu `CIA` tvoří důvěrnost (přístup jen oprávněným přes hesla/`2FA`/šifrování), integrita (ochrana před neautorizovanou změnou) a dostupnost (zálohy a redundance).",
      blok: 0
    },
    {
      id: "5-02",
      typ: "abcd",
      otazka: "Po nedělní úplné záloze provádíte denní zálohy v pondělí až čtvrtek. Kolik zálohovacích sad potřebujete pro čtvrteční obnovu u rozdílové (`differential`) a kolik u přírůstkové (`incremental`) strategie?",
      moznosti: [
        "U rozdílové `5` sad (neděle–čtvrtek), u přírůstkové jen `2` sady.",
        "U obou strategií stačí vždy pouze samotná čtvrteční záloha.",
        "U rozdílové jen `2` sady (nedělní úplnou + čtvrteční rozdílovou), u přírůstkové `5` sad (nedělní úplnou + všechny přírůstky po–čt).",
        "U obou strategií je nutné načíst všech `5` sad od neděle do čtvrtka."
      ],
      spravne: 2,
      vysvetleni: "Rozdílová záloha ukládá všechny změny od poslední úplné zálohy, takže stačí nedělní `Full` + čtvrteční `Differential`. Přírůstková strategie vyžaduje celý nepřerušený řetězec od nedělní `Full` po čtvrtek.",
      blok: 1
    },
    {
      id: "5-03",
      typ: "pn",
      otazka: "Diskové pole `RAID 1` nebo živá cloudová synchronizace `OneDrive` jsou plnohodnotnou zálohou, protože chrání data i proti nechtěnému smazání a zašifrování ransomwarem.",
      spravne: false,
      vysvetleni: "`RAID` chrání jen dostupnost proti fyzickému výpadku disku a smazání či zašifrování ihned zrcadlí. Stejně tak živá synchronizace přepíše soubory v cloudu (pokud nepoužijete verzování či oddělenou zálohu).",
      blok: 1
    },
    {
      id: "5-04",
      typ: "karta",
      otazka: "Jaký je rozdíl mezi metrikami `RPO` a `RTO` při plánování zálohování?",
      odpoved: "`RPO` (Recovery Point Objective) určuje maximální přijatelnou ztrátu dat v čase (řídí četnost záloh); `RTO` (Recovery Time Objective) stanovuje maximální dobu do znovuzprovoznění po havárii.",
      blok: 1
    },
    {
      id: "5-05",
      typ: "abcd",
      otazka: "Co v moderním zálohovacím pravidle `3-2-1-1-0` označují poslední dvě číslice (`1` a `0`)?",
      moznosti: [
        "`1` úplnou zálohu ročně a `0` šifrovaných archivů.",
        "`1` kopii odpojenou od sítě (`offline` / `air-gapped`) nebo neměnnou (`immutable`) a `0` chyb při testu obnovy.",
        "`1` lokální `RAID` pole a `0` přírůstkových záloh.",
        "`1` TB minimální kapacity a `0` minut výpadku (`RTO`)."
      ],
      spravne: 1,
      vysvetleni: "Rozšířené pravidlo `3-2-1-1-0` doplňuje klasické `3-2-1` o `1` kopii odolnou proti ransomwaru (`offline` nebo neměnnou `WORM`/`Object Lock`) a `0` chyb při pravidelném testu obnovy.",
      blok: 2
    },
    {
      id: "5-06",
      typ: "abcd",
      otazka: "Který vestavěný nástroj slouží v příkazové řádce Windows k spolehlivému zrcadlení složek a které linuxové nástroje vytvářejí šifrované deduplikované zálohy?",
      moznosti: [
        "`chkdsk` ve Windows; `fsck` a `lsblk` v Linuxu",
        "`manage-bde` ve Windows; `cryptsetup` a `chmod` v Linuxu",
        "`wbadmin` ve Windows; `fdisk` v Linuxu",
        "`robocopy` ve Windows; `restic` a `BorgBackup` v Linuxu"
      ],
      spravne: 3,
      vysvetleni: "Nástroj `robocopy` (např. s přepínačem `/MIR`) spolehlivě zrcadlí složky ve Windows. V Linuxu slouží k moderním šifrovaným a deduplikovaným zálohám `restic` a `BorgBackup`.",
      blok: 2
    },
    {
      id: "5-07",
      typ: "abcd",
      otazka: "Jaký je hlavní rozdíl mezi počítačovým virem, červem (`worm`) a rootkitem?",
      moznosti: [
        "Virus se vkládá do spustitelných souborů či dokumentů a vyžaduje spuštění uživatelem, červ se šíří samostatně sítí a rootkit skrývá svou přítomnost hluboko v jádru OS či `UEFI`.",
        "Virus se šíří automaticky sítí, červ se ukrývá v jádru OS a rootkit vyžaduje spuštění makra uživatelem.",
        "Virus pouze zobrazuje reklamy, červ krade stisky kláves a rootkit testuje antivir jako `EICAR`.",
        "Všechny tři pojmy označují šifrovací vyděračský software (`ransomware`)."
      ],
      spravne: 0,
      vysvetleni: "Klasický virus potřebuje hostitelský soubor a spuštění uživatelem, červ se šíří sítí sám zneužitím zranitelností a rootkit maskuje své procesy či soubory v jádru OS nebo firmwaru.",
      blok: 3
    },
    {
      id: "5-08",
      typ: "pn",
      otazka: "Současný běh dvou aktivních rezidentních antivirových štítů na jednom počítači zdvojnásobuje ochranu bez negativního vlivu na stabilitu a výkon.",
      spravne: false,
      vysvetleni: "Aktivní má být vždy jen jeden rezidentní antivir, protože dva štíty si vzájemně kolidují v jádru OS a výrazně zpomalují diskové operace.",
      blok: 3
    },
    {
      id: "5-09",
      typ: "karta",
      otazka: "K čemu slouží ve Windows rozhraní `AMSI` a k čemu testovací řetězec `EICAR`?",
      odpoved: "`AMSI` (Antimalware Scan Interface) kontroluje i rozbalené skripty v `PowerShellu` a makra v paměti před spuštěním; `EICAR` je neškodný 68B testovací řetězec pro ověření funkčnosti antivirového štítu.",
      blok: 3
    },
    {
      id: "5-10",
      typ: "abcd",
      otazka: "Jaké požadavky stanovuje aktuální standard `NIST SP 800-63B-4` (2025) pro hesla?",
      moznosti: [
        "Minimální délku `8 znaků`, povinné mixování malých/velkých písmen, číslic a symbolů a změnu každých `90 dní`.",
        "Minimální délku `15 znaků` pro jednofaktorové heslo (u `MFA` alespoň `8 znaků`) a zákaz povinného mixování znaků i bezdůvodné periodické změny.",
        "Zákaz dlouhých heslových frází (`passphrase`) a povinné ukládání hesel šifrovaně na serveru.",
        "Povinnost používat stejné dlouhé heslo napříč službami s pravidelnou měsíční obměnou."
      ],
      spravne: 1,
      vysvetleni: "Standard `NIST SP 800-63B-4` klade důraz na délku (`15+` znaků bez MFA), kontrolu proti uniklým heslům a výslovně ruší otravné vynucování speciálních znaků a 90denní rotace.",
      blok: 4
    },
    {
      id: "5-11",
      typ: "abcd",
      otazka: "Proč servery ukládají hesla pomocí náhodné `soli` a pomalého algoritmu `Argon2id` místo rychlého nesoleného `MD5`?",
      moznosti: [
        "Aby mohl správce heslo uživatele při zapomenutí snadno dešifrovat.",
        "Protože `Argon2id` je symetrická šifra zrychlující přenos v `HTTPS`.",
        "`Sůl` brání použití předpočítaných tabulek (`rainbow tables`) a paměťově náročný `Argon2id` výrazně zpomaluje útok hrubou silou na GPU.",
        "Aby nebylo nutné používat na účtech dvoufaktorové ověření (`2FA`)."
      ],
      spravne: 2,
      vysvetleni: "Unikátní `sůl` zajistí různé haše i pro stejná hesla (obrana proti `rainbow tables`) a paměťově náročný `Argon2id` snižuje rychlost útočníkových GPU z miliard na jednotky až stovky pokusů/s.",
      blok: 4
    },
    {
      id: "5-12",
      typ: "pn",
      otazka: "Technologie `Windows Hello` nebo `Touch ID`/`Face ID` uchovávají biometrickou šablonu lokálně v bezpečnostním čipu `TPM 2.0` či `Secure Enclave` a neposílají otisk ani fotografii obličeje na vzdálený server.",
      spravne: true,
      vysvetleni: "Biometrická šablona nikdy neopustí zařízení – v čipu `TPM 2.0` nebo `Secure Enclave` pouze lokálně odemkne soukromý kryptografický klíč.",
      blok: 4
    },
    {
      id: "5-13",
      typ: "abcd",
      otazka: "Které přiřazení správně spojuje algoritmy se symetrickým šifrováním, asymetrickým šifrováním a hašovací funkcí?",
      moznosti: [
        "Symetrické `RSA`, asymetrické `AES-256`, hašovací `ChaCha20`",
        "Symetrické `SHA-256`, asymetrické `AES-128`, hašovací `Ed25519`",
        "Symetrické `Ed25519`, asymetrické `SHA-3`, hašovací `AES-256`",
        "Symetrické `AES` / `ChaCha20`, asymetrické `RSA` / `ECC` (`Ed25519`), hašovací `SHA-256` / `SHA-3`"
      ],
      spravne: 3,
      vysvetleni: "`AES` a `ChaCha20` jsou rychlé symetrické šifry s jedním tajným klíčem, `RSA` a `ECC` (`Ed25519`) používají dvojici veřejný/soukromý klíč a `SHA-256`/`SHA-3` jsou jednosměrné hašovací funkce.",
      blok: 5
    },
    {
      id: "5-14",
      typ: "karta",
      otazka: "Co vyjadřuje Kerckhoffsův princip a před čím sám o sobě nechrání zapnutý `BitLocker`?",
      odpoved: "Podle Kerckhoffsova principu nesmí bezpečnost spoléhat na utajení algoritmu, ale výhradně na tajnost klíče. `BitLocker` chrání vypnutý disk při krádeži (`at rest`), nikoli však před malwarem či ransomwarem na běžícím přihlášeném OS.",
      blok: 5
    }
  ]
});
