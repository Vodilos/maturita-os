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
        "Digitální podstata počítače: uvnitř procesorů, sběrnic a pamětí se rozlišují pouze dva fyzické stavy napětí, proudu či náboje, které interpretujeme jako `0` a `1`, takže veškerý text, obraz, zvuk i programy musejí být převedeny na binární posloupnosti.",
        "Struktura maturitního výkladu: postupně projdu rozdíl mezi daty a informací, způsoby kódování znaků a signálů, číselné soustavy včetně záporných a desetinných čísel, měřicí jednotky, datové typy a metody komprese.",
        "Význam pro správu operačního systému: pochopení těchto principů přímo vysvětluje rozdílné kapacity disků zobrazené v systému a na obalu výrobce, chyby českého kódování v textech, výpočty přenosové rychlosti sítě i volbu souborových formátů.",
        "Základní pojmová osa: nejmenší nedělitelnou jednotkou je bit, osm bitů tvoří bajt a z něj se budují datové typy i soubory ukládané na úložiště.",
        "Cíl prezentace: ukázat přímou souvislost mezi hardwarovou reprezentací nul a jedniček a praktickými situacemi, s nimiž se setká běžný uživatel i správce IT."
      ],
      priklady: []
    },
    {
      nadpis: "Data a informace",
      minuty: 2,
      body: [
        "Definice pojmu data: jde o surové, nezpracované údaje, znaky, čísla nebo naměřené signály, které samy o sobě nenesou kontext ani jednoznačný význam pro rozhodování.",
        "Definice pojmu informace: informace vzniká teprve interpretací dat v určitém kontextu; snižuje míru nejistoty příjemce a přináší mu smysluplné sdělení použitelné k jednání.",
        "Hierarchický model DIKW: znázorňuje řetězec `Data → Informace → Znalost → Moudrost`, kdy se z izolované hodnoty postupným zasazením do souvislostí, pravidel a zkušeností stává podklad pro kvalifikované rozhodnutí.",
        "Kvalitativní vlastnosti informace: hodnotná informace musí být pravdivá, úplná, aktuální, srozumitelná, relevantní, dostupná oprávněným osobám a chráněná před neoprávněnou změnou či únikem (triáda bezpečnosti `CIA`).",
        "Teorie informace a entropie: zakladatel teorie informace Claude Shannon definoval v roce 1948 základní jednotku `bit` jako množství informace potřebné k rozlišení dvou stejně pravděpodobných stavů a entropii jako míru neurčitosti zprávy.",
        "Fáze zpracování a formy signálu: data procházejí sběrem, uložením, zpracováním, výstupem a přenosem; spojitý analogový signál se převádí na diskrétní digitální pomocí vzorkování (podle Nyquistova teorému alespoň dvojnásobnou frekvencí) a kvantování, což přináší vysokou odolnost proti šumu a možnost bezztrátového kopírování."
      ],
      priklady: [
        "Model DIKW v praxi: samotné číslo `38,5` jsou data; údaj „tělesná teplota pacienta je `38,5 °C`“ je informace; závěr „pacient má horečku a potřebuje klid či lékaře“ je znalost.",
        "Digitalizace zvuku: spojitá akustická vlna z mikrofonu se u standardního Audio CD vzorkuje frekvencí `44 100 Hz` a kvantuje s hloubkou `16 bitů` na každý vzorek a kanál.",
        "Shannonův bit v rozhodování: zjištění výsledku hodu spravedlivou mincí (panna/orel) nese přesně `1 bit` informace, zatímco rozpoznání jedné z 16 stejně pravděpodobných možností vyžaduje `4 bity` (`log₂ 16 = 4`)."
      ]
    },
    {
      nadpis: "Kódování",
      minuty: 3,
      body: [
        "Princip kódování dat: jde o jednoznačné přiřazení binární posloupnosti znakům, barvám či řídicím povelům; podmínkou čitelnosti je použití totožné kódové tabulky na straně tvůrce i příjemce, jinak vzniká poškozený text (`mojibake`).",
        "Standard ASCII: původně 7bitový kód z roku 1963 obsahující `128` znaků – řídicí kódy `0–31` (např. `LF = 10` a `CR = 13` pro konce řádků), mezeru `32`, číslice `48–57`, velká písmena `65–90`, malá písmena `97–122` a `DEL = 127`; neobsahuje však národní diakritiku.",
        "Osmibitové české kódové stránky: přidáním osmého bitu vzniklo `256` pozic, avšak bez jednotné dohody – v MS-DOSu se používalo kódování bratří Kamenických (`CP895`) a `CP852`, v Unixu a na webu `ISO 8859-2` a ve Windows `Windows-1250`, kde stejný bajt znamenal odlišné české znaky.",
        "Univerzální standard Unicode: sjednocuje všechna světová písma a symboly do jediné tabulky (verze `Unicode 18.0` obsahuje přes `172 000` zakódovaných znaků v prostoru `1 114 112` kódových bodů od `U+0000` po `U+10FFFF` v 17 rovinách), přičemž každému znaku náleží jedinečný kódový bod, např. `U+0159` pro `ř`.",
        "Transformace UTF-8, UTF-16 a UTF-32: kódování `UTF-8` ukládá znak do `1–4 bajtů` (úvodní bity určují délku `0xxxxxxx`, `110xxxxx`, `1110xxxx`, `11110xxx`, pokračovací bajty začínají `10xxxxxx`), je plně zpětně kompatibilní s `ASCII` a dominuje internetu i Linuxu; `UTF-16` užívá `2` nebo `4 bajty` (interně ve Windows NT a `NTFS`), `UTF-32` vždy `4 bajty` a značka `BOM` rozlišuje pořadí bajtů (`LE`/`BE`).",
        "Speciální a přenosové kódy: `BCD` kóduje každou desítkovou číslici čtveřicí bitů, Grayův kód mění mezi sousedními hodnotami jediný bit (snímače polohy), `Base64` převádí trojici binárních bajtů na čtyři tisknutelné znaky ASCII pro e-maily (`MIME`) a web.",
        "Kódování barev a optických kódů: barvy se zapisují modelem `RGB` po `8 bitech` na složku (`24 bitů` neboli `16,7 milionu` barev v hexadecimálním tvaru `#RRGGBB`), zboží nese 1D čárový kód `EAN-13` s kontrolní číslicí a 2D `QR` kód přidává opravu poškození Reed-Solomon.",
        "Kódy pro detekci a opravu chyb: sudý nebo lichý paritní bit odhalí jednobitovou chybu, kontrolní součty `CRC32` chrání síťové rámce a archivy `ZIP`, Hammingův kód v pamětech `ECC` dokáže jednobitové chyby přímo opravit a kryptografický otisk `SHA-256` ověřuje integritu stažených obrazů systémů."
      ],
      priklady: [
        "Kódování slova „Čaj“ v UTF-8 a Windows-1250: v `UTF-8` zabere `4 bajty` (`C4 8C` pro `Č` `U+010C`, `61` pro `a`, `6A` pro `j`), zatímco ve `Windows-1250` jen `3 bajty` (`C8 61 6A`); otevření `UTF-8` souboru jako `Windows-1250` zobrazí zkomoleninu `ÄŚaj`.",
        "Dvoubajtové kódování písmene ř: kódový bod `U+0159` (`1 0101 1001` binárně) se rozloží do šablony `110xxxxx 10xxxxxx` jako `11000101 10011001`, tedy `C5 99` hexadecimálně.",
        "Čtyřbajtové emoji a Base64: smajlík `😀` (`U+1F600`) má v `UTF-8` bajty `F0 9F 98 80`; tříbajtový text `Man` (`0x4D 0x61 0x6E`) se v `Base64` rozdělí po 6 bitech na čtveřici znaků `TWFu`.",
        "Hexadecimální barvy RGB: tmavě modrá hlavička `#1F3864` znamená červenou složku `31` (`0x1F`), zelenou `56` (`0x38`) a modrou `100` (`0x64`)."
      ]
    },
    {
      nadpis: "Číselné soustavy",
      minuty: 3,
      body: [
        "Princip pozičních soustav: hodnota každé číslice je násobena mocninou základu soustavy podle její pozice od řádové čárky; používáme desítkovou (`základ 10`), dvojkovou (`2`), osmičkovou (`8`) a šestnáctkovou (`16` se symboly `0–9` a `A–F`, kde `A = 10` až `F = 15`).",
        "Význam binární a hexadecimální soustavy: dvojková soustava přímo odpovídá dvěma stabilním stavům elektroniky, zatímco šestnáctková slouží jako kompaktní zápis pro lidi – `1 hexadecimální číslice` reprezentuje `4 bity` (`nibble`) a `2 číslice` přesně `1 bajt` (využití u `MAC` adres, `IPv6`, barev a výpisů paměti).",
        "Převody mezi desítkovou a dvojkovou soustavou: z desítkové převádíme opakovaným celočíselným dělením dvěma se čtením zbytků od konce nebo odečítáním vah `128, 64, 32, 16, 8, 4, 2, 1`; zpět do desítkové součtem vah bitů rovných jedničce, přičemž desetinnou část převádíme opakovaným násobením dvěma.",
        "Přímé převody (dvojková, osmičková, šestnáctková): binární číslo rozdělíme od řádové čárky po trojicích bitů pro osmičkovou soustavu (využívá se v Linuxu u příkazu `chmod 755`) nebo po čtveřicích bitů pro šestnáctkovou soustavu bez nutnosti mezivýpočtu v desítkové.",
        "Zápis záporných celých čísel: namísto přímého kódu se dvěma nulami používají procesory `dvojkový doplněk` (`two's complement`), kde nejvyšší bit nese zápornou váhu znaménka; získáme ho bitovou inverzí kladného čísla a přičtením `1`, čímž 8bitový rozsah pokrývá `−128 až +127` a sčítání i odčítání řeší tentýž obvod.",
        "Desetinná čísla v pohyblivé řádové čárce: norma `IEEE 754` ukládá reálná čísla jako `1 bit znaménka`, exponent s posunem a mantisu – jednoduchá přesnost `float` má `32 bitů` (`1 + 8 + 23`, posun `127`), dvojitá `double` má `64 bitů` (`1 + 11 + 52`, posun `1023`); protože `0,1` má ve dvojkové soustavě nekonečný periodický rozvoj, vznikají drobné chyby jako `0,1 + 0,2 !== 0,3`.",
        "Binární aritmetika a bitové operace: procesor provádí logické operace `AND`, `OR`, `XOR`, `NOT` a bitové posuny na úrovni jednotlivých bitů; maskování operací `AND` je základem výpočtu adresy sítě v protokolu `IPv4`."
      ],
      priklady: [
        "Převod desítkového čísla 202 krok za krokem: `202 ÷ 2 = 101 zb. 0`, `101 ÷ 2 = 50 zb. 1`, `50 ÷ 2 = 25 zb. 0`, `25 ÷ 2 = 12 zb. 1`, `12 ÷ 2 = 6 zb. 0`, `6 ÷ 2 = 3 zb. 0`, `3 ÷ 2 = 1 zb. 1`, `1 ÷ 2 = 0 zb. 1` → zapsáno odzadu `11001010₂`; po čtveřicích `1100` (`C`) a `1010` (`A`) dává `CA₁₆`, po trojicích `011 001 010` dává `312₈`.",
        "Převod z dvojkové do desítkové a šestnáctkové soustavy: `10110110₂ = 128 + 32 + 16 + 4 + 2 = 182₁₀`, rozděleno na čtveřice `1011` (`11 = B`) a `0110` (`6`) dává `B6₁₆`.",
        "Záporné číslo ve dvojkovém doplňku (8 bitů): číslo `42` je `00101010₂` → bitová inverze dá `11010101₂` → přičtením `1` vznikne `11010110₂` pro `−42`; číslo `−5` je pak `11111011₂`.",
        "Síťová maska pomocí bitového AND: adresa `192.168.10.25` (`11000000.10101000.00001010.00011001`) po operaci `AND` s maskou `255.255.255.0` poskytne adresu sítě `192.168.10.0`; číslo `−5,25` v 32bitovém `IEEE 754` odpovídá `0xC0A80000`."
      ]
    },
    {
      nadpis: "Jednotky",
      minuty: 2,
      body: [
        "Základní jednotky množství dat: nejmenší jednotkou je `bit` (`b`, hodnota `0` nebo `1`), čtveřice bitů tvoří půlbajt (`nibble`), osmice bitů tvoří `bajt` (`B`, `256` kombinací pro uložení jednoho ASCII znaku) a `slovo` (`word`) označuje přirozenou šířku registru procesoru (`32` nebo `64 bitů`).",
        "Desítkové násobky SI: využívají mocniny desíti (`kB = 10³ B`, `MB = 10⁶ B`, `GB = 10⁹ B`, `TB = 10¹² B`, `PB = 10¹⁵ B`); tímto standardem udávají kapacitu výrobci pevných disků, SSD, flash pamětí i poskytovatelé internetu.",
        "Binární násobky IEC: norma IEC zavedená v roce 1998 používá mocniny dvojky s písmenem `i` uprostřed – `KiB = 2¹⁰ = 1 024 B`, `MiB = 2²⁰ = 1 048 576 B`, `GiB = 2³⁰ B` a `TiB = 2⁴⁰ B`, což přirozeně odpovídá adresování operační paměti `RAM`.",
        "Rozpor zobrazovaných velikostí ve Windows: systém Windows vypočítává velikost svazků a souborů binárně (v `GiB`/`TiB`), ale zobrazuje matoucí desítkové zkratky `GB`/`TB`, takže odchylka vůči štítku výrobce narůstá od `2,4 %` u kilo přes `7,4 %` u giga až po zhruba `9,1 %` u terabajtu.",
        "Jednotky přenosové rychlosti: rychlost linky a sítě se vyjadřuje v bitech za sekundu (`bit/s`, `kbit/s`, `Mbit/s`, `Gbit/s`), zatímco rychlost zápisu souborů v `MB/s`; pro přepočet dělíme osmi (`100 Mbit/s ≈ 12,5 MB/s`), přičemž reálnou propustnost snižuje režie hlaviček protokolů `TCP/IP` a linkového kódování.",
        "Doplňující technické jednotky v IT: frekvence procesoru v `Hz`/`GHz`, výpočetní výkon v `FLOPS` (nebo `TOPS` u neuronových čipů `NPU`), rozlišení obrazu v pixelech (`px`), jemnost tisku a displejů v `dpi`/`ppi`, odezva sítě či disku v `ms` a počet vstupně-výstupních operací za sekundu v `IOPS`."
      ],
      priklady: [
        "Skutečná kapacita disku ve Windows: disk označený výrobcem jako `2 TB` (`2 × 10¹² B`) zobrazí Průzkumník Windows jako `2 × 10¹² ÷ 2⁴⁰ ≈ 1,819 TiB` (vypsáno jako `1,81 TB`); u `1 TB` disku je to `931 GB`.",
        "Výpočet doby stažení souboru: soubor o velikosti `4 GiB` (`4 294 967 296 B = 34,36 Gbit`) se po lince `100 Mbit/s` při plném využití přenese za `343,6 s`, tedy asi `5 minut 44 sekund` (v praxi s režií kolem `6 minut`).",
        "Velikost nekomprimovaného obrazu 4K: snímek `3840 × 2160 px` v `24bitové` barevné hloubce (`3 B/pixel`) zabere `24 883 200 B`, což je `24,88 MB` (SI) neboli `23,73 MiB` (IEC)."
      ]
    },
    {
      nadpis: "Datové typy",
      minuty: 1.5,
      body: [
        "Úloha datového typu: definuje množinu přípustných hodnot, počet zabraných bajtů v paměti a sadu povolených operací; brání nesmyslným výpočtům (např. sčítání textu s datem) v programech, tabulkách i databázích.",
        "Celočíselné datové typy: rozlišujeme typy bez znaménka (`byte`/`uint8` `0–255`) a se znaménkem (`int8` `−128..127`, `short`/`int16`, `int`/`int32` od `−2 147 483 648` do `2 147 483 647`, `long`/`int64`); překročení maximální hodnoty vyvolá celočíselné přetečení (`overflow`).",
        "Desetinné, logické a znakové typy: `float` a `double` slouží pro vědecké výpočty, zatímco pro účetnictví a měny se volí pevná řádová čárka `decimal` bez binárních zaokrouhlovacích odchylek; dále používáme logický typ `boolean` (`true`/`false`), znakový `char`, textový `string` a typ pro datum a čas (`datetime`).",
        "Složené typy a odkazy na paměť: z jednoduchých typů se skládají homogenní pole (`array`), heterogenní záznamy a struktury (`struct`), objekty spojující data s metodami a ukazatele (`pointer`) či reference uchovávající přímo adresu v operační paměti.",
        "Typová kontrola a konverze: jazyky se statickým typováním (`C`, `C#`, `Java`) kontrolují typy při překladu, dynamicky typované jazyky (`Python`, `JavaScript`) až za běhu; přetypování (`casting`) převádí hodnotu mezi typy, například řetězec `\"42\"` na celé číslo `42`, případně s ořezáním desetinné části.",
        "Datové typy na úrovni souborů: operační systém a aplikace rozlišují čitelné textové soubory (`.txt`, `.csv`, `.json`, `.html`, `.xml`) od binárních souborů (`.exe`, `.png`, `.mp3`, `.docx`), které v prvních bajtech nesou identifikátor formátu (tzv. magické bajty); rozlišujeme také data strukturovaná (tabulky `SQL`) a nestrukturovaná (video, volný text)."
      ],
      priklady: [
        "Návrh typů v databázi e-shopu: ID objednávky `int`/`long`, věk či stav skladu `short`, cena položky přesný typ `decimal(10,2)`, příznak zaplaceno `boolean`, čas vytvoření `datetime`.",
        "Celočíselné přetečení v praxi: v 8bitové proměnné bez znaménka dá operace `255 + 1` výsledek `0`; obdobně 32bitový čítač sekund `Unix epoch` přeteče v roce `2038`, proto moderní systémy přešly na 64bitový čas.",
        "Magické bajty binárních souborů: soubor `.png` začíná vždy hexadecimální hlavičkou `89 50 4E 47` (`‰PNG`), archiv `.zip` či moderní dokument `.docx` hlavičkou `50 4B 03 04` (`PK`), díky čemuž systém pozná formát i při chybné příponě."
      ]
    },
    {
      nadpis: "Komprese",
      minuty: 2,
      body: [
        "Účel a metriky komprese: zmenšuje datový objem odstraněním opakování a nadbytečných informací (`redundance`), čímž šetří místo na disku i čas síťového přenosu; úspěšnost vyjadřuje kompresní poměr a procento úspory, zpětný proces se nazývá dekomprese.",
        "Bezeztrátová komprese (lossless): umožňuje bitově totožnou rekonstrukci původních dat, což je nezbytné pro spustitelné programy, zdrojové kódy, texty a zálohy; patří sem formáty `ZIP`, `7z`, `RAR`, `gzip`, `zstd`, obrazové `PNG` a `GIF` nebo zvukové `FLAC` a `ALAC`.",
        "Algoritmy bezeztrátové komprese: `RLE` (`Run-Length Encoding`) nahrazuje souvislé řady stejných hodnot počtem a hodnotou, `Huffmanovo kódování` dává kratší bitové kódy nejčastějším znakům a slovníkové metody (`LZ77`, `LZW`, `LZMA`, kombinace `Deflate`) nahrazují opakované pasáže odkazem do předchozího textu.",
        "Ztrátová komprese (lossy): dosahuje násobně vyšší úspory (často `10:1` i více) tím, že nevratně zahodí složky pod prahem lidského vnímání – psychoakustické maskování u `MP3`, `AAC` a `Opus`, diskrétní kosinovou transformaci `DCT` a podvzorkování barev u `JPEG`, `WebP` či `AVIF` a predikci pohybu u videa `H.264`, `H.265` a `AV1`.",
        "Limity komprese a archivace: soubory s maximální entropií (již komprimované `JPEG`/`ZIP`, náhodná či šifrovaná data) nelze bezeztrátově dál zmenšit; pouhá archivace (např. kontejner `.tar`) jen spojí soubory a jejich metadata do jednoho celku bez komprese, proto se kombinuje do `.tar.gz` či `.tar.zst`.",
        "Komprese v operačním systému Windows 11: souborový systém `NTFS` nabízí transparentní kompresi složek za chodu, příkaz `compact /compactos:always` zmenší systémové soubory na malých discích a `Průzkumník souborů` od verzí `23H2`/`24H2` nativně rozbaluje archivy `ZIP`, `7z`, `RAR` i `TAR`."
      ],
      priklady: [
        "Kódování RLE a Huffmanův princip: řetězec `AAAAABBBCCCCCD` (14 znaků) zapíše `RLE` jako `5A3B5C1D` (8 znaků); v češtině dostane časté písmeno `e` například 3bitový kód, zatímco vzácné `q` 10bitový.",
        "Srovnání hudby na CD vs. MP3 a FLAC: 1 minuta nekomprimovaného sterea (`44 100 Hz × 16 bit × 2 kanály`) zabere `10,58 MB`, bezeztrátový `FLAC` kolem `6 MB` a ztrátové `MP3` při `192 kbit/s` pouze `1,44 MB` (úspora přes `86 %`).",
        "Komprese a archivace v příkazovém řádku: v Linuxu i Windows Terminal vytvoříme komprimovaný archiv příkazem `tar -czvf zaloha.tar.gz dokumenty`, na disku `NTFS` pak stav komprese systému ověříme přes `compact /compactos:query`."
      ]
    },
    {
      nadpis: "Závěr",
      minuty: 0.5,
      body: [
        "Přeměna surových dat v informaci: binární data získávají užitnou hodnotu teprve správnou interpretací, kontextem a ochranou před chybami či zkreslením.",
        "Standardy kódování a soustavy: přechod na `Unicode` a `UTF-8` vyřešil historické kolize českých znakových sad, zatímco `dvojková` a `šestnáctková` soustava propojují svět hardwaru s lidskou čitelností.",
        "Jednotky a datové typy v praxi: rozlišování předpon `SI` (`GB`) a `IEC` (`GiB`), bitů a bajtů i správná volba datového typu zabraňují zmatkům u disků, síťových rychlostí a zaokrouhlovacích chyb.",
        "Smysluplná volba komprese: bezeztrátová komprese chrání přesnost programů a dokumentů, kdežto ztrátová efektivně zmenšuje multimédia s ohledem na nepřijatelnost opakovaného překódování.",
        "Návaznost na operační systémy: všechny následující oblasti – souborové systémy, konfigurace, správa paměti i síťová bezpečnost – staví přímo na těchto základech reprezentace dat."
      ],
      priklady: []
    }
  ],
  doplnujici: [
    "Proč počítače pracují ve dvojkové soustavě a k čemu v praxi slouží šestnáctková a osmičková soustava?",
    "Vysvětlete rozdíl mezi znakovou sadou Unicode a kódováním UTF-8, UTF-16 a UTF-32; proč při chybném výběru kódování vznikají znaky jako „ÄŚaj“?",
    "Proč má nový disk označený výrobcem jako 2 TB ve Windows kapacitu jen přibližně 1,82 TB a jak dlouho potrvá stažení souboru 2 GiB na lince 50 Mbit/s?",
    "Převeďte číslo 173₁₀ postupně do dvojkové, osmičkové a šestnáctkové soustavy a zapište číslo −18 v 8bitovém dvojkovém doplňku.",
    "Proč v normě IEEE 754 neplatí přesně rovnost 0,1 + 0,2 = 0,3 a jaký datový typ zvolíte pro ukládání peněžních částek?",
    "Jaký je rozdíl mezi archivací (TAR) a kompresí (ZIP, 7z), mezi bezeztrátovou a ztrátovou kompresí a proč nelze zašifrovaný soubor dále zkomprimovat?"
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
        "Charakteristika rodiny Windows: jde o proprietární komerční operační systém společnosti Microsoft postavený na grafickém uživatelském rozhraní (`GUI`) s okny, ikonami, nabídkami a ukazatelem myši, který definuje vzhled osobních počítačů již přes čtyři desetiletí.",
        "Historické postavení Microsoftu: firmu založili v roce `1975` Bill Gates a Paul Allen; rodina Windows si dlouhodobě drží dominantní postavení na stolních počítačích a noteboocích se zhruba 70% celosvětovým podílem.",
        "Rozdělení do dvou hlavních větví: vývoj se v devadesátých letech rozdělil na spotřebitelskou větev postavenou na DOSu (`Windows 1.0–Me`) a profesionální 32/64bitovou architekturu `Windows NT` (`1993` až současnost), na níž běží veškeré dnešní verze.",
        "Členění podle nasazení: vedle klientských edic pro osobní počítače a notebooky vyvíjí Microsoft serverovou linii `Windows Server` a specializované systémy pro mobilní, průmyslová či vestavěná zařízení (`Windows CE`, `Windows IoT`).",
        "Přehled výkladu: chronologicky projdeme vývoj od `MS-DOS` přes revoluční `Windows 95`, sjednocující `Windows XP`, éru `Visty`, `7` a `8` až po moderní `Windows 10` a `Windows 11` a shrneme technickou charakteristiku jádra a subsystémů."
      ],
      priklady: []
    },
    {
      nadpis: "Počátky: MS-DOS a Windows 1.0–3.x",
      minuty: 1.5,
      body: [
        "Základ jménem MS-DOS: uveden v srpnu `1981` pro `IBM PC` odkoupením a úpravou systému `86-DOS` od Seattle Computer Products; šlo o 16bitový, jednoúlohový a jednouživatelský systém s textovým příkazovým řádkem omezený na `640 KB` konvenční paměti.",
        "Windows 1.0 a 2.0: první grafické prostředí (`20. 11. 1985`) nebylo samostatným operačním systémem, ale grafickou nadstavbou spouštěnou z DOSu; okna v `1.0` se skládala vedle sebe jako dlaždice, teprve `Windows 2.0` (`1987`) zavedla překrývající se okna, minimalizaci a podporu chráněné paměti `286`/`386`.",
        "Průlom s Windows 3.0 a 3.1: verze `3.0` (`1990`) a `3.1` (`1992`) naplno využily chráněný režim procesorů `80286`/`80386` a správce paměti `HIMEM.SYS`, přidaly `Správce programů`, `Správce souborů`, vektorová písma `TrueType`, vkládání objektů `OLE` a staly se prvním masově úspěšným GUI pro PC.",
        "Windows for Workgroups 3.11: verze z let `1993–1994` integrovala nativní síťové funkce typu `peer-to-peer` pro sdílení souborů a tiskáren v lokálních sítích (`NetBEUI`/`IPX`) i rychlejší 32bitový přístup k souborům a diskům.",
        "Technické limity nadstaveb: celá řada `1.0–3.x` používala `kooperativní multitasking`, při kterém musela běžící aplikace dobrovolně předat řízení procesoru další úloze; jediný zaseknutý program tak dokázal zablokovat celý počítač.",
        "Dobová konkurence: hlavním impulsem pro vznik Windows byl komerční úspěch grafického rozhraní počítače `Apple Macintosh` (`1984`) a následný rozchod s projektem `OS/2`, který Microsoft původně vyvíjel společně s firmou `IBM`."
      ],
      priklady: [
        "Spouštění Windows 3.1 z MS-DOSu: po naběhnutí DOSu se grafické rozhraní spouštělo ručně příkazem `win` (`C:\\WINDOWS\\WIN.COM`) nebo na konci dávky `AUTOEXEC.BAT` a předvolby uchovávaly textové soubory `WIN.INI` a `SYSTEM.INI`.",
        "Správa paměti v éře 3.x: díky ovladači `HIMEM.SYS` a režimu `386 Enhanced Mode` dokázaly Windows 3.1 adresovat rozšířenou paměť `XMS` nad `1 MB` a spouštět více DOSových oken současně.",
        "Kooperativní multitasking v praxi: pokud ve Windows 3.1 program zůstal v nekonečné výpočetní smyčce bez zpracování fronty zpráv systému, uživatel nemohl přepnout do jiného okna ani aplikaci bezpečně ukončit."
      ]
    },
    {
      nadpis: "Větev 9x: Windows 95, 98 a Me",
      minuty: 2,
      body: [
        "Revoluční Windows 95: vydaná `24. 8. 1995` (interně verze `4.0`, build `950`) sice při zavádění stále startovala nad jádrem `MS-DOS 7.0`, ale uživateli se jevila jako samostatný systém s podporou `32bitových` aplikací (`Win32`) a `preemptivního multitaskingu` pro 32bitové programy.",
        "Návrh moderního rozhraní a PnP: právě `Windows 95` poprvé zavedla tlačítko `Start`, `hlavní panel`, pracovní plochu s `Košem`, `Průzkumníka`, centrální `Registr`, automatickou konfiguraci hardwaru `Plug and Play` a dlouhé názvy souborů až `255` znaků (`VFAT`).",
        "Herní a multimediální rozhraní DirectX: v návaznosti na Windows 95 vznikla sada rozhraní `DirectX`, která vývojářům her umožnila rychlý přístup ke grafické a zvukové kartě přímo z Windows bez nutnosti opouštět systém do čistého DOSu.",
        "Windows 98 a 98 SE: verze z června `1998` přinesla nativní podporu sběrnice `USB`, souborový systém `FAT32` pro oddíly nad `2 GB`, akceleraci `AGP`, jednotný model ovladačů `WDM` sdílený s Windows 2000 a integraci `Internet Exploreru`; vydání `98 SE` (`1999`) přidalo sdílení internetového připojení (`ICS`).",
        "Závěr řady v podobě Windows Me: systém `Millennium Edition` (`14. 9. 2000`, verze `4.90`, build `3000`) zablokoval spouštění do reálného režimu DOSu, přidal `Obnovení systému`, ochranu systémových souborů `SFP` a `Movie Maker`, ale proslul vysokou nestabilitou a problémy s ovladači.",
        "Architektonické slabiny větve 9x: kvůli zpětné kompatibilitě s 16bitovým softwarem a hrami zůstala část jádra 16bitová bez striktní ochrany paměti, což vedlo k častým modrým obrazovkám (`BSOD`), a souborový systém `FAT32` postrádal oprávnění k souborům."
      ],
      priklady: [
        "Dlouhé názvy souborů VFAT vs. DOS: zatímco MS-DOS vyžadoval krátký tvar `8.3` (např. `MATURI~1.TXT`), Windows 95 umožnila ukládat název `Maturitní otázka ze sítí.txt` při zachování záložního aliasu `8.3`.",
        "Start Windows 95/98 ze skrytých souborů: systém při zavádění stále načítal `IO.SYS` a `MSDOS.SYS`, takže stiskem klávesy `F8` při startu mohl uživatel přejít přímo do textového `MS-DOSu` bez grafiky.",
        "Rozdíl FAT16 a FAT32: přechod na `FAT32` ve Windows 95 OSR2 a Windows 98 odstranil limit `2 GB` na diskový oddíl a výrazně zmenšil velikost alokačních jednotek (clusterů) na velkých discích."
      ]
    },
    {
      nadpis: "Větev NT a sjednocení: NT 3.1, 4.0, 2000 a XP",
      minuty: 2.5,
      body: [
        "Zrod jádra Windows NT: systém `New Technology` vyvíjel tým architekta Davea Cutlera od roku `1988` (původně jako `NT OS/2`) a první verze `Windows NT 3.1` vyšla `27. 7. 1993` (build `528`); šlo o čistě 32bitový, víceuživatelský a plně preemptivní systém s ochranou paměti, přenositelnou vrstvou `HAL` (podporovala i `MIPS`, `Alpha`, `PowerPC`) a bezpečným souborovým systémem `NTFS`.",
        "Windows NT 3.5 a 4.0: verze `3.5`/`3.51` zrychlily práci se sítí a pamětí, zatímco `Windows NT 4.0` (`29. 7. 1996`, build `1381`) převzala moderní vzhled `Windows 95` a přesunula grafický subsystém `GDI` (`win32k.sys`) do režimu jádra kvůli výrazně vyššímu výkonu.",
        "Podniková Windows 2000: vydaná `17. 2. 2000` (`NT 5.0`, build `2195`) přinesla podnikovou adresářovou službu `Active Directory`, podporu `Plug and Play`, `USB`, dynamické disky, šifrování souborů `EFS` a proslavila se mimořádnou stabilitou na pracovních stanicích i serverech.",
        "Sjednocení ve Windows XP: vydána `25. 10. 2001` (`NT 5.1`, build `2600`), čímž Microsoft definitivně ukončil DOSovou větev a spojil stabilitu jádra `NT` s multimediální výbavou pro domácnosti; přinesla vzhled `Luna`, rychlé přepínání uživatelů, vyhlazování písem `ClearType`, aktivaci licence, v `SP2` (`2004`) vylepšený `Windows Firewall` a v roce `2005` 64bitovou edici `x64` (`NT 5.2`).",
        "Dlouhá životnost a konec podpory XP: díky oblibě a odkladům nástupce se `Windows XP` udržela na trhu přes `12 let` až do ukončení podpory `8. 4. 2014`; provoz neaktualizovaného systému připojeného k internetu však znamená kritické riziko zneužití známých děr síťovými červy.",
        "Serverová a mobilní linie NT: souběžně s klientskými verzemi vznikaly edice `Windows Server 2003, 2008, 2012, 2016, 2019, 2022` až po aktuální `Windows Server 2025` (build `26100`, vydán `1. 11. 2024` se sdíleným základem Windows 11) a pro kapesní či průmyslová zařízení systémy `Windows CE`, `Windows Mobile` a `Windows Phone`."
      ],
      priklady: [
        "Interní číslování jádra NT: `Windows 2000` nese interní číslo `5.0`, `Windows XP` je `5.1`, `Windows Vista` `6.0`, `Windows 7` `6.1`, `Windows 8` `6.2`, `Windows 8.1` `6.3` a od `Windows 10` i `Windows 11` se číslo ustálilo na `10.0`.",
        "Rozdíl XP Home vs. Professional: domácí edice nepodporovala připojení do domény `Active Directory`, vzdálenou plochu `RDP` jako hostitel, dynamické disky ani šifrování `EFS`.",
        "Ověření sestavení systému: spuštění dialogu `winver` nebo příkazu `ver` v příkazovém řádku odhalí skutečné číslo jádra a buildu nezávisle na obchodním názvu."
      ]
    },
    {
      nadpis: "Moderní přechod: Windows Vista, 7, 8 a 8.1",
      minuty: 2.5,
      body: [
        "Přelomová Windows Vista: uvedená firemně v listopadu `2006` a veřejně `30. 1. 2007` (`NT 6.0`, build `6000`) přinesla skleněné rozhraní `Aero` vykreslované novým správcem oken `DWM` přes `WDDM`, bezpečnostní mechanismus `UAC`, indexované vyhledávání ve Startu, `Stínové kopie` a šifrování `BitLocker`; doplatila však na vysoké nároky na `RAM` a nezralé ovladače výrobců.",
        "Mimořádně úspěšná Windows 7: vydaná `22. 10. 2009` (`NT 6.1`, build `7600`/`7601`) výrazně zrychlila a odladila architekturu Visty, přinesla modernizovaný hlavní panel `Superbar` s připínáním a náhledy, přichytávání oken `Aero Snap`/`Aero Shake`, knihovny, nativní podporu `TRIM` pro SSD a sdílení `HomeGroup`; rozšířená podpora trvala do `14. 1. 2020`.",
        "Experiment s dotykovými Windows 8: vydaná `26. 10. 2012` (`NT 6.2`, build `9200`) zavedla celoobrazovkovou dlaždicovou nabídku `Metro`/`Modern UI`, platformu `WinRT` s obchodem `Windows Store`, výrazně rychlejší start pomocí `Hybrid Boot` a nativní podporu `USB 3.0`, avšak odstranění tlačítka `Start` vyvolalo na běžných PC silnou nevoli.",
        "Náprava ve Windows 8.1: vydaná `17. 10. 2013` (`NT 6.3`, build `9600`) vrátila tlačítko Start a kontextové menu `Win+X`, povolila spuštění přímo na klasickou plochu, zlepšila ovládání myší v aplikacích Store a vyladila škálování pro jemné displeje; paralelní varianta `Windows RT` pro procesory `ARM` bez možnosti spouštět klasické `x86` aplikace zanikla.",
        "Technologické posuny této éry: definitivně převládla `64bitová` architektura `x64` překračující limit `4 GB` RAM, standardem se stalo rozhraní `UEFI` s tabulkou `GPT` a funkcí `Secure Boot`, nástup rychlých `SSD` disků a provázání s cloudovým úložištěm `OneDrive` a účtem Microsoft.",
        "Poučení pro model vydávání: odmítnutí radikálních změn mezi velkými krabicovými verzemi přimělo Microsoft sjednotit desktopové i dotykové ovládání a přejít na postupné aktualizace."
      ],
      priklady: [
        "Dědictví Windows Vista v dnešních Windows 11: technologie `UAC`, šifrování celého disku `BitLocker`, `Stínové kopie` svazku i model grafických ovladačů `WDDM` vznikly právě ve Vistě a tvoří základ dnešní bezpečnosti.",
        "Přechod z BIOS/MBR na UEFI/GPT: od éry Windows 7 a 8 se pro systémové disky větší než `2 TB` a ověřený start proti rootkitům (`Secure Boot`) prosadilo moderní rozhraní `UEFI`.",
        "Úspěch Windows 7 ve firmách: díky stabilitě a konzervativnímu rozhraní si `Windows 7` udržela vysoký podíl téměř deset let a mnoho podniků z ní přecházelo přímo na Windows 10 až před rokem 2020."
      ]
    },
    {
      nadpis: "Éra Windows 10 a Windows 11",
      minuty: 2.5,
      body: [
        "Windows 10 jako služba: uvedená `29. 7. 2015` (`NT 10.0`, od buildu `10240` po finální `22H2` build `19045`) sjednotila pracovní plochu a dotykový režim, vrátila nabídku Start s živými dlaždicemi, přidala virtuální plochy, prohlížeč `Microsoft Edge`, biometrii `Windows Hello`, subsystém `WSL` a výrazně posílený `Microsoft Defender`.",
        "Aktualizační cyklus a konec podpory Windows 10: namísto velkých číselných skoků přicházely aktualizace funkcí (`1507` až `22H2`) a měsíční kumulativní záplaty každé druhé úterý v měsíci (`Patch Tuesday`); standardní podpora Windows 10 skončila `14. 10. 2025` s možností placených rozšířených bezpečnostních aktualizací `ESU`.",
        "Nástup Windows 11: vydaná `5. 10. 2021` (`NT 10.0`, build `22000`) přinesla zaoblený vzhled `Fluent Design`, vycentrovaný hlavní panel a nabídku Start, rozložení oken `Snap Layouts`, přepracovaný `Microsoft Store` a integraci umělé inteligence `Copilot`; experimentální subsystém pro Android (`WSA`) byl k `5. 3. 2025` ukončen.",
        "Hardwarové požadavky Windows 11: vyžaduje výhradně `64bitový` procesor (`1 GHz`, min. 2 jádra z podporované řady), `4 GB` RAM, `64 GB` úložiště, `UEFI` se `Secure Boot`, bezpečnostní čip `TPM 2.0` a grafiku `DirectX 12` (`WDDM 2.0`); od verze `24H2` jádro bezpodmínečně vyžaduje procesorové instrukce `SSE4.2` a `POPCNT`.",
        "Roční verze Windows 11 (21H2–26H2): systém přešel na jednu hlavní aktualizaci funkcí ročně – po `22H2` (`22621`) a `23H2` (`22631`) přišla zásadní `24H2` (`26100`, základ `Germanium` sdílený s `Windows Server 2025`, `Wi-Fi 7`, `sudo`, `Copilot+ PC` s `NPU`), navazující `25H2` (`26200`, září `2025`) a aktuální `26H2` (`26300`, `29. 9. 2026`) doručená rychlým povolovacím balíčkem se zaměřením na `Administrator Protection`, vestavěný `Sysmon` a vylepšení Startu.",
        "Aktuální edice a procesorové platformy: vedle klientských edic `Home`, `Pro`, `Enterprise` a `Education` existují dlouhodobé edice `LTSC` pro speciální stroje a větev pro úsporné procesory `ARM64` (`Snapdragon X`, pro něž vyšla samostatná platformní řada `26H1`)."
      ],
      priklady: [
        "Kontrola verze a sestavení: příkaz `winver` na aktuálním systému vypíše např. `Verze 26H2 (build operačního systému 26300.xxxx)`, kde první číslo označuje hlavní vydání a číslo za tečkou měsíční kumulativní opravu.",
        "Ověření požadavků před upgradem: nástroj `PC Health Check` nebo příkaz `tpm.msc` ověří aktivaci čipu `TPM 2.0`, zatímco `msinfo32` ukáže položky `Režim systému BIOS: UEFI` a `Stav zabezpečeného spuštění: Zapnuto`.",
        "Rozdíl mezi Home a Pro edicí: `Windows 11 Pro` navíc obsahuje šifrování `BitLocker`, virtualizaci `Hyper-V`, hostování vzdálené plochy `RDP`, správce `lusrmgr.msc`, `Editor místních zásad skupiny` `gpedit.msc` a připojení do domény `Active Directory`."
      ]
    },
    {
      nadpis: "Základní technická charakteristika Windows",
      minuty: 2,
      body: [
        "Hybridní jádro a plánování úloh: `NT kernel` (`ntoskrnl.exe`) spojuje výkon monolitického jádra s modularitou mikrojádra; výkonné vrstvy (`Executive`, plánovač vláken, správce paměti, I/O manažer) a vrstva `HAL` běží v privilegovaném režimu `Ring 0`, aplikace v chráněném režimu `Ring 3` a systém poskytuje preemptivní multitasking, vícevláknový běh i symetrické víceprocesorové zpracování (`SMP`).",
        "Startovací řetězec systému: po zapnutí PC ověří firmware `UEFI` podpis zavaděče (`Secure Boot`), předá řízení správci spouštění `bootmgfw.efi` a zavaděči `winload.efi`, který načte jádro `ntoskrnl.exe`, ovladače, správce relací `smss.exe`, přihlašovací subsystém `winlogon.exe` a grafické prostředí `explorer.exe`.",
        "Architektura a virtuální paměť: Windows 11 běží výhradně v 64bitovém režimu (`x64` a `ARM64`), kompatibilitu 32bitových aplikací zajišťuje emulační subsystém `WoW64`; virtuální paměť rozšiřuje fyzickou `RAM` stránkováním po `4 KB` blocích pomocí `C:\\pagefile.sys` a režim spánku využívá `C:\\hiberfil.sys`.",
        "Souborové systémy a značení jednotek: výchozím systémem je žurnálovaný `NTFS` (opravy chyb, oprávnění `ACL`, šifrování `EFS`, komprese, pevné a symbolické odkazy), vedle něj `FAT32` (limit souboru `4 GB`), `exFAT` pro velké flash disky a odolný `ReFS` pro servery či vývojářskou jednotku `Dev Drive`; disky se značí písmeny (`C:`, `D:`) a cesty používají zpětné lomítko `\\`.",
        "Ovladače, služby a centrální registr: hardware komunikuje přes digitálně podepsané ovladače (`WHCP`) s automatickou detekcí `Plug and Play`; procesy běžící na pozadí bez okna fungují jako služby (`services.msc`) a veškeré systémové i uživatelské předvolby ukládá hierarchická databáze `Registr` (`HKLM`, `HKCU`).",
        "Virtualizace a integrované subsystémy: Windows 11 obsahuje nativní hypervizor `Hyper-V` (v Pro+), izolovaný testovací `Windows Sandbox`, plnohodnotné linuxové jádro v `WSL 2` pro spouštění linuxových nástrojů i kontejnerů `Docker` a akceleraci načítání her `DirectStorage`.",
        "Bezpečnostní model a licencování: ochrana kombinuje bezpečnostní identifikátory `SID`, `UAC`, `Microsoft Defender`, firewall, `SmartScreen`, `BitLocker` a izolaci jádra (`VBS`); jde o uzavřený komerční software s licencemi `OEM` (vázanými na základní desku), přenositelnými `Retail` a hromadnými `Volume`.",
        "Silné a slabé stránky systému: hlavní předností je bezkonkurenční podpora her, profesionálního softwaru, ovladačů a podnikové správy (`Active Directory`, `Intune`); nevýhodou zůstávají licenční náklady, největší zájem tvůrců malwaru, vyšší nároky na hardware a telemetrie ve srovnání s `Linuxem` či uzavřeným ekosystémem `macOS`."
      ],
      priklady: [
        "Standardní adresářová struktura disku C: systémové soubory leží v `C:\\Windows` (`System32`), 64bitové aplikace v `C:\\Program Files`, 32bitové přes `WoW64` v `C:\\Program Files (x86)` a data uživatelů v `C:\\Users\\<jméno>`.",
        "Diagnostika systému příkazem: příkaz `systeminfo` v `Terminálu` vypíše název OS, přesnou verzi buildu, datum původní instalace, čas spuštění, model procesoru, velikost fyzické i virtuální paměti a seznam nainstalovaných aktualizací `KB`.",
        "Volba souborového systému na USB flash disku: pro uložení instalačního obrazu většího než `4 GiB` musíme jednotku naformátovat na `exFAT` nebo `NTFS`, protože `FAT32` takový soubor odmítne.",
        "Výpis startovacích položek: příkaz `bcdedit /enum` v Terminálu spuštěném jako správce zobrazí konfiguraci zavaděče `Windows Boot Manager` a cestu k souboru `winload.efi`."
      ]
    },
    {
      nadpis: "Závěr",
      minuty: 1,
      body: [
        "Vývojová linie k dnešním Windows: systém ušel za více než 40 let cestu od grafické nadstavby `Windows 1.0` nad DOSem z roku `1985` přes masové rozšíření `Windows 95` a profesionální architekturu `NT` až k modernímu `Windows 11 26H2`.",
        "Tři rozhodující zlomové verze: `Windows 95` dalo základ ovládání s nabídkou Start, `Windows XP` sjednotilo domácí a firemní trh na stabilním jádru `NT` a `Windows 10/11` přinesla průběžný servisní model aktualizací a hardwarového zabezpečení.",
        "Shrnutí technické podstaty: současná Windows jsou 64bitovým, víceúlohovým a víceuživatelským operačním systémem na hybridním jádru `NT` s `NTFS`, `Registrem` a vrstveným zabezpečením.",
        "Nutnost používat podporované verze: po ukončení podpory starších systémů (`Windows 7` v roce `2020`, `Windows 10` v říjnu `2025` mimo `ESU`) přestávají vycházet bezpečnostní záplaty a počítač se stává zranitelným.",
        "Praktický přínos přehledu historie: znalost vývoje vysvětluje řadu zdánlivých zvláštností dnešních Windows, od písmen jednotek přes existenci dvou složek `Program Files` až po rozdíly mezi edicemi."
      ],
      priklady: []
    }
  ],
  doplnujici: [
    "Jak se technicky lišila větev Windows 9x od větve Windows NT a proč musel Microsoft s příchodem Windows XP obě větve sjednotit?",
    "Co znamená pojem Patch Tuesday, jak funguje model „Windows jako služba“ a jaká rizika přináší používání Windows 10 po říjnu 2025 bez ESU?",
    "Proč Windows 11 vyžaduje čip TPM 2.0, rozhraní UEFI se Secure Boot a od verze 24H2 i procesorové instrukce SSE4.2 a POPCNT?",
    "Vysvětlete rozdíl mezi hybridním jádrem Windows NT, ochrannými kruhy Ring 0 a Ring 3 a rolí vrstvy WoW64.",
    "Porovnejte souborové systémy FAT32, exFAT, NTFS a ReFS z pohledu velikosti souborů, oprávnění a odolnosti proti chybám.",
    "Jaký je rozdíl mezi klientskými edicemi Windows 11 Home, Pro a Enterprise a jakou roli plní serverová edice Windows Server 2025?"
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
        "Vizuální identita Windows 11: od vydání `5. 10. 2021` staví systém na moderním designovém jazyku `Fluent Design`, zaoblených oknech, poloprůhledném materiálu `Mica` a čistém rozvržení optimalizovaném pro ovládání myší, klávesnicí i dotykem.",
        "Struktura výkladu otázky: postupně rozeberu přihlášení a orientaci v prostředí, plochu a práci s okny, nabídku `Start`, hlavní panel s oznamovací oblastí, `Průzkumníka souborů` a správu aplikací.",
        "Dvě vrstvy systémové konfigurace: primárním centrem předvoleb je moderní aplikace `Nastavení` (`Win+I`), zatímco pro vybrané pokročilé úlohy (správa napájení, síťové adaptéry, zvukové profily) zůstávají v systému klasické `Ovládací panely` (`control`).",
        "Produktivita pomocí klávesnice: znalost základních zkratek jako `Win+E`, `Win+I`, `Win+X`, `Win+D`, `Win+V` či `Ctrl+Shift+Esc` zásadně zrychluje každodenní práci i obsluhu systému bez myši.",
        "Průběžné inovace rozhraní: aktualizace `22H2` až `26H2` výrazně obohatily prostředí o záložky v Průzkumníku, nativní práci s archivy `7z`/`RAR`, vylepšené vyhledávání a flexibilnější nabídku Start i hlavní panel."
      ],
      priklady: []
    },
    {
      nadpis: "Prostředí systému a přihlášení",
      minuty: 1.5,
      body: [
        "Zamykací a přihlašovací obrazovka: po startu nebo po zamknutí (`Win+L`) se zobrazí zamykací obrazovka s hodinami, stavem sítě, rychlými informacemi a dynamickým pozadím `Windows Spotlight`; stiskem klávesy či kliknutím přejdeme na přihlášení uživatele.",
        "Moderní možnosti ověření identity: systém podporuje přihlášení pomocí `Windows Hello` (rozpoznání obličeje přes IR kameru, otisk prstu s ochranou `Enhanced Sign-in Security`, hardwarový klíč `FIDO2` nebo `Passkey`), rychlý místní `PIN` vázaný na čip `TPM 2.0`, klasické heslo i funkci `Dynamické zamknutí` po vzdálení spárovaného telefonu přes `Bluetooth`.",
        "Účet Microsoft vs. místní účet: instalace edice `Home` (a standardně při průvodci `OOBE` i `Pro`) vyžaduje internet a `účet Microsoft`, který synchronizuje nastavení, cloud `OneDrive`, nákupy v `Microsoft Store` a šifrovací klíč `BitLocker`; místní účet je vázaný pouze na jeden počítač bez cloudové synchronizace.",
        "Hlavní stavební kameny rozhraní: pracovní prostředí tvoří `plocha` s ikonami, `hlavní panel` při spodním okraji, `nabídka Start`, `Průzkumník souborů`, panely `Rychlá nastavení` a `Centrum oznámení`.",
        "Nabídka pro zkušené uživatele: stiskem `Win+X` nebo pravým kliknutím na logo `Start` se otevře textové menu s přímým přístupem ke `Správci zařízení`, `Správě disků`, `Správě počítače`, `Správci úloh`, `Terminálu`, `Nastavení` a možnostem vypnutí.",
        "Přístupnost a přepínání relací: přímo z přihlašovací obrazovky lze změnit rozložení klávesnice, připojit se k `Wi-Fi`, zapnout nástroje usnadnění přístupu (`Předčítač`, `Lupa`, `Klávesnice na obrazovce`) nebo rychle přepnout uživatele bez ukončení spuštěných programů."
      ],
      priklady: [
        "Rychlé zabezpečení stanice: před odchodem od počítače vždy zamkneme relaci zkratkou `Win+L`; pokud chceme přenechat PC kolegovi bez zavření svých oken, zvolíme `Přepnout uživatele`.",
        "Otevření správy přes Win+X: kombinace `Win+X` a následně klávesy `M` spustí `Správce zařízení`, písmeno `K` `Správu disků`, `G` `Správu počítače` a `T` `Správce úloh`.",
        "Přepnutí klávesnice při přihlášení: zkratkou `Win+Mezerník` nebo `Alt+Shift` snadno přepneme mezi českou `QWERTZ` a anglickou `QWERTY` klávesnicí, což brání překlepům v heslech."
      ]
    },
    {
      nadpis: "Plocha a práce s okny",
      minuty: 2,
      body: [
        "Úloha plochy a systémové ikony: `Plocha` (`C:\\Users\\<jméno>\\Desktop` doplněná sdílenou složkou `C:\\Users\\Public\\Desktop`) slouží pro spouštění programů a odkládání dokumentů; po instalaci obsahuje pouze `Koš`, přičemž ikony `Tento počítač`, `Uživatelské soubory`, `Síť` a `Ovládací panely` zapneme v `Nastavení → Přizpůsobení → Motivy → Nastavení ikon plochy`.",
        "Práce se zástupci a Košem: zástupce (`.lnk`) je pouze malý odkazový soubor ukazující na program či složku – jeho smazáním cílová data nezmizí; smazané soubory putují do `Koše` k případnému obnovení, kdežto `Shift+Delete` je odstraní okamžitě bez přesunu do Koše.",
        "Přizpůsobení vzhledu a více monitorů: pravý klik na prázdnou plochu → `Přizpůsobit` mění tapetu, motiv (`.theme`), tmavý či světlý režim a barvu motivu; volba `Nastavení zobrazení` řídí rozlišení, obnovovací frekvenci (`Hz`), měřítko (`100 %`, `125 %`), `Noční osvětlení` a režim projekce `Win+P` (`Duplikovat`, `Rozšířit`, `Jen druhá obrazovka`), přičemž Windows si pamatuje pozice oken po odpojení monitoru.",
        "Rozvržení oken Snap Layouts a Snap Groups: najetím kurzoru na tlačítko maximalizace okna nebo stiskem `Win+Z` se zobrazí mřížky pro rozdělení obrazovky na poloviny, třetiny či čtvrtiny s funkcí `Snap Assist` pro výběr dalšího okna; seskupená okna tvoří na hlavním panelu společnou `skupinu přichycení` (`Snap Group`), kterou lze obnovit jedním kliknutím.",
        "Přichycení oken dotykem a myší: přetažením okna k hornímu okraji displeje se vysune lišta rozvržení `Snap Bar`, přičemž zatřesením titulkovým pruhem okna (`Aero Shake`, volitelné v `Nastavení → Systém → Multitasking`) lze minimalizovat ostatní okna.",
        "Virtuální plochy pro oddělení agend: zobrazení úloh (`Win+Tab`) umožňuje vytvářet samostatné pracovní plochy (např. jedna pro školní projekt a druhá pro komunikaci) včetně rozdílných tapet; zkratka `Win+Ctrl+D` vytvoří novou plochu, `Win+Ctrl+←/→` mezi nimi přepíná a `Win+Ctrl+F4` plochu zavře.",
        "Klávesová správa oken a schránky: `Alt+Tab` přepíná otevřené aplikace, `Win+D` jedním stiskem minimalizuje i obnoví všechna okna na plochu, `Win+Home` minimalizuje vše kromě aktivního okna, `Win+.` otevírá panel emoji a speciálních symbolů a `Win+V` otevře historii schránky včetně připínání textů a vkládání prostého textu."
      ],
      priklady: [
        "Rozdělení obrazovky při psaní poznámek: okno prohlížeče přichytíme vlevo (`Win+←`) a okno textového editoru vpravo, případně zvolíme třísloupcovou mřížku přes `Win+Z` na širokoúhlém monitoru.",
        "Oddělení prezentace virtuální plochou: před připojením projektoru vytvoříme zkratkou `Win+Ctrl+D` čistou druhou plochu jen s prezentací a přes `Win+P` zvolíme režim `Rozšířit` nebo `Duplikovat`.",
        "Rozšířená schránka Win+V: po jednorázovém povolení v `Nastavení → Systém → Schránka` uchovává posledních 25 zkopírovaných textů a snímků obrazovky i po zkopírování další položky; `Ctrl+Shift+V` vloží obsah bez formátování.",
        "Práce se skupinou přichycených oken: pokud jsme si rozdělili `Word` a `Edge` do `Snap Group`, po přepnutí k jiné hře či prezentaci stačí najet myší na ikonu na panelu a jedním kliknutím obnovit celou dvojici vedle sebe."
      ]
    },
    {
      nadpis: "Nabídka Start",
      minuty: 2,
      body: [
        "Pozice a vyvolání nabídky Start: ve Windows 11 je tlačítko `Start` standardně vycentrované uprostřed hlavního panelu; v `Nastavení → Přizpůsobení → Hlavní panel → Chování hlavního panelu` lze zarovnání vrátit doleva; otevírá se klávesou `Win` nebo `Ctrl+Esc`.",
        "Struktura nabídky Start: v horní části je vyhledávací lišta, pod ní oddíl `Připnuté` s mřížkou ikon (nahradily živé dlaždice z Windows 10 a lze je seskupovat do složek), tlačítko `Všechny aplikace` s abecedním rejstříkem a oddíl `Doporučené` s nedávno upravenými soubory a novými instalacemi.",
        "Uživatelský profil a napájení: ve spodní liště vlevo je avatar přihlášeného uživatele (rychlé zamknutí, odhlášení, správa účtu) a vpravo tlačítko napájení nabízející `Režim spánku`, `Vypnout`, `Restartovat`, případně `Režim hibernace`.",
        "Přizpůsobení a správa ikon: pravý klik na libovolnou ikonu nabídne `Připnout na Start`, `Připnout na hlavní panel`, `Spustit jako správce`, `Otevřít umístění souboru` nebo `Odinstalovat`; v `Nastavení → Přizpůsobení → Start` lze zvolit rozvržení (`Více připnutých`, `Výchozí`, `Další doporučení`) a přidat zástupce složek (`Dokumenty`, `Stažené soubory`, `Nastavení`) vedle vypínače.",
        "Systémové vyhledávání a filtry: stisknutím `Win` a napsáním dotazu systém prohledává lokální aplikace, dokumenty, ovládací prvky i web (vyhledávání lze zúžit předponou `aplikace:`, `dokumenty:` či `nastavení:`); rozsah indexování souborů se nastavuje v `Nastavení → Soukromí a zabezpečení → Hledání ve Windows` (`Klasický` vs. `Rozšířený`).",
        "Historie hledání a ochrana soukromí: v `Nastavení → Soukromí a zabezpečení → Oprávnění k vyhledávání` může uživatel vypnout ukládání lokální historie hledání, zobrazování zajímavostí ve vyhledávání nebo prohledávání obsahu účtu Microsoft.",
        "Spouštění příkazů přes dialog Spustit: zkratka `Win+R` otevírá přímý spouštěč pro spustitelné soubory, konzole `.msc`, moduly Ovládacích panelů `.cpl`, virtuální složky (`shell:appsfolder`) i přímé odkazy `ms-settings:`."
      ],
      priklady: [
        "Tvorba složek v nabídce Start: přetažením jedné připnuté ikony na druhou vznikne v oddílu `Připnuté` pojmenovatelná složka, například „Kancelář“ nebo „Vývojové nástroje“.",
        "Rychlé příkazy do dialogu Win+R: `appwiz.cpl` otevře klasický seznam programů, `ncpa.cpl` síťová připojení, `dxdiag` diagnostiku grafiky a zvuku, `services.msc` služby a `ms-settings:windowsupdate` rovnou aktualizace.",
        "Přepnutí Startu do klasické pozice: `Nastavení → Přizpůsobení → Hlavní panel → Chování hlavního panelu → Zarovnání hlavního panelu → Vlevo`."
      ]
    },
    {
      nadpis: "Hlavní panel a oznamovací oblast",
      minuty: 2.5,
      body: [
        "Rozvržení prvků na hlavním panelu: spodní lišta sdružuje tlačítko `Start`, vyhledávání, `Zobrazení úloh` (`Task View`), panel `Widgety` (`Win+W`) vlevo, připnuté i právě spuštěné aplikace uprostřed a `oznamovací oblast` s hodinami vpravo; novější sestavení `26H2` rozšiřují volby velikosti i přesouvání panelu.",
        "Práce s běžícími okny a přetečením: aktivní či minimalizovaná aplikace má pod ikonou barevný indikátor (včetně odznaků s počtem nepřečtených zpráv či indikátoru průběhu stahování); najetí myší ukáže živé miniatury oken s křížkem pro zavření, klik středním tlačítkem nebo `Shift+klik` otevře další nezávislou instanci a při nedostatku místa vznikne nabídka přetečení.",
        "Skokové seznamy (Jump Lists): pravým kliknutím na ikonu aplikace na hlavním panelu se otevře seznam naposledy otevíraných dokumentů, častých akcí (např. nové anonymní okno prohlížeče), možnost připnutí a příkaz pro zavření všech oken.",
        "Oznamovací oblast a Rychlá nastavení: pravý okraj panelu obsahuje šipku se skrytými ikonami aplikací na pozadí, přepínač jazyka klávesnice, ikony sítě, hlasitosti a baterie; kliknutí na sdruženou ikonu sítě/zvuku nebo zkratka `Win+A` otevře `Rychlá nastavení` pro `Wi-Fi`, `Bluetooth`, jas, zvuk, `Úsporu energie`, `Režim v letadle` a `Sdílení nablízko` (přes ikonku tužky lze dlaždice upravit).",
        "Centrum oznámení a kalendář: kliknutí na datum a čas či stisk `Win+N` zobrazí měsíční kalendář s minutkou režimu `Soustředění` a chronologický přehled doručených oznámení od aplikací i systému.",
        "Panel Widgety a sdílení na dálku: levá ikona počasí nebo zkratka `Win+W` otevírá karty `Widgetů` (kalendář, poznámky, burza, zprávy), zatímco funkce `Sdílení nablízko` (`Near Share`) v Rychlých nastaveních přenáší soubory přes `Bluetooth` a `Wi-Fi` mezi blízkými PC.",
        "Konfigurace a klávesové zkratky panelu: přes pravý klik na prázdné místo → `Nastavení hlavního panelu` vypneme nepotřebné položky (`Widgety`, `Hledání`), zapneme automatické skrývání, nastavíme sdružování tlačítek (`Vždy` / `Když je plný` / `Nikdy`) a vybereme ikony viditelné trvale v rohu; zkratky `Win+1` až `Win+9` spouštějí prvních devět připnutých aplikací zleva."
      ],
      priklady: [
        "Spouštění aplikací číselnou zkratkou: `Win+1` aktivuje první aplikaci na hlavním panelu, `Shift+Win+1` otevře její nové okno a `Ctrl+Shift+Win+1` ji spustí s právy správce.",
        "Rychlé nastavení bez hledání v menu: kombinace `Win+A` během vteřiny zpřístupní přepnutí výstupního zvukového zařízení (sluchátka vs. reproduktory) a jasu displeje.",
        "Pohyb po hlavním panelu klávesnicí: `Win+T` přesouvá výběr mezi ikonami aplikací, `Win+B` zaměří skryté ikony v oznamovací oblasti a `Win+Alt+Enter` nad ikonou otevře nastavení panelu."
      ]
    },
    {
      nadpis: "Průzkumník souborů",
      minuty: 3,
      body: [
        "Moderní prostředí Průzkumníka: proces `explorer.exe` (`Win+E`) nabízí ve Windows 11 zjednodušenou horní příkazovou lištu (tlačítka `Nový`, `Vyjmout`, `Kopírovat`, `Vložit`, `Přejmenovat`, `Sdílet`, `Odstranit`, `Seřadit`, `Zobrazit`) a od verze `22H2` také práci s `kartami` (záložkami) v jednom okně.",
        "Navigační podokno a speciální zobrazení: levý panel zpřístupňuje pohled `Domů` (rychlý přístup, oblíbené položky a nedávné soubory), `Galerii` (chronologická časová osa fotografií od `23H2`), cloudový `OneDrive`, `Tento počítač` s diskovými jednotkami a `Síť` pro přístup ke sdíleným složkám protokolem `SMB`.",
        "Adresní řádek, vyhledávání a náhled: horní adresní řádek zobrazuje klikací drobečkovou cestu i přímý vstup pro zápis cesty či spuštění `cmd`/`powershell`; vyhledávací pole podporuje filtry podle typu, velikosti a data, zatímco vpravo lze otevřít podokno `Náhled` (`Alt+P`) nebo `Podrobnosti` (`Alt+Shift+P`).",
        "Adresářová struktura a přípony souborů: na systémovém oddílu `C:` jsou klíčové složky `C:\\Windows`, `C:\\Program Files`, `C:\\Program Files (x86)`, skrytá `C:\\ProgramData` a uživatelské profily `C:\\Users`; v menu `Zobrazit → Zobrazit → Přípony názvů souborů` je zásadní zapnout zobrazování přípon proti podstrčeným souborům typu `dokument.pdf.exe`.",
        "Operace se soubory, atributy a klávesnice: přetažení myší na témže disku soubor přesouvá, mezi různými disky kopíruje (držením `Ctrl` vynutíme kopii, `Shift` přesun); klávesa `F2` přejmenuje položku, `Ctrl+Shift+N` založí novou složku, `Ctrl+Shift+C` zkopíruje cestu vybraného souboru a `Alt+Enter` otevře vlastnosti s atributy (`Jen pro čtení`, `Skrytý`).",
        "Kontextové menu, archivy a obrazy disků: Windows 11 používá zkrácenou kontextovou nabídku s volbou `Zobrazit další možnosti` (`Shift+F10`); od verzí `23H2` a `24H2` Průzkumník nativně rozbaluje i vytváří nezašifrované archivy `ZIP`, `7z`, `RAR` a `TAR`, a poklepáním na obraz `.iso` jej připojí jako virtuální mechaniku.",
        "Sdílení, síťové jednotky a cloud: ve vlastnostech složky nastavíme na kartě `Sdílení` přístup v lokální síti (včetně připojení síťové jednotky přes `\\\\server\\sdileni`) a na kartě `Zabezpečení` podrobná práva `NTFS`; složky `Plocha`, `Dokumenty` a `Obrázky` lze přímo synchronizovat do `OneDrive` včetně funkce `Soubory na vyžádání`.",
        "Připojení obrazů a přepínání pohledů: v Průzkumníku lze zkratkami `Ctrl+Shift+1` až `8` přepínat velikost ikon a podrobností, zatímco dvakrát kliknutý instalační obraz `.iso` či virtuální disk `.vhdx` se ihned připojí jako samostatná písmenná jednotka bez externího softwaru."
      ],
      priklady: [
        "Práce s kartami a navigací v Průzkumníku: `Ctrl+T` otevře novou záložku, `Ctrl+W` ji zavře, `Ctrl+Tab` mezi kartami přepíná, `Alt+←` vrací zpět v historii a `Alt+↑` skočí do nadřazené složky.",
        "Rychlý skok do systémových složek a kopie cesty: zadáním `%AppData%` nebo `%Temp%` do adresního řádku se ihned otevřou aplikační či dočasné složky uživatele; výběr souboru a `Ctrl+Shift+C` zkopíruje jeho celou cestu do schránky.",
        "Terminál a filtrování přímo v okně: napsáním `cmd` nebo `wt` do adresního řádku (`Alt+D`) spustíme terminál přímo v dané složce; vyhledávací dotaz `druh:=dokument velikost:>5MB` okamžitě vyfiltruje velké dokumenty.",
        "Klasické kontextové menu jedním stiskem: výběr souboru a stisk `Shift+F10` (nebo `Shift+pravý klik`) okamžitě vyvolá kompletní kontextovou nabídku bez mezikroku."
      ]
    },
    {
      nadpis: "Aplikace a jejich správa",
      minuty: 2.5,
      body: [
        "Způsoby a formáty instalace: programy instalujeme bezpečně z `Microsoft Store` (balíčky `.msix`/`.appx` v izolovaném sandboxu s čistou odinstalací a automatickými aktualizacemi), klasickými instalátory `.exe` a `.msi` (databázový Windows Installer podporující tichou instalaci `msiexec`), jako přenosné `portable` programy nebo příkazem `winget`.",
        "Správce balíčků winget: oficiální nástroj příkazového řádku (`Windows Package Manager`) umí vyhledávat, instalovat, odinstalovávat, exportovat seznam programů do JSON pro přenos na nový počítač a hromadně aktualizovat desítky aplikací najednou bez klikání na klamavé reklamy.",
        "Odinstalace, oprava a reset aplikací: aplikace odebíráme v `Nastavení → Aplikace → Nainstalované aplikace`, pravým klikem ve Startu nebo přes klasické `appwiz.cpl`; u moderních aplikací lze v `Upřesnit možnosti` provést rychlou `Opravu` nebo `Obnovení`, kdežto klasické `.exe` mohou zanechat data v `%AppData%` a `%LocalAppData%`.",
        "Výchozí aplikace a oprávnění soukromí: v `Nastavení → Aplikace → Výchozí aplikace` přiřazujeme konkrétní programy ke konkrétním příponám (`.pdf`, `.mp4`) a protokolům (`HTTP`, `MAILTO`); v `Nastavení → Soukromí a zabezpečení` omezujeme aplikacím přístup ke kameře, mikrofonu či poloze.",
        "Správa aplikací po spuštění: v `Nastavení → Aplikace → Po spuštění` nebo ve `Správci úloh` na stejnojmenné kartě můžeme zakázat automatické spouštění programů při startu Windows a zkontrolovat jejich dopad na rychlost přihlášení.",
        "Správce úloh pro dohled nad procesy: zkratka `Ctrl+Shift+Esc` otevírá `Správce úloh`, kde na kartě `Procesy` vidíme aktuální spotřebu `CPU`, `RAM`, disku, sítě i `GPU` a tlačítkem `Ukončit úlohu` zastavíme zamrzlý program; další karty ukazují `Výkon`, `Historii aplikací`, `Uživatele`, `Podrobnosti` (s `PID` a prioritou) a `Služby`.",
        "Volitelné funkce, Sandbox a PowerToys: dialog `optionalfeatures` umožňuje zapnout `Subsystém Windows pro Linux (WSL)`, `Hyper-V` či izolovaný `Windows Sandbox` pro bezpečné testování podezřelých souborů; starší software lze spustit přes `Vlastnosti → Kompatibilita`, pokročilí uživatelé často instalují sadu `Microsoft PowerToys` (např. `FancyZones`, `PowerToys Run`) a levná zařízení v `režimu S` povolují jen aplikace ze Store."
      ],
      priklady: [
        "Správa softwaru přes winget: `winget search vlc` vyhledá balíček, `winget install VideoLAN.VLC` jej tiše nainstaluje, `winget export -o balicky.json` uloží seznam aplikací pro nový PC a `winget upgrade --all` aktualizuje všechny podporované programy.",
        "Ukončení zaseklého programu z příkazového řádku: vedle tlačítka ve `Správci úloh` (`Ctrl+Shift+Esc`) lze proces násilně zastavit příkazem `taskkill /IM notepad.exe /F` nebo podle čísla procesu `taskkill /PID 4512 /F`.",
        "Otevření složky po spuštění a volitelných funkcí: příkaz `shell:startup` zadaný do `Win+R` otevře složku pro automatické spouštění programů; příkaz `optionalfeatures` otevře zapnutí `Windows Sandbox` nebo `WSL`.",
        "Zabezpečení při instalaci z internetu: před spuštěním neznámého `.exe` z webu provede kontrolu reputace filtr `SmartScreen` a systémové změny pohlídá výzva `UAC`."
      ]
    },
    {
      nadpis: "Závěr",
      minuty: 0.5,
      body: [
        "Jednotná stavba prostředí Windows 11: přihlašovací obrazovka s `Windows Hello`, plocha s okny, nabídka Start, hlavní panel a kartový `Průzkumník` tvoří ergonomický celek pro každodenní práci.",
        "Zrychlení práce přes zkratky a okna: kombinace `Win+E`, `Win+I`, `Win+X`, `Win+V`, mřížky `Snap Layouts` a virtuální plochy dramaticky zvyšují přehlednost při práci s více dokumenty.",
        "Čitelnost a bezpečnost v Průzkumníku: zapnutí přípon souborů a vědomá práce s oprávněními i košem předcházejí ztrátě dat a nechtěnému spuštění maskovaného škodlivého kódu.",
        "Moderní správa aplikací: využívání `Microsoft Store`, formátu `.msix` a správce `winget` zajišťuje legální, čistou a průběžně aktualizovanou softwarovou výbavu počítače.",
        "Udržování svižného chodu: pravidelná kontrola programů spouštěných po startu a diagnostika zátěže ve `Správci úloh` jsou základem spolehlivého fungování stanice."
      ],
      priklady: []
    }
  ],
  doplnujici: [
    "Jak vrátíte nabídku Start na levou stranu obrazovky, jaké sekce Start ve Windows 11 obsahuje a jak v něm vytvoříte složku ikon?",
    "Jakými způsoby zjistíte, která aplikace vytěžuje procesor či paměť, a jak bezpečně ukončíte zamrzlý program?",
    "Jaký je rozdíl mezi zástupcem (.lnk), přesunem souboru v rámci disku, kopií mezi disky a smazáním klávesou Delete oproti Shift+Delete?",
    "Proč je důležité zapnout v Průzkumníku zobrazování přípon názvů souborů a jaké novinky přinesl Průzkumník ve Windows 11 22H2–24H2?",
    "Jak nainstalujete, aktualizujete a odinstalujete aplikaci přes správce balíčků winget a v čem se liší instalace ze Store (.msix) od klasického .exe instalátoru?",
    "K čemu slouží virtuální plochy, Snap Layouts a historie schránky Win+V a jakými klávesovými zkratkami se ovládají?"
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
        "Tematický záběr otázky: zaměříme se na to, jak Windows 11 předává zprávy uživateli (`Oznámení`), jak chrání systém před neoprávněnými změnami (`UAC`, účty a skupiny) a jak systematicky odstraňovat příčiny pomalého počítače.",
        "Propojení moderního a pokročilého ovládání: většinu nastavení obslouží aplikace `Nastavení` (`Win+I`), ale pro hlubší konfiguraci oprávnění a výkonu využívá technik nástroje `MMC`, `Správce úloh`, `Terminál` a `PowerShell`.",
        "Princip nejmenších oprávnění v praxi: správné oddělení běžné práce pod standardním účtem od administrátorských zásahů potvrzovaných přes `UAC` brání nechtěnému poškození systému i šíření škodlivého kódu.",
        "Struktura pěti hlavních částí: nejprve projdu `oznámení` a režim `Soustředění`, poté princip `UAC`, následně `uživatelské účty`, `skupiny a oprávnění NTFS` a nakonec diagnostiku a `zvyšování výkonu počítače`.",
        "Praktická využitelnost: jde o úkony, které správce IT i pokročilý uživatel řeší nejčastěji při zakládání pracovních stanic, sdílení počítače a odstraňování zpomalení systému."
      ],
      priklady: []
    },
    {
      nadpis: "Oznámení a režim Soustředění",
      minuty: 2,
      body: [
        "Princip systémových oznámení: jde o krátká vyskakovací upozornění (`toast` notifikace) o nových zprávách, stavech `Windows Update`, hrozbách ze `Zabezpečení Windows` či připomínkách kalendáře, která se zobrazují v pravém dolním rohu obrazovky a ukládají do `Centra oznámení`, kde lze oznámení po skupinách či jednotlivě smazat.",
        "Otevírání centra a interaktivní akce: kliknutím na hodiny vpravo dole či zkratkou `Win+N` otevřeme `Centrum oznámení` s kalendářem, kde aplikace podporují rychlé odpovědi nebo tlačítka přímo v kartě oznámení; zkratka `Win+A` naproti tomu spouští oddělený panel `Rychlá nastavení` pro `Wi-Fi`, `Bluetooth`, jas a hlasitost.",
        "Podrobné nastavení v systému: v `Nastavení → Systém → Oznámení` lze oznámení globálně vypnout, skrýt jejich obsah na zamykací obrazovce (prevence úniku jednorázových ověřovacích kódů) a u každé aplikace zvlášť určit zobrazení banneru, zvuk, skupinování a prioritu (`Horní`, `Vysoká`, `Normální`).",
        "Režim Nerušit a relace Soustředění: přepínač `Nerušit` potlačí rušivé vyskakovací bubliny (tiše je shromáždí v centru oznámení) a propustí jen vybraná `prioritní oznámení`; lze zapnout automatická pravidla při sdílení obrazovky, duplikaci projektoru či hraní her, zatímco režim `Soustředění` (`Nastavení → Systém → Soustředění` nebo aplikace `Hodiny`) spustí časovač práce s přestávkami a napojením na `Microsoft To Do`.",
        "Řízení odznaků a spouštění na pozadí: v `Nastavení → Přizpůsobení → Hlavní panel → Chování hlavního panelu` lze skrýt červené odznaky s počtem nepřečtených zpráv a blikání ikon na liště, aby aplikace neodváděly pozornost.",
        "Potlačení systémových tipů: v podnabídce `Další nastavení` lze vypnout návrhy na dokončení konfigurace zařízení a tipy při používání Windows, které mohou při soustředěné práci působit rušivě.",
        "Ochrana před falešnými webovými notifikacemi: podvodné stránky zneužívají oprávnění prohlížeče k zasílání `push` zpráv imitujících varování antiviru nebo systémovou chybu; povolení spravujeme a mažeme přímo v prohlížeči (`Edge → Nastavení → Soubory cookie a oprávnění webu → Oznámení`)."
      ],
      priklady: [
        "Rychlé ztišení před prezentací: stiskneme `Win+N` a klikneme na ikonu zvonku (`Nerušit`), nebo zapneme pravidlo `Při duplikování obrazovky` v `Nastavení → Systém → Oznámení → Automaticky zapnout funkci Nerušit`.",
        "Propouštění důležitých zpráv: v `Nastavení → Systém → Oznámení → Nastavit oznámení priority` přidáme volání či budík, aby nás systém upozornil i při aktivním režimu `Nerušit`.",
        "Odstranění reklamního spamu z prohlížeče: v prohlížeči Edge zadáme do adresního řádku `edge://settings/content/notifications` a v sekci `Povolit` odebereme neznámé weby; v aplikaci `Hodiny` pak zapneme 25minutovou `Relaci soustředění`.",
        "Skrytí citlivých náhledů na zamknutém PC: v `Nastavení → Systém → Oznámení` zrušíme zaškrtnutí `Zobrazovat oznámení na zamykací obrazovce`, aby nikdo nepřečetl příchozí SMS či e-maily bez odemčení."
      ]
    },
    {
      nadpis: "Řízení uživatelských účtů (UAC)",
      minuty: 3,
      body: [
        "Účel a vznik UAC: funkce `User Account Control` (od `Windows Vista`) brání tiché změně chráněných částí systému (`C:\\Windows`, `C:\\Program Files`, větev registru `HKLM`, síťové adaptéry a ovladače) bez vědomého souhlasu uživatele.",
        "Mechanismus filtrovaného přístupového tokenu: i účet člena skupiny `Administrators` dostává po přihlášení dva tokeny – při běžné práci používá omezený token s úrovní integrity `Medium`, a teprve po schválení dialogu `UAC` předá systém danému procesu plný token úrovně `High` (`Admin Approval Mode`).",
        "Izolace procesů UIPI a zabezpečená plocha: okno výzvy `UAC` se vykresluje na ztmavené izolované ploše (`Secure Desktop`), do níž nemohou běžné programy posílat vstupy; mechanismus `UIPI` navíc brání programům s nižší integritou (`Low`/`Medium`) zasílat zprávy do oken spuštěných se zvýšenými právy (`High`).",
        "Barvy záhlaví a čtyři úrovně UAC: modrý pruh označuje důvěryhodnou aplikaci podepsanou Microsoftem či ověřeným vydavatelem, žlutý/oranžový neznámý nebo nepodepsaný program; posuvník v `UserAccountControlSettings.exe` má 4 stupně od `Vždy upozornit` přes výchozí `Upozornit, jen když se aplikace pokouší provést změny` (se ztmavením), stupeň bez ztmavení až po nebezpečné vypnutí `Nikdy neupozorňovat`.",
        "Virtualizace a Ochrana správce: pro starší aplikace zapisující chybně do `Program Files` či `HKLM` používá UAC virtualizaci do `VirtualStore`; od `Windows 11 26H2` lze navíc zapnout volitelnou `Ochranu správce` (`Administrator Protection`), která drží účet bez stálých práv a uděluje zvýšený token pouze dočasně po ověření přes `Windows Hello` v odděleném profilu.",
        "Spouštění jako správce a příkaz sudo: programy vyžadující zvýšení nesou ikonu štítu a spouštějí se přes `Spustit jako správce` (ve Startu `Ctrl+Shift+Enter`); od verze `24H2` nabízí Windows v `Nastavení → Systém → Pro vývojáře` příkaz `sudo` (s režimy `Inline`, `Nové okno`, `Vstup zavřen`) pro jednorázové povýšení příkazu v terminálu.",
        "Hranice ochrany UAC: `UAC` nenahrazuje antivirus a nesmí se vnímat jako neprostupná bezpečnostní hranice v rámci téhož účtu – chrání integritu celého systému, ale dokumenty a hesla v domovské složce uživatele čtou i běžné procesy bez výzvy."
      ],
      priklady: [
        "Kdy UAC zasáhne a kdy ne: zápis do `C:\\Program Files` nebo změna služby v `services.msc` vyvolá okno `UAC`, zatímco spuštění přenosné aplikace ze složky `Stažené soubory` nebo zápis do `C:\\Users\\<jméno>\\AppData` proběhne s běžným tokenem bez dotazu.",
        "Rozdíl reakce správce a běžného uživatele: správce v okně `UAC` pouze potvrdí tlačítko `Ano`, kdežto standardní uživatel musí vybrat administrátorský účet a zadat jeho heslo (nebo PIN/biometrii).",
        "Otevření nastavení a terminálu s právy správce: `Win+R` → `UserAccountControlSettings` upraví úroveň UAC; napsání `wt` do Startu a stisk `Ctrl+Shift+Enter` spustí `Windows Terminal` se zvýšenými právy.",
        "Použití příkazu sudo ve Windows 11: po zapnutí v `Nastavení → Systém → Pro vývojáře` lze v běžném terminálu spustit například `sudo netstat -ab` bez otevírání nového okna správce."
      ]
    },
    {
      nadpis: "Uživatelské účty",
      minuty: 2.5,
      body: [
        "Podstata účtu a profil uživatele: účet představuje identitu se jménem, přihlašovacími údaji a jedinečným identifikátorem `SID` (`Security Identifier`); každý účet vlastní oddělený profil v `C:\\Users\\<jméno>` (složky `Dokumenty`, `Stažené soubory`, skrytá `AppData\\Roaming` a `AppData\\Local`, registr uživatele v `NTUSER.DAT` a větev `HKCU`).",
        "Místní účet vs. účet Microsoft: `místní účet` existuje výhradně v lokální databázi `SAM` daného PC bez nutnosti internetu; `účet Microsoft` je cloudový účet synchronizující předvolby, úložiště `OneDrive`, licence `Microsoft Store` a klíče `BitLocker` (v podnicích se pak uplatňují doménové účty `Active Directory` a `Microsoft Entra ID`); mezi typy lze přepínat v `Nastavení → Účty → Vaše informace`.",
        "Standardní uživatel vs. správce: `Standardní uživatel` spouští aplikace a mění své soubory, nemůže ale instalovat systémové programy ani číst data jiných účtů; `Správce` (`Administrator`) ovládá celý počítač – pro bezpečnou denní práci se doporučuje používat standardní účet a správce jen pro údržbu.",
        "Vestavěné technické účty: systém obsahuje výchozí zakázaný účet `Administrator`, účet pro hosty `Guest` a speciální systémové účty `DefaultAccount` či `WDAGUtilityAccount`; při smazání běžného účtu dává systém na výběr, zda profilové soubory zachovat, nebo smazat, a při poškození profilu naběhne dočasný profil.",
        "Grafická a příkazová správa účtů: v `Nastavení → Účty → Další uživatelé` účty přidáváme, měníme jejich typ nebo je odebíráme; pokročilé nastavení vyžadování hesla zajišťuje dialog `netplwiz`, uložená hesla k sítím a webům spravuje `Správce pověření` (`control keymgr.dll`), zatímco v terminálu pracujeme s `net user` a PowerShellem (`New-LocalUser`, `Get-LocalUser`).",
        "Správa přihlášení a vícefaktorová bezpečnost: v `Nastavení → Účty → Možnosti přihlášení` lze nastavit `Windows Hello` (obličej, otisk prstu, PIN vázaný na hardware a chráněný čipem `TPM` proti hádání – na rozdíl od hesla účtu Microsoft nefunguje po síti), heslo i bezpečnostní klíč `FIDO2`; volba `Pro vyšší zabezpečení povolit přihlášení přes Windows Hello jen pro účty Microsoft` zcela skryje zadávání hesla.",
        "Přístupové klíče Passkey a Správce pověření: Windows 11 nativně podporuje bezheslové přihlašování `Passkey` uložené přímo v modulu `TPM` (nebo ve spárovaném telefonu a kompatibilních správcích hesel), zatímco klasická hesla pro síťové disky a aplikace spravuje `Správce pověření`.",
        "Chování relací při zamknutí a přepnutí: při zamknutí (`Win+L`) nebo rychlém přepnutí uživatele zůstávají programy na pozadí spuštěné v paměti, teprve `Odhlášení` uzavře všechny procesy daného uživatele."
      ],
      priklady: [
        "Správa účtů v příkazovém řádku (jako správce): `net user novak SilneHeslo26! /add` založí místní účet, `net user novak /active:no` účet dočasně zablokuje a `net user novak /delete` jej smaže.",
        "Práce v PowerShellu a zjištění identity: příkaz `Get-LocalUser` vypíše účty a jejich stav (`Enabled`), `New-LocalUser -Name \"host\" -NoPassword` založí účet a `whoami /user` zobrazí přesný `SID` právě přihlášeného uživatele.",
        "Konfigurace přihlašování a pověření: zadání příkazu `netplwiz` přes `Win+R` otevře dialog `Uživatelské účty`, zatímco `control keymgr.dll` zobrazí `Správce pověření` pro úpravu uložených síťových hesel.",
        "Ochrana při práci s cizím účtem: přepnutím přes `Win+L → Přepnout uživatele` na nový účet získáme čisté prostředí s oddělenými právy a vlastní větví `HKCU` bez zásahu do otevřené práce prvního uživatele."
      ]
    },
    {
      nadpis: "Skupiny a oprávnění",
      minuty: 2.5,
      body: [
        "Význam skupin a dědičnosti práv: skupina sdružuje uživatelské účty se stejnými potřebami; oprávnění ke složkám či systémovým úkonům přidělujeme skupinám, nikoliv jednotlivcům, takže uživatel získá i ztratí práva pouhým zařazením do skupiny podle principu nejmenších oprávnění.",
        "Klíčové vestavěné místní skupiny: `Administrators` (plná práva ke stanici), `Users` (běžní uživatelé se zápisem jen do vlastního profilu), `Guests` (minimální práva), `Remote Desktop Users` (připojení přes vzdálenou plochu), `Backup Operators` (zálohování a obnova souborů), `Network Configuration Operators` (správa sítě) a systémové identity jako `SYSTEM`, `Authenticated Users` či `Everyone`.",
        "Rozdíly nástrojů podle edice Windows 11: v edicích `Pro`, `Enterprise` a `Education` je k dispozici grafická konzole `Místní uživatelé a skupiny` (`lusrmgr.msc`), která umožňuje nastavit „Heslo nikdy nevyprší“ či zablokování účtu; v edici `Home` tato konzole chybí a správu zajišťují `Nastavení`, příkaz `net localgroup` nebo PowerShell (`Add-LocalGroupMember`).",
        "Oprávnění souborového systému NTFS: ve vlastnostech souboru nebo složky na kartě `Zabezpečení` jsou definovány seznamy `ACL` obsahující oprávnění `Úplné řízení`, `Změnit`, `Číst a spouštět`, `Zobrazit obsah složky`, `Čtení` a `Zápis`; práva se dědí shora dolů (dědičnost lze přerušit a převést), vlastník objektu může práva převzít či upravit a explicitní `Odepřít` vždy přebije jakékoli `Povolit`.",
        "Ověřování efektivních práv a vlastnictví: v okně `Vlastnosti → Zabezpečení → Upřesnit` je karta `Efektivní přístup`, kde si správce může nasimulovat výsledné oprávnění konkrétního uživatele; při ztrátě přístupu k datům ze starého disku může správce převzít vlastnictví složky (`Změnit vlastníka`).",
        "Kombinace sdílení v síti a NTFS: pokud složku sdílíme po síti (`SMB`), výsledným oprávněním vzdáleného uživatele je vždy přísnější průnik oprávnění síťového sdílení a místních oprávnění `NTFS`.",
        "Rodinné a podnikové zásady zabezpečení: v domácnostech nahrazuje pokročilé politiky dětský účet ve skupině `Rodina`, kdežto ve firmách se účty i skupiny spravují centrálně přes doménu `Active Directory` a aplikují se pomocí `Zásad skupiny` (`GPO`, lokálně `gpedit.msc` a politika délky či uzamčení hesel v `secpol.msc` nebo příkazem `net accounts`)."
      ],
      priklady: [
        "Přidání uživatele do skupiny správců: příkaz `net localgroup Administrators novak /add` (nebo v PowerShellu `Add-LocalGroupMember -Group \"Administrators\" -Member \"novak\"`) povýší účet na správce; `net localgroup` vypíše všechny místní skupiny.",
        "Kontrola členství ve skupinách a integrity: příkaz `whoami /groups` ukáže všechny skupiny a úroveň integrity (`Medium` před UAC, `High` po zvýšení oprávnění), pod kterými aktuální okno běží.",
        "Praktické nastavení sdílené složky na PC: v `lusrmgr.msc` vytvoříme skupinu `Ucetnictvi`, přidáme do ní uživatele a na kartě `Zabezpečení` složky zakážeme dědičnost a nastavíme právo `Změnit` pouze pro tuto skupinu a `Administrators`.",
        "Kontrola politiky hesel: příkaz `net accounts` vypíše minimální délku hesla, maximální stáří hesla a práh uzamčení účtu po chybných pokusech."
      ]
    },
    {
      nadpis: "Zvýšení výkonu počítače",
      minuty: 3.5,
      body: [
        "Systematická diagnostika úzkého hrdla: před jakýmkoliv zásahem otevřeme `Správce úloh` (`Ctrl+Shift+Esc`) na kartách `Procesy` a `Výkon` a podrobné `Sledování prostředků` (`resmon.exe`), abychom odhalili, zda brzdou je `100%` vytížení disku, zaplněná `RAM` (metrika `Potvrzeno` a `Tvrdé výpadky stránek`), přetížený procesor `CPU` nebo vysoká síťová latence.",
        "Čištění startu, Úsporný režim a bloatware: na kartě `Aplikace při spuštění` zakážeme programy s `Vysokým` dopadem na start systému, odinstalujeme nepoužívané předinstalované aplikace (`bloatware`), omezíme doplňky prohlížeče a v `Správci úloh` můžeme žroutským procesům na pozadí zapnout `Úsporný režim` (`Efficiency Mode` se zeleným lístkem).",
        "Optimalizace prohlížeče a indexování: moderní webové prohlížeče spotřebovávají gigabajty `RAM`, proto zapínáme režim uspávání neaktivních karet (`Sleeping Tabs` v `Microsoft Edge`); u pomalejších disků omezíme zbytečné indexování velkých archivních složek v `Možnostech indexování`.",
        "Údržba disku, volného místa a TRIM: udržujeme alespoň `15–20 %` volné kapacity přes `Nastavení → Systém → Úložiště → Inteligentní úložiště` a nástroj `cleanmgr.exe` (spuštěný jako správce smaže i staré soubory aktualizací a složku `Windows.old`); v nástroji `dfrgui.exe` klasické `HDD` defragmentujeme, zatímco `SSD` pouze optimalizujeme příkazem `TRIM`.",
        "Napájení, Rychlé spuštění a grafika: v `Nastavení → Systém → Napájení a baterie` zvolíme na síťovém napájení režim `Nejlepší výkon` a aktivujeme `Herní režim`; v `sysdm.cpl → Upřesnit → Výkon` lze vypnout náročné animace a průhlednost, přičemž stránkovací soubor `pagefile.sys` a kompresi paměti necháváme spravovat systémem; při problémech se systémem volíme `Restartovat` místo `Vypnout`, protože `Rychlé spuštění` (`Fast Startup`) ukládá stav jádra do `hiberfil.sys`.",
        "Kontrola malwaru, ovladačů a oprava systému: provedeme úplnou kontrolu v `Zabezpečení Windows`, aktualizujeme `Windows Update` a ovladače grafiky či čipsetu, ověříme kondici úložiště (`S.M.A.R.T.`) a při podezření na poškozený systém použijeme příkazy `DISM` a `sfc /scannow` spolu s kontrolou disku `chkdsk`.",
        "Hardwarový upgrade a chlazení: největší skok výkonu přinese náhrada plotnového `HDD` za rychlé `NVMe SSD` (zkrácení startu z minut na desítky sekund) a rozšíření `RAM` alespoň na `16 GB` v dvoukanálovém zapojení; vyčištění chladičů od prachu a výměna teplovodivé pasty zabrání tepelnému zpomalování procesoru (`thermal throttling`).",
        "Hloubková diagnostika a krajní obnova: nástroj `powercfg` (`/energy`, `/batteryreport`, `/sleepstudy`) odhalí chyby spánku a nadměrnou spotřebu, `perfmon` zaznamená dlouhodobé grafy čítačů výkonu a při neřešitelném zpomalení pomůže funkce `Obnovit tovární nastavení počítače` (`Nastavení → Systém → Obnovení`) s cloudovým stažením a zachováním souborů.",
        "Sledování a komprese paměti v praxi: na kartě `Výkon → Paměť` ve Správci úloh systém průběžně komprimuje méně používané stránky místo pomalého zápisu na disk, přičemž služba `SysMain` přednačítá často spouštěné aplikace do volné `RAM`."
      ],
      priklady: [
        "Odhalení procesu zatěžujícího disk: v `resmon.exe` na kartě `Disk` rozklikneme oddíl `Procesy s aktivitou disku` a okamžitě vidíme přesnou cestu k souboru a rychlost zápisu v `B/s`.",
        "Oprava poškozených systémových souborů: v Terminálu spuštěném jako správce spustíme nejprve `DISM /Online /Cleanup-Image /RestoreHealth` a následně `sfc /scannow`, čímž ověříme a opravíme integritu Windows.",
        "Kontrola podpory TRIM, zdraví disku a energie: `fsutil behavior query DisableDeleteNotify` s výsledkem `0` potvrzuje zapnutý `TRIM`; v PowerShellu `Get-PhysicalDisk` ukáže stav zdraví disků (`Healthy`); `powercfg /energy` vygeneruje HTML zprávu s chybami správy napájení.",
        "Vyčištění zbytků po velkých aktualizacích: spuštěním `cleanmgr` a kliknutím na `Vyčistit systémové soubory` uvolníme často desítky gigabajtů ze složky `Windows.old` a mezipaměti aktualizací."
      ]
    },
    {
      nadpis: "Závěr",
      minuty: 1,
      body: [
        "Řízená komunikace oznámení: uživatel může cíleně filtrovat notifikace jednotlivých aplikací, využívat režim `Nerušit` i `Soustředění` a chránit se před podvodným spamem prohlížeče.",
        "Třívrstvá ochrana oprávnění: kombinace standardního uživatelského účtu, zabezpečené plochy `UAC` a přidělování práv `NTFS` přes skupiny minimalizuje škody způsobené chybou uživatele nebo malwarem.",
        "Rozumný postup při zpomalení PC: nezačínáme bezhlavým mazáním ani neověřenými „zrychlovači“, ale měřením ve `Správci úloh` a `resmon`, softwarovým úklidem a cíleným upgradem na `SSD` a dostatek `RAM`.",
        "Preventivní péče o hardware i software: pravidelné aktualizace, kontrola aplikací po startu a odstraňování prachu z chlazení prodlužují životnost i svižnost stanice.",
        "Přechod k dalším oblastem správy: znalost účtů a optimalizace plynule navazuje na bezpečnostní nástroje `Defender`, `BitLocker`, `Family Safety` a `Správu počítače` v následující otázce."
      ],
      priklady: []
    }
  ],
  doplnujici: [
    "Jak funguje mechanismus filtrovaného tokenu v UAC, co je zabezpečená plocha a proč se důrazně nedoporučuje UAC úplně vypnout?",
    "V čem se liší místní uživatelský účet od účtu Microsoft a proč by měl běžný uživatel pracovat pod standardním účtem místo správce?",
    "Popište postup vytvoření nového uživatele a jeho přidání do skupiny Administrators graficky v edici Pro i přes příkazy v edici Home.",
    "Jak se vyhodnocují NTFS oprávnění na kartě Zabezpečení (dědičnost, konflikt Povolit vs. Odepřít) a jak spolupůsobí s oprávněním síťového sdílení?",
    "Jaký je přesný diagnostický postup při pomalém startu a sekání počítače s Windows 11 – co zkontrolujete jako první v Správci úloh a Sledování prostředků?",
    "Proč se mechanický HDD defragmentuje, zatímco SSD používá příkaz TRIM, a proč při řešení problému s Windows nestačí Vypnout (Fast Startup), ale je nutné Restartovat?"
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
        "Bohatá základní výbava Windows 11: operační systém už bez instalace komerčních balíků třetích stran obsahuje silný bezpečnostní štít, rodičovskou kontrolu, sadu užitečného příslušenství, správu periferií i profesionální nástroje pro administraci.",
        "Hlavní okruhy výkladu: projdeme vestavěnou ochranu v `Zabezpečení Windows`, aktualizace, šifrování a zálohování, možnosti pro rodinu `Family Safety`, hardwarové i aplikační příslušenství včetně přístupnosti a nakonec nástroje `Správy počítače`.",
        "Hloubková obrana (Defense in Depth): zabezpečení nestojí pouze na antiviru, ale propojuje firewall, cloudovou reputaci, hardwarovou izolaci jádra, šifrování disku a včasné záplaty.",
        "Integrovaná diagnostika bez cizího softwaru: téměř všechny běžné potíže s disky, ovladači, službami či aplikacemi vyřeší správce pomocí nástrojů ze složky `Nástroje Windows` a příkazů v `Terminálu`.",
        "Lidský faktor jako klíčový prvek: ani nejdokonalejší vestavěná ochrana neobhájí systém před slabým heslem, vypnutými aktualizacemi či neuváženým otevřením infikované přílohy."
      ],
      priklady: []
    },
    {
      nadpis: "Zabezpečení Windows (ochrana před hrozbami)",
      minuty: 3,
      body: [
        "Centrální aplikace Zabezpečení Windows: dostupná přes `Nastavení → Soukromí a zabezpečení → Zabezpečení Windows` nebo ikonu štítu na liště; sdružuje sedm modulů – `Ochrana před viry a hrozbami`, `Ochrana účtu`, `Brána firewall a ochrana sítě`, `Řízení aplikací a prohlížeče`, `Zabezpečení zařízení`, `Výkon a stav zařízení` a `Možnosti rodiny`.",
        "Antivirus Microsoft Defender: běží na pozadí pod procesem `MsMpEng.exe` s ochranou v reálném čase, behaviorálním sledováním, blokováním potenciálně nežádoucích aplikací (`PUA`), správou karantény a výjimek, cloudovou analýzou vzorků, ochranou před falšováním (`Tamper Protection`) a pravidelnými definicemi přes `Windows Update`; nabízí `Rychlou`, `Úplnou`, `Vlastní` kontrolu a režim `Microsoft Defender Offline`.",
        "Obrana před ransomwarem: funkce `Řízený přístup ke složkám` (`Controlled folder access`) povolí měnit soubory v chráněných složkách (`Dokumenty`, `Obrázky`, `Plocha`) výhradně schváleným programům, čímž zablokuje neoprávněné zašifrování dat; obnovu předchozích verzí pak doplňuje verzování v `OneDrive`.",
        "Microsoft Defender Firewall: stavový paketový filtr odděleně nastavující pravidla pro profily `Doménová`, `Soukromá` (důvěryhodná domácí/firemní síť) a `Veřejná síť` (přísnější omezení na kavárenské Wi-Fi); pokročilá konzole `wf.msc` dovoluje definovat příchozí i odchozí pravidla pro konkrétní porty, protokoly `TCP`/`UDP`, IP adresy a `.exe` programy.",
        "Řízení aplikací a prohlížeče: filtr `SmartScreen` varuje před podvodnými weby a staženými soubory bez reputace; `Smart App Control` (`Inteligentní řízení aplikací` se stavy `Zapnuto`, `Vyhodnocování`, `Vypnuto`) blokuje nedůvěryhodné a nepodepsané programy (od `25H2`/`26H2` lze přepínat bez čisté reinstalace OS) a `Exploit Protection` chrání paměť proti zneužití chyb (`DEP`/`ASLR`).",
        "Omezení plochy útoku (ASR): podniková i pokročilá pravidla `Attack Surface Reduction` brání typickým technikám šíření malwaru, například spouštění škodlivých skriptů z příloh `Office` nebo krádeži přihlašovacích údajů z procesu `lsass.exe`.",
        "Hardwarové zabezpečení zařízení a Sysmon: využívá `Izolaci jádra` s `Integritou paměti` (`HVCI` a ochranou procesu `LSA` pomocí virtualizace `VBS`), kryptografický čip `TPM 2.0`, kontrolu podpisu zavaděče `Secure Boot`, bezpečnostní čip `Pluton` a od verze `26H2` volitelný vestavěný monitorovací nástroj `Sysmon`.",
        "Ochrana účtu a stav zařízení: hlídá nastavení `Windows Hello`, upozorňuje na odemknutý nebo nechráněný účet či dynamické zamknutí přes `Bluetooth` a v přehledu `Výkon a stav zařízení` hlásí potíže se službou `Windows Update`, kapacitou baterie, volným místem na disku či ovladači."
      ],
      priklady: [
        "Ovládání Defenderu z PowerShellu: příkaz `Get-MpComputerStatus` vypíše stav ochrany a stáří virových definic, `Get-MpThreatDetection` zobrazí nedávné nálezy a `Start-MpScan -ScanType QuickScan` spustí rychlou kontrolu.",
        "Konfigurace pokročilého firewallu: spuštěním `wf.msc` přes `Win+R` můžeme vytvořit vlastní příchozí pravidlo povolující port `TCP 3389` (`RDP`) pouze v síťovém profilu `Soukromá` a z lokální podsítě.",
        "Zapnutí ochrany před ransomwarem: `Zabezpečení Windows → Ochrana před viry a hrozbami → Ochrana před ransomwarem → Spravovat ochranu před ransomwarem → Řízený přístup ke složkám`.",
        "Kontrola hlubokých hrozeb: při podezření na rootkit spustíme `Možnosti kontroly → Kontrola v programu Microsoft Defender Offline`, která PC restartuje do čistého předbootovacího prostředí."
      ]
    },
    {
      nadpis: "Aktualizace, šifrování, zálohování a obnova",
      minuty: 2.5,
      body: [
        "Průběh aktualizací Windows Update: v `Nastavení → Windows Update` systém stahuje měsíční kvalitativní a bezpečnostní záplaty každé druhé úterý v měsíci (`Patch Tuesday`), ovladače ve složce `Volitelné aktualizace` i výroční aktualizace funkcí; uživatel může nastavit `Aktivní hodiny` proti restartu během práce, pozastavit aktualizace či problémovou `KB` záplatu odinstalovat.",
        "Šifrování disku BitLocker a Šifrování zařízení: v edicích `Pro` a vyšších šifruje `BitLocker` celý oddíl algoritmem `XTS-AES` (`BitLocker To Go` navíc šifruje USB flash disky) s možností vlastního startovacího PINu a ukládá klíč do `TPM 2.0`; v edici `Home` existuje automatizované `Šifrování zařízení` po přihlášení účtem Microsoft a v obou případech je nutné bezpečně uschovat 48místný obnovovací klíč.",
        "Zálohování dat a pravidlo 3-2-1: funkce `Zálohování Windows` synchronizuje složky `Plocha`, `Dokumenty` a `Obrázky`, předvolby i seznam aplikací do `OneDrive`, zatímco `Historie souborů` verzuje data na externí disk či `NAS` (kombinace plných a přírůstkových/rozdílových záloh); spolehlivou ochranu dává pravidlo `3-2-1` (3 kopie dat na 2 různých médiích, z toho 1 mimo lokalitu či offline).",
        "Typy záloh a bitová kopie systému: rozlišujeme `plnou zálohu` (všechna data), `přírůstkovou` (jen změny od poslední zálohy) a `rozdílovou` (změny od poslední plné zálohy); pro rychlou obnovu celého PC včetně programů slouží `bitová kopie` disku vytvořená např. přes `Zálohování a obnovení (Windows 7)` v Ovládacích panelech nebo nástroje třetích stran.",
        "Body obnovení a jednotka pro obnovení: před změnami ovladačů či instalacemi vytváří `Ochrana systému` bod obnovení se stavem registru, ovladačů a systémových souborů (osobní dokumenty nemění), k návratu slouží `rstrui.exe`; záchranný USB disk lze předem vytvořit nástrojem `RecoveryDrive.exe` (`Vytvořit jednotku pro obnovení`).",
        "Prostředí obnovení WinRE a Reset počítače: `WinRE` (`Windows Recovery Environment`, spuštění přes `Shift + Restartovat` nebo po neúspěšných startech) nabízí `Opravu spouštění systému`, `Nouzový režim` (`F4`/`F5`), odinstalaci aktualizací a `Příkazový řádek` (oprava zavaděče přes `bcdboot`); funkce `Resetovat tento počítač` v `Nastavení → Systém → Obnovení` přeinstaluje Windows (`Cloudové stažení` vs. `Místní přeinstalace`) se zachováním dat nebo kompletním vymazáním disku před prodejem.",
        "Ochrana při ztrátě a návyky uživatele: funkce `Najít moje zařízení` umožňuje přes web účtu Microsoft zjistit polohu ztraceného notebooku a vzdáleně jej zamknout; technická opatření musí vždy doplňovat unikátní hesla ve správci hesel, vícefaktorové ověření (`MFA`) a obezřetnost před phishingem."
      ],
      priklady: [
        "Správa šifrování BitLocker v příkazovém řádku: příkaz `manage-bde -status` zobrazí stav a procento zašifrování oddílu `C:`, `manage-bde -protectors -get C:` vypíše zálohovaný 48místný obnovovací klíč.",
        "Vytvoření a použití bodu obnovení: ve Startu vyhledáme `Vytvořit bod obnovení`, zapneme ochranu na disku `C:` a tlačítkem `Vytvořit` uložíme snímek; případný návrat spustíme příkazem `rstrui`.",
        "Spuštění Nouzového režimu v WinRE: podržíme klávesu `Shift` a klikneme na `Start → Napájení → Restartovat`, poté zvolíme `Odstranit potíže → Upřesnit možnosti → Nastavení spouštění → Restartovat` a klávesou `F4` nebo `F5` spustíme nouzový režim se sítí.",
        "Tvorba záchranného USB média: spuštěním `RecoveryDrive.exe` vytvoříme bootovací flash disk se soubory `WinRE` pro případ, kdy by nenaběhl ani pevný disk."
      ]
    },
    {
      nadpis: "Možnosti pro rodinu",
      minuty: 2,
      body: [
        "Správa v Microsoft Family Safety: rodičovská kontrola propojuje účty Microsoft do rodinné skupiny spravované přes `Nastavení → Účty → Rodina`, na portálu `account.microsoft.com/family`, v mobilní i desktopové aplikaci `Family Safety` a z přehledu `Možnosti rodiny` v `Zabezpečení Windows`.",
        "Role členů v rodinné skupině: rozlišujeme `Organizátora` (dospělý správce nastavující pravidla, schvalující nákupy a prohlížející hlášení) a `Člena` (další dospělý nebo dětský účet); založení účtu pro mladší dítě vyžaduje zákonné potvrzení souhlasu rodiče a brání přihlášení cizího nekontrolovaného účtu na PC.",
        "Limity času u obrazovky a aplikací: rodič nastaví povolené denní hodiny a konkrétní časové rozvrhy pro jednotlivé dny v týdnu zvlášť pro PC s Windows, konzoli `Xbox` i telefon s `Androidem`, a rovněž individuální denní limity pro vybrané hry či aplikace; po vypršení se zařízení zamkne s možností odeslat rodiči žádost o prodloužení.",
        "Filtrování webů a věková omezení obsahu: filtr nevhodných stránek, seznamy vždy povolených či blokovaných webů a bezpečné vyhledávání funguje technicky jen v prohlížeči `Microsoft Edge`, proto systém automaticky blokuje ostatní nekontrolované prohlížeče; hry a aplikace z `Microsoft Store` lze omezit podle věkového hodnocení `PEGI`.",
        "Kontrola aktivit, nákupů a sdílení polohy: organizátor dostává týdenní přehledy stráveného času a navštívených stránek, může nastavit kapesné v peněžence či povinnost `Schválení před nákupem`, sdílet předplatné `Microsoft 365 Family` a sledovat polohu rodinných zařízení na mapě.",
        "Ochrana před obcházením limitů: na rodinném počítači nesmí mít dítě práva správce, jinak by mohlo měnit systémový čas či instalovat cizí prohlížeče; změny zásad se automaticky synchronizují přes naplánované úlohy při připojení k internetu.",
        "Lokální omezení bez účtu Microsoft: pokud rodina nechce používat cloudový účet Microsoft, lze dítěti vytvořit místní `standardní účet` bez práva instalovat programy nebo nastavit jednoúčelový účet `Přiřazený přístup` (režim `Kiosk`) spouštějící jedinou povolenou aplikaci."
      ],
      priklady: [
        "Praktické pravidlo pro školní dny: na portálu `account.microsoft.com/family` nastavíme dítěti limit `2 hodiny denně` na Windows v rozpětí od `14:00 do 20:00` a samostatný limit `45 minut` pro hru `Minecraft`.",
        "Vynucení okamžité aktualizace pravidel na PC: po úpravě limitů na webu lze synchronizaci na počítači vynutit příkazem `schtasks /run /tn \"Microsoft\\Windows\\Shell\\FamilySafetyRefreshTask\"`.",
        "Kontrola lokálního přehledu a souhlasů: v `Nastavení → Účty → Rodina` vidíme připojené členy rodiny a odkazem přejdeme k historii požadavků na přidání času či povolení nové aplikace.",
        "Jednoúčelový režim Kiosk bez účtu: přes `Nastavení → Účty → Další uživatelé → Nastavit Kiosk` vyhradíme samostatný účet například jen pro výukovou aplikaci nebo prohlížeč Edge."
      ]
    },
    {
      nadpis: "Příslušenství",
      minuty: 2,
      body: [
        "Dvojí význam pojmu příslušenství: označuje jednak vnější hardwarové periferie připojované k počítači (myš, klávesnice, monitor, tiskárna, skener, webkamera, sluchátka, flash disk, gamepad, stylus), jednak sadu vestavěných pomocných aplikací systému Windows 11.",
        "Správa hardwarových periferií: v `Nastavení → Bluetooth a zařízení` přidáváme `Bluetooth` zařízení a sledujeme jejich baterii, spravujeme `Tiskárny a skenery` (USB, síťové i tiskovou frontu a výchozí tiskárnu), ladíme citlivost `Myši` a vícedotyková gesta `Touchpadu` (3 a 4 prsty pro přepínání ploch a aplikací), konfigurujeme `Pero a Windows Ink` a `Automatické přehrávání`; případné konflikty ovladačů řeší `Správce zařízení` (`devmgmt.msc`).",
        "Virtuální tisk do PDF a skenování: přímo po instalaci obsahuje Windows 11 tiskárnu `Microsoft Print to PDF` pro převod jakéhokoliv dokumentu z libovolného programu do univerzálního formátu `.pdf` a v `Microsoft Store` dostupnou aplikaci `Skener Windows`.",
        "Hlavní vestavěné aplikace příslušenství: `Poznámkový blok` (s kartami, automatickým ukládáním a podporou `UTF-8`), `Malování` (rozšířeno o vrstvy a odstraňování pozadí s podporou `PNG` průhlednosti), `Kalkulačka` (standardní, vědecká, grafická, programátorská pro `BIN/OCT/DEC/HEX` a převody jednotek či měn), `Výstřižky` (`Win+Shift+S` s časovačem, nahráváním videa a čtením textu `OCR`), `Mapa znaků` (doplněná panelem `Win+.`), `Záznam zvuku`, `Hodiny`, `Přehrávač médií` a `Připojení ke vzdálené ploše` (`mstsc`).",
        "Propojení s mobilem a odstraněné aplikace: aplikace `Propojení s telefonem` (`Phone Link`) umožňuje bezdrátově synchronizovat oznámení, SMS zprávy, hovory a fotografie z telefonu `Android` či `iPhone`; naopak dlouholetý editor `WordPad` byl od `Windows 11 24H2` odstraněn a zastaralý `Záznam postupu` (`psr.exe`) nahradila aplikace `Výstřižky`.",
        "Nástroje Usnadnění přístupu: v `Nastavení → Usnadnění přístupu` jsou integrovány `Lupa` (`Win++` / `Win+Esc` s režimy ukotvení, čočky a celé obrazovky), hlasový `Předčítač` (`Win+Ctrl+Enter`), offline `Živé titulky` (`Win+Ctrl+L`), `Hlasové psaní` (`Win+H`), `Barevné filtry` pro barvoslepost, `Klávesnice na obrazovce` (`osk`) i `Jedním prstem` (5× `Shift`) / `Filtrování kláves`.",
        "Pokročilé nástroje a složka Nástroje Windows: každodenní výbavu doplňuje moderní `Windows Terminal` (sdružuje `PowerShell`, `CMD` a `WSL`), automatizační `Power Automate` a složka `Nástroje Windows` (`control admintools`) shromažďující systémové utility na jednom místě."
      ],
      priklady: [
        "Práce s aplikací Výstřižky a Kalkulačkou: zkratkou `Win+Shift+S` vyřízneme oblast obrazovky či spustíme záznam videa a pomocí funkce `Akce s textem` zkopírujeme text z obrázku; v aplikaci `calc` přepneme do režimu `Programátorská` pro okamžité převody mezi soustavami.",
        "Rychlé spuštění aplikací příslušenství: přes `Win+R` zadáme `notepad` pro Poznámkový blok, `mspaint` pro Malování, `charmap` pro Mapu znaků nebo `control admintools` pro otevření složky `Nástroje Windows`.",
        "Ukázka přístupnosti při prezentaci: `Win++` zapne a přiblíží `Lupu` na detail obrazovky (`Win+Esc` ji vypne), `Win+Ctrl+L` aktivuje `Živé titulky` k mluvenému slovu a `Win+H` spustí diktování textu hlasem.",
        "Rychlá úprava tiskové fronty: v `Nastavení → Bluetooth a zařízení → Tiskárny a skenery` vybereme tiskárnu → `Otevřít tiskovou frontu` pro zrušení zaseklého dokumentu."
      ]
    },
    {
      nadpis: "Správa počítače a administrátorské nástroje",
      minuty: 4,
      body: [
        "Centrální konzole Správa počítače: spouští se přes `Win+X → Správa počítače` nebo příkazem `compmgmt.msc`; jde o modulární konzoli `MMC`, která sdružuje tři hlavní větve (`Systémové nástroje`, `Úložiště`, `Služby a aplikace`) a umí se připojit i ke vzdálenému počítači v síti.",
        "Systémové nástroje v compmgmt.msc: `Plánovač úloh` (`taskschd.msc`) automatizuje spouštění skriptů podle definovaných spouštěčů (čas, přihlášení, událost); `Prohlížeč událostí` (`eventvwr.msc`) archivuje protokoly `Aplikace`, `Zabezpečení` a `Systém` s úrovněmi `Informace`, `Upozornění`, `Chyba` a `Kritická`; dále obsahuje `Sdílené složky` (`fsmgmt.msc`), `Místní uživatele a skupiny` (`lusrmgr.msc` v Pro+), `Výkon` (`perfmon`) a `Správce zařízení` (`devmgmt.msc` s vrácením ovladače či kódy chyb).",
        "Správa disků a Prostory úložišť: nástroj `diskmgmt.msc` slouží k inicializaci nových disků se stylem oddílů `GPT` (až 128 oddílů a podpora disků nad `2 TB`) nebo starším `MBR` (limit `2 TB` a 4 primární oddíly), vytváření, zmenšování a rozšiřování svazků, formátování na `NTFS`/`exFAT`/`FAT32` a změně písmen jednotek; pro příkazové operace slouží `diskpart`, zatímco `Prostory úložišť` (`Storage Spaces`) vytvářejí softwarové zrcadlení více disků.",
        "Správa služeb systému: v modulu `Služby` (`services.msc`) spouštíme, zastavujeme či restartujeme procesy běžící na pozadí (např. tiskovou frontu `Print Spooler` nebo `Windows Update`), sledujeme závislosti služeb a volíme typ spouštění (`Automaticky`, `Automaticky (zpožděné spuštění)`, `Ručně`, `Zakázáno`).",
        "Další klíčové správní konzole: `Konfigurace systému` (`msconfig`) pro diagnostický start, `Systémové informace` (`msinfo32`) pro detailní výpis hardwaru a ovladačů, `Sledování prostředků` (`resmon`), `Diagnostika paměti Windows` (`mdsched`), `Editor registru` (`regedit` s větvemi `HKCR`, `HKCU`, `HKLM`, `HKU`, `HKCC` a zálohou do `.reg`) a v edicích Pro+ `Editor místních zásad skupiny` (`gpedit.msc`).",
        "Správa z příkazového řádku a PowerShellu: v `Terminálu` (spuštěném jako správce) využíváme síťové příkazy `ipconfig /all`, `ping`, `tracert`, `netstat -ano`/`Get-NetTCPConnection`, správu procesů `tasklist`/`Get-Process` a `taskkill`, opravy `sfc /scannow`, `DISM`, `chkdsk` a příkaz `shutdown /r /t 0`; odebraný `wmic` nahrazuje objektový `PowerShell` (`Get-CimInstance`).",
        "Vzdálená a podniková administrace: pro pomoc uživatelům slouží vestavěná `Rychlá pomoc` (`Ctrl+Win+Q`) nebo `Připojení ke vzdálené ploše` (`mstsc` v Pro+); v organizacích zajišťují hromadnou správu `Active Directory`, doménové `Zásady skupiny`, `PowerShell Remoting` (`WinRM`) a cloudový `Microsoft Intune`.",
        "Tvorba vlastní konzole MMC: spuštěním `mmc` přes `Win+R` si správce může složit vlastní sadu modulů snap-in (např. správu disků, certifikátů a událostí pro více stanic) a uložit ji jako vlastní `.msc` soubor; pravidelná údržba navíc zahrnuje kontrolu chyb v Prohlížeči událostí a volného místa."
      ],
      priklady: [
        "Připojení a formátování nového disku: v `diskmgmt.msc` nový SSD inicializujeme jako `GPT`, klikneme na nepřiřazené místo → `Nový jednoduchý svazek`, nastavíme velikost, písmeno např. `D:` a souborový systém `NTFS`.",
        "Oprava zaseklého tisku přes Služby: pokud tiskárna nereaguje, otevřeme `services.msc`, najdeme službu `Zařazování tisku` (`Spooler`) a zvolíme `Restartovat` (případně v příkazovém řádku `net stop spooler && net start spooler`).",
        "Hledání příčiny pádu systému v Prohlížeči událostí: v `eventvwr.msc` rozbalíme `Protokoly systému Windows → Systém`, zapneme filtr pro `Kritická` a `Chyba` a vyhledáme událost např. `Kernel-Power` (`ID 41`).",
        "Rychlá diagnostika sítě a systému: `ipconfig /all` ukáže IP adresu, bránu a DNS, `Test-NetConnection 8.8.8.8 -Port 443` ověří spojení, `msinfo32` zobrazí stav `UEFI` a `Secure Boot` a `Ctrl+Win+Q` spustí vzdálenou asistenci `Rychlá pomoc`."
      ]
    },
    {
      nadpis: "Závěr",
      minuty: 1,
      body: [
        "Komplexní ochrana přímo v jádru systému: aplikace `Zabezpečení Windows` integruje antivirus `Microsoft Defender`, firewall, `SmartScreen`, `Smart App Control` i hardwarovou izolaci jádra bez nutnosti dokupovat externí bezpečnostní balíky.",
        "Prevence ztráty dat: pravidelné `Windows Update`, šifrování disku `BitLocker`, zálohování podle zásady `3-2-1` a nástroje prostředí `WinRE` dokážou zachránit data i po vážné poruše nebo krádeži zařízení.",
        "Bezpečná digitální výchova v rodině: platforma `Microsoft Family Safety` dává rodičům přehledný nástroj pro řízení času u obrazovky, věkové filtry i kontrolu nákupů napříč zařízeními.",
        "Praktičnost vestavěného příslušenství a správy: od každodenních programů (`Výstřižky`, `Kalkulačka`, `Poznámkový blok`) a prvků přístupnosti až po konzoli `Správa počítače` (`compmgmt.msc`) a `PowerShell` nabízí Windows 11 kompletní správní výbavu.",
        "Závěrečný apel na bezpečnostní hygienu: i nejlepší systémové nástroje vyžadují zodpovědného uživatele, který udržuje aktualizace, zálohuje důležitá data a nepodceňuje silná hesla a ověřování `MFA`."
      ],
      priklady: []
    }
  ],
  doplnujici: [
    "Jaké moduly sdružuje aplikace Zabezpečení Windows a jak konkrétně brání šifrování dat ransomwarem funkce Řízený přístup ke složkám?",
    "Vysvětlete rozdíl mezi Bodem obnovení (Obnovením systému), zálohováním dat podle pravidla 3-2-1 a funkcí Resetovat tento počítač.",
    "K čemu slouží BitLocker (vs. Šifrování zařízení v edici Home), jak spolupracuje s čipem TPM 2.0 a proč je kritické uložit 48místný obnovovací klíč?",
    "Jaké možnosti nabízí Microsoft Family Safety a proč v něm prohlížeč Microsoft Edge hraje zvláštní roli oproti jiným prohlížečům?",
    "Jaké nástroje obsahuje konzole Správa počítače (compmgmt.msc) a jaký je přesný postup zprovoznění nového disku ve Správě disků?",
    "Jak se ve Windows 11 změnilo vestavěné příslušenství (Poznámkový blok, Malování, Výstřižky, odstranění WordPadu a psr.exe) a jak spustíte Rychlou pomoc nebo Živé titulky?"
  ]
});
