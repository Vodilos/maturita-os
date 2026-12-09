window.QUIZ = window.QUIZ || [];

// ===================== 6 =====================
window.QUIZ.push({
  qid: 6,
  items: [
    {
      id: "6-01",
      typ: "abcd",
      otazka: "Jaké je správné pořadí úrovní v hierarchickém modelu `DIKW` od surových hodnot po kvalifikované rozhodování?",
      moznosti: [
        "Informace → Data → Znalost → Moudrost",
        "Data → Informace → Znalost → Moudrost",
        "Data → Znalost → Informace → Moudrost",
        "Signál → Data → Moudrost → Znalost"
      ],
      spravne: 1,
      vysvetleni: "Model `DIKW` popisuje přeměnu surových dat přes kontextovou informaci a zkušenostní znalost až k moudrosti.",
      blok: 1
    },
    {
      id: "6-02",
      typ: "abcd",
      otazka: "Jakou frekvencí musíme podle Nyquistova teorému vzorkovat spojitý analogový signál při převodu na digitální?",
      moznosti: [
        "Stejnou frekvencí, jaká je nejvyšší frekvence signálu",
        "Poloviční oproti nejvyšší frekvenci signálu",
        "Alespoň dvojnásobnou oproti nejvyšší frekvenci signálu",
        "Přesně desetinásobnou oproti nejvyšší frekvenci signálu"
      ],
      spravne: 2,
      vysvetleni: "Nyquistův teorém vyžaduje vzorkování alespoň dvojnásobnou frekvencí, aby bylo možné signál věrně rekonstruovat.",
      blok: 1
    },
    {
      id: "6-03",
      typ: "abcd",
      otazka: "Kolik znaků obsahoval původní 7bitový standard `ASCII` z roku `1963` a jaké je jeho omezení pro češtinu?",
      moznosti: [
        "`256` znaků včetně středoevropské diakritiky",
        "`128` znaků a neobsahuje národní diakritiku",
        "`64` znaků bez malých písmen a řídicích kódů",
        "`1 024` znaků rozdělených do 17 rovin"
      ],
      spravne: 1,
      vysvetleni: "Sedmibitový `ASCII` pokrývá pouze kódy `0–127` (řídicí kódy, číslice a anglickou abecedu) a českou diakritiku neobsahuje.",
      blok: 2
    },
    {
      id: "6-04",
      typ: "abcd",
      otazka: "Kolik bajtů zabere slovo „Čaj“ v kódování `UTF-8` oproti 8bitové kódové stránce `Windows-1250`?",
      moznosti: [
        "V `UTF-8` zabere `3 bajty` a ve `Windows-1250` zabere `4 bajty`",
        "V obou kódováních zabere shodně `3 bajty`",
        "V `UTF-8` zabere `4 bajty` a ve `Windows-1250` zabere `3 bajty`",
        "V `UTF-8` zabere `6 bajtů` a ve `Windows-1250` zabere `2 bajty`"
      ],
      spravne: 2,
      vysvetleni: "Znak `Č` (`U+010C`) se v `UTF-8` ukládá do dvou bajtů (`C4 8C`), takže „Čaj“ má `4 bajty`, kdežto ve `Windows-1250` má každý znak `1 bajt`.",
      blok: 2
    },
    {
      id: "6-05",
      typ: "abcd",
      otazka: "Který kód pro zabezpečení dat v pamětech `ECC` dokáže jednobitovou chybu nejen odhalit, ale i přímo opravit?",
      moznosti: [
        "Sudý paritní bit",
        "Kontrolní součet `CRC32`",
        "Kryptografický otisk `SHA-256`",
        "Hammingův kód"
      ],
      spravne: 3,
      vysvetleni: "Paritní bit a `CRC32` chyby pouze detekují, zatímco Hammingův kód v pamětech `ECC` jednobitovou chybu automaticky opraví.",
      blok: 2
    },
    {
      id: "6-06",
      typ: "abcd",
      otazka: "Jaký je správný zápis desítkového čísla `202` ve dvojkové a šestnáctkové soustavě?",
      moznosti: [
        "`11001010₂` a `CA₁₆`",
        "`11010010₂` a `D2₁₆`",
        "`10101100₂` a `AC₁₆`",
        "`11001001₂` a `C9₁₆`"
      ],
      spravne: 0,
      vysvetleni: "Číslo `202` je `128 + 64 + 8 + 2 = 11001010₂`; rozdělením na čtveřice `1100` (`C`) a `1010` (`A`) dostaneme `CA₁₆`.",
      blok: 3
    },
    {
      id: "6-07",
      typ: "abcd",
      otazka: "Jakou přibližnou kapacitu zobrazí Průzkumník Windows u disku označeného výrobcem jako `2 TB` (`2 × 10¹² B`)?",
      moznosti: [
        "Přesně `2,00 TB` bez odchylky",
        "`1,819 TiB` (v systému vypsáno jako `1,81 TB`)",
        "`1,95 TB` s odchylkou `2,4 %`",
        "`1,50 TB` kvůli rezervě souborového systému"
      ],
      spravne: 1,
      vysvetleni: "Windows počítá velikost binárně v mocninách dvojky (`2 × 10¹² ÷ 2⁴⁰ ≈ 1,819 TiB`), ale zobrazuje matoucí desítkovou zkratku `TB`.",
      blok: 4
    },
    {
      id: "6-08",
      typ: "abcd",
      otazka: "Který z uvedených formátů používá ztrátovou kompresi dat?",
      moznosti: [
        "`FLAC`",
        "`PNG`",
        "`7z`",
        "`JPEG`"
      ],
      spravne: 3,
      vysvetleni: "`JPEG` nevratně zahazuje detaily pod prahem lidského vnímání pomocí `DCT`, kdežto `FLAC`, `PNG` i `7z` jsou bezeztrátové.",
      blok: 6
    },
    {
      id: "6-09",
      typ: "pn",
      otazka: "V 8bitovém dvojkovém doplňku (`two's complement`) pokrývá rozsah celých čísel hodnoty od `−128` do `+127` a záporné číslo získáme bitovou inverzí kladného čísla a přičtením `1`.",
      spravne: true,
      vysvetleni: "Nejvyšší bit v dvojkovém doplňku nese zápornou váhu, takže má jedinou nulu a 8bitový rozsah `−128` až `+127`.",
      blok: 3
    },
    {
      id: "6-10",
      typ: "pn",
      otazka: "Pro ukládání peněžních částek v účetnictví jsou ideální datové typy `float` a `double`, protože nikdy netrpí zaokrouhlovacími odchylkami.",
      spravne: false,
      vysvetleni: "Typy `float` a `double` podle normy `IEEE 754` vykazují binární zaokrouhlovací chyby, proto se pro měny používá pevná řádová čárka `decimal`.",
      blok: 5
    },
    {
      id: "6-11",
      typ: "pn",
      otazka: "Šifrovaná data nebo již komprimované soubory (`JPEG`, `ZIP`) mají vysokou entropii a nelze je bezeztrátově dále znatelně zmenšit.",
      spravne: true,
      vysvetleni: "Bezeztrátová komprese odstraňuje opakování (redundanci), která v náhodně vyhlížejících či již komprimovaných datech téměř chybí.",
      blok: 6
    },
    {
      id: "6-12",
      typ: "karta",
      otazka: "Proč v normě `IEEE 754` neplatí v počítačích přesně rovnost `0,1 + 0,2 = 0,3`?",
      odpoved: "Protože číslo `0,1` má ve dvojkové soustavě nekonečný periodický rozvoj a do konečné mantisy se uloží jen s drobnou zaokrouhlovací odchylkou.",
      vysvetleni: "Stejně jako `1/3` v desítkové soustavě nelze ani `0,1` zapsat konečným počtem bitů.",
      blok: 3
    },
    {
      id: "6-13",
      typ: "karta",
      otazka: "Jaké maximální rychlosti zápisu v `MB/s` odpovídá linka `100 Mbit/s` a proč je reálný přenos pomalejší?",
      odpoved: "Přibližně `12,5 MB/s` (`100 ÷ 8`); skutečnou propustnost snižuje režie hlaviček protokolů `TCP/IP` a linkového kódování.",
      vysvetleni: "Síťové rychlosti se udávají v bitech za sekundu, zatímco velikosti souborů v bajtech (`1 B = 8 b`).",
      blok: 4
    },
    {
      id: "6-14",
      typ: "karta",
      otazka: "Co znamená celočíselné přetečení (`overflow`) a jaký výsledek dá `255 + 1` v 8bitové proměnné bez znaménka (`uint8`)?",
      odpoved: "Překročení maximální přípustné hodnoty typu; v 8bitové proměnné bez znaménka dá `255 + 1` výsledek `0`.",
      vysvetleni: "Hodnota se po vyčerpání všech bitů přetočí zpět na začátek rozsahu daného typu.",
      blok: 5
    }
  ]
});

// ===================== 7 =====================
window.QUIZ.push({
  qid: 7,
  items: [
    {
      id: "7-01",
      typ: "abcd",
      otazka: "Jaký typ multitaskingu používala grafická nadstavba `Windows 1.0–3.x` spouštěná nad `MS-DOS`?",
      moznosti: [
        "Plně preemptivní multitasking s ochranou paměti",
        "Kooperativní multitasking vyžadující dobrovolné předání řízení aplikací",
        "Hardwarový multitasking řízený vrstvou `HAL`",
        "Symetrické víceprocesorové zpracování (`SMP`)"
      ],
      spravne: 1,
      vysvetleni: "Při kooperativním multitaskingu musela každá aplikace sama předat řízení procesoru, takže jediný zaseklý program zablokoval celý počítač.",
      blok: 1
    },
    {
      id: "7-02",
      typ: "abcd",
      otazka: "Která verze systému Windows poprvé zavedla tlačítko `Start`, `hlavní panel`, `Koš`, centrální `Registr` a funkci `Plug and Play`?",
      moznosti: [
        "`Windows 3.11`",
        "`Windows NT 3.1`",
        "`Windows 95`",
        "`Windows 98 SE`"
      ],
      spravne: 2,
      vysvetleni: "`Windows 95` (`24. 8. 1995`) položila základy moderního ovládání s nabídkou `Start`, dlouhými názvy `VFAT` a podporou 32bitových aplikací `Win32`.",
      blok: 2
    },
    {
      id: "7-03",
      typ: "abcd",
      otazka: "Který operační systém z roku `2001` definitivně ukončil DOSovou větev `9x` a sjednotil domácnosti i firmy na jádru `NT`?",
      moznosti: [
        "`Windows 2000` (`NT 5.0`)",
        "`Windows Me`",
        "`Windows NT 4.0`",
        "`Windows XP` (`NT 5.1`)"
      ],
      spravne: 3,
      vysvetleni: "`Windows XP` spojila stabilní 32bitové jádro `NT` s multimediální výbavou pro domácnosti a zůstala na trhu přes `12 let`.",
      blok: 3
    },
    {
      id: "7-04",
      typ: "abcd",
      otazka: "Která verze Windows jako první přinesla bezpečnostní mechanismus `UAC`, šifrování `BitLocker`, `Stínové kopie` a rozhraní `Aero` (`WDDM`)?",
      moznosti: [
        "`Windows Vista`",
        "`Windows XP SP2`",
        "`Windows 7`",
        "`Windows 8.1`"
      ],
      spravne: 0,
      vysvetleni: "Přelomová `Windows Vista` (`NT 6.0`) zavedla klíčové bezpečnostní a grafické technologie, na nichž stojí i dnešní Windows 11.",
      blok: 4
    },
    {
      id: "7-05",
      typ: "abcd",
      otazka: "Kterého data skončila standardní podpora systému `Windows 10` (mimo placené rozšířené bezpečnostní aktualizace `ESU`)?",
      moznosti: [
        "`14. 1. 2020`",
        "`14. 10. 2025`",
        "`8. 4. 2014`",
        "`5. 10. 2021`"
      ],
      spravne: 1,
      vysvetleni: "Standardní podpora `Windows 10` skončila `14. 10. 2025` (oproti `Windows 7` v lednu `2020` a `Windows XP` v dubnu `2014`).",
      blok: 5
    },
    {
      id: "7-06",
      typ: "abcd",
      otazka: "Které procesorové instrukce bezpodmínečně vyžaduje jádro `Windows 11` počínaje verzí `24H2`?",
      moznosti: [
        "`MMX` a `3DNow!`",
        "`AVX-512` a `AES-NI`",
        "`SSE4.2` a `POPCNT`",
        "`x87` a `Hyper-Threading`"
      ],
      spravne: 2,
      vysvetleni: "Od verze `24H2` vyžaduje jádro `Windows 11` kromě 64bitové architektury, `TPM 2.0` a `UEFI Secure Boot` také instrukce `SSE4.2` a `POPCNT`.",
      blok: 5
    },
    {
      id: "7-07",
      typ: "abcd",
      otazka: "Jaká je maximální velikost jednoho souboru v souborovém systému `FAT32`?",
      moznosti: [
        "`2 GB`",
        "`16 GB`",
        "`64 GB`",
        "`4 GB`"
      ],
      spravne: 3,
      vysvetleni: "`FAT32` nedokáže uložit soubor o velikosti `4 GB` a větší, proto je pro velké instalační obrazy či videa nutné použít `exFAT` nebo `NTFS`.",
      blok: 6
    },
    {
      id: "7-08",
      typ: "abcd",
      otazka: "Které dva systémové soubory na disku `C:` využívá `Windows 11` pro stránkování virtuální paměti a pro režim spánku (hibernace)?",
      moznosti: [
        "`C:\\pagefile.sys` pro stránkování a `C:\\hiberfil.sys` pro hibernaci",
        "`C:\\swapfile.dat` pro stránkování a `C:\\sleep.sys` pro hibernaci",
        "`C:\\ntoskrnl.exe` pro stránkování a `C:\\winload.efi` pro hibernaci",
        "`C:\\bootmgfw.efi` pro stránkování a `C:\\smss.exe` pro hibernaci"
      ],
      spravne: 0,
      vysvetleni: "Stránkovací soubor `C:\\pagefile.sys` rozšiřuje `RAM` po `4 KB` blocích a `C:\\hiberfil.sys` uchovává obraz paměti při hibernaci.",
      blok: 6
    },
    {
      id: "7-09",
      typ: "pn",
      otazka: "Systém `Windows 98` (`1998`) zavedl nativní podporu sběrnice `USB`, souborový systém `FAT32` pro oddíly nad `2 GB` a model ovladačů `WDM`.",
      spravne: true,
      vysvetleni: "`Windows 98` přinesla podporu `USB`, `AGP`, `FAT32` a jednotný model ovladačů `WDM` sdílený následně s `Windows 2000`.",
      blok: 2
    },
    {
      id: "7-10",
      typ: "pn",
      otazka: "V architektuře `Windows NT` běží uživatelské aplikace v privilegovaném režimu `Ring 0`, zatímco jádro `ntoskrnl.exe` běží v chráněném režimu `Ring 3`.",
      spravne: false,
      vysvetleni: "Je to přesně naopak: jádro `ntoskrnl.exe` a vrstva `HAL` pracují v privilegovaném `Ring 0`, kdežto aplikace jsou izolovány v `Ring 3`.",
      blok: 6
    },
    {
      id: "7-11",
      typ: "pn",
      otazka: "Edice `Windows 11 Home` na rozdíl od `Pro` neobsahuje šifrování `BitLocker`, virtualizaci `Hyper-V`, hostování `RDP` ani připojení do domény `Active Directory`.",
      spravne: true,
      vysvetleni: "Pokročilé podnikové a virtualizační funkce včetně `gpedit.msc` a `lusrmgr.msc` jsou vyhrazeny edici `Pro` a vyšším.",
      blok: 5
    },
    {
      id: "7-12",
      typ: "karta",
      otazka: "Jakou funkci plní emulační subsystém `WoW64` v 64bitových Windows?",
      odpoved: "Zajišťuje zpětnou kompatibilitu pro spouštění 32bitových aplikací (ukládaných do `C:\\Program Files (x86)`) v 64bitovém systému.",
      vysvetleni: "Samotné jádro `Windows 11` běží výhradně v 64bitovém režimu (`x64` nebo `ARM64`), ale `WoW64` dovoluje provoz starších 32bitových programů.",
      blok: 6
    },
    {
      id: "7-13",
      typ: "karta",
      otazka: "Jaké je přesné pořadí hlavních kroků startovacího řetězce `Windows 11` přes `UEFI` až po grafickou plochu?",
      odpoved: "`UEFI` (`Secure Boot`) → `bootmgfw.efi` → `winload.efi` → jádro `ntoskrnl.exe` a ovladače → `smss.exe` → `winlogon.exe` → `explorer.exe`.",
      vysvetleni: "Firmware nejprve ověří podpis zavaděče a po spuštění jádra se načtou relace, přihlášení a uživatelské rozhraní.",
      blok: 6
    },
    {
      id: "7-14",
      typ: "karta",
      otazka: "Jaká jsou interní čísla jádra `NT` u verzí `Windows XP`, `Windows 7` a `Windows 11`?",
      odpoved: "`Windows XP` má číslo `5.1`, `Windows 7` číslo `6.1` a `Windows 11` (stejně jako `Windows 10`) číslo `10.0`.",
      vysvetleni: "Skutečné interní číslo jádra a sestavení systému lze kdykoliv ověřit příkazem `winver` nebo `ver`.",
      blok: 3
    }
  ]
});

// ===================== 8 =====================
window.QUIZ.push({
  qid: 8,
  items: [
    {
      id: "8-01",
      typ: "abcd",
      otazka: "Která klávesová zkratka otevře textovou nabídku pro zkušené uživatele se `Správcem zařízení`, `Správou disků`, `Správcem úloh` a `Terminálem`?",
      moznosti: [
        "`Win+E`",
        "`Win+X`",
        "`Win+A`",
        "`Win+Z`"
      ],
      spravne: 1,
      vysvetleni: "Zkratka `Win+X` (nebo pravý klik na tlačítko `Start`) otevírá rychlé administrátorské menu s přístupem ke systémovým nástrojům.",
      blok: 1
    },
    {
      id: "8-02",
      typ: "abcd",
      otazka: "Co se stane při smazání souboru klávesou `Shift+Delete` a jak se chová smazání souboru zástupce (`.lnk`)?",
      moznosti: [
        "`Shift+Delete` soubor přesune do `Koše`; smazání zástupce `.lnk` smaže i cílový program",
        "`Shift+Delete` soubor odstraní okamžitě bez přesunu do `Koše`; smazání zástupce `.lnk` cílová data nesmaže",
        "`Shift+Delete` soubor pouze skryje; zástupce `.lnk` nelze smazat bez práv správce",
        "Obě akce přesunou data do sdílené složky `C:\\Users\\Public\\Desktop`"
      ],
      spravne: 1,
      vysvetleni: "Zástupce (`.lnk`) je jen malý odkaz na cíl, takže jeho odstranění původní data nepoškodí, kdežto `Shift+Delete` obchází `Koš`.",
      blok: 2
    },
    {
      id: "8-03",
      typ: "abcd",
      otazka: "Která klávesová zkratka otevře historii schránky (`posledních 25` položek) a která vytvoří novou virtuální plochu?",
      moznosti: [
        "`Win+V` otevře historii schránky a `Win+Ctrl+D` vytvoří novou virtuální plochu",
        "`Win+C` otevře historii schránky a `Win+D` vytvoří novou virtuální plochu",
        "`Win+V` otevře historii schránky a `Win+Tab` zavře aktivní plochu",
        "`Ctrl+Shift+V` otevře historii schránky a `Win+Ctrl+F4` vytvoří novou plochu"
      ],
      spravne: 0,
      vysvetleni: "Rozšířená schránka `Win+V` uchovává až `25` položek včetně připínání a `Win+Ctrl+D` okamžitě založí novou virtuální plochu.",
      blok: 2
    },
    {
      id: "8-04",
      typ: "abcd",
      otazka: "Kde ve `Windows 11` přesuneme tlačítko a nabídku `Start` ze středu zpět na levou stranu hlavního panelu?",
      moznosti: [
        "`Nastavení → Přístupnost → Nabídka Start → Zarovnání vlevo`",
        "`Ovládací panely → Vzhled a přizpůsobení → Klasický Start`",
        "`Nastavení → Přizpůsobení → Hlavní panel → Chování hlavního panelu`",
        "`Win+R` → `ms-settings:windowsupdate`"
      ],
      spravne: 2,
      vysvetleni: "Zarovnání hlavního panelu (`Na střed` nebo `Vlevo`) se nastavuje v `Nastavení → Přizpůsobení → Hlavní panel → Chování hlavního panelu`.",
      blok: 3
    },
    {
      id: "8-05",
      typ: "abcd",
      otazka: "Jaký je rozdíl mezi panely vyvolanými zkratkami `Win+A` a `Win+N`?",
      moznosti: [
        "`Win+A` otevře seznam `Všechny aplikace` a `Win+N` založí novou složku",
        "`Win+A` otevře panel `Widgety` a `Win+N` spustí `Poznámkový blok`",
        "`Win+A` otevře `Nastavení` a `Win+N` zapne `Noční osvětlení`",
        "`Win+A` otevře `Rychlá nastavení` (`Wi-Fi`, `Bluetooth`, jas, zvuk) a `Win+N` otevře `Centrum oznámení` s kalendářem"
      ],
      spravne: 3,
      vysvetleni: "Ve Windows 11 jsou ovládací přepínače oddělené v `Rychlých nastaveních` (`Win+A`) od doručených oznámení a kalendáře (`Win+N`).",
      blok: 4
    },
    {
      id: "8-06",
      typ: "abcd",
      otazka: "Jak se ve výchozím nastavení chová přetažení souboru myší v `Průzkumníku souborů` na témže disku oproti přetažení mezi dvěma různými disky?",
      moznosti: [
        "Na témže disku soubor přesune, mezi různými disky jej zkopíruje",
        "Na témže disku soubor zkopíruje, mezi různými disky jej přesune",
        "V obou případech soubor vždy přesune, pokud nedržíme `Alt`",
        "V obou případech vytvoří pouze zástupce `.lnk`"
      ],
      spravne: 0,
      vysvetleni: "Ve výchozím stavu se na stejném oddílu jen změní odkaz (přesun), kdežto mezi různými disky se vytvoří kopie; držením `Ctrl` vynutíme kopii a `Shift` přesun.",
      blok: 5
    },
    {
      id: "8-07",
      typ: "abcd",
      otazka: "Které archivy umí `Průzkumník souborů` ve `Windows 11` (od verzí `23H2` a `24H2`) nativně rozbalovat i vytvářet bez externího softwaru?",
      moznosti: [
        "Pouze `ZIP` a obrazy `.iso`",
        "Nezašifrované archivy `ZIP`, `7z`, `RAR` a `TAR`",
        "Pouze `CAB` a virtuální disky `.vhdx`",
        "Výhradně `TAR` a `GZIP` uvnitř `Windows Sandbox`"
      ],
      spravne: 1,
      vysvetleni: "Aktualizace `23H2` a `24H2` přidaly do Průzkumníku nativní podporu nejen pro `ZIP`, ale i pro nezašifrované archivy `7z`, `RAR` a `TAR`.",
      blok: 5
    },
    {
      id: "8-08",
      typ: "abcd",
      otazka: "Který příkaz správce balíčků `winget` hromadně aktualizuje všechny podporované nainstalované aplikace v počítači?",
      moznosti: [
        "`winget update --force`",
        "`winget export --all`",
        "`winget upgrade --all`",
        "`winget install --upgrade`"
      ],
      spravne: 2,
      vysvetleni: "Příkaz `winget upgrade --all` vyhledá novější verze všech podporovaných programů a aktualizuje je přímo z příkazového řádku.",
      blok: 6
    },
    {
      id: "8-09",
      typ: "pn",
      otazka: "Rychlý místní `PIN` funkce `Windows Hello` je vázán na konkrétní hardware a chráněn bezpečnostním čipem `TPM 2.0`, zatímco účet Microsoft synchronizuje nastavení a šifrovací klíč `BitLocker`.",
      spravne: true,
      vysvetleni: "Na rozdíl od hesla k účtu Microsoft je `PIN` lokální vůči zařízení a `TPM 2.0` jej chrání proti hádání.",
      blok: 1
    },
    {
      id: "8-10",
      typ: "pn",
      otazka: "Stisknutí klávesové zkratky `Shift+F10` nad vybraným souborem ve `Windows 11` otevře pouze zkrácenou kontextovou nabídku, v níž je nutné ještě kliknout na „Zobrazit další možnosti“.",
      spravne: false,
      vysvetleni: "Právě `Shift+F10` (nebo `Shift+pravý klik`) vyvolá okamžitě kompletní klasickou kontextovou nabídku bez mezikroku.",
      blok: 5
    },
    {
      id: "8-11",
      typ: "pn",
      otazka: "Aplikace z `Microsoft Store` (balíčky `.msix`/`.appx`) běží v izolovaném sandboxu a lze je v `Nastavení → Aplikace` čistě odinstalovat, opravit nebo obnovit.",
      spravne: true,
      vysvetleni: "Na rozdíl od klasických `.exe` instalátorů nenechávají balíčky `.msix`/`.appx` zbytky v systému a podporují rychlou opravu i reset.",
      blok: 6
    },
    {
      id: "8-12",
      typ: "karta",
      otazka: "Jaké klávesové zkratky v `Průzkumníku souborů` otevřou novou kartu, zavřou ji, přepnou kurzor do adresního řádku a zkopírují celou cestu vybraného souboru?",
      odpoved: "`Ctrl+T` otevře novou kartu, `Ctrl+W` ji zavře, `Alt+D` označí adresní řádek a `Ctrl+Shift+C` zkopíruje celou cestu souboru.",
      vysvetleni: "Od verze `22H2` podporuje `Průzkumník` karty ovládané stejnými zkratkami jako webový prohlížeč.",
      blok: 5
    },
    {
      id: "8-13",
      typ: "karta",
      otazka: "Jakou zkratkou otevřete `Správce úloh` a jakým příkazem z `Terminálu` násilně ukončíte zamrzlý proces `notepad.exe`?",
      odpoved: "`Správce úloh` otevře `Ctrl+Shift+Esc`; proces násilně ukončí příkaz `taskkill /IM notepad.exe /F` (nebo `taskkill /PID <číslo> /F`).",
      vysvetleni: "`Správce úloh` i `taskkill` slouží k rychlé kontrole vytížení a ukončení neodpovídajících aplikací.",
      blok: 6
    },
    {
      id: "8-14",
      typ: "karta",
      otazka: "Co vykonají klávesové zkratky `Win+1`, `Shift+Win+1` a `Ctrl+Shift+Win+1`?",
      odpoved: "`Win+1` aktivuje první připnutou aplikaci na hlavním panelu zleva, `Shift+Win+1` otevře její nové okno a `Ctrl+Shift+Win+1` ji spustí jako správce.",
      vysvetleni: "Číselné zkratky `Win+1` až `Win+9` umožňují ovládat prvních devět aplikací na hlavním panelu bez myši.",
      blok: 4
    }
  ]
});

// ===================== 9 =====================
window.QUIZ.push({
  qid: 9,
  items: [
    {
      id: "9-01",
      typ: "abcd",
      otazka: "Kde v prohlížeči `Microsoft Edge` odebereme neznámé weby, které zneužívají oprávnění k zasílání falešných reklamních `push` oznámení?",
      moznosti: [
        "`Nastavení → Soubory cookie a oprávnění webu → Oznámení` (`edge://settings/content/notifications`)",
        "`Nastavení → Systém → Soustředění → Vyčistit oznámení`",
        "`Správce pověření` (`control keymgr.dll`)",
        "`Ovládací panely → Možnosti indexování`"
      ],
      spravne: 0,
      vysvetleni: "Podvodné webové notifikace imitující varování antiviru jsou vázány na prohlížeč, proto je nutné web odebrat v sekci `Povolit` přímo v jeho nastavení.",
      blok: 1
    },
    {
      id: "9-02",
      typ: "abcd",
      otazka: "Jakou úroveň integrity má běžně spuštěný proces člena skupiny `Administrators` před výzvou `UAC` a jakou získá po jejím schválení?",
      moznosti: [
        "Před schválením `Low`, po schválení `Medium`",
        "Před schválením `Medium`, po schválení `High`",
        "Před schválením `High`, po schválení `System`",
        "V obou případech `High`, mění se jen barva záhlaví"
      ],
      spravne: 1,
      vysvetleni: "V režimu `Admin Approval Mode` dostává správce po přihlášení filtrovaný token `Medium` a plný token `High` získá proces až po potvrzení `UAC`.",
      blok: 2
    },
    {
      id: "9-03",
      typ: "abcd",
      otazka: "Co označuje modrý oproti žlutému/oranžovému záhlaví výzvy `UAC` a na jaké ploše se okno výzvy vykresluje?",
      moznosti: [
        "Modrý označuje nepodepsanou aplikaci, žlutý aplikaci Microsoftu; vykresluje se v Průzkumníku",
        "Modrý označuje běžného uživatele, žlutý příkaz `sudo` na běžné ploše",
        "Modrý označuje důvěryhodný podepsaný program, žlutý/oranžový neznámý či nepodepsaný program; vykresluje se na izolované `Secure Desktop`",
        "Barva pruhu závisí pouze na zapnutém tmavém či světlém motivu systému"
      ],
      spravne: 2,
      vysvetleni: "Ztmavená `Secure Desktop` brání jiným programům posílat vstupy do dialogu `UAC` a barva pruhu upozorňuje na důvěryhodnost digitálního podpisu.",
      blok: 2
    },
    {
      id: "9-04",
      typ: "abcd",
      otazka: "Kde je uložen uživatelský profil účtu (včetně `NTUSER.DAT`) a kde jsou uchovány místní uživatelské účty daného počítače?",
      moznosti: [
        "Profil v `C:\\ProgramData\\<jméno>` a místní účty v `Active Directory`",
        "Profil v `C:\\Windows\\System32\\Users` a místní účty v `pagefile.sys`",
        "Profil v `C:\\Users\\Public\\<jméno>` a místní účty v `HKLM\\Software`",
        "Profil v `C:\\Users\\<jméno>` a místní účty v lokální databázi `SAM`"
      ],
      spravne: 3,
      vysvetleni: "Každý účet má vlastní složku v `C:\\Users\\<jméno>` se souborem `NTUSER.DAT` pro větev `HKCU`, zatímco místní účty jsou uloženy v databázi `SAM`.",
      blok: 3
    },
    {
      id: "9-05",
      typ: "abcd",
      otazka: "Jak se vyhodnocuje konflikt oprávnění `NTFS` (`Povolit` vs. `Odepřít`) a jaký je výsledek při kombinaci oprávnění síťového sdílení `SMB` a `NTFS`?",
      moznosti: [
        "Explicitní `Odepřít` vždy přebije `Povolit`; při síťovém sdílení platí přísnější průnik oprávnění sdílení a `NTFS`",
        "Explicitní `Povolit` přebije `Odepřít`; u síťového sdílení platí volnější sjednocení práv",
        "Rozhoduje abecední pořadí názvů skupin v konzoli `lusrmgr.msc`",
        "Síťové sdílení `SMB` zcela obchází místní oprávnění `NTFS`"
      ],
      spravne: 0,
      vysvetleni: "V seznamech `ACL` má explicitní zákaz `Odepřít` vždy přednost a vzdálený uživatel přes síť dostane jen ta práva, která povoluje jak sdílení, tak `NTFS`.",
      blok: 4
    },
    {
      id: "9-06",
      typ: "abcd",
      otazka: "Který grafický nástroj pro správu místních účtů a skupin je dostupný ve `Windows 11 Pro` a vyšších edicích, ale v edici `Home` chybí?",
      moznosti: [
        "`Správce úloh`",
        "`Místní uživatelé a skupiny` (`lusrmgr.msc`)",
        "`Nastavení → Účty`",
        "`Správce pověření`"
      ],
      spravne: 1,
      vysvetleni: "Konzole `lusrmgr.msc` v edici `Home` chybí, takže správu skupin tam řešíme přes `Nastavení`, příkaz `net localgroup` nebo PowerShell (`Add-LocalGroupMember`).",
      blok: 4
    },
    {
      id: "9-07",
      typ: "abcd",
      otazka: "Jak správně udržujeme mechanický `HDD` oproti `SSD` v nástroji `dfrgui.exe` a jaký výsledek příkazu `fsutil behavior query DisableDeleteNotify` potvrdí zapnutý `TRIM`?",
      moznosti: [
        "Oba disky pravidelně defragmentujeme; `TRIM` ověří příkaz `chkdsk /f`",
        "`SSD` defragmentujeme každý týden a `HDD` optimalizujeme příkazem `sfc /scannow`",
        "`HDD` defragmentujeme, kdežto `SSD` jen optimalizujeme příkazem `TRIM`; zapnutý `TRIM` potvrdí výsledek `0`",
        "Ani jeden typ disku se nesmí optimalizovat kvůli souboru `pagefile.sys`"
      ],
      spravne: 2,
      vysvetleni: "Defragmentace by `SSD` zbytečně opotřebovávala zápisy; `SSD` využívá příkaz `TRIM`, jehož aktivní stav hlásí hodnota `DisableDeleteNotify = 0`.",
      blok: 5
    },
    {
      id: "9-08",
      typ: "abcd",
      otazka: "Proč při řešení chyb systému nestačí zvolit `Vypnout`, ale je vhodné použít příkaz `Restartovat`?",
      moznosti: [
        "Volba `Vypnout` nespustí při dalším zapnutí ověření `UEFI Secure Boot`",
        "Příkaz `Restartovat` automaticky smaže zálohu `Windows.old`",
        "Volba `Vypnout` pouze uspí procesor bez ukončení uživatelských oken",
        "Funkce `Rychlé spuštění` (`Fast Startup`) při vypnutí ukládá stav jádra do `hiberfil.sys`, kdežto `Restartovat` načte jádro čistě od nuly"
      ],
      spravne: 3,
      vysvetleni: "`Fast Startup` zrychluje start po vypnutí obnovou obrazu jádra z `hiberfil.sys`, takže se případná chyba jádra či ovladače přenese dál; `Restartovat` provede čistý start.",
      blok: 5
    },
    {
      id: "9-09",
      typ: "pn",
      otazka: "Mechanismus `UAC` brání běžným programům bez zvýšených práv číst soukromé dokumenty a hesla uložená v domovské složce aktuálně přihlášeného uživatele.",
      spravne: false,
      vysvetleni: "`UAC` chrání integritu celého systému (`C:\\Windows`, `C:\\Program Files`, `HKLM`), ale soubory v profilu daného uživatele čtou i běžné procesy bez výzvy.",
      blok: 2
    },
    {
      id: "9-10",
      typ: "pn",
      otazka: "Při zamknutí počítače (`Win+L`) nebo rychlém přepnutí uživatele zůstávají spuštěné programy v paměti, zatímco `Odhlášení` uzavře všechny procesy daného uživatele.",
      spravne: true,
      vysvetleni: "Zamknutí i přepnutí relaci pouze skryjí na pozadí, kdežto `Odhlášení` ji kompletně ukončí.",
      blok: 3
    },
    {
      id: "9-11",
      typ: "pn",
      otazka: "Od verze `Windows 11 24H2` lze v `Nastavení → Systém → Pro vývojáře` povolit příkaz `sudo` pro jednorázové zvýšení oprávnění v terminálu.",
      spravne: true,
      vysvetleni: "Vestavěné `sudo` podporuje režimy `Inline`, `Nové okno` a `Vstup zavřen` pro povýšení jednotlivého příkazu bez otevírání nového okna správce.",
      blok: 2
    },
    {
      id: "9-12",
      typ: "karta",
      otazka: "Jakými dvěma příkazy v `Terminálu` spuštěném jako správce v přesném pořadí opravíte poškozené systémové soubory Windows?",
      odpoved: "Nejprve `DISM /Online /Cleanup-Image /RestoreHealth` a následně `sfc /scannow`.",
      vysvetleni: "`DISM` nejprve opraví úložiště komponent obrazu systému, ze kterého poté `sfc /scannow` obnoví poškozené soubory.",
      blok: 5
    },
    {
      id: "9-13",
      typ: "karta",
      otazka: "Který příkaz vypíše `SID` přihlášeného uživatele a jakým příkazem v `PowerShellu` vypíšete všechny místní uživatelské účty?",
      odpoved: "`whoami /user` vypíše `SID` aktuálního uživatele a `Get-LocalUser` v PowerShellu zobrazí místní účty a jejich stav.",
      vysvetleni: "Kromě `Get-LocalUser` lze pro správu účtů v příkazové řádce použít také klasický příkaz `net user`.",
      blok: 3
    },
    {
      id: "9-14",
      typ: "karta",
      otazka: "Co navíc oproti `Správci úloh` (`Ctrl+Shift+Esc`) odhalí nástroj `Sledování prostředků` (`resmon.exe`) při `100%` vytížení disku?",
      odpoved: "Na kartě `Disk` v oddílu `Procesy s aktivitou disku` ukáže přesnou cestu ke konkrétnímu souboru a rychlost čtení či zápisu v `B/s`.",
      vysvetleni: "`resmon.exe` rozklíčuje aktivitu až na jednotlivé soubory, síťová spojení a tvrdé výpadky stránek paměti.",
      blok: 5
    }
  ]
});

// ===================== 10 =====================
window.QUIZ.push({
  qid: 10,
  items: [
    {
      id: "10-01",
      typ: "abcd",
      otazka: "Která funkce v `Zabezpečení Windows` brání ransomwaru v zašifrování dat tím, že zápis do složek `Dokumenty`, `Obrázky` či `Plocha` dovolí jen schváleným programům?",
      moznosti: [
        "`Exploit Protection`",
        "`Řízený přístup ke složkám` (`Controlled folder access`)",
        "`Microsoft Defender Firewall`",
        "`SmartScreen`"
      ],
      spravne: 1,
      vysvetleni: "`Řízený přístup ke složkám` zablokuje pokus neznámé či podezřelé aplikace změnit soubory v chráněných uživatelských složkách.",
      blok: 1
    },
    {
      id: "10-02",
      typ: "abcd",
      otazka: "Jaké tři síťové profily rozlišuje `Microsoft Defender Firewall` a kterým příkazem spustíte jeho pokročilou konzoli?",
      moznosti: [
        "`Doménová`, `Soukromá` a `Veřejná síť`; konzole `wf.msc`",
        "`Lokální`, `Cloudová` a `VPN`; konzole `fsmgmt.msc`",
        "`Kabelová`, `Bezdrátová` a `Host`; konzole `ncpa.cpl`",
        "`Pracovní`, `Domácí` a `Rodinná`; konzole `secpol.msc`"
      ],
      spravne: 0,
      vysvetleni: "Firewall odděluje pravidla podle typu sítě (`Doménová`, `Soukromá`, `Veřejná`) a v `wf.msc` dovoluje definovat příchozí i odchozí pravidla pro porty a aplikace.",
      blok: 1
    },
    {
      id: "10-03",
      typ: "abcd",
      otazka: "Co přesně znamená spolehlivé zálohovací pravidlo `3-2-1`?",
      moznosti: [
        "Zálohovat `3×` denně po `2` hodinách na `1` oddíl téhož disku",
        "Ukládat `3` hesla ke `2` účtům na `1` záložní flash disk",
        "Uchovávat `3` kopie dat na `2` různých médiích, z toho `1` kopii mimo lokalitu či offline",
        "Vytvářet `3` přírůstkové zálohy, `2` rozdílové a `1` bod obnovení"
      ],
      spravne: 2,
      vysvetleni: "Pravidlo `3-2-1` chrání data současně před selháním jednoho média, požárem či krádeží v budově i před zašifrováním ransomwarem.",
      blok: 2
    },
    {
      id: "10-04",
      typ: "abcd",
      otazka: "Jak z nabídky `Start` spustíte prostředí obnovení `WinRE` a jaký příkaz otevře návrat k bodu obnovení?",
      moznosti: [
        "`Ctrl + Vypnout` spustí `WinRE`; návrat otevře `msconfig`",
        "`Alt + Restartovat` spustí `WinRE`; návrat otevře `RecoveryDrive.exe`",
        "`Win+R` → `winre` spustí `WinRE`; návrat otevře `diskpart`",
        "`Shift + Restartovat` spustí `WinRE`; návrat otevře `rstrui.exe`"
      ],
      spravne: 3,
      vysvetleni: "Podržením klávesy `Shift` při kliknutí na `Restartovat` se dostaneme do `WinRE` (`Nouzový režim`, oprava spouštění), zatímco `rstrui.exe` vrací stav systému z bodu obnovení.",
      blok: 2
    },
    {
      id: "10-05",
      typ: "abcd",
      otazka: "Proč služba `Microsoft Family Safety` na počítačích s Windows automaticky blokuje konkurenční webové prohlížeče?",
      moznosti: [
        "Protože filtrování nevhodných webů a bezpečné vyhledávání fungují technicky pouze v prohlížeči `Microsoft Edge`",
        "Protože ostatní prohlížeče nepodporují rozlišení obrazovky ani `Windows Hello`",
        "Protože `Edge` je jediný prohlížeč schopný používat protokol `HTTPS`",
        "Protože dětské účty nesmějí mít na Windows povolený žádný přístup k internetu"
      ],
      spravne: 0,
      vysvetleni: "Aby dítě nemohlo webový filtr obejít spuštěním jiného prohlížeče, `Family Safety` povoluje pro filtrování obsahu pouze `Microsoft Edge`.",
      blok: 3
    },
    {
      id: "10-06",
      typ: "abcd",
      otazka: "Který dlouholetý textový editor byl z `Windows 11` od verze `24H2` odstraněn a která aplikace nahradila `Záznam postupu` (`psr.exe`)?",
      moznosti: [
        "Odstraněn byl `Poznámkový blok`; `psr.exe` nahradilo `Malování`",
        "Odstraněn byl `WordPad`; `psr.exe` nahradila aplikace `Výstřižky` (`Win+Shift+S`)",
        "Odstraněna byla `Kalkulačka`; `psr.exe` nahradila `Mapa znaků`",
        "Odstraněna byla `Lupa`; `psr.exe` nahradilo `Propojení s telefonem`"
      ],
      spravne: 1,
      vysvetleni: "Od verze `24H2` již systém neobsahuje `WordPad`, přičemž moderní `Výstřižky` převzaly i záznam videa obrazovky a čtení textu `OCR`.",
      blok: 4
    },
    {
      id: "10-07",
      typ: "abcd",
      otazka: "Kterou klávesovou zkratkou zapnete offline `Živé titulky` a jakou zkratkou zapnete a přiblížíte `Lupu`?",
      moznosti: [
        "`Win+H` zapne `Živé titulky` a `Win+L` spustí `Lupu`",
        "`Win+Ctrl+Enter` zapne `Živé titulky` a `Win+Shift+S` spustí `Lupu`",
        "`Win+Ctrl+L` zapne `Živé titulky` a `Win++` spustí a přiblíží `Lupu`",
        "`Ctrl+Win+Q` zapne `Živé titulky` a `Win+Ctrl+L` spustí `Lupu`"
      ],
      spravne: 2,
      vysvetleni: "`Win+Ctrl+L` aktivuje `Živé titulky`, `Win++` zapíná `Lupu` (`Win+Esc` ji vypíná) a `Win+H` slouží pro hlasové psaní.",
      blok: 4
    },
    {
      id: "10-08",
      typ: "abcd",
      otazka: "Jaký je hlavní rozdíl mezi styly oddílů `GPT` a `MBR` při inicializaci disku ve `Správě disků` (`diskmgmt.msc`)?",
      moznosti: [
        "`MBR` podporuje disky nad `2 TB` a `128` oddílů, kdežto `GPT` jen `2 TB` a `4` primární oddíly",
        "`GPT` slouží výhradně pro flash disky `FAT32`, zatímco `MBR` pro `NVMe SSD`",
        "Oba styly mají shodný limit `2 TB` a `4` primární oddíly",
        "`GPT` podporuje až `128` oddílů a disky nad `2 TB`, kdežto starší `MBR` má limit `2 TB` a `4` primární oddíly"
      ],
      spravne: 3,
      vysvetleni: "Moderní `UEFI` systémy používají styl `GPT`, který odstraňuje `2 TB` limit i omezení na `4` primární oddíly starší tabulky `MBR`.",
      blok: 5
    },
    {
      id: "10-09",
      typ: "pn",
      otazka: "V edici `Windows 11 Home` je k dispozici plnohodnotné šifrování `BitLocker` včetně vlastního startovacího PINu a nástroje `BitLocker To Go` pro USB flash disky.",
      spravne: false,
      vysvetleni: "Plný `BitLocker` i `BitLocker To Go` vyžadují edici `Pro` nebo vyšší; edice `Home` nabízí pouze automatické `Šifrování zařízení` po přihlášení účtem Microsoft.",
      blok: 2
    },
    {
      id: "10-10",
      typ: "pn",
      otazka: "Konzole `Správa počítače` (`compmgmt.msc`) sdružuje větve `Systémové nástroje`, `Úložiště` a `Služby a aplikace` a umí se připojit i ke vzdálenému počítači v síti.",
      spravne: true,
      vysvetleni: "`compmgmt.msc` je modulární konzole `MMC` pro správu místní i vzdálené stanice.",
      blok: 5
    },
    {
      id: "10-11",
      typ: "pn",
      otazka: "Režim kontroly `Microsoft Defender Offline` restartuje počítač do čistého předbootovacího prostředí za účelem odhalení hlubokých hrozeb typu rootkit.",
      spravne: true,
      vysvetleni: "Spuštěním mimo běžící operační systém dokáže kontrola odhalit a odstranit i malware, který se za běhu Windows skrývá.",
      blok: 1
    },
    {
      id: "10-12",
      typ: "karta",
      otazka: "Jakým příkazem v příkazovém řádku zjistíte stav šifrování `BitLocker` a jak vypíšete `48místný` obnovovací klíč oddílu `C:`?",
      odpoved: "Stav zobrazí `manage-bde -status` a zálohovaný `48místný` obnovovací klíč vypíše `manage-bde -protectors -get C:`.",
      vysvetleni: "Uložení `48místného` obnovovacího klíče mimo šifrovaný disk je kritické pro záchranu dat po změně hardwaru nebo poškození zavádění.",
      blok: 2
    },
    {
      id: "10-13",
      typ: "karta",
      otazka: "Které tři hlavní protokoly událostí archivuje `Prohlížeč událostí` (`eventvwr.msc`) a jaké čtyři úrovně závažnosti v nich rozlišuje?",
      odpoved: "Archivuje protokoly `Aplikace`, `Zabezpečení` a `Systém`; rozlišuje úrovně `Informace`, `Upozornění`, `Chyba` a `Kritická`.",
      vysvetleni: "Filtrování událostí `Chyba` a `Kritická` v protokolu `Systém` pomáhá například odhalit pády typu `Kernel-Power` (`ID 41`).",
      blok: 5
    },
    {
      id: "10-14",
      typ: "karta",
      otazka: "Jak pomocí nástroje `Služby` (`services.msc`) nebo v příkazovém řádku vyřešíte zaseklou tiskovou frontu (`Print Spooler`)?",
      odpoved: "V `services.msc` vyberete službu `Zařazování tisku` (`Spooler`) a zvolíte `Restartovat`, případně v příkazovém řádku spustíte `net stop spooler && net start spooler`.",
      vysvetleni: "Restart služby `Spooler` uvolní zablokované tiskové úlohy běžící na pozadí.",
      blok: 5
    }
  ]
});
