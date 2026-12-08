window.QUESTIONS = window.QUESTIONS || [];

// ===================== 6 =====================
window.QUESTIONS.push({
  id: 6,
  skupina: "Obecné",
  nazev: "Data a informace. Kódování, číselné soustavy, jednotky, datové typy, komprese.",
  bloky: [
    {
      nadpis: "Úvod",
      minuty: 1,
      body: [
        "Počítač je stroj na zpracování dat – uvnitř existují jen dva napěťové stavy (je/není napětí), proto veškerá data, ať text, obraz, zvuk nebo program, ukládá jako posloupnost nul a jedniček.",
        "V této otázce půjdu od obecného pojmu data a informace přes způsob zápisu (kódování a číselné soustavy) k tomu, jak se data měří (jednotky), jak se rozlišují (datové typy) a jak se zmenšují (komprese).",
        "Znalost těchto základů je nutná pro práci s operačním systémem: velikost souborů a disků, kódování češtiny v textech, přenosové rychlosti sítě i formáty souborů z toho všeho vycházejí."
      ],
      priklady: [
        "Jedno písmeno „A“ je v paměti uloženo jako 01000001 (65 dekadicky, 41 hexadecimálně)."
      ]
    },
    {
      nadpis: "Data a informace",
      minuty: 1.5,
      body: [
        "Data jsou surové, nezpracované údaje (znaky, čísla, signály) bez významu; informace vzniká, když data dostanou kontext a interpretaci – informace je data, kterým rozumíme a která snižují nejistotu příjemce.",
        "Řetězec data → informace → znalost → moudrost (model DIKW): samotné číslo 38,5 jsou data (surový údaj), „pacient má teplotu 38,5 °C“ je informace, „má horečku a má jít k lékaři“ je znalost.",
        "Vlastnosti informace: správnost, úplnost, aktuálnost, srozumitelnost, dostupnost, důvěrnost a hodnověrnost; informaci lze uchovávat, přenášet, kopírovat a zpracovávat.",
        "Množství informace měří teorie informace (Claude Shannon, 1948): základní jednotkou je bit – množství informace potřebné k rozlišení dvou stejně pravděpodobných stavů (ano/ne, 0/1).",
        "Zpracování dat má fáze: vstup (sběr), uložení, zpracování, výstup a přenos; analogový signál je spojitý, digitální je diskrétní (vzorkování a kvantování) a odolnější vůči šumu."
      ],
      priklady: [
        "Seznam čísel 12, 15, 9 je data; po označení „počty žáků ve třídách“ a výpočtu průměru 12 je to informace."
      ]
    },
    {
      nadpis: "Kódování",
      minuty: 3,
      body: [
        "Kódování je přiřazení jednoznačné kódové posloupnosti (bitů) znakům či jiným údajům; je potřeba, aby odesílatel i příjemce používali stejnou kódovou tabulku, jinak vzniká nečitelný text.",
        "ASCII (1963) je 7bitová tabulka se 128 znaky: řídicí znaky 0–31 (např. LF = 10, CR = 13), mezera 32, číslice 48–57, velká písmena 65–90, malá 97–122; neobsahuje diakritiku, proto vznikla rozšíření na 8 bitů.",
        "České kódové stránky: ISO 8859-2 (Latin 2, Unix/web), Windows-1250 (Microsoft), CP852 (PC Latin 2 v DOSu) a CP895 (kódování bratří Kamenických v DOSu) – stejný bajt znamená v každé jiný znak, což vedlo k „zničené“ češtině (mojibake, např. „Ĺ˜ĂĄdek“).",
        "Unicode je jednotná tabulka pro všechna písma světa (více než 150 000 znaků, každý má číslo – tzv. code point, zapisovaný U+0159 pro „ř“); kódování UTF-8 ukládá znaky proměnnou délkou 1–4 bajty a je zpětně kompatibilní s ASCII, UTF-16 používá 2 nebo 4 bajty (interně ho používá Windows), UTF-32 vždy 4 bajty.",
        "Další kódy: Morseova abeceda, BCD (každá číslice 4 bity), Grayův kód (sousední hodnoty se liší jedním bitem), Base64 (binární data jako text, 3 bajty → 4 znaky; e-maily), čárový a QR kód, barvy RGB (3 × 8 bitů, např. #FF8800).",
        "Kódy odolné proti chybám: paritní bit (sudá/lichá parita odhalí jednobitovou chybu), kontrolní součty a CRC (kontrola souborů a síťových rámců), Hammingův kód a ECC paměti opravují chyby; hashe (MD5, SHA-256) slouží k ověření integrity."
      ],
      priklady: [
        "„Čaj“ má v UTF-8 4 bajty (Č = 2 B, a = 1 B, j = 1 B), v kódování Windows-1250 jen 3 bajty a v ASCII ho zapsat nelze (chybí „Č“).",
        "Soubor v UTF-8 otevřený jako Windows-1250 zobrazí „ÄŚaj“ – typická chyba kódování; řešením je zvolit správné kódování v editoru (UTF-8)."
      ]
    },
    {
      nadpis: "Číselné soustavy",
      minuty: 3,
      body: [
        "Poziční číselná soustava: hodnota číslice závisí na její pozici; číslo = součet (číslice × základ^pozice). Dekadická (základ 10), dvojková/binární (2), osmičková (8) a šestnáctková/hexadecimální (16, číslice 0–9 a A–F, kde A=10 … F=15).",
        "Binární soustava je základem počítačů, protože ji jde snadno realizovat dvěma napěťovými stavy; hexadecimální zápis je zkratka: jedna hexa číslice = 4 bity (půlbajt/nibble), dvě hexa číslice = 1 bajt – proto se používá pro adresy, barvy a MAC adresy.",
        "Převod dvojkové → desítkové: sečteme váhy jedniček (128, 64, 32, 16, 8, 4, 2, 1). Převod desítkové → dvojkové: opakované dělení dvěma se zbytky čtenými odzadu, nebo odečítání vah.",
        "Převod binární ↔ hexadecimální: dělíme po čtveřicích bitů zprava; binární ↔ osmičková po trojicích bitů. Osmičková se používá např. pro oprávnění v Linuxu (chmod 755).",
        "Záporná celá čísla se v počítači ukládají ve dvojkovém doplňku (nejvyšší bit je znaménko): 8bitové číslo má rozsah −128 až 127; doplněk získáme inverzí bitů a přičtením 1.",
        "Desetinná čísla se ukládají v pohyblivé řádové čárce (IEEE 754): float 32 bitů (1 znaménko, 8 exponent, 23 mantisa), double 64 bitů (1/11/52); nejsou přesná – 0,1 nelze přesně zapsat dvojkově, proto 0,1 + 0,2 ≠ 0,3."
      ],
      priklady: [
        "202₁₀ = 128 + 64 + 8 + 2 = 11001010₂ = CA₁₆ (1100 = C, 1010 = A).",
        "FF₁₆ = 255₁₀ = 11111111₂; 10.0.0.1 má binárně 00001010.00000000.00000000.00000001.",
        "−5 v 8 bitech: 5 = 00000101 → inverze 11111010 → +1 = 11111011."
      ]
    },
    {
      nadpis: "Jednotky",
      minuty: 2,
      body: [
        "Bit (b) je nejmenší jednotka informace (0 nebo 1); bajt (B) je 8 bitů a může nabývat 256 hodnot; slovo je počet bitů zpracovaných procesorem najednou (32 nebo 64 bitů).",
        "Násobky SI (desítkové): kB = 1 000 B, MB = 10⁶ B, GB = 10⁹ B, TB = 10¹² B – používají výrobci disků a flash; binární násobky IEC: KiB = 1 024 B, MiB = 2²⁰ B, GiB = 2³⁰ B, TiB = 2⁴⁰ B.",
        "Windows zobrazuje velikosti binárně, ale píše zkratku GB (ve skutečnosti GiB) – proto disk „1 TB“ ukazuje jen asi 931 GB; rozdíl mezi 10³ a 2¹⁰ roste s předponou (u kilo 2,4 %, u tera téměř 10 %).",
        "Přenosové rychlosti se udávají v bitech za sekundu (kbit/s, Mbit/s, Gbit/s), velikosti souborů v bajtech; dělíme osmi: 100 Mbit/s ≈ 12,5 MB/s teoreticky.",
        "Další jednotky: frekvence procesoru v Hz (GHz = 10⁹ Hz), šířka pásma, rozlišení v pixelech, hustota ve dpi/ppi, latence v ms, výkon v FLOPS a otáčky disku v ot/min."
      ],
      priklady: [
        "Disk 1 TB = 10¹² B ÷ 2³⁰ ≈ 931 GiB. USB 3.0 s 5 Gbit/s přenese teoreticky ~625 MB/s.",
        "Obrázek Full HD (1920 × 1080 px, 24 bitů/pixel) nekomprimovaný: 1920 × 1080 × 3 B = 6 220 800 B ≈ 5,9 MiB."
      ]
    },
    {
      nadpis: "Datové typy",
      minuty: 1.5,
      body: [
        "Datový typ určuje, jaké hodnoty proměnná může nabývat, kolik zabírá paměti a jaké operace s ní jdou provádět; typ je důležitý pro programy, databáze i tabulkové procesory.",
        "Celočíselné typy: byte (8 bitů: 0–255 bez znaménka, −128 až 127 se znaménkem), short (16 bitů), int (32 bitů: −2 147 483 648 až 2 147 483 647), long (64 bitů); při překročení rozsahu nastane přetečení (overflow).",
        "Reálné typy float a double, logický typ boolean (pravda/nepravda, fakticky 1 bit), znakový char (jeden znak), řetězec string (posloupnost znaků), datum a čas, a složené typy: pole, struktura/záznam, objekt; ukazatel obsahuje adresu v paměti.",
        "Typování může být statické (C, Java – typ se určí při překladu) nebo dynamické (Python, JavaScript – typ má hodnota); přetypování (konverze) převádí hodnotu z jednoho typu na jiný, např. řetězec „12“ na číslo 12.",
        "Na úrovni souborů rozlišujeme data textová (čitelná v textovém editoru, např. .txt, .csv, .html) a binární (.exe, .jpg, .mp3), podle struktury strukturovaná a nestrukturovaná."
      ],
      priklady: [
        "Rok narození stačí uložit jako 16bitové celé číslo; věk jako byte; cena jako desetinné číslo (u peněz raději decimal, aby nevznikaly chyby zaokrouhlení).",
        "255 + 1 u 8bitového čísla bez znaménka dá 0 (přetečení)."
      ]
    },
    {
      nadpis: "Komprese",
      minuty: 2,
      body: [
        "Komprese zmenšuje velikost dat odstraněním redundance (nadbytečnosti), aby se ušetřilo místo a čas přenosu; opak je dekomprese. Míra se udává kompresním poměrem nebo procentem úspory.",
        "Bezeztrátová komprese (lossless) umožňuje přesnou rekonstrukci původních dat – nutná pro programy, dokumenty a texty: ZIP, 7z, RAR, gzip (algoritmy Deflate, LZ77, LZW, Huffmanovo kódování, RLE); obrazové formáty PNG, GIF, zvukový FLAC.",
        "Ztrátová komprese (lossy) trvale zahodí informace, které lidské smysly téměř nevnímají: JPEG (obraz), MP3 a AAC (zvuk), MPEG-4/H.264/H.265 a AV1 (video), WebP; vysoká úspora (10× i víc), ale opakovaným ukládáním kvalita klesá.",
        "Princip RLE: posloupnost opakujících se znaků nahradí dvojicí počet+znak; Huffmanův kód přiřazuje častým znakům kratší kódy a vzácným delší; slovníkové metody (LZ) nahrazují opakující se řetězce odkazem na dřívější výskyt.",
        "Komprimované soubory (JPEG, MP3, ZIP) se už dál zmenšit prakticky nedají; data bez redundance (náhodná, šifrovaná) také ne. Souborový systém NTFS umí kompresi souborů transparentně, archivace (spojení souborů do jednoho) není totéž co komprese."
      ],
      priklady: [
        "RLE: „AAAAABBBCC“ (10 znaků) → „5A3B2C“ (6 znaků).",
        "Audio CD: 44 100 Hz × 16 bit × 2 kanály = 1 411 200 bit/s ≈ 10,6 MB za minutu; MP3 při 128 kbit/s má jen ~1 MB za minutu (poměr zhruba 11 : 1)."
      ]
    },
    {
      nadpis: "Závěr",
      minuty: 1,
      body: [
        "Shrnutí: data jsou surové údaje, informace je jejich interpretace; počítač je ukládá binárně, k čemuž potřebuje kódování (ASCII, Unicode) a práci v dvojkové a šestnáctkové soustavě.",
        "Množství dat měříme v bitech a bajtech (pozor na rozdíl SI a binárních předpon), typ dat určuje velikost a operace a komprese (bezeztrátová i ztrátová) šetří místo a přenosovou kapacitu.",
        "V praxi to uživatel pozná při správné češtině v souborech, při odhadu velikosti disku a rychlosti stahování i při výběru formátu pro fotky, hudbu a archivy."
      ],
      priklady: []
    }
  ],
  doplnujici: [
    "Proč se v počítačích používá dvojková soustava a k čemu slouží šestnáctková?",
    "Jaký je rozdíl mezi ASCII a Unicode a proč se v UTF-8 mohou znaky skládat z různého počtu bajtů?",
    "Proč má disk o kapacitě 1 TB ve Windows jen asi 931 GB a jak dlouho bude trvat stažení souboru 600 MB při rychlosti 100 Mbit/s?",
    "Převeďte číslo 45 do dvojkové a šestnáctkové soustavy a číslo 10110110₂ do desítkové.",
    "Jaký je rozdíl mezi bezeztrátovou a ztrátovou kompresí a kdy se hodí která?"
  ]
});

// ===================== 7 =====================
window.QUESTIONS.push({
  id: 7,
  skupina: "Windows",
  nazev: "Windows. Historie operačního systému se základní charakteristikou.",
  bloky: [
    {
      nadpis: "Úvod",
      minuty: 1,
      body: [
        "Windows je rodina proprietárních (komerčních) operačních systémů společnosti Microsoft s grafickým uživatelským rozhraním (GUI), založených na oknech, ikonách, nabídkách a ovládání myší.",
        "Microsoft založili Bill Gates a Paul Allen v roce 1975; Windows jsou nejrozšířenějším operačním systémem pro stolní počítače a notebooky (zhruba 70 % podíl).",
        "Historii dělíme do linií: DOS-ová větev (Windows 1.0 až Me) a větev NT (od 1993, dnešní Windows), a podle zařízení na klientské systémy a serverové (Windows Server)."
      ],
      priklady: []
    },
    {
      nadpis: "Počátky: MS-DOS a Windows 1.0–3.x",
      minuty: 1.5,
      body: [
        "MS-DOS (1981, pro IBM PC) byl 16bitový, jednoúlohový systém s příkazovým řádkem; Microsoft ho koupil a upravil (86-DOS od Seattle Computer Products).",
        "Windows 1.0 (listopad 1985) nebyl samostatný systém, ale grafická nadstavba nad MS-DOS; okna se nemohla překrývat (dlaždicové uspořádání), Windows 2.0 (1987) přinesl překrývající se okna.",
        "Windows 3.0 (1990) a 3.1 (1992) zpopularizovaly GUI díky Správci programů, souborů a TrueType písmům; Windows for Workgroups 3.11 (1993) přidal podporu sítí (peer-to-peer).",
        "Šlo o kooperativní multitasking (aplikace se musely dobrovolně vzdát procesoru); konkurencí byl Apple Macintosh s grafickým rozhraním (1984)."
      ],
      priklady: []
    },
    {
      nadpis: "Windows 95, 98 a Me (větev DOS)",
      minuty: 2,
      body: [
        "Windows 95 (24. 8. 1995) byl první samostatný systém s 32bitovými aplikacemi a preemptivním multitaskingem; přinesl tlačítko Start, hlavní panel, dlouhé názvy souborů (až 255 znaků), Plug and Play a Koš.",
        "Windows 98 (1998) – podpora USB, FAT32 (od OSR2 u 95), integrace Internet Exploreru, AGP; Windows 98 SE (1999) přidal sdílení připojení k internetu.",
        "Windows Me (Millennium Edition, 2000) byl poslední systém založený na DOSu, nestabilní a neoblíbený; přidal Obnovení systému a Windows Movie Maker.",
        "Slabiny větve: nízká stabilita (modrá obrazovka, „pády“), žádná skutečná správa oprávnění a ochrana paměti, souborový systém FAT/FAT32 bez zabezpečení."
      ],
      priklady: [
        "Windows 95 byl vydán s velkou reklamní kampaní (Rolling Stones – „Start Me Up“) a prodával se na 3,5″ disketách i CD."
      ]
    },
    {
      nadpis: "Větev NT: NT 3.1, 4.0, 2000 a XP",
      minuty: 2.5,
      body: [
        "Windows NT (New Technology) vznikl pod vedením Davea Cutlera: Windows NT 3.1 (1993) byl od základu nový 32bitový, plně preemptivní, víceuživatelský systém s ochranou paměti, zabezpečením a souborovým systémem NTFS, určený pro firmy a servery.",
        "Windows NT 4.0 (1996) převzal rozhraní Windows 95; Windows 2000 (NT 5.0, únor 2000) přinesl Active Directory, Plug and Play, podporu USB a dynamické disky – stabilní systém pro firmy.",
        "Windows XP (NT 5.1, 25. 10. 2001) sjednotil domácí a firemní řadu: nové grafické rozhraní Luna, aktivace produktu, Windows Firewall (SP2 2004), edice Home a Professional; verze x64 vyšla 2005.",
        "Podpora XP skončila 8. dubna 2014 – systém se používal více než 12 let, což je výjimečné; po skončení podpory přestaly vycházet bezpečnostní opravy, takže se XP stal snadným terčem malwaru.",
        "Paralelně vznikal Windows Server (2003, 2008, 2012, 2016, 2019, 2022, 2025) a Windows CE / Windows Mobile pro kapesní zařízení."
      ],
      priklady: []
    },
    {
      nadpis: "Windows Vista, 7 a 8",
      minuty: 3,
      body: [
        "Windows Vista (firmám listopad 2006, veřejnosti 30. 1. 2007) přinesla grafické rozhraní Aero (průhlednost), Řízení uživatelských účtů (UAC), vyhledávání v nabídce Start, BitLocker; kritizována pro vysoké nároky, pomalost a nekompatibilní ovladače.",
        "Windows 7 (říjen 2009) dopracovala Vistu: rychlejší, nová hlavní lišta se zástupci (Superbar), Aero Snap, knihovny, HomeGroup; byla velmi oblíbená, podpora skončila 14. ledna 2020.",
        "Windows 8 (26. 10. 2012) přinesly dlaždicové rozhraní Metro/Modern UI pro dotyková zařízení a Windows Store, ale zrušily tlačítko Start; uživatelé na PC je odmítali.",
        "Windows 8.1 (2013) tlačítko Start vrátil, umožnil start přímo na plochu a zlepšil rozhraní; vyšla i varianta Windows RT pro ARM tablety (bez spouštění klasických aplikací).",
        "V této době se prosazuje 64bitová architektura, UEFI a Secure Boot, SSD disky a cloudové služby (OneDrive, účet Microsoft)."
      ],
      priklady: [
        "Windows 7 si udržely vysoký podíl i několik let po vydání Windows 8 a 10; zvlášť ve firmách se používaly až do konce podpory v roce 2020."
      ]
    },
    {
      nadpis: "Windows 10 a Windows 11",
      minuty: 2.5,
      body: [
        "Windows 10 (29. 7. 2015) – kompromis mezi klasickým a dotykovým rozhraním, vrácená nabídka Start s živými dlaždicemi, virtuální plochy, Microsoft Edge, Cortana, univerzální aplikace (UWP), Windows Hello, Windows Defender.",
        "Windows 10 se označoval jako „Windows jako služba“: místo nových čísel přicházejí pololetní aktualizace funkcí (1507, 1803 … 22H2) a kumulativní měsíční opravy (Patch Tuesday – druhé úterý v měsíci); podpora skončila 14. října 2025.",
        "Windows 11 (5. 10. 2021) – zaoblené moderní rozhraní Fluent Design, nabídka Start a hlavní panel uprostřed, Snap Layouts, widgety, nový Obchod Microsoft, podpora aplikací pro Android (později ukončena), Copilot s umělou inteligencí.",
        "Hardwarové požadavky Windows 11: 64bitový procesor 1 GHz s 2+ jádry, 4 GB RAM, 64 GB úložiště, UEFI se Secure Boot, čip TPM 2.0, grafika s DirectX 12 – řada starších počítačů proto není podporována.",
        "Windows 11 má jednu aktualizaci funkcí ročně (22H2, 23H2, 24H2 – 2024, 25H2 – 2025); edice Home, Pro, Enterprise a Education."
      ],
      priklady: [
        "Příkaz winver zobrazí verzi a build Windows; příkaz systeminfo detailní informace o systému."
      ]
    },
    {
      nadpis: "Základní charakteristika Windows",
      minuty: 2,
      body: [
        "Jádro je hybridní (NT kernel), systém je víceúlohový (preemptivní multitasking), víceuživatelský, vícevláknový, podporuje 32/64bitové procesory (Windows 11 pouze 64bitové; architektury x64 a ARM64).",
        "Souborový systém NTFS (oprávnění, šifrování EFS, komprese, žurnálování, odkazy), dále FAT32, exFAT (flash disky) a ReFS (servery); disky se označují písmeny (C:), cesty používají zpětné lomítko.",
        "Hardware se ovládá pomocí ovladačů, systém podporuje Plug and Play; správa paměti zahrnuje virtuální paměť (soubor pagefile.sys), vlastní procesy pro služby (services) a registr (centrální databáze nastavení).",
        "Zabezpečení: uživatelské účty, UAC, Windows Defender/Zabezpečení Windows, brána firewall, BitLocker, Windows Update; licenční model proprietární, placená licence (OEM, retail, volume).",
        "Výhody: široká podpora aplikací, her a hardwaru, snadné ovládání, správa v podnicích (Active Directory, skupinové zásady). Nevýhody: cena, největší cíl malwaru, vyšší nároky na hardware a nucené aktualizace; alternativy jsou Linux a macOS."
      ],
      priklady: [
        "Typické soubory: C:\\Windows (systém), C:\\Program Files (programy), C:\\Users\\jmeno (profil uživatele)."
      ]
    },
    {
      nadpis: "Závěr",
      minuty: 0.5,
      body: [
        "Vývoj vedl od grafické nadstavby MS-DOS (1985) přes řadu 9x a jádro NT až k dnešnímu Windows 11; klíčové mezníky jsou Windows 95 (Start), XP (sjednocení) a 10 (systém jako služba).",
        "Dnešní Windows jsou stabilní, víceúlohový a bezpečnější 64bitový systém na jádru NT, který se vyvíjí průběžnými aktualizacemi.",
        "Pro správce i běžné uživatele je důležité používat podporovanou verzi kvůli bezpečnostním záplatám a rozumět základům architektury (NTFS, ovladače, služby, registr)."
      ],
      priklady: []
    }
  ],
  doplnujici: [
    "V čem se Windows 95 lišily od Windows NT a proč se větve nakonec sjednotily ve Windows XP?",
    "Co je to Patch Tuesday a proč je důležité mít podporovanou verzi Windows?",
    "Proč Windows 11 vyžaduje TPM 2.0 a Secure Boot?",
    "Jaké souborové systémy Windows používá a k čemu se hodí NTFS, FAT32 a exFAT?",
    "Jaký je rozdíl mezi Windows Home a Pro a mezi klientským Windows a Windows Serverem?"
  ]
});

// ===================== 8 =====================
window.QUESTIONS.push({
  id: 8,
  skupina: "Windows",
  nazev: "Windows 11. Prostředí systému, plocha, nabídka Start, hlavní panel, Průzkumník, aplikace a jejich správa.",
  bloky: [
    {
      nadpis: "Úvod",
      minuty: 1,
      body: [
        "Windows 11 (říjen 2021) je aktuální klientský systém Microsoftu s moderním, zaobleným designem Fluent; ve své přednášce projdu prostředí, plochu, Start, hlavní panel, Průzkumníka a správu aplikací.",
        "Grafické uživatelské rozhraní (GUI) tvoří okna, ikony, nabídky a ukazatel; hlavním místem pro nastavení jsou Nastavení (Win + I), vedle nich zůstaly i starší Ovládací panely.",
        "Základní klávesové zkratky ušetří hodně času a budu je uvádět průběžně: Win, Win + E, Win + D, Win + X, Win + I, Win + L, Win + Tab, Alt + Tab."
      ],
      priklady: []
    },
    {
      nadpis: "Prostředí systému a přihlášení",
      minuty: 1.5,
      body: [
        "Po spuštění se zobrazí zamykací obrazovka (hodiny, pozadí) a přihlášení heslem, PIN kódem nebo Windows Hello (obličej, otisk prstu); uživatel může mít místní účet nebo účet Microsoft.",
        "Při instalaci Windows 11 Home (a nově i Pro) se vyžaduje internet a účet Microsoft; edice: Home, Pro, Enterprise, Education; minimální požadavky: TPM 2.0, Secure Boot, 4 GB RAM, 64 GB disk, 64bitový procesor.",
        "Hlavní součásti prostředí: plocha s ikonami a pozadím, hlavní panel, nabídka Start, Průzkumník souborů, Nastavení, Správce úloh, oznamovací oblast a rychlá nastavení.",
        "Menu Win + X (nabídka pro zkušené uživatele) rychle otevře Správu zařízení, Správu disků, Terminál, Správce úloh, Nastavení, Průzkumník a vypnutí počítače."
      ],
      priklady: []
    },
    {
      nadpis: "Plocha",
      minuty: 2,
      body: [
        "Plocha (Desktop) je pracovní prostředí, kam se ukládají ikony souborů, složek a zástupců; ve výchozím stavu obsahuje jen Koš, ostatní systémové ikony (Tento počítač, Ovládací panely, Síť) zapneme v Nastavení → Přizpůsobení → Motivy → Nastavení ikon plochy.",
        "Přizpůsobení: pozadí (obrázek, jednolitá barva, prezentace, Windows Spotlight), barvy akcentu, tmavý/světlý režim, motivy, zamykací obrazovka a písma; pravý klik na plochu → Přizpůsobit.",
        "Pravé tlačítko na plochu: Zobrazit (velikost ikon), Seřadit, Nové (složka, zástupce, dokument), Nastavení zobrazení (rozlišení, měřítko 100–125 %, více monitorů, noční světlo).",
        "Virtuální plochy (Win + Tab; nová Win + Ctrl + D, přepínání Win + Ctrl + šipky) umožňují oddělit pracovní a soukromé aplikace; Snap Layouts (Win + Z, najetí na tlačítko maximalizace) rozloží okna do mřížky.",
        "Zástupce (.lnk) je odkaz na soubor či program, smazání zástupce nesmaže originál; Koš uchová smazané soubory do vyprázdnění (Shift + Delete maže natrvalo)."
      ],
      priklady: [
        "Win + D zobrazí plochu; Win + M minimalizuje okna; Alt + Tab přepíná mezi okny; Win + ← / → přichytí okno k polovině obrazovky."
      ]
    },
    {
      nadpis: "Nabídka Start",
      minuty: 2.5,
      body: [
        "Nabídka Start se ve Windows 11 ve výchozím stavu zobrazuje uprostřed (zarovnání vlevo se přepne v Nastavení → Přizpůsobení → Hlavní panel → Chování hlavního panelu); otevírá se klávesou Win nebo tlačítkem s logem Windows.",
        "Obsahuje vyhledávací pole, oddíl Připnuté (mřížka ikon aplikací, které si uživatel připnul), oddíl Doporučené (nedávno otevřené soubory a nově nainstalované aplikace) a tlačítko Všechny aplikace s abecedním seznamem.",
        "Dole je profil uživatele (změna nastavení účtu, zamknutí, odhlášení) a tlačítko napájení (Režim spánku, Vypnout, Restartovat); živé dlaždice z Windows 10 zmizely.",
        "Úpravy: klik pravým tlačítkem na ikonu → Odepnout od nabídky Start / Připnout na hlavní panel / Odinstalovat / Přesunout; složky zobrazené vedle vypínače (Dokumenty, Stahování, Nastavení) lze volit v Nastavení → Přizpůsobení → Start → Složky.",
        "Hledání: po stisknutí Win a začátku psaní se hledá v aplikacích, souborech, nastaveních i na webu (Bing); z příkazu Win + R (Spustit) lze rychle spouštět programy, např. notepad, cmd, control, msconfig, appwiz.cpl."
      ],
      priklady: [
        "Win + R → „appwiz.cpl“ otevře Programy a funkce; „services.msc“ Služby; „compmgmt.msc“ Správu počítače."
      ]
    },
    {
      nadpis: "Hlavní panel",
      minuty: 2.5,
      body: [
        "Hlavní panel (taskbar) je lišta u dolního okraje obrazovky: vlevo/uprostřed tlačítko Start, Hledání, Zobrazení úloh (Task View), Widgety, připnuté a spuštěné aplikace; vpravo oznamovací oblast s hodinami.",
        "Spuštěné aplikace mají pod ikonou čárku; kliknutí aplikaci aktivuje či minimalizuje, najetí ukáže náhled oken, pravé tlačítko zobrazí Skokový seznam (naposledy otevřené soubory) a možnost Připnout; střední tlačítko spustí novou instanci.",
        "Oznamovací oblast (systémová lišta, tray) obsahuje skryté ikony (šipka nahoru), jazyk klávesnice (CES/ENG), zvuk, Wi-Fi, baterii; kliknutí na ni otevře Rychlá nastavení (Win + A: Wi-Fi, Bluetooth, jas, zvuk, režim spánku, režim Letadlo) a kalendář s centrem oznámení (Win + N).",
        "Přizpůsobení hlavního panelu (pravý klik → Nastavení hlavního panelu): zobrazit/skrýt Hledání, Zobrazení úloh, Widgety, ikony v rohu, automatické skrytí a zarovnání; hlavní panel ve Windows 11 nelze oficiálně přesunout na bok či nahoru.",
        "Další ovládací prvky: tlačítko Zobrazit plochu (pravý dolní okraj), Správce úloh (Ctrl + Shift + Esc nebo pravý klik na Start), Win + číslo (1–9) spustí aplikaci připnutou na dané pozici."
      ],
      priklady: [
        "Win + 1 spustí první aplikaci na hlavním panelu (např. Edge), Win + T přepíná mezi ikonami panelu."
      ]
    },
    {
      nadpis: "Průzkumník souborů",
      minuty: 2.5,
      body: [
        "Průzkumník souborů (explorer.exe, Win + E) je správce souborů a složek; ve Windows 11 má novou příkazovou lištu (ikony Nový, Vyjmout, Kopírovat, Vložit, Přejmenovat, Sdílet, Odstranit, Seřadit, Zobrazit) místo pásu karet a od verze 22H2 také karty (záložky).",
        "Rozložení: navigační podokno vlevo (Domů, Galerie, OneDrive, Tento počítač, Síť, Rychlý přístup), adresní řádek nahoře, vyhledávací pole, seznam souborů, podokno náhledu/podrobností; Domů obsahuje oblíbené a nedávné soubory.",
        "Struktura disků: Tento počítač zobrazuje jednotky (C: systém, D:…), složky C:\\Windows, C:\\Program Files, C:\\Users; knihovny/složky Dokumenty, Obrázky, Stahování, Plocha; soubory mají příponu (.docx, .exe) – příponu zobrazíme v Zobrazit → Zobrazit → Přípony názvů souborů.",
        "Operace se soubory: kopírování Ctrl + C/V, přesun Ctrl + X/V, přetažení myší (přesun na stejném disku, kopie mezi disky), přejmenování F2, vyhledávání Ctrl + E, výběr více souborů Ctrl nebo Shift, vlastnosti Alt + Enter; skryté soubory a atributy (jen pro čtení, skrytý).",
        "Sdílení a zabezpečení: karta Zabezpečení (oprávnění NTFS), sdílení do sítě (SMB), OneDrive synchronizuje složky do cloudu; komprese a práce s archivy přímo v nabídce (ZIP, od verze 23H2 nativně i rozbalování 7z, RAR a TAR)."
      ],
      priklady: [
        "Ctrl + Shift + N vytvoří novou složku; Win + E otevře Průzkumníka; F5 obnoví zobrazení; Alt + ← (nebo Backspace) vrací zpět v historii, Alt + ↑ o úroveň výš."
      ]
    },
    {
      nadpis: "Aplikace a jejich správa",
      minuty: 2.5,
      body: [
        "Aplikace se instalují z Microsoft Store (ověřené balíčky, automatické aktualizace), ze souborů .exe nebo .msi (instalační průvodce) a příkazem winget (správce balíčků, např. winget install 7zip.7zip).",
        "Odinstalace: Nastavení → Aplikace → Nainstalované aplikace (Win + I → Aplikace) nebo pravý klik na položku ve Startu → Odinstalovat; klasicky přes appwiz.cpl (Programy a funkce); u zbytkových dat pomáhá čištění složek AppData.",
        "Výchozí aplikace (Nastavení → Aplikace → Výchozí aplikace) určují, čím se otevře typ souboru či odkaz (např. PDF, http); Aplikace při spuštění (Nastavení → Aplikace → Po spuštění) umožňují zakázat spouštění programů se systémem a zrychlit start.",
        "Správce úloh (Ctrl + Shift + Esc): karty Procesy (využití CPU, paměti, disku, sítě; Ukončit úlohu u zamrzlé aplikace), Výkon, Historie aplikací, Aplikace při spuštění, Uživatelé, Podrobnosti a Služby.",
        "Volitelné funkce Windows (optionalfeatures: Hyper-V, Subsystém Windows pro Linux – WSL, Windows Sandbox), aktualizace aplikací v Obchodě, oprávnění aplikací (kamera, mikrofon, poloha v Nastavení → Soukromí), režim kompatibility starších programů a omezení v režimu S (S mode)."
      ],
      priklady: [
        "winget upgrade --all aktualizuje všechny programy; winget search firefox vyhledá balíček; taskkill /im notepad.exe ukončí proces z příkazového řádku.",
        "Instalace aplikace z cizího zdroje může obsahovat malware – SmartScreen a UAC před spuštěním upozorní."
      ]
    },
    {
      nadpis: "Závěr",
      minuty: 0.5,
      body: [
        "Windows 11 nabízí sjednocené prostředí: plochu pro práci, Start a hlavní panel ke spouštění a přepínání aplikací, Průzkumník pro soubory a Nastavení se Správcem úloh pro správu aplikací.",
        "Při práci pomáhají klávesové zkratky (Win + E, Win + I, Win + D, Ctrl + Shift + Esc) a přizpůsobení prostředí potřebám uživatele.",
        "Bezpečnou a přehlednou práci podpoří instalace aplikací z ověřených zdrojů (Microsoft Store, winget) a pravidelná kontrola programů spouštěných po startu."
      ],
      priklady: []
    }
  ],
  doplnujici: [
    "Jak změníte zarovnání nabídky Start do levé strany a jaké části Start obsahuje?",
    "Jak zastavíte aplikaci, která zamrzla, a jak zjistíte, který program nejvíc zatěžuje procesor či paměť?",
    "Jaký je rozdíl mezi zástupcem, přesunem a kopií souboru a co se stane při Shift + Delete?",
    "Jak nainstalujete a odinstalujete aplikaci ve Windows 11 a co je winget?",
    "Co je nového v Průzkumníku souborů Windows 11 oproti Windows 10?"
  ]
});

// ===================== 9 =====================
window.QUESTIONS.push({
  id: 9,
  skupina: "Windows",
  nazev: "Windows 11. Oznámení, řízení uživatelských účtů, uživatelé a skupiny, zvýšení výkonu počítače.",
  bloky: [
    {
      nadpis: "Úvod",
      minuty: 0.5,
      body: [
        "V této otázce se zaměřím na to, jak Windows 11 komunikuje s uživatelem (oznámení), jak chrání systém před neoprávněnými změnami (řízení uživatelských účtů, účty a skupiny) a jak lze zrychlit pomalý počítač.",
        "Všechna nastavení najdeme hlavně v Nastavení (Win + I), v Ovládacích panelech a v nástrojích typu Správce úloh či Správa počítače.",
        "Správné nastavení oprávnění i údržba výkonu patří mezi základní praktické dovednosti při každodenní správě stanice."
      ],
      priklady: []
    },
    {
      nadpis: "Oznámení",
      minuty: 2,
      body: [
        "Oznámení jsou krátké zprávy od systému a aplikací (nová pošta, aktualizace, upozornění Zabezpečení Windows, připomenutí) – zobrazují se jako bublina (toast) v pravém dolním rohu a ukládají se do centra oznámení.",
        "Centrum oznámení a kalendář otevřeme kliknutím na datum a čas na hlavním panelu nebo Win + N; Rychlá nastavení (Win + A) jsou samostatný panel pro Wi-Fi, Bluetooth, jas, zvuk a režim Letadlo.",
        "Nastavení → Systém → Oznámení: zapnutí/vypnutí všech oznámení, nastavení pro každou aplikaci zvlášť (banner, zvuk, zobrazení na zamykací obrazovce, priorita), a Nerušit (Do not disturb), který zprávy tiše shromažďuje.",
        "Soustředění (Focus): časovač v aplikaci Hodiny, který zapne Nerušit, skryje odznaky a blikání na hlavním panelu; lze nastavit automatická pravidla (např. při duplikaci obrazovky nebo hře na celou obrazovku) a prioritní oznámení, která projdou i v režimu Nerušit.",
        "Bezpečnostní hledisko: falešná oznámení z webových stránek (push notifikace v prohlížeči) mohou být phishing – povolujeme je jen důvěryhodným stránkám, v Edge se spravují v Nastavení → Soubory cookie a oprávnění webu → Oznámení."
      ],
      priklady: [
        "Při prezentaci zapneme Nerušit (Win + N → ikona zvonku), aby nevyskakovaly osobní zprávy."
      ]
    },
    {
      nadpis: "Řízení uživatelských účtů (UAC)",
      minuty: 3,
      body: [
        "UAC (User Account Control) je bezpečnostní funkce zavedená ve Windows Vista: brání tomu, aby aplikace nebo malware provedly změny vyžadující administrátorská oprávnění bez vědomí uživatele; zobrazí se okno s dotazem Povolit této aplikaci provést změny na vašem zařízení? s modrým nebo žlutým štítem a názvem vydavatele.",
        "Princip: i administrátor běžně pracuje se standardním (filtrovaným) přístupovým tokenem; teprve po potvrzení (administrátor klikne Ano, standardní uživatel zadá heslo administrátora) se spustí proces se zvýšenými právy – režim schválení správcem (Admin Approval Mode).",
        "Obrazovka UAC se zobrazuje na zabezpečené ploše (secure desktop – ztmavená plocha, na kterou nemohou zasahovat jiné programy), takže ji malware nemůže automaticky odkliknout ani napodobit.",
        "Úrovně UAC (Ovládací panely → Uživatelské účty → Změnit nastavení nástroje Řízení uživatelských účtů; příkaz UserAccountControlSettings): 1. Vždy upozornit, 2. Upozornit, jen když se aplikace pokouší provést změny (výchozí, se ztmavením plochy), 3. totéž bez ztmavení plochy, 4. Nikdy neupozorňovat (nedoporučuje se – vypíná ochranu).",
        "Ikona štítu u položky znamená, že akce vyžaduje zvýšená oprávnění; program spustíme jako správce pravým tlačítkem → Spustit jako správce (nebo Ctrl + Shift + Enter v nabídce Start); v Terminálu se pozná podle slova Správce v záhlaví.",
        "UAC nenahrazuje antivirus – omezuje škody; kombinuje se s virtualizací souborů starších aplikací a ochranou integrity procesů."
      ],
      priklady: [
        "Instalace programu do C:\\Program Files, změna času nebo úprava hodnoty v registru HKLM vyvolá okno UAC.",
        "Standardní uživatel na výzvu UAC zadá jméno a heslo administrátora; správce pouze klikne Ano."
      ]
    },
    {
      nadpis: "Uživatelské účty",
      minuty: 2.5,
      body: [
        "Uživatelský účet je identita s přihlašovacími údaji, vlastním profilem (C:\\Users\\jméno), nastavením, plochou a oprávněními; každý účet má jedinečný identifikátor SID, podle kterého systém přiděluje práva.",
        "Typy účtů: místní účet (uložen v počítači) a účet Microsoft (online; synchronizuje nastavení, OneDrive, Obchod, Windows Hello); dále standardní uživatel (běžná práce, nemůže instalovat do systému) a správce (Administrator – plná kontrola nad počítačem).",
        "Vestavěné účty: Administrator (ve výchozím stavu zakázán), Guest (host, zakázán), DefaultAccount a WDAGUtilityAccount (technické); kvůli bezpečnosti by měl běžný uživatel pracovat jako standardní a mít silné heslo.",
        "Správa účtů: Nastavení → Účty → Další uživatelé (Přidat účet, Změnit typ účtu, Odebrat; rodinné účty jsou pod Účty → Rodina), v Ovládacích panelech Uživatelské účty; netplwiz (control userpasswords2) pro automatické přihlášení; příkazy net user.",
        "Možnosti přihlášení: heslo, PIN (vázaný na zařízení), Windows Hello (obličej, otisk prstu), bezpečnostní klíč (FIDO2), obrázkové heslo; zamknutí počítače Win + L, přepnutí uživatele a odhlášení v nabídce Start; při rychlém přepínání uživatelů zůstávají programy spuštěné."
      ],
      priklady: [
        "net user ucitel Heslo123! /add vytvoří účet; net user ucitel /delete jej smaže; net user zobrazí všechny místní účty; whoami vypíše aktuálního uživatele."
      ]
    },
    {
      nadpis: "Skupiny a oprávnění",
      minuty: 2.5,
      body: [
        "Skupina sdružuje uživatele se stejnými právy; oprávnění se přidělují skupinám, ne jednotlivcům – změna členství pak mění práva všem. Člen skupiny dědí její práva (princip nejmenších oprávnění: dáváme jen nutná práva).",
        "Důležité místní skupiny: Administrators (správci), Users (běžní uživatelé), Guests (hosté), Power Users (zastaralá), Backup Operators (zálohování), Remote Desktop Users (vzdálená plocha), Network Configuration Operators; účty z domény lze přidat do místních skupin.",
        "Nástroj Místní uživatelé a skupiny (lusrmgr.msc, součást Správy počítače) je ve Windows 11 Pro a vyšších edicích (ve Home není – tam se používají Nastavení a příkazy net localgroup); lze vytvářet účty, měnit hesla, nastavit „Heslo nikdy nevyprší“, zakázat účet.",
        "Oprávnění k souborům a složkám řeší NTFS pomocí seznamů ACL: Úplné řízení, Změnit, Číst a spouštět, Zápis, Čtení; karta Zabezpečení ve vlastnostech složky; oprávnění se dědí z nadřazené složky a zákaz má přednost před povolením.",
        "V domácím prostředí se využívá účet dítěte s omezením a Rodinná skupina Microsoft; ve firmě Active Directory a skupinové zásady (gpedit.msc, Pro a vyšší) umožní centrální správu."
      ],
      priklady: [
        "net localgroup Administrators ucitel /add přidá uživatele mezi správce; net localgroup vypíše všechny místní skupiny.",
        "whoami /groups zobrazí skupiny, ve kterých je přihlášený uživatel."
      ]
    },
    {
      nadpis: "Zvýšení výkonu počítače",
      minuty: 3.5,
      body: [
        "Nejdřív zjistíme, co zpomaluje: Správce úloh (Ctrl + Shift + Esc) → Procesy/Výkon ukáže vytížení CPU, paměti, disku (100 % u HDD je typické), sítě a GPU; pomalý start řeší karta Aplikace při spuštění (zakázat programy s vysokým dopadem).",
        "Software: restart (uvolní paměť), instalace aktualizací Windows a ovladačů, odinstalace nepotřebných aplikací (zejména předinstalovaný „bloatware“), kontrola malwarem (Zabezpečení Windows → Úplná kontrola), zavření rozšíření a karet prohlížeče, vypnutí aplikací na pozadí.",
        "Úložiště: uvolnit místo (Nastavení → Systém → Úložiště → Doporučení k čištění, Správa úložiště, cleanmgr), nechat volných alespoň 15–20 % disku; Optimalizovat jednotky (dfrgui) – defragmentace u HDD, TRIM u SSD (defragmentaci SSD nepoužíváme).",
        "Nastavení: Napájení → režim napájení „Nejlepší výkon“ (u notebooků na síti), Herní režim, snížení vizuálních efektů (sysdm.cpl → Upřesnit → Výkon → Nastavení → Upravit pro co nejlepší výkon; vypnout animace a průhlednost), velikost virtuální paměti (pagefile) ponechat automatickou.",
        "Hardware: nejúčinnější je výměna HDD za SSD (start z minut na desítky sekund) a přidání operační paměti (dnes minimálně 8 GB, lépe 16 GB); dále čištění od prachu, výměna teplovodivé pasty, chlazení (přehřátý procesor se kvůli teplotě zpomaluje – throttling), případně výkonnější grafická karta.",
        "Oprava systému: sfc /scannow zkontroluje a opraví systémové soubory, DISM /Online /Cleanup-Image /RestoreHealth opraví úložiště komponent (obraz systému), chkdsk /f zkontroluje disk; poslední možností je Obnovení systému nebo Resetovat tento počítač (Nastavení → Systém → Obnovení) s možností zachovat soubory."
      ],
      priklady: [
        "Počítač s HDD a 4 GB RAM se zrychlí hlavně výměnou za SSD a přidáním paměti; obrazovka „Aplikace při spuštění“ ukáže dopad na start (nízký/střední/vysoký).",
        "msconfig, resmon (Sledování prostředků) a perfmon (Sledování výkonu) pomáhají s podrobnější diagnostikou."
      ]
    },
    {
      nadpis: "Závěr",
      minuty: 1,
      body: [
        "Oznámení informují uživatele o dění v systému a lze je řídit pro jednotlivé aplikace i časově (Nerušit, Soustředění).",
        "UAC, oddělení standardních a administrátorských účtů a členství ve skupinách chrání systém tím, že omezují práva programů i uživatelů na nezbytné minimum.",
        "Výkon zvýšíme nejprve softwarově (úklid, aktualizace, spouštění), poté hardwarově (SSD, RAM, chlazení); pomáhá i pravidelná údržba a zálohování."
      ],
      priklady: []
    }
  ],
  doplnujici: [
    "Jak funguje UAC, jaké má úrovně a proč není dobré ho vypínat?",
    "Jaký je rozdíl mezi standardním uživatelem a správcem a mezi místním účtem a účtem Microsoft?",
    "Jak vytvoříte nového uživatele a přidáte ho do skupiny Administrators (grafickou i příkazovou cestou)?",
    "Jak zjistíte, proč se počítač pomalu spouští, a jaké kroky provedete?",
    "Proč se SSD nedefragmentuje a co je to příkaz TRIM?"
  ]
});

// ===================== 10 =====================
window.QUESTIONS.push({
  id: 10,
  skupina: "Windows",
  nazev: "Windows 11. Ochrana počítače, možnosti pro rodinu, příslušenství, správa počítače.",
  bloky: [
    {
      nadpis: "Úvod",
      minuty: 0.5,
      body: [
        "Windows 11 obsahuje vestavěnou ochranu, nástroje pro bezpečné používání počítače dětmi, sadu příslušenství (malé užitečné aplikace a připojení zařízení) a řadu nástrojů pro správu počítače.",
        "Postupně projdu: Zabezpečení Windows, další ochranu a zálohování, možnosti pro rodinu, příslušenství a správu počítače.",
        "Cílem je ukázat, že už po čisté instalaci má systém bohatou sadu nástrojů bez nutnosti ihned instalovat programy třetích stran."
      ],
      priklady: []
    },
    {
      nadpis: "Zabezpečení Windows (ochrana před hrozbami)",
      minuty: 3,
      body: [
        "Aplikace Zabezpečení Windows (Windows Security; Nastavení → Soukromí a zabezpečení → Zabezpečení Windows) je centrální místo ochrany: Ochrana před viry a hrozbami, Ochrana účtu, Brána firewall a ochrana sítě, Řízení aplikací a prohlížeče, Zabezpečení zařízení, Výkon a stav zařízení, Možnosti rodiny.",
        "Antivirus Microsoft Defender běží automaticky, pokud není nainstalován jiný: ochrana v reálném čase, cloudová ochrana, automatické odeslání vzorků, ochrana před neoprávněnými změnami (Tamper Protection), rychlá/úplná/vlastní kontrola a Microsoft Defender Offline; definice virů se aktualizují přes Windows Update.",
        "Ochrana před ransomwarem: Řízený přístup ke složkám (Controlled folder access) povolí měnit chráněné složky (Dokumenty, Obrázky, Plocha) jen důvěryhodným aplikacím, a obnovení dat z OneDrive.",
        "Microsoft Defender Firewall filtruje síťový provoz podle pravidel; profily sítě Doména, Soukromá, Veřejná; pokročilá nastavení v wf.msc; v nastavení lze povolit aplikaci přes firewall (příchozí/odchozí pravidla, porty).",
        "Řízení aplikací a prohlížeče: SmartScreen (ochrana před nebezpečnými weby, stahováním a phishingem v Edge a Store), Smart App Control (jen u čisté instalace) a Ochrana před zneužitím (exploit protection); Zabezpečení zařízení: izolace jádra (integrita paměti), TPM 2.0, Secure Boot."
      ],
      priklady: [
        "Úplná kontrola: Zabezpečení Windows → Ochrana před viry a hrozbami → Možnosti kontroly → Úplná kontrola; ve Správci úloh se antivirus jmenuje Antimalware Service Executable (MsMpEng.exe)."
      ]
    },
    {
      nadpis: "Další ochrana, aktualizace a zálohování",
      minuty: 2.5,
      body: [
        "Windows Update (Nastavení → Windows Update) stahuje opravy zabezpečení, ovladače a nové funkce; měsíční opravy vycházejí druhé úterý v měsíci (Patch Tuesday); lze pozastavit aktualizace, nastavit aktivní hodiny a zobrazit historii.",
        "BitLocker šifruje celý disk (edice Pro a vyšší; Home má Šifrování zařízení při splnění hardwarových podmínek); ochrání data při ztrátě či krádeži notebooku, využívá TPM a záložní obnovovací klíč (uložit do účtu Microsoft).",
        "Zálohování: aplikace Zálohování Windows a OneDrive (zálohování složek Plocha, Dokumenty, Obrázky), Historie souborů, externí disk, pravidlo 3-2-1 (3 kopie, 2 různá média, 1 mimo domov); NTFS umožňuje stínové kopie.",
        "Obnovení: Obnovení systému (body obnovení vracejí systémové soubory a registr, ne dokumenty), Prostředí obnovení Windows (WinRE – Opravit při spuštění, Nouzový režim), Resetovat tento počítač (s ponecháním/odstraněním souborů), Najít moje zařízení pro ztracený notebook.",
        "Zásady bezpečného chování: silná a různá hesla (správce hesel), dvoufázové ověření, opatrnost při otevírání příloh a stahování, aktualizace aplikací, standardní uživatelský účet pro každodenní práci."
      ],
      priklady: [
        "Vytvoření bodu obnovení: Win → „Vytvořit bod obnovení“ → Ochrana systému → Vytvořit; spuštění rstrui obnoví systém do bodu."
      ]
    },
    {
      nadpis: "Možnosti pro rodinu",
      minuty: 2.5,
      body: [
        "Microsoft Family Safety (Zabezpečení rodiny, aplikace Family Safety a web account.microsoft.com/family; ve Windows v Nastavení → Účty → Rodina) umožňuje vytvořit rodinnou skupinu a pomocí účtů Microsoft spravovat zařízení dětí.",
        "Role v rodinné skupině: organizátor (dospělý, nastavuje pravidla, může pozvat členy, vidí hlášení) a člen (dítě nebo další dospělý); dítěti se vytvoří dětský účet Microsoft (podle věku vyžaduje souhlas rodiče).",
        "Funkce: časové limity na zařízení i aplikace a hry (Čas u obrazovky), filtry obsahu (blokování nevhodných webů a vyhledávání – funguje jen v Microsoft Edge, ostatní prohlížeče se blokují), omezení aplikací a her podle věku (PEGI), hlášení aktivit na e-mail, sdílení polohy členů rodiny a kontrola výdajů v obchodě Microsoft.",
        "Dostupné také v systémech Xbox a Android (aplikace Family Safety, při instalaci a v nastavení); dítě může požádat o více času nebo odblokování aplikace a rodič rozhodne ze svého zařízení.",
        "Další prvky rodiny: pro dospělé Zabezpečení Windows ukazuje na stránce Možnosti rodiny stav ochrany; Nastavení → Účty → Rodina → Přidat člena; pro děti lze zvolit také Přiřazený přístup (Kiosk) a standardní místní účet bez práv správce."
      ],
      priklady: [
        "Rodič nastaví dítěti 2 hodiny denně na PC, zablokuje hru s vyšším PEGI a zapne filtr webů; po vypršení času se obrazovka zamkne a dítě si může žádat o prodloužení."
      ]
    },
    {
      nadpis: "Příslušenství",
      minuty: 2,
      body: [
        "Příslušenstvím chápeme jednak hardware připojovaný k počítači (myš, klávesnice, tiskárna, skener, webkamera, reproduktory, sluchátka, USB disky, gamepad, pero), jednak malé programy dodávané s Windows (aplikace z dřívější složky Příslušenství).",
        "Připojení hardwaru: Nastavení → Bluetooth a zařízení → Přidat zařízení (Bluetooth, USB, Wi-Fi), automatická instalace ovladačů (Plug and Play), Tiskárny a skenery, Myš, Touchpad (gesta), Psaní, Pero a Windows Ink, Automatické přehrávání; Správce zařízení (devmgmt.msc) řeší problémy s ovladači.",
        "Aplikace příslušenství: Poznámkový blok (prostý text, ve Windows 11 s kartami), Malování (rastrová grafika), Kalkulačka (standardní, vědecká, programátorská, převody jednotek), Nástroj Výstřižky (Win + Shift + S), Mapa znaků, Připojení ke vzdálené ploše, Přehrávač médií (Media Player), Hodiny, Záznam zvuku; WordPad byl od verze 24H2 odstraněn.",
        "Usnadnění přístupu (Nastavení → Usnadnění přístupu): Lupa (Win + +), Předčítač, titulky, kontrastní motivy, velikost textu a ukazatele, ovládání hlasem, klávesnice na obrazovce, Lepivé klávesy a Filtrování kláves.",
        "Další příslušenství: Terminál / PowerShell / Příkazový řádek, Průzkumník souborů; složka Nástroje Windows (Windows Tools) shromažďuje Správu počítače, Plánovač úloh, Editor registru, Čištění disku a další."
      ],
      priklady: [
        "Win + Shift + S vyřízne část obrazovky a uloží ji do schránky; Win + V zobrazí historii schránky; calc spustí Kalkulačku, mspaint Malování, notepad Poznámkový blok."
      ]
    },
    {
      nadpis: "Správa počítače",
      minuty: 3.5,
      body: [
        "Správa počítače (Computer Management, compmgmt.msc; pravý klik na Start nebo Win + X → Správa počítače) sdružuje nástroje: Systémové nástroje, Úložiště a Služby a aplikace.",
        "V Systémových nástrojích je Plánovač úloh (taskschd.msc – spouštění úloh podle času či události), Prohlížeč událostí (eventvwr.msc – protokoly Aplikace, Zabezpečení, Systém), Sdílené složky, Místní uživatelé a skupiny (Pro), Výkon (perfmon) a Správce zařízení (devmgmt.msc – ovladače, zakázání zařízení).",
        "Úložiště: Správa disků (diskmgmt.msc) – inicializace disku (MBR/GPT), vytvoření, zmenšení a rozšíření svazků, formátování (NTFS, exFAT, FAT32), změna písmene jednotky; Služby a aplikace: Služby (services.msc) – spuštění/zastavení, typ spuštění (Automaticky, Ručně, Zakázáno).",
        "Další nástroje: Správce úloh, Konfigurace systému (msconfig), Informace o systému (msinfo32), Sledování prostředků (resmon), Editor registru (regedit – databáze nastavení, HKLM, HKCU), Editor místních zásad skupiny (gpedit.msc, jen Pro a vyšší), Nastavení a Ovládací panely.",
        "Příkazový řádek a PowerShell (Windows Terminal, Win + X → Terminál (správce)): ipconfig, ping, tasklist, taskkill, sfc /scannow, chkdsk, diskpart, shutdown /r /t 0; vzdálená správa pomocí Připojení ke vzdálené ploše (RDP), Rychlá pomoc a PowerShell Remoting.",
        "Údržba: pravidelné aktualizace, zálohy, kontrola chyb v Prohlížeči událostí, sledování místa na disku a teplot, správa účtů a oprávnění, plánované úlohy; v podnicích centrální správa (Active Directory, skupinové zásady, Intune)."
      ],
      priklady: [
        "Nový disk přidáme ve Správě disků: Inicializovat (GPT) → Nový jednoduchý svazek → písmeno → formát NTFS.",
        "services.msc: službu Windows Update lze zastavit (net stop wuauserv) a znovu spustit (net start wuauserv); ping 8.8.8.8 ověří připojení."
      ]
    },
    {
      nadpis: "Závěr",
      minuty: 1,
      body: [
        "Windows 11 chrání počítač vrstvami: Zabezpečení Windows s Defenderem, firewallem a SmartScreen, aktualizace, BitLocker a zálohy.",
        "Rodinná skupina Microsoft pomáhá rodičům řídit čas a obsah, příslušenství rozšiřuje možnosti práce a Správa počítače spolu s dalšími nástroji slouží ke konfiguraci a údržbě systému.",
        "Základ bezpečnosti ale tvoří i uživatel: aktualizace, silná hesla, zálohování a opatrné chování na internetu."
      ],
      priklady: []
    }
  ],
  doplnujici: [
    "Jaké součásti obsahuje Zabezpečení Windows a co dělá řízený přístup ke složkám?",
    "Jaký je rozdíl mezi Obnovením systému, zálohou a funkcí Resetovat tento počítač?",
    "Jak v Zabezpečení rodiny omezíte dítěti čas u počítače a jaká jsou omezení webového filtru?",
    "K čemu slouží Správa počítače – které nástroje obsahuje a jak vytvoříte nový svazek na disku?",
    "Co je BitLocker, kdy ho potřebujeme a proč je důležité uložit obnovovací klíč?"
  ]
});
