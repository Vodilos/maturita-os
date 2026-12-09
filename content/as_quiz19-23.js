window.AS_QUIZ = window.AS_QUIZ || [];

/* ============================ 19. Zvuk a video ============================ */
window.AS_QUIZ.push({
  qid: 19,
  items: [
    {
      id: "19-01",
      typ: "abcd",
      otazka: "Jak pracuje nelineární editace (`NLE`) v moderních video editorech jako `DaVinci Resolve` nebo `Shotcut`?",
      moznosti: [
        "Okamžitě přepisuje a zkracuje původní videosoubory přímo na disku bez možnosti vrácení.",
        "Pracuje nedestruktivně: v souboru projektu ukládá jen odkazy na zdrojová média a instrukce pro střih, přechody a efekty.",
        "Vyžaduje převod všech videí do nekomprimovaných bitmap ještě před samotným importem.",
        "Umožňuje stříhat pouze jednu video stopu bez vrstvení hudby nebo titulků."
      ],
      spravne: 1,
      vysvetleni: "Moderní `NLE` editory původní soubory na disku nemění. Projekt uchovává pouze odkazy na klipy a seznam úprav na časové ose.",
      blok: 0
    },
    {
      id: "19-02",
      typ: "abcd",
      otazka: "Jaká vzorkovací frekvence je standardem pro Audio `CD` a jaká se běžně používá u zvuku ve videu a filmu?",
      moznosti: [
        "`44,1 kHz` pro Audio `CD` a `48 kHz` pro video a film",
        "`22,05 kHz` pro Audio `CD` a `44,1 kHz` pro video a film",
        "`48 kHz` pro Audio `CD` a `96 kHz` povinně pro každé webové video",
        "`16 kHz` pro Audio `CD` a `32 kHz` pro video a film"
      ],
      spravne: 0,
      vysvetleni: "Podle Nyquistova teorému pro slyšitelné pásmo do `20 kHz` stačí `44,1 kHz` u Audio `CD`. Ve filmové a video produkci je jednotným standardem `48 kHz`.",
      blok: 1
    },
    {
      id: "19-03",
      typ: "pn",
      otazka: "Zvukové rekordéry ukládající záznam v bitové hloubce `32 bit float` dovolují v editoru dodatečně ztišit přebuzené špičky nad `0 dBFS` bez trvalého ořezu (`clipping`).",
      spravne: true,
      vysvetleni: "Formát s plovoucí řádovou čárkou `32 bit float` zachová obrovský dynamický rozsah i nad `0 dBFS`. Na rozdíl od `16 bit` záznamu tak lze příliš hlasité pasáže dodatečně zachránit.",
      blok: 1
    },
    {
      id: "19-04",
      typ: "karta",
      otazka: "Jaký je rozdíl mezi formáty `WAV`, `FLAC` a `AAC` / `MP3`?",
      odpoved: "`WAV` ukládá surový nekomprimovaný zvuk (`PCM`), `FLAC` provádí bezztrátovou kompresi (zmenší soubor zhruba na polovinu bez ztráty kvality) a `MP3` či `AAC` používají ztrátovou psychoakustickou kompresi s úsporou `80–90 %`.",
      blok: 1
    },
    {
      id: "19-05",
      typ: "abcd",
      otazka: "Jaký je přesný rozdíl mezi pojmy video kodek (např. `H.264`, `AV1`) a kontejner (např. `.mp4`, `.mkv`)?",
      moznosti: [
        "Kodek je pouze přípona souboru ve Windows, zatímco kontejner určuje rozlišení obrazu.",
        "Kodek slouží výhradně pro hudbu, kdežto kontejner kóduje obrazové snímky.",
        "Kodek je kompresní algoritmus dat uvnitř stopy, zatímco kontejner je obálka sdružující obraz, zvuk, titulky a metadata.",
        "Kontejner a kodek označují totéž a v souboru `.mp4` lze použít jen jediný předem daný algoritmus."
      ],
      spravne: 2,
      vysvetleni: "Kodek (kodér–dekodér) komprimuje a dekomprimuje samotnou obrazovou či zvukovou stopu. Kontejner (`.mp4`, `.mkv`, `.webm`) balí jednotlivé stopy, titulky a metadata do jednoho souboru.",
      blok: 2
    },
    {
      id: "19-06",
      typ: "abcd",
      otazka: "Který typ snímku ve skupině `GOP` při video kompresi nese celý kompletní obraz bez závislosti na okolních snímcích?",
      moznosti: [
        "`P-frame`",
        "`B-frame`",
        "`L-frame`",
        "`I-frame`"
      ],
      spravne: 3,
      vysvetleni: "Klíčový snímek `I-frame` (Intra) ukládá úplný obraz samostatně. Následující rozdílové `P-frame` a obousměrné `B-frame` uchovávají pouze změny a pohybové vektory.",
      blok: 2
    },
    {
      id: "19-07",
      typ: "pn",
      otazka: "Převod kontejneru příkazem `ffmpeg -i zaznam.mkv -c copy zaznam.mp4` (`remuxing`) znovu ztrátově překóduje obraz i zvuk a výrazně sníží kvalitu videa.",
      spravne: false,
      vysvetleni: "Přepínač `-c copy` provede `remuxing`, tedy pouhé přebalení nezměněných dat do kontejneru `.mp4`. Operace proběhne během okamžiku a bez jakékoli ztráty kvality.",
      blok: 3
    },
    {
      id: "19-08",
      typ: "abcd",
      otazka: "Na jakou cílovou průměrnou hlasitost se běžně normalizuje zvuk videa určeného pro internet a `YouTube` (oproti televizní normě `EBU R128`)?",
      moznosti: [
        "`-14 LUFS` pro internet oproti `-23 LUFS` v televizi",
        "`0 dBFS` pro internet oproti `-6 dBFS` v televizi",
        "`-30 LUFS` pro internet oproti `-10 LUFS` v televizi",
        "`+6 LUFS` pro internet oproti `0 LUFS` v televizi"
      ],
      spravne: 0,
      vysvetleni: "Pro web a streamovací platformy se zvuk normalizuje kolem `-14 LUFS`, aby měl dostatečnou hlasitost i na noteboocích a mobilech. Televizní vysílání dle normy `EBU R128` cílí na `-23 LUFS`.",
      blok: 3
    },
    {
      id: "19-09",
      typ: "karta",
      otazka: "Co znamenají při střihu videa techniky `J-cut` a `L-cut` a k čemu slouží `Proxy` soubory?",
      odpoved: "U `J-cut` začíná zvuk další scény dříve pod starým obrazem, kdežto u `L-cut` hlas předchozí scény doznívá pod novým obrazem. `Proxy` soubory jsou zmenšené pracovní kopie náročných `4K` videí pro plynulý střih.",
      blok: 4
    },
    {
      id: "19-10",
      typ: "abcd",
      otazka: "Co provede na časové ose střihového programu funkce `Ripple Delete` po smazání označeného úseku klipu?",
      moznosti: [
        "Ztiší pouze zvukovou stopu v daném místě bez změny délky videa.",
        "Smaže označený úsek a automaticky přisune navazující klipy vlevo, aby nevznikla prázdná černá mezera.",
        "Vyrenderuje vybraný úsek jako samostatný zmenšený proxy soubor.",
        "Převede všechny snímky v klipu na zpomalený záznam."
      ],
      spravne: 1,
      vysvetleni: "Na rozdíl od běžného smazání, které po klipu zanechá prázdnou mezeru, `Ripple Delete` okamžitě posune zbytek stop doleva. Udržuje tak časovou osu souvislou.",
      blok: 4
    },
    {
      id: "19-11",
      typ: "pn",
      otazka: "Efekt `Chroma Key` zprůhledňuje rovnoměrně nasvícené jednolité zelené či modré pozadí (`Green Screen`) a klíčové snímky (`Keyframes`) animují změny parametrů jako poloha nebo `Scale` v čase.",
      spravne: true,
      vysvetleni: "Klíčování (`Chroma Key`) odstraní jednolitou klíčovací barvu a umožní vložit pod mluvčího libovolné pozadí. Klíčové snímky pak uchovávají hodnoty vlastností v čase pro plynulou interpolaci.",
      blok: 5
    },
    {
      id: "19-12",
      typ: "abcd",
      otazka: "Jaký je rozdíl mezi prvním krokem `Color Correction` a následným krokem `Color Grading` s využitím `LUT`?",
      moznosti: [
        "`Color Correction` přidává filmové filtry, zatímco `Color Grading` převádí obraz do černobílé škály.",
        "`Color Correction` se používá pouze u fotografií a `Color Grading` jen při exportu titulků.",
        "`Color Correction` sjednocuje expozici, kontrast a vyvážení bílé mezi záběry, kdežto `Color Grading` dodává scéně jednotnou barevnou atmosféru a styl.",
        "Oba pojmy označují automatickou stabilizaci roztřeseného obrazu."
      ],
      spravne: 2,
      vysvetleni: "Korekce barev nejprve technicky sladí záběry z různých kamer do přirozeného vzhledu. Následný `Color Grading` pomocí barevných koleček a tabulek `LUT` dotváří výsledný výtvarný styl.",
      blok: 5
    },
    {
      id: "19-13",
      typ: "abcd",
      otazka: "Které nastavení úrovní hlasitosti a formát externích titulků odpovídají osvědčené praxi při závěrečném exportu videa?",
      moznosti: [
        "Řeč kolem `-30 dBFS`, hudba na `0 dBFS`, titulky v binárním souboru `.doc`",
        "Řeč i hudba stejně na `0 dBFS`, titulky vypálené výhradně jako obrázek `.bmp`",
        "Hudba na `-6 dBFS`, řeč na `-28 dBFS`, titulky ve formátu `.wav`",
        "Řeč kolem `-6 až -12 dBFS`, podkresová hudba `-20 až -28 dBFS` a samostatné titulky v textovém formátu `.srt`"
      ],
      spravne: 3,
      vysvetleni: "Mluvené slovo musí zůstat výrazně nad hudbou na pozadí, aby bylo srozumitelné. Externí titulky ve formátu `.srt` obsahují pořadové číslo, časové kódy a krátké řádky textu.",
      blok: 6
    },
    {
      id: "19-14",
      typ: "karta",
      otazka: "Jaké zdroje hudby můžete legálně vložit do veřejného videa bez rizika blokace systémem `Content ID`?",
      odpoved: "Skladby z bezplatné knihovny `YouTube Audio Library`, hudbu pod licencí `Creative Commons` (při dodržení podmínek, např. uvedení autora u `CC BY`) nebo zakoupené `Royalty-free` licence.",
      blok: 6
    }
  ]
});

/* ============================ 20. Webový klient ============================ */
window.AS_QUIZ.push({
  qid: 20,
  items: [
    {
      id: "20-01",
      typ: "abcd",
      otazka: "Která trojice vykreslovacích jader správně odpovídá prohlížečům `Google Chrome` / `Microsoft Edge`, `Mozilla Firefox` a `Apple Safari`?",
      moznosti: [
        "`Blink` (`Chrome`/`Edge`), `Gecko` (`Firefox`) a `WebKit` (`Safari`)",
        "`WebKit` (`Chrome`/`Edge`), `Blink` (`Firefox`) a `Gecko` (`Safari`)",
        "`Gecko` (`Chrome`/`Edge`), `Trident` (`Firefox`) a `Blink` (`Safari`)",
        "`V8` (`Chrome`/`Edge`), `SpiderMonkey` (`Firefox`) a `DirectX` (`Safari`)"
      ],
      spravne: 0,
      vysvetleni: "Prohlížeče na jádru Chromium (`Chrome`, `Edge`, `Brave`, `Opera`) využívají vykreslovací jádro `Blink`. Nezávislý `Firefox` používá `Gecko` a `Safari` staví na jádru `WebKit`.",
      blok: 0
    },
    {
      id: "20-02",
      typ: "pn",
      otazka: "Moderní prohlížeče spouštějí otevřené karty a rozšíření v oddělených izolovaných procesech (`Site Isolation` / `sandbox`), takže pád jedné stránky nezpůsobí pád ostatních karet.",
      spravne: true,
      vysvetleni: "Víceprocesová architektura izoluje jednotlivé weby a doplňky od sebe i od operačního systému. Tím brání jak pádům celého prohlížeče, tak čtení cizí paměti škodlivými skripty.",
      blok: 0
    },
    {
      id: "20-03",
      typ: "abcd",
      otazka: "Která klávesová zkratka vynutí tvrdé znovunačtení webové stránky ze serveru s obejitím lokální mezipaměti (`cache`)?",
      moznosti: [
        "`Ctrl+D`",
        "`Ctrl+H`",
        "`Ctrl+Shift+R` nebo `Ctrl+F5`",
        "`Ctrl+Shift+O`"
      ],
      spravne: 2,
      vysvetleni: "Pokud prohlížeč zobrazuje zastaralé styly či skripty z `cache`, zkratka `Ctrl+Shift+R` (případně `Ctrl+F5`) stáhne soubory stránky znovu přímo ze serveru.",
      blok: 1
    },
    {
      id: "20-04",
      typ: "abcd",
      otazka: "Jakou klávesovou zkratkou v prohlížeči okamžitě znovu otevřete omylem zavřenou kartu včetně její historie?",
      moznosti: [
        "`Ctrl+W`",
        "`Ctrl+Shift+T`",
        "`Ctrl+T`",
        "`Ctrl+Shift+N`"
      ],
      spravne: 1,
      vysvetleni: "`Ctrl+Shift+T` obnoví poslední zavřenou kartu (a při opakovaném stisku i starší karty či celé okno). Zkratka `Ctrl+T` otevírá prázdnou novou kartu a `Ctrl+W` aktuální kartu zavírá.",
      blok: 2
    },
    {
      id: "20-05",
      typ: "karta",
      otazka: "Které zkratky slouží v prohlížeči pro výběr adresního řádku (`Omnibox`), vyhledání textu na stránce a vrácení lupy na `100 %`?",
      odpoved: "Adresní řádek označí `Ctrl+L` (nebo `F6` / `Alt+D`), hledání na stránce otevře `Ctrl+F` a přiblížení vrátí na `100 %` zkratka `Ctrl+0`.",
      blok: 2
    },
    {
      id: "20-06",
      typ: "abcd",
      otazka: "Proč je v nastavení stahování prohlížeče bezpečnější zapnout volbu `Vždy se zeptat, kam soubor uložit`?",
      moznosti: [
        "Zdvojnásobí to rychlost stahování souborů ze sítě přes protokol `HTTP/3`.",
        "Automaticky to převede stažené `.exe` programy na bezpečné dokumenty `.pdf`.",
        "Vypne to nutnost antivirové kontroly i štítů `Safe Browsing`.",
        "Získáte kontrolu nad cílovou složkou a okamžitě si všimnete, když se podvodný web pokusí stáhnout nechtěný spustitelný soubor."
      ],
      spravne: 3,
      vysvetleni: "Dialog pro výběr umístění zabrání tichému stažení podezřelých instalačních souborů na pozadí. Současně udržuje stažená data přehledně roztříděná.",
      blok: 3
    },
    {
      id: "20-07",
      typ: "abcd",
      otazka: "Do jakého standardního formátu vyexportujete celou hierarchii záložek, chcete-li ji přenést mezi `Chrome`, `Firefoxem` a `Edge` bez použití cloudu?",
      moznosti: [
        "Do souboru `HTML` (např. `bookmarks.html`)",
        "Do binárního registru `.reg`",
        "Do tabulkového sešitu `.xlsx`",
        "Do archivu záložek `.onepkg`"
      ],
      spravne: 0,
      vysvetleni: "Každý běžný webový prohlížeč podporuje export i import záložek do univerzálního souboru `HTML`. Jde o nejspolehlivější lokální zálohu i přenos mezi různými jádry prohlížečů.",
      blok: 4
    },
    {
      id: "20-08",
      typ: "pn",
      otazka: "Smazání samotné historie prohlížení v okně `Ctrl+Shift+Delete` vás automaticky odhlásí ze všech webových účtů a vymaže soubory webů z mezipaměti (`cache`).",
      spravne: false,
      vysvetleni: "Historie obsahuje pouze seznam navštívených adres pro uživatele. Odhlášení ze služeb způsobí až vymazání souborů `cookies` a soubory webů leží v samostatné mezipaměti `cache`.",
      blok: 4
    },
    {
      id: "20-09",
      typ: "abcd",
      otazka: "Co z uvedeného anonymní okno (`Ctrl+Shift+N`) po svém zavření před ostatními subjekty NEUTAJÍ?",
      moznosti: [
        "Navštívené webové adresy před dalším uživatelem, který usedne ke stejnému počítači.",
        "Vaši `IP` adresu a otevírané domény před poskytovatelem internetu (`ISP`), správcem školní sítě nebo cílovým serverem.",
        "Dočasně uložená přihlášení v `cookies` z anonymní relace po zavření všech anonymních oken.",
        "Texty napsané do vyhledávacích polí během anonymní relace před historií prohlížeče."
      ],
      spravne: 1,
      vysvetleni: "Anonymní okno chrání soukromí pouze lokálně v daném prohlížeči po zavření všech oken. Síťový provoz vůči `ISP`, správci Wi-Fi či cílovému webu nijak nešifruje ani neskrývá.",
      blok: 5
    },
    {
      id: "20-10",
      typ: "karta",
      otazka: "Jaký je rozdíl mezi `first-party cookies`, `third-party cookies` a technikou `Browser Fingerprinting`?",
      odpoved: "`First-party cookies` ukládá přímo navštívený web (přihlášení, košík), `third-party cookies` vkládají externí reklamní a analytické skripty ke sledování napříč weby a `Browser Fingerprinting` identifikuje zařízení podle unikátní kombinace parametrů (rozlišení, písma, OS, `Canvas`).",
      blok: 5
    },
    {
      id: "20-11",
      typ: "pn",
      otazka: "Soubory stažené z internetu a nově přidané záložky vytvořené během relace v anonymním okně zůstávají v počítači zachovány i po jeho zavření.",
      spravne: true,
      vysvetleni: "Zavření anonymního okna odstraní jen lokální historii, nově vytvořené `cookies`, formuláře a mezipaměť. Stažené soubory na disku i ručně uložené záložky v prohlížeči zůstávají.",
      blok: 5
    },
    {
      id: "20-12",
      typ: "abcd",
      otazka: "Jaký je klíčový rozdíl mezi novějším modelem rozšíření `Manifest V3` v Chromiu a přístupem prohlížeče `Firefox`?",
      moznosti: [
        "`Manifest V3` zakazuje instalaci všech správců hesel a překladačů.",
        "`Manifest V3` povoluje rozšířením neomezený přístup ke všem souborům na disku bez souhlasu uživatele.",
        "`Manifest V3` omezuje běh na pozadí a nahrazuje dynamický `webRequest` pravidly `declarativeNetRequest`, zatímco `Firefox` nadále podporuje plný `webRequest`.",
        "`Firefox` neumí spouštět rozšíření napsaná v `JavaScriptu` přes `WebExtensions`."
      ],
      spravne: 2,
      vysvetleni: "Google v `Manifest V3` zpřísnil bezpečnost a nahradil dynamické blokování požadavků statickými pravidly `declarativeNetRequest`, což omezilo část blokátorů reklam. `Firefox` proto zachovává i plnou podporu `webRequest`.",
      blok: 6
    },
    {
      id: "20-13",
      typ: "abcd",
      otazka: "Jakou ochranu přináší zapnutí technologie `DNS over HTTPS` (`DoH`) v bezpečnostním nastavení prohlížeče?",
      moznosti: [
        "Automaticky blokuje všechna vyskakovací okna a ukládání obrázků do `cache`.",
        "Překládá cizojazyčné webové stránky bez odesílání dat na cloudový server.",
        "Zálohuje všechny záložky a hesla do lokálního souboru `bookmarks.html`.",
        "Šifruje dotazy na překlad doménových jmen do `HTTPS` spojení, takže je nikdo na lokální síti neodposlechne ani nepodvrhne."
      ],
      spravne: 3,
      vysvetleni: "Klasické `DNS` dotazy cestují sítí nešifrovaně v prostém textu. Protokol `DoH` je uzavře do šifrovaného `HTTPS` tunelu k důvěryhodnému resolveru (např. `Cloudflare` nebo `Quad9`).",
      blok: 6
    },
    {
      id: "20-14",
      typ: "karta",
      otazka: "Co zajišťují politika `Same-Origin Policy` (`SOP`) a bezpečnostní štíty `Safe Browsing` / `SmartScreen`?",
      odpoved: "`Same-Origin Policy` brání skriptům z jedné domény číst data jiné otevřené domény (ochrana před `XSS`); štíty `Safe Browsing` a `SmartScreen` podle reputace blokují phishingové weby a nebezpečná stahování.",
      blok: 6
    }
  ]
});

/* ============================ 21. Zpracování informací ============================ */
window.AS_QUIZ.push({
  qid: 21,
  items: [
    {
      id: "21-01",
      typ: "abcd",
      otazka: "V čem se pracovní princip digitálního zápisníku `Microsoft OneNote` zásadně liší od textového editoru `MS Word`?",
      moznosti: [
        "Používá volné neomezené plátno (`canvas`) s přesouvatelnými kontejnery a průběžným ukládáním bez pevného zalamování stránek.",
        "Umožňuje vkládat výhradně prostý text bez obrázků, tabulek a příloh.",
        "Vyžaduje po každé větě ruční uložení souboru a neumí pracovat s rukopisem.",
        "Slouží primárně k sazbě hromadné korespondence a obálek k tisku."
      ],
      spravne: 0,
      vysvetleni: "`OneNote` funguje jako elektronický pořadač s volným plátnem, kde lze psát kdekoli na stránce a kombinovat text, rukopis, soubory i zvuk. `Word` naopak formátuje pevně zalomené stránky pro tisk či `.pdf`.",
      blok: 0
    },
    {
      id: "21-02",
      typ: "abcd",
      otazka: "Kterou globální klávesovou zkratkou ve Windows otevřete plovoucí okno `Rychlá poznámka` (`Quick Note`) i při zavřeném hlavním okně OneNotu?",
      moznosti: [
        "`Ctrl+Shift+T`",
        "`Win+Shift+N`",
        "`Alt+F5`",
        "`Ctrl+Alt+1`"
      ],
      spravne: 1,
      vysvetleni: "Zkratka `Win+Shift+N` otevře rychlé okno zápisu kdykoli během práce na počítači. Zapsaná poznámka či výstřižek se automaticky uloží do oddílu `Rychlé poznámky`.",
      blok: 1
    },
    {
      id: "21-03",
      typ: "abcd",
      otazka: "Jaká je přesná čtyřúrovňová hierarchie organizace informací v programu `Microsoft OneNote` od nejvyšší úrovně k nejnižší?",
      moznosti: [
        "`Stránka` → `Oddíl` → `Podstránka` → `Poznámkový blok`",
        "`Trezor` → `Databáze` → `Karta` → `Blok`",
        "`Poznámkový blok` → `Oddíl` (popř. `Skupina oddílů`) → `Stránka` → `Podstránka`",
        "`Složka` → `Kapitola` → `Odstavec` → `Záložka`"
      ],
      spravne: 2,
      vysvetleni: "Nejvyšší celek v `OneNote` je poznámkový blok, který obsahuje barevné oddíly (sdružitelné do skupin oddílů). Každý oddíl pak tvoří stránky, pod něž lze odsadit až tři úrovně podstránek.",
      blok: 2
    },
    {
      id: "21-04",
      typ: "karta",
      otazka: "Co představují v lokálním uložení `Microsoft OneNote` přípony souborů `.one`, `.onetoc2` a `.onepkg`?",
      odpoved: "`.one` je samostatný soubor jednoho oddílu, `.onetoc2` uchovává obsah a pořadí oddílů v poznámkovém bloku a `.onepkg` je zkomprimovaný exportní balíček celého poznámkového bloku pro archivaci či přenos.",
      blok: 2
    },
    {
      id: "21-05",
      typ: "pn",
      otazka: "Aplikace `Obsidian` ukládá poznámky lokálně jako otevřené textové soubory Markdown (`.md`) ve složce `Vault` a propojuje je obousměrnými odkazy zobrazitelnými v grafu (`Graph View`).",
      spravne: true,
      vysvetleni: "Na rozdíl od cloudového `Notion` nebo binárního formátu `.one` sází `Obsidian` na lokální `.md` soubory pod plnou kontrolou uživatele. Strukturu doplňuje síť obousměrných odkazů `[[Název poznámky]]`.",
      blok: 2
    },
    {
      id: "21-06",
      typ: "abcd",
      otazka: "Jak nastavíte v `OneNote`, aby každá nová stránka v oddílu `Porady` automaticky obsahovala připravenou osnovu zápisu?",
      moznosti: [
        "Uložíte stránku do koše poznámkového bloku a přejmenujete soubor na `porada.onetoc2`.",
        "Uzamknete celý oddíl heslem v kartě `Historie`.",
        "Zkopírujete osnovu pokaždé ručně ze schránky při založení stránky.",
        "Uložíte připravenou stránku přes `Šablony stránek` a nastavíte ji jako výchozí šablonu tohoto oddílu."
      ],
      spravne: 3,
      vysvetleni: "V podokně `Vložení → Šablony stránek` lze aktuální stránku uložit jako vlastní šablonu a jedním nastavením určit, že se použije automaticky pro všechny nové stránky v daném oddílu.",
      blok: 3
    },
    {
      id: "21-07",
      typ: "abcd",
      otazka: "Která klávesová zkratka vloží v `OneNote` značku `Úkol` (zaškrtávací políčko) a jak zobrazíte souhrn všech označených úkolů napříč poznámkovým blokem?",
      moznosti: [
        "Zkratkou `Ctrl+1` a nástrojem `Domů → Najít značky → Vytvořit souhrnnou stránku`",
        "Zkratkou `Ctrl+K` a exportem do souboru `.mp4`",
        "Zkratkou `F12` a příkazem `Kopírovat text z obrázku`",
        "Zkratkou `Ctrl+Shift+M` a volbou `Skrýt grafiku pozadí`"
      ],
      spravne: 0,
      vysvetleni: "Klávesa `Ctrl+1` vloží zaškrtávací úkol, `Ctrl+2` hvězdičku `Důležité` a `Ctrl+3` otazník. Nástroj `Najít značky` následně sesbírá označené položky a umí z nich vytvořit přehledovou souhrnnou stránku.",
      blok: 4
    },
    {
      id: "21-08",
      typ: "pn",
      otazka: "Vestavěná funkce `OCR` v `OneNote` automaticky indexuje text na vložených obrázcích i výtiscích `.pdf` a přes pravé tlačítko `Kopírovat text z obrázku` jej dovolí získat k úpravám.",
      spravne: true,
      vysvetleni: "Díky `OCR` nalezne fulltextové vyhledávání `Ctrl+E` i pojmy ze snímků tabule nebo naskenovaných dokumentů. Rozpoznaný text lze zároveň jedním klikem zkopírovat do schránky.",
      blok: 4
    },
    {
      id: "21-09",
      typ: "karta",
      otazka: "K čemu slouží v `OneNote` `Propojené poznámky` (`Linked Notes`) a zápis názvu do dvojitých hranatých závorek `[[Název stránky]]`?",
      odpoved: "`Propojené poznámky` ukotví `OneNote` vedle Wordu, PowerPointu či prohlížeče a ke každému odstavci uloží živý odkaz na konkrétní snímek, dokument či `URL`. Zápis `[[Název stránky]]` vytvoří interní odkaz na stránku (a neexistuje-li, rovnou ji založí).",
      blok: 5
    },
    {
      id: "21-10",
      typ: "abcd",
      otazka: "Co se stane v `OneNote`, když napíšete jednoduchý aritmetický výraz `125*4=` a bezprostředně stisknete mezerník nebo `Enter`?",
      moznosti: [
        "Program zobrazí chybové hlášení o neplatném názvu stránky.",
        "`OneNote` výraz okamžitě vyhodnotí a za rovnítko automaticky doplní výsledek `500`.",
        "Text se převede na hypertextový odkaz do `MS Excelu`.",
        "Otevře se nový prázdný poznámkový blok."
      ],
      spravne: 1,
      vysvetleni: "`OneNote` obsahuje vestavěnou kalkulačku pro rychlé inline výpočty přímo v textu či tabulce. Stačí napsat výraz s rovnítkem bez mezer a potvrdit mezerníkem či klávesou `Enter`.",
      blok: 5
    },
    {
      id: "21-11",
      typ: "abcd",
      otazka: "Jak v `OneNote` během psaní slova nejrychleji založíte novou tabulku s dalším sloupcem?",
      moznosti: [
        "Stiskem klávesy `Esc` na začátku řádku.",
        "Napsáním dvojitých hranatých závorek kolem slova.",
        "Stiskem klávesy `Tab` bezprostředně za napsaným slovem.",
        "Zmáčknutím klávesy `F5`."
      ],
      spravne: 2,
      vysvetleni: "Jakmile v textovém kontejneru napíšete slovo a stisknete `Tab`, `OneNote` jej automaticky promění v první buňku tabulky a vytvoří vedlejší sloupec. Další řádky pak přidává klávesa `Enter`.",
      blok: 5
    },
    {
      id: "21-12",
      typ: "abcd",
      otazka: "Jaký přínos má propojení `Microsoft OneNote` s `Microsoft Outlookem` pomocí `Podrobností schůzky` a značky `Úkol Outlooku` (`Ctrl+Shift+1..3`)?",
      moznosti: [
        "Automaticky převede celý poznámkový blok na video ve formátu `.mp4`.",
        "Umožní spouštět linuxové příkazy `FFmpeg` přímo z kalendáře.",
        "Skryje všechny soukromé oddíly před firemní zálohou na `OneDrive`.",
        "Vloží datum, místo, účastníky a agendu schůzky přímo z kalendáře a zajistí obousměrnou synchronizaci úkolů mezi OneNotem a Outlookem / `Microsoft To Do`."
      ],
      spravne: 3,
      vysvetleni: "Zápis porady lze jedním klikem předvyplnit údaji ze schůzky v `Outlooku`. Akční body označené jako `Úkol Outlooku` se pak propíší do úkolů s připomenutím a jejich splnění se aktualizuje oboustranně.",
      blok: 6
    },
    {
      id: "21-13",
      typ: "pn",
      otazka: "Při cloudovém sdílení poznámkového bloku na `OneDrive` můžete nastavit oprávnění `Může zobrazit` pouze pro jeden jediný vybraný oddíl, aniž by příjemce viděl ostatní oddíly téhož bloku.",
      spravne: false,
      vysvetleni: "V `OneNote` se oprávnění při cloudovém sdílení udělují vždy na celý poznámkový blok jako celek. Chcete-li obsah jednoho oddílu před ostatními skrýt, musíte jej zašifrovat heslem nebo oddělit do samostatného bloku.",
      blok: 6
    },
    {
      id: "21-14",
      typ: "karta",
      otazka: "Jaké dvě úrovně práv nabízí sdílení bloku na `OneDrive` a co platí pro zašifrovaný oddíl při ztrátě hesla?",
      odpoved: "Práva jsou `Může upravovat` (spoluautorství v reálném čase) a `Může zobrazit` (pouze pro čtení). Oddíl zamčený volbou `Ochránit tento oddíl heslem` je zašifrován algoritmem `AES` a při zapomenutí hesla nelze obsah obnovit.",
      blok: 6
    }
  ]
});

/* ============================ 22. MS PowerPoint I ============================ */
window.AS_QUIZ.push({
  qid: 22,
  items: [
    {
      id: "22-01",
      typ: "abcd",
      otazka: "Která přípona patří nativnímu souboru open-source prezentačního programu `LibreOffice Impress` oproti `MS PowerPoint` (`.pptx`)?",
      moznosti: [
        "`.potx`",
        "`.odp`",
        "`.one`",
        "`.ppsx`"
      ],
      spravne: 1,
      vysvetleni: "Formát `OpenDocument Presentation` (`.odp`) je nativním souborem pro `LibreOffice Impress`. Přípony `.pptx`, `.potx` a `.ppsx` patří `Microsoft PowerPointu`.",
      blok: 0
    },
    {
      id: "22-02",
      typ: "abcd",
      otazka: "Který režim zobrazení v `MS PowerPoint` rozloží miniatury všech snímků do přehledné mřížky pro kontrolu pořadí, sekcí a přiřazených přechodů?",
      moznosti: [
        "`Řazení snímků` (`Slide Sorter`)",
        "`Zobrazení osnovy` (`Outline View`)",
        "`Předloha poznámek` (`Notes Master`)",
        "`Normální` (`Normal View`)"
      ],
      spravne: 0,
      vysvetleni: "`Řazení snímků` poskytuje celkový pohled na strukturu prezentace, umožňuje snadno přesouvat snímky i celé oddíly a pod miniaturami ukazuje ikonu hvězdičky u přiřazených přechodů.",
      blok: 1
    },
    {
      id: "22-03",
      typ: "pn",
      otazka: "Text zapsaný do podokna `Poznámky` (`Speaker Notes`) pod snímkem se publiku na projektoru nezobrazí, ale přednášející jej vidí na svém displeji v `Režimu prezentujícího`.",
      spravne: true,
      vysvetleni: "Poznámky přednášejícího slouží jako neveřejný tahák pro mluvčího s přesnými daty nebo návaznými větami. Publikum na projektoru vidí pouze čistý snímek.",
      blok: 1
    },
    {
      id: "22-04",
      typ: "abcd",
      otazka: "Které nastavení v `Soubor → Možnosti → Uložit` zajistí, aby se vámi zvolený méně běžný font na školním či cizím počítači nerozpadl?",
      moznosti: [
        "`Zapnout automatické opravy`",
        "`Zvýšit počet kroků zpět na 150`",
        "`Vložit písma do souboru`",
        "`Přepnout poměr stran na 4:3`"
      ],
      spravne: 2,
      vysvetleni: "Zaškrtnutím `Vložit písma do souboru` (ideálně všech znaků) se použité řezy písem přibalí přímo dovnitř `.pptx`. Na cizím PC tak nedojde k náhradě fontu a rozhození řádkování.",
      blok: 2
    },
    {
      id: "22-05",
      typ: "abcd",
      otazka: "Jaký poměr stran snímku je výchozím standardem pro současné širokoúhlé projektory, monitory a televizory?",
      moznosti: [
        "`4:3` (`25,4 × 19,05 cm`)",
        "`1:1` (`20 × 20 cm`)",
        "`21:9` (`45 × 19 cm`)",
        "`16:9` (`33,867 × 19,05 cm`)"
      ],
      spravne: 3,
      vysvetleni: "Současná zobrazovací technika používá širokoúhlý formát `16:9`. Starší poměr `4:3` se dnes uplatňuje už jen u zastaralých projektorů nebo vybraných tiskových podkladů.",
      blok: 2
    },
    {
      id: "22-06",
      typ: "karta",
      otazka: "Co vyjadřuje pravidlo `6×6`, jaká je doporučená minimální velikost běžného textu a jaký kontrast barev volíte do světlé učebny?",
      odpoved: "Pravidlo `6×6` doporučuje max. `6` řádků (bodů) na snímek a max. `6` slov na řádek. Základní text má mít alespoň `20–24 pt` (nikdy pod `18 pt`) a do osvětlené učebny se nejlépe hodí tmavý text na světlém pozadí.",
      blok: 3
    },
    {
      id: "22-07",
      typ: "abcd",
      otazka: "Kterou klávesovou zkratkou vložíte v PowerPointu pevnou (nezalomitelnou) mezeru za jednoslabičnou předložku `v`, `k`, `s` nebo `z`?",
      moznosti: [
        "`Ctrl+Shift+Mezerník`",
        "`Ctrl+Enter`",
        "`Shift+Enter`",
        "`Ctrl+M`"
      ],
      spravne: 0,
      vysvetleni: "Česká typografie nedovoluje ponechat neslabičné předložky samotné na konci řádku. Pevná mezera (`Ctrl+Shift+Mezerník`) je spojí s následujícím slovem, takže se zalomí společně.",
      blok: 3
    },
    {
      id: "22-08",
      typ: "pn",
      otazka: "Vkládání textu do zástupných symbolů rozložení (`Placeholders`) namísto ručně nakreslených textových polí zaručuje propisování do `Osnovy` a dědění změn z `Předlohy snímků`.",
      spravne: true,
      vysvetleni: "Zástupné symboly jsou navázány přímo na kostru rozložení a předlohy. Díky tomu lze texty snadno spravovat v `Zobrazení osnovy` a rozhozený snímek kdykoli srovnat funkcí `Obnovit` (`Reset`).",
      blok: 4
    },
    {
      id: "22-09",
      typ: "abcd",
      otazka: "Jaké dvě klávesové zkratky slouží v PowerPointu pro vložení nového snímku a pro okamžité zduplikování vybraného snímku či objektu?",
      moznosti: [
        "`Ctrl+N` pro nový snímek a `Ctrl+C` pro duplikaci",
        "`Ctrl+M` pro nový snímek a `Ctrl+D` pro duplikaci",
        "`Ctrl+T` pro nový snímek a `Ctrl+G` pro duplikaci",
        "`F5` pro nový snímek a `Shift+F5` pro duplikaci"
      ],
      spravne: 1,
      vysvetleni: "`Ctrl+M` vloží nový snímek za aktuální pozici (zatímco `Ctrl+N` zakládá celou novou prezentaci). `Ctrl+D` rychle zduplikuje označený snímek, tvar nebo obrázek.",
      blok: 4
    },
    {
      id: "22-10",
      typ: "karta",
      otazka: "K čemu slouží v PowerPointu `Vodítka` (`Guides`), `Podokno výběru` (`Selection Pane`) a nástroj `Sloučit tvary`?",
      odpoved: "`Vodítka` drží jednotné okraje a osy napříč snímky, `Podokno výběru` řídí pořadí vrstev, viditelnost a názvy objektů a `Sloučit tvary` (`Sjednocení`, `Odečtení`, `Průnik`) vytváří vlastní piktogramy či výřezy fotek.",
      blok: 5
    },
    {
      id: "22-11",
      typ: "abcd",
      otazka: "Který nástroj v paletě barev PowerPointu umožní nabrat přesný barevný odstín přímo z vloženého loga či fotografie na snímku?",
      moznosti: [
        "`Návrhář` (`Designer`)",
        "`Seskupit` (`Ctrl+G`)",
        "`Kapátko` (`Eyedropper`)",
        "`Kontrola přístupnosti`"
      ],
      spravne: 2,
      vysvetleni: "`Kapátko` sebere přesnou barvu z libovolného pixelu na snímku (např. z firemního loga). Pomáhá tak barevně sjednotit tvary, nadpisy i datové řady grafů.",
      blok: 5
    },
    {
      id: "22-12",
      typ: "abcd",
      otazka: "Kam v `MS PowerPoint` umístíte školní logo a číslo snímku, aby se hromadně propsaly do všech rozložení a nešlo je omylem posunout při běžném psaní obsahu?",
      moznosti: [
        "Ručně na každý jednotlivý snímek v režimu `Řazení snímků`.",
        "Do podokna `Poznámky přednášejícího` pod prvním snímkem.",
        "Do okna `Soubor → Možnosti → Upřesnit`.",
        "Na nejvyšší hlavní snímek v zobrazení `Předloha snímků` (`Slide Master`)."
      ],
      spravne: 3,
      vysvetleni: "Změny provedené na hlavním (horním) snímku v `Předloze snímků` se dědí do všech podřízených rozložení i snímků prezentace. Na běžném snímku jsou pak tyto prvky chráněny proti nechtěnému posunu.",
      blok: 6
    },
    {
      id: "22-13",
      typ: "pn",
      otazka: "Poklepáním na soubor šablony s příponou `.potx` otevře PowerPoint samotný původní soubor šablony a změny jej rovnou přepíší.",
      spravne: false,
      vysvetleni: "Šablona `.potx` při běžném otevření vždy vytvoří novou nepojmenovanou prezentaci (`Prezentace1`), takže původní vzorová šablona zůstane chráněna před náhodným přepsáním.",
      blok: 6
    },
    {
      id: "22-14",
      typ: "karta",
      otazka: "Jaký je rozdíl mezi soubory prezentace s příponami `.pptx`, `.potx`, `.ppsx` a `.thmx`?",
      odpoved: "`.pptx` je upravitelná prezentace, `.potx` je šablona zakládající novou prezentaci, `.ppsx` se spouští přímo do promítání na celou obrazovku a `.thmx` je uložený motiv (barvy, písma, efekty).",
      blok: 6
    }
  ]
});

/* ============================ 23. MS PowerPoint II ============================ */
window.AS_QUIZ.push({
  qid: 23,
  items: [
    {
      id: "23-01",
      typ: "abcd",
      otazka: "Jak v PowerPointu nejúčinněji zmenšíte velikost prezentace nafouknuté velkými fotografiemi (např. z `80 MB` pod `6 MB`), aniž by se zhoršila čitelnost na projektoru?",
      moznosti: [
        "Nástrojem `Komprimovat obrázky` (např. na `150 ppi`) se zaškrtnutím `Odstranit oříznuté oblasti` pro všechny obrázky.",
        "Přepnutím zobrazení z `Normální` na `Zobrazení osnovy`.",
        "Skrytím všech snímků s fotografiemi funkcí `Skrýt snímek`.",
        "Uložením souboru s příponou `.potm` místo `.pptx`."
      ],
      spravne: 0,
      vysvetleni: "Funkce `Formát obrázku → Komprimovat obrázky` zahodí skryté oříznuté okraje a přepočítá zbytečně obří rozlišení fotek na projekčních `150 ppi`. Tím radikálně klesne datová velikost a zrychlí se načítání.",
      blok: 1
    },
    {
      id: "23-02",
      typ: "abcd",
      otazka: "Co automaticky nastaví u vložené hudby na snímku předvolba `Přehrávat na pozadí`?",
      moznosti: [
        "Převede zvukovou stopu na textové titulky `.srt`.",
        "Spustí zvuk automaticky, přehrává jej nepřerušeně přes snímky ve smyčce a při projekci skryje ikonu reproduktoru.",
        "Připojí k prezentaci živý odkaz na `YouTube` bez uložení zvuku do souboru.",
        "Ořízne hudbu přesně na dobu pěti sekund pro první snímek."
      ],
      spravne: 1,
      vysvetleni: "Předvolba `Přehrávat na pozadí` na kartě `Přehrávání` jedním kliknutím aktivuje automatický start, běh `Přes snímky`, opakování až do zastavení a skrytí ikony během projekce.",
      blok: 1
    },
    {
      id: "23-03",
      typ: "abcd",
      otazka: "Jak přimějete přechod `Morfování` (`Morph`), aby plynule proměnil jeden objekt na snímku v úplně jiný tvar či obrázek na následujícím snímku?",
      moznosti: [
        "Oba objekty seskupíte zkratkou `Ctrl+G` na posledním snímku.",
        "Oba objekty vložíte do záhlaví v `Předloze podkladů`.",
        "Pojmenujete oba objekty v `Podokně výběru` identickým názvem začínajícím dvěma vykřičníky (např. `!!hlavni_prvek`).",
        "Nastavíte oběma snímkům zvuk přechodu a dobu trvání `10 sekund`."
      ],
      spravne: 2,
      vysvetleni: "Standardní `Morfování` sleduje shodné objekty zduplikovaného snímku. Pojmenování `!!nazev` v `Podokně výběru` řekne PowerPointu, aby plynule přetvořil i dva tvarově odlišné objekty.",
      blok: 2
    },
    {
      id: "23-04",
      typ: "pn",
      otazka: "Přechod (`Transition`) určuje efekt výměny celého snímku při přepnutí na další snímek, kdežto animace (`Animation`) řídí pohyb nebo zobrazení jednotlivých objektů na snímku.",
      spravne: true,
      vysvetleni: "Přechody se nastavují pro celý snímek na kartě `Přechody` (typicky jednotné jemné `Zeslabení`). Animace se aplikují na konkrétní nadpisy, odrážky, grafy či tvary na kartě `Animace`.",
      blok: 2
    },
    {
      id: "23-05",
      typ: "abcd",
      otazka: "Jak musíte postupovat, když chcete k objektu s již nastavenou úvodní animací `Přílet` přidat ještě druhou závěrečnou animaci `Zmizet`?",
      moznosti: [
        "Kliknout přímo do hlavní galerie animací na efekt `Zmizet`.",
        "Přepnout prezentaci do režimu `Kiosek`.",
        "Zkopírovat objekt do `Předlohy poznámek`.",
        "Použít tlačítko `Přidat animaci` (`Add Animation`), nikoli hlavní galerii efektů."
      ],
      spravne: 3,
      vysvetleni: "Kliknutí do hlavní galerie existující animaci objektu vždy přepíše. Pro řetězení více animací na jednom objektu (např. vstup + zvýraznění + odchod) slouží výhradně tlačítko `Přidat animaci`.",
      blok: 3
    },
    {
      id: "23-06",
      typ: "karta",
      otazka: "Vyjmenujte čtyři kategorie animací v `MS PowerPoint` a vysvětlete rozdíl mezi spuštěním `S předchozí` a `Po předchozí`.",
      odpoved: "Kategorie jsou `Úvodní`/Vstup (zelená), `Zvýraznění` (žlutá), `Závěrečné`/Ukončení (červená) a `Cesty pohybu`. `S předchozí` spustí efekt souběžně s předchozí akcí, kdežto `Po předchozí` automaticky naváže až po jejím dokončení.",
      blok: 3
    },
    {
      id: "23-07",
      typ: "abcd",
      otazka: "K čemu slouží v `Podokně animací` funkce `Aktivační událost` (`Trigger`)?",
      moznosti: [
        "Spustí animaci cílového objektu až ve chvíli, kdy uživatel klikne na konkrétní vybrané tlačítko či tvar na snímku.",
        "Automaticky ukončí prezentaci ihned po skončení první animace.",
        "Vytvoří z animovaných snímků video ve formátu `.mp4`.",
        "Skryje všechny hypertextové odkazy v tiskovém výstupu `.pdf`."
      ],
      spravne: 0,
      vysvetleni: "Spouštěč (`Trigger → Při kliknutí na`) umožňuje vytvářet interaktivní kvízy, popisky nebo odkrytí řešení až na konkrétní kliknutí na vybraný ovládací prvek.",
      blok: 3
    },
    {
      id: "23-08",
      typ: "pn",
      otazka: "Pokud na snímek vložíte hypertextový odkaz na externí tabulku `.xlsx` z jiného místa na disku, PowerPoint ji automaticky uloží dovnitř `.pptx`, takže odkaz po přenosu samotného `.pptx` na jiný počítač bez dalších souborů funguje.",
      spravne: false,
      vysvetleni: "Hypertextový odkaz pouze míří na cestu k externímu souboru. Pro spolehlivý přenos na jiný počítač uložte odkazovaný soubor před vložením odkazu do stejné složky a přenášejte celou složku (nebo použijte `Zabalit prezentaci`).",
      blok: 4
    },
    {
      id: "23-09",
      typ: "abcd",
      otazka: "Který nástroj na kartě `Vložení` vytvoří z vybraných oddílů interaktivní rozcestník, ze kterého lze kliknutím plynule vletět do kapitoly a poté se automaticky vrátit na přehled?",
      moznosti: [
        "`Snímek obrazovky`",
        "`Lupa` (`Zoom` – `Souhrnné přiblížení`)",
        "`Rovnice`",
        "`Předloha podkladů`"
      ],
      spravne: 1,
      vysvetleni: "Funkce `Lupa` (`Zoom`) umožňuje nelineární procházení prezentace podle zájmu publika. Po projití vybraného oddílu či snímku se pohled sám plynule vrátí na úvodní mapu.",
      blok: 4
    },
    {
      id: "23-10",
      typ: "abcd",
      otazka: "Jaké chování vynucuje parametr `Prohlíženo v kiosku (celá obrazovka)` v dialogu `Nastavit prezentaci`?",
      moznosti: [
        "Spustí prezentaci v malém okně se posuvníky a zastaví se na posledním snímku.",
        "Umožní pouze úpravu textů v zobrazení `Osnova` bez animací.",
        "Běží v nepřetržité smyčce až do stisku klávesy `Esc` a blokuje posun kliknutím myši mimo vložená akční tlačítka.",
        "Zobrazí publiku na projektoru i tajné poznámky přednášejícího s časomírou."
      ],
      spravne: 2,
      vysvetleni: "Režim kiosku je navržen pro bezobslužné informační obrazovky a veletrhy. Prezentace přechází automaticky podle nastaveného časování nebo jen přes akční tlačítka a opakuje se dokola.",
      blok: 5
    },
    {
      id: "23-11",
      typ: "karta",
      otazka: "Co všechno zobrazuje `Režim prezentujícího` (`Presenter View`, `Alt+F5`) lektorovi na jeho monitoru oproti publiku?",
      odpoved: "Publikum vidí pouze čistý promítaný snímek. Lektor na svém displeji sleduje aktuální snímek, náhled příštího snímku, poznámky řečníka, ubíhající časomíru, kreslicí pero/laser a přehled všech snímků.",
      blok: 5
    },
    {
      id: "23-12",
      typ: "abcd",
      otazka: "Kterou klávesou během promítání na celou obrazovku dočasně zčernáte plátno a jakou zkratkou zapnete kreslicí pero?",
      moznosti: [
        "`W` pro zčernání a `Ctrl+H` pro pero",
        "`Esc` pro zčernání a `F5` pro pero",
        "`Shift+F5` pro zčernání a `Alt+F5` pro pero",
        "`B` (nebo tečka) pro zčernání a `Ctrl+P` pro kreslicí pero"
      ],
      spravne: 3,
      vysvetleni: "Klávesa `B` (Black) zčerná obrazovku a `W` (White) ji zbělí, aby se pozornost vrátila k mluvčímu. `Ctrl+P` zapne pero pro zvýraznění v grafech a `E` tahy smaže.",
      blok: 5
    },
    {
      id: "23-13",
      typ: "pn",
      otazka: "Funkce `Soubor → Exportovat → Vytvořit video` dokáže vyrenderovat prezentaci včetně přechodů, animací, hudby i nahraného komentáře do souboru `.mp4` až v rozlišení `4K Ultra HD`.",
      spravne: true,
      vysvetleni: "Export do videa převede celou prezentaci (včetně časování či záznamu z karty `Nahrávání`) do univerzálního videa `.mp4` nebo `.wmv`. Hodí se tak pro samostudium či publikování na web.",
      blok: 6
    },
    {
      id: "23-14",
      typ: "karta",
      otazka: "K čemu slouží nástroje `Zabalit prezentaci na disk CD` (`Package for Presentation`) a předexportní `Kontrola dokumentu`?",
      odpoved: "`Zabalit prezentaci` shromáždí do jedné přenosné složky prezentaci, odkazovaná média i vložená písma. `Kontrola dokumentu` před odesláním vymaže soukromé poznámky lektora, jméno autora a skryté snímky.",
      blok: 6
    }
  ]
});
