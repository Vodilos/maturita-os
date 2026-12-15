window.PRG_QUESTIONS = window.PRG_QUESTIONS || [];

/* ============================ 7. XHTML – syntaxe, DOCTYPE, kostra a rozcestník ============================ */
window.PRG_QUESTIONS.push({
  id: 7,
  skupina: "XHTML & CSS",
  nazev: "XHTML – pravidla syntaxe, povinná hlavička DOCTYPE, sémantická kostra a úvodní rozcestníková stránka podle předlohy",
  bloky: [
    {
      nadpis: "Úvod – proč XHTML a struktura zadání rozcestníku",
      minuty: 20,
      body: [
        "Podstata standardu XHTML: `XHTML 1.0` (`Extensible HyperText Markup Language`) je přeformulování jazyka `HTML 4.01` podle přísných syntaktických pravidel jazyka `XML`, které vynucuje čistý, jednoznačný a strojově validní kód.",
        "Role u maturitní zkoušky: zadání praktické maturity výslovně požaduje znalost `XHTML`, `CSS`, `JavaScriptu` a `PHP`, kde je úvodní stránka psána tak, aby věrně odpovídala přiložené grafické předloze.",
        "Účel úvodní stránky: `index.html` slouží jako přehledný rozcestník (`landing page`), který návštěvníka uvítá, představí téma webu a nabídne přímé odkazy na obě varianty řešení (`varianta-a.php` i `varianta-b.php`).",
        "Oddělení obsahu a vzhledu: značky `XHTML` definují výhradně logický význam prvků (nadpis, odstavec, seznam, odkaz, obrázek), zatímco barvy, rozměry a rozložení patří do `CSS`.",
        "Výhoda přísné disciplíny: kdo dokáže napsat bezchybný `XHTML 1.0 Strict` dokument bez jediného varování validátoru, snadno se vyhne chybám zobrazení napříč prohlížeči i v moderním `HTML5`."
      ],
      priklady: [
        "Rozdíl tolerance v praxi: v nevalidním `HTML` prohlížeč často domyslí chybějící uzavírací `</p>`, ale v přísném `XML` režimu `application/xhtml+xml` jediný neuzavřený tag vyvolá chybu vykreslení celé stránky.",
        "Struktura rozcestníku `index.html`: horní hlavička s názvem projektu, krátký úvodní text, dva vedle sebe stojící náhledové boxy s ilustračními obrázky a odkazy na `varianta-a.php` a `varianta-b.php` plus autorská patička."
      ]
    },
    {
      nadpis: "Povinná hlavička DOCTYPE, jmenný prostor a kódování UTF-8",
      minuty: 35,
      body: [
        "Deklarace DOCTYPE: úplně první řádek souboru musí obsahovat definici typu dokumentu `<!DOCTYPE html ...>`, která prohlížeči i validátoru sdělí použitou normu a zapne tzv. `standardní režim` (`Standards Mode`) místo chybového `Quirks Mode`.",
        "XHTML 1.0 Strict vs. Transitional: varianta `Strict` zakazuje zastaralé vzhledové značky (`<font>`, `<center>`) a atributy (`target`, `align`, `bgcolor`), zatímco `Transitional` je dočasně toleruje kvůli starším webům; u maturity preferujeme `Strict`.",
        "Volitelná XML deklarace: `<?xml version=\"1.0\" encoding=\"utf-8\"?>` se smí uvést nad `DOCTYPE`, avšak v kombinaci se `Smart` soubory či `PHP` a staršími prohlížeči se často vynechává, aby první řádek začínal přímo `<!DOCTYPE>`.",
        "Kořenový prvek a jmenný prostor: značka `<html>` musí v `XHTML` povinně nést atribut `xmlns=\"http://www.w3.org/1999/xhtml\"` a deklaraci jazyka `xml:lang=\"cs\" lang=\"cs\"` pro správné dělení slov a čtečky.",
        "Povinná hlavička head: uvnitř `<head>` nesmí chybět `<meta http-equiv=\"Content-Type\" content=\"text/html; charset=utf-8\" />` pro českou diakritiku, popisný `<title>` a připojení stylů přes `<link ... />`.",
        "Uložení souboru v UTF-8: editor kódu (`VS Code`, `PSPad`, `Notepad++`) musí soubor uložit v kódování `UTF-8 bez BOM`, aby před `<!DOCTYPE>` nevznikly neviditelné bajty narušující validitu či `PHP` hlavičky."
      ],
      priklady: [
        "Úplná hlavička XHTML 1.0 Strict: začíná řádkem `<!DOCTYPE html PUBLIC \"-//W3C//DTD XHTML 1.0 Strict//EN\" \"http://www.w3.org/TR/xhtml1/DTD/xhtml1-strict.dtd\">` následovaným `<html xmlns=\"http://www.w3.org/1999/xhtml\" xml:lang=\"cs\" lang=\"cs\">`.",
        "Dopad chybějícího DOCTYPE: bez `DOCTYPE` přepne prohlížeč do `Quirks Mode`, kde se šířka boxů a centrování přes `margin: 0 auto` počítají chybně a rozvržení se rozpadne."
      ]
    },
    {
      nadpis: "Přísná pravidla syntaxe XHTML oproti HTML",
      minuty: 35,
      body: [
        "Malá písmena u značek a atributů: na rozdíl od necitlivého `HTML 4` musí být všechny názvy elementů i atributů v `XHTML` psány výhradně malými písmeny (např. `<div id=\"hlavicka\">`, nikoli `<DIV ID=\"hlavicka\">`).",
        "Povinné uzavírání všech prvků: každý párový tag včetně `<p>`, `<li>`, `<td>` nebo `<th>` musí mít svůj přesný uzavírací protějšek (`</p>`, `</li>`, `</td>`, `</th>`).",
        "Uzavírání prázdných (nepárových) značek: elementy bez vnitřního obsahu se zapisují jako samouzavírací s mezerou před lomítkem kvůli zpětné kompatibilitě – `<br />`, `<hr />`, `<meta ... />`, `<link ... />`, `<img ... />`, `<input ... />`.",
        "Správné vnořování prvků: značky se musí uzavírat v opačném pořadí, než v jakém byly otevřeny (platí `<strong><em>text</em></strong>`, nikoli překřížené `<strong><em>text</strong></em>`).",
        "Hodnoty atributů v uvozovkách: každá hodnota atributu musí být uzavřena v uvozovkách (`class=\"karta\"`, `width=\"320\"`), a dokonce i booleovské atributy nesou hodnotu (`disabled=\"disabled\"`, `selected=\"selected\"`, `checked=\"checked\"`).",
        "Escapování speciálních znaků: znak `&` v textu i v `URL` odkazech se zapisuje jako entita `&amp;`, znak menší než jako `&lt;`, autorské právo jako `&copy;` a vložené skripty či styly se obalují sekcí `CDATA`."
      ],
      priklady: [
        "Oprava nevalidního obrázku a odkazu: místo `<IMG src=foto.jpg border=0>` zapíšeme v `XHTML` přesně `<img src=\"foto.jpg\" alt=\"Ukázka zapojení\" width=\"320\" height=\"200\" />` a ohraničení vyřešíme v `CSS`.",
        "Oprava atributu v URL a seznamu: parametr `stranka.php?a=1&b=2` zapíšeme jako `stranka.php?a=1&amp;b=2` a u vnořeného podseznamu uzavřeme `<ul>...</ul>` uvnitř nadřazeného `<li>...</li>`."
      ]
    },
    {
      nadpis: "Sémantická kostra dokumentu a logické členění bloků",
      minuty: 40,
      body: [
        "Kostra v XHTML 1.0 vs. HTML5: protože `XHTML 1.0` ještě nezná značky `<header>`, `<nav>`, `<main>` a `<footer>`, vytváříme sémantickou kostru pomocí `<div id=\"...\">` se srozumitelnými identifikátory (`#stranka`, `#hlavicka`, `#menu`, `#obsah`, `#paticka`).",
        "Hierarchie nadpisů h1 až h6: na každé stránce je jediný hlavní nadpis `<h1>` vyjadřující téma celé stránky, na něj navazují podkapitoly `<h2>` a `<h3>` bez přeskakování úrovní a nikdy bez nadpisů jen pro zvětšení písma.",
        "Blokové a řádkové elementy: blokové prvky (`<div>`, `<p>`, `<h1>`, `<ul>`, `<table>`, `<form>`) tvoří vlastní obdélníkový blok pod sebou, zatímco řádkové prvky (`<span>`, `<a>`, `<strong>`, `<em>`, `<img />`) plynou uvnitř řádku.",
        "Pravidlo vnořování v Strict DTD: přímo uvnitř `<body>` nebo `<form>` v `XHTML 1.0 Strict` nesmí ležet volný text ani holý `<input />` či `<a>` – musí být obaleny blokovým elementem (`<div>`, `<p>`, `<fieldset>`).",
        "Odstavce, seznamy a tabulky: souvislý text patří do `<p>`, výčty a navigační menu do `<ul><li>...</li></ul>`, a tabulka `<table>` (s `<thead>`, `<tbody>`, `<tr>`, `<th>`, `<td>`) slouží výhradně pro tabulková data, nikoli pro rozvržení stránky."
      ],
      priklady: [
        "Čistá kostra stránky v XHTML 1.0: `<div id=\"stranka\"><div id=\"hlavicka\">...</div><div id=\"menu\"><ul>...</ul></div><div id=\"obsah\">...</div><div id=\"paticka\">...</div></div>`.",
        "Tabulka parametrů v obsahu: přehled generací počítačů označíme záhlavím `<tr><th>Generace</th><th>Období</th><th>Technologie</th></tr>`, aby byl obsah čitelný i bez připojeného `CSS`."
      ]
    },
    {
      nadpis: "Analýza předlohy a návrh úvodní rozcestníkové stránky",
      minuty: 45,
      body: [
        "Čtení grafické předlohy: před psaním kódu si předlohu rozměříme na hlavní zóny (horní pruh s titulkem, úvodní blok, dvě vedlejší karty pro Variantu A a Variantu B, informační prvek a spodní patičku).",
        "Zachování proporcí a zarovnání: sledujeme přibližné šířky bloků, odsazení (`padding` a `margin`), zarovnání nadpisů, typografii (patkové vs. bezpatkové písmo), barvy pozadí a ohraničení přesně podle předlohy.",
        "Zřetelné propojení na obě varianty: úvodní rozcestník `index.html` obsahuje jasně viditelné textové i tlačítkové odkazy `<a href=\"varianta-a.php\">` a `<a href=\"varianta-b.php\">` s popisem rozdílu mezi pevnou a fluidní verzí.",
        "Začlenění obrázků a popisků: náhledové karty doplníme přiloženými obrázky (`<img src=\"obrazek1.svg\" alt=\"...\" />`) se správným poměrem stran a srozumitelným textem `alt` pro případ nedostupnosti obrázku.",
        "Samostatnost souboru index.html: úvodní stránka má příponu `.html` (nevyžaduje běh `PHP` na úvodním rozcestníku, pokud zadání neříká jinak), takže se spolehlivě otevře přímo v prohlížeči i přes server.",
        "Připravenost pro JavaScript: prvkům na úvodní stránce přidělíme jednoznačné identifikátory (`id`), aby k nim mohl připojený `JavaScript` pohodlně připojit interaktivní kontrolu nebo nápovědu."
      ],
      priklady: [
        "Rozcestníkové karty vedle sebe: v `index.html` umístíme `<div class=\"rozcestnik-karty\">` se dvěma `<div class=\"karta-varianta\">`, kde levá karta odkazuje na `varianta-a.php` a pravá na `varianta-b.php`.",
        "Přesný soulad s předlohou: má-li předloha modrý horní pruh, vycentrovaný bílý box a dva panely s tenkým rámečkem, nastavíme přesně tyto geometrické a barevné vztahy místo vlastního experimentování."
      ]
    },
    {
      nadpis: "Validace XHTML kódu přes W3C a nejčastější chyby",
      minuty: 40,
      body: [
        "Použití validátoru W3C: konečnou kontrolu syntaxe provádíme nástrojem `validator.w3.org` (nahráním souboru nebo vložením kódu), přičemž cílem je výsledek `Passed` bez jediné chyby (`0 Errors`).",
        "Nejčastější chyba – neuzavřené tagy: zapomenuté lomítko u `<meta ... />`, `<link ... />`, `<br />` a `<img ... />` okamžitě vyvolá sérii kaskádových chyb na následujících řádcích.",
        "Chybějící povinné atributy: validátor `XHTML 1.0 Strict` přísně kontroluje přítomnost atributu `alt` u každého `<img>`, `type` u `<script type=\"text/javascript\">` i `<style type=\"text/css\">` a `action` u `<form>`.",
        "Duplicitní identifikátory id: stejné `id=\"polozka\"` se smí na jedné stránce vyskytnout pouze jednou; pro opakující se prvky (např. karty či tlačítka) vždy použijeme `class=\"polozka\"`.",
        "Nepovolené atributy ze Strict DTD: použití `target=\"_blank\"` na odkazu nebo `border=\"0\"` na obrázku projde jen v `Transitional`, ale ve `Strict` hlásí validátor chybu – nahrazujeme je v `CSS` nebo `JS`.",
        "Skrytá chyba znakové sady: neescapovaný znak `&` v textu (`XHTML & CSS` místo `XHTML &amp; CSS`) nebo v dotazu URL způsobí chybu parsování `XML` entity."
      ],
      priklady: [
        "Čtení hlášení validátoru: ukáže-li validátor chybu `element \"img\" undefined` nebo `end tag for \"head\" omitted`, bývá příčina o řádek výše v chybějícím `/>` u předchozího `<meta ... />`.",
        "Nahrazení duplicitního id třídou: místo dvou `<div id=\"karta\">` pro Variantu A a B použijeme `<div class=\"karta\" id=\"karta-a\">` a `<div class=\"karta\" id=\"karta-b\">`."
      ]
    },
    {
      nadpis: "Závěr – kontrola rozcestníku před navázáním CSS a PHP",
      minuty: 25,
      body: [
        "Kontrolní průchod kódu: před přechodem na tvorbu `varianta-a.php` a `varianta-b.php` zkontrolujeme `<!DOCTYPE>`, `xmlns`, `UTF-8`, malá písmena, uzavření tagů a funkčnost obou hlavních odkazů.",
        "Test bez stylů i se styly: stránka `index.html` musí dávat logický smysl i po vypnutí `CSS` (čistá hierarchie `h1`, `h2`, `p`, `ul`, `a`) a zároveň vizuálně kopírovat předlohu se zapnutým `CSS`.",
        "Jednotné pojmenování souborů: dbáme na malá písmena bez diakritiky a mezer (`index.html`, `varianta-a.php`, `varianta-b.php`, `menu.php`), aby odkazy fungovaly i na linuxovém serveru citlivém na velikost písmen.",
        "Připravenost pro navazující kroky: sémantická kostra z `index.html` nám usnadní stavbu jednotného obsahu pro obě varianty i pozdější vložení sdíleného PHP menu a patičky.",
        "Sebevědomá obhajoba u komise: student dokáže vysvětlit význam `DOCTYPE`, rozdíl mezi `Strict` a `Transitional`, pravidla `XHTML` i proč se odlišuje `id` od `class`."
      ],
      priklady: [
        "Rychlá ruční kontrola před uložením: prohlédněte zdrojový kód v prohlížeči (`Ctrl+U`) – prohlížeče barevně zvýrazní neuzavřené uvozovky či červeně podtrhnou rozbité značky.",
        "Proč nepoužít mezery v názvech: soubor `varianta a.php` by v `URL` vyžadoval kódování `%20` a snadno by způsobil nefunkční odkaz; zápis `varianta-a.php` s pomlčkou je bezproblémový."
      ]
    }
  ],
  ukazky: [
    {
      blok: 1,
      titulek: "Povinná hlavička XHTML 1.0 Strict s UTF-8 a připojením stylu",
      jazyk: "xhtml",
      kod: "<!DOCTYPE html PUBLIC \"-//W3C//DTD XHTML 1.0 Strict//EN\"\n  \"http://www.w3.org/TR/xhtml1/DTD/xhtml1-strict.dtd\">\n<html xmlns=\"http://www.w3.org/1999/xhtml\" xml:lang=\"cs\" lang=\"cs\">\n<head>\n  <meta http-equiv=\"Content-Type\" content=\"text/html; charset=utf-8\" />\n  <title>Historie výpočetní techniky – rozcestník</title>\n  <link rel=\"stylesheet\" type=\"text/css\" href=\"styl-uvod.css\" />\n</head>\n<body>\n  <div id=\"stranka\">\n    <h1>Historie výpočetní techniky</h1>\n  </div>\n</body>\n</html>"
    },
    {
      blok: 2,
      titulek: "Správný zápis prázdných značek, entit a vnořených seznamů v XHTML",
      jazyk: "xhtml",
      kod: "<div id=\"ukazka-syntaxe\">\n  <!-- Všechny značky malými písmeny, hodnoty v uvozovkách -->\n  <p>Standardy <strong>XHTML &amp; CSS</strong> oddělují obsah a vzhled.</p>\n  <p>První řádek textu.<br />Druhý řádek po zalomení.</p>\n  <img src=\"obrazek1.svg\" alt=\"Schéma vývoje počítačů\" width=\"320\" height=\"200\" />\n  <ul>\n    <li>Hlavní odkaz:\n      <ul>\n        <li><a href=\"varianta-a.php\">Varianta A (pevná šířka)</a></li>\n        <li><a href=\"varianta-b.php\">Varianta B (fluidní šířka)</a></li>\n      </ul>\n    </li>\n  </ul>\n</div>"
    },
    {
      blok: 3,
      titulek: "Sémantická kostra stránky v XHTML 1.0 Strict pomocí id a class",
      jazyk: "xhtml",
      kod: "<div id=\"stranka\">\n  <div id=\"hlavicka\">\n    <h1>Historie výpočetní techniky</h1>\n    <p class=\"podtitul\">Od reléových strojů po moderní procesory</p>\n  </div>\n  <div id=\"menu\">\n    <ul>\n      <li><a href=\"index.html\">Úvod</a></li>\n      <li><a href=\"varianta-a.php\">Varianta A</a></li>\n      <li><a href=\"varianta-b.php\">Varianta B</a></li>\n    </ul>\n  </div>\n  <div id=\"obsah\">\n    <h2>Přehled kapitol</h2>\n    <p>Hlavní textová sekce se sémantickým členěním nadpisů.</p>\n  </div>\n  <div id=\"paticka\">\n    <p>&copy; 2026 Jan Novák</p>\n  </div>\n</div>"
    },
    {
      blok: 4,
      titulek: "Úvodní rozcestníková stránka index.html s propojením na Variantu A i B",
      jazyk: "xhtml",
      kod: "<div id=\"rozcestnik\">\n  <div class=\"karta-varianta\" id=\"karta-a\">\n    <img src=\"obrazek1.svg\" alt=\"Náhled pevného rozvržení Varianty A\" width=\"320\" height=\"180\" />\n    <h2>Varianta A – pevná šířka</h2>\n    <p>Vycentrovaný kontejner 960 px s vodorovným horním navigačním menu.</p>\n    <p><a class=\"tlacitko\" href=\"varianta-a.php\">Přejít na Variantu A &rarr;</a></p>\n  </div>\n  <div class=\"karta-varianta\" id=\"karta-b\">\n    <img src=\"obrazek2.svg\" alt=\"Náhled fluidního rozvržení Varianty B\" width=\"320\" height=\"180\" />\n    <h2>Varianta B – šířka okna</h2>\n    <p>Pružný layout 100 % šířky okna se svislým bočním menu a jiným designem.</p>\n    <p><a class=\"tlacitko\" href=\"varianta-b.php\">Přejít na Variantu B &rarr;</a></p>\n  </div>\n</div>"
    },
    {
      blok: 4,
      titulek: "Základní CSS stylování karet rozcestníku podle předlohy",
      jazyk: "css",
      kod: "/* Základ rozcestníku v index.html */\nbody { margin: 0; padding: 24px; background-color: #eef2f7; font-family: Arial, sans-serif; color: #1e293b; }\n#stranka { max-width: 960px; margin: 0 auto; background-color: #ffffff; border: 1px solid #cbd5e1; }\n#hlavicka { background-color: #1e3a5f; color: #ffffff; padding: 24px; text-align: center; }\n#rozcestnik { display: flex; gap: 24px; padding: 24px; flex-wrap: wrap; }\n.karta-varianta { flex: 1 1 280px; border: 1px solid #cbd5e1; padding: 18px; background-color: #f8fafc; }\n.tlacitko { display: inline-block; padding: 10px 16px; background-color: #2563eb; color: #ffffff; text-decoration: none; font-weight: bold; }"
    },
    {
      blok: 5,
      titulek: "Validní formulář a obrázek bez zakázaných atributů v XHTML 1.0 Strict",
      jazyk: "xhtml",
      kod: "<!-- V Strict DTD musí být prvky formuláře v blokovém obalu (např. fieldset/p) -->\n<form action=\"varianta-a.php\" method=\"get\">\n  <fieldset>\n    <legend>Rychlý výběr varianty</legend>\n    <p>\n      <label for=\"volba\">Vyberte zobrazení:</label>\n      <select id=\"volba\" name=\"volba\">\n        <option value=\"a\" selected=\"selected\">Varianta A (960 px)</option>\n        <option value=\"b\">Varianta B (fluidní)</option>\n      </select>\n      <input type=\"submit\" value=\"Otevřít\" />\n    </p>\n  </fieldset>\n</form>"
    }
  ],
  ide: {
    engine: "web",
    zadani: "Vytvořte platný XHTML 1.0 Strict rozcestník `index.html` podle předlohy, který odkazuje na obě varianty webu (`varianta-a.php` a `varianta-b.php`), a připravte návaznou sedmisouborovou strukturu se sdíleným `menu.php` a `paticka.php`.",
    vzorce: [
      "Požadavek XHTML: `<!DOCTYPE html PUBLIC \"-//W3C//DTD XHTML 1.0 Strict//EN\" ...>`, `xmlns`, malá písmena, uzavřené prázdné značky (`<meta ... />`, `<img ... />`, `<link ... />`, `<br />`).",
      "Požadavek rozcestníku: `index.html` jasně propojený s `varianta-a.php` i `varianta-b.php` a odpovídající předloze.",
      "Požadavek modularizace: `menu.php` a `paticka.php` (copyright + jméno autora) bez obalovacích značek vložené přes `include`."
    ],
    soubory: [
      {
        nazev: "index.html",
        jazyk: "xhtml",
        prazdny: "<!-- Napište kód index.html -->\n",
        kostra: "<!DOCTYPE html PUBLIC \"-//W3C//DTD XHTML 1.0 Strict//EN\"\n  \"http://www.w3.org/TR/xhtml1/DTD/xhtml1-strict.dtd\">\n<html xmlns=\"http://www.w3.org/1999/xhtml\" xml:lang=\"cs\" lang=\"cs\">\n<head>\n  <meta http-equiv=\"Content-Type\" content=\"text/html; charset=utf-8\" />\n  <title>Historie výpočetní techniky – úvod</title>\n</head>\n<body>\n  <div id=\"stranka\">\n    <div id=\"hlavicka\">\n      <h1>Historie výpočetní techniky</h1>\n    </div>\n    <!-- TODO: Doplňte dvě rozcestníkové karty s obrázky a odkazy na varianta-a.php a varianta-b.php -->\n  </div>\n</body>\n</html>\n",
        vzor: "<!DOCTYPE html PUBLIC \"-//W3C//DTD XHTML 1.0 Strict//EN\"\n  \"http://www.w3.org/TR/xhtml1/DTD/xhtml1-strict.dtd\">\n<html xmlns=\"http://www.w3.org/1999/xhtml\" xml:lang=\"cs\" lang=\"cs\">\n<head>\n  <meta http-equiv=\"Content-Type\" content=\"text/html; charset=utf-8\" />\n  <title>Historie výpočetní techniky – rozcestník</title>\n  <style type=\"text/css\">\n    body { margin: 0; padding: 24px 12px; background-color: #e8eef5; color: #1e293b; font-family: 'Segoe UI', Arial, sans-serif; line-height: 1.5; }\n    #stranka { max-width: 960px; margin: 0 auto; background-color: #ffffff; border: 1px solid #cbd5e1; }\n    #hlavicka { background-color: #1e3a5f; color: #ffffff; padding: 24px 28px; text-align: center; border-bottom: 4px solid #2563eb; }\n    #hlavicka h1 { margin: 0 0 6px 0; font-size: 28px; }\n    #hlavicka p { margin: 0; color: #dbeafe; }\n    #uvod-text { padding: 20px 28px 8px 28px; }\n    #rozcestnik { display: flex; flex-wrap: wrap; gap: 20px; padding: 12px 28px 24px 28px; }\n    .karta-varianta { flex: 1 1 280px; border: 1px solid #cbd5e1; background-color: #f8fafc; padding: 16px; }\n    .karta-varianta img { display: block; width: 100%; height: auto; border: 1px solid #cbd5e1; margin-bottom: 12px; }\n    .karta-varianta h2 { margin: 0 0 8px 0; font-size: 20px; color: #1e3a5f; }\n    .tlacitko { display: inline-block; padding: 10px 18px; background-color: #2563eb; color: #ffffff; text-decoration: none; font-weight: bold; }\n    .tlacitko-b { background-color: #0f4c3a; }\n    #js-panel { margin: 0 28px 20px 28px; padding: 12px 16px; background-color: #eff6ff; border-left: 4px solid #2563eb; }\n    #paticka { background-color: #f1f5f9; border-top: 1px solid #cbd5e1; padding: 14px 28px; text-align: center; font-size: 13px; color: #475569; }\n  </style>\n  <script type=\"text/javascript\">\n  //<![CDATA[\n    function zkontrolujRozliseni() {\n      var sirka = window.innerWidth || document.documentElement.clientWidth;\n      var vystup = document.getElementById('info-sirka');\n      if (sirka >= 980) {\n        vystup.innerHTML = 'Šířka okna: ' + sirka + ' px – pohodlně zobrazíte obě varianty včetně pevné 960 px.';\n      } else {\n        vystup.innerHTML = 'Šířka okna: ' + sirka + ' px – pro užší displej se lépe přizpůsobí fluidní Varianta B.';\n      }\n    }\n  //]]>\n  </script>\n</head>\n<body onload=\"zkontrolujRozliseni()\">\n  <div id=\"stranka\">\n    <div id=\"hlavicka\">\n      <h1>Historie výpočetní techniky</h1>\n      <p>Maturitní webová prezentace – úvodní rozcestníková stránka</p>\n    </div>\n    <div id=\"uvod-text\">\n      <p>Vítejte na rozcestníku projektu <strong>Historie výpočetní techniky</strong>. Zvolte si jednu ze dvou grafických variant se stejným obsahem a sdíleným PHP menu:</p>\n    </div>\n    <div id=\"rozcestnik\">\n      <div class=\"karta-varianta\" id=\"karta-a\">\n        <img src=\"obrazek1.svg\" alt=\"Ukázka schématu pro Variantu A\" width=\"320\" height=\"180\" />\n        <h2>Varianta A – pevná šířka</h2>\n        <p>Klasický centrovaný layout o pevné šířce <code>960 px</code> s vodorovným horním navigačním menu ve světlém provedení.</p>\n        <p><a class=\"tlacitko\" href=\"varianta-a.php\">Otevřít Variantu A &rarr;</a></p>\n      </div>\n      <div class=\"karta-varianta\" id=\"karta-b\">\n        <img src=\"obrazek2.svg\" alt=\"Ukázka schématu pro Variantu B\" width=\"320\" height=\"180\" />\n        <h2>Varianta B – šířka dle okna</h2>\n        <p>Fluidní rozvržení na <code>100 %</code> šířky okna prohlížeče se svislým bočním menu v tmavém kontrastním designu.</p>\n        <p><a class=\"tlacitko tlacitko-b\" href=\"varianta-b.php\">Otevřít Variantu B &rarr;</a></p>\n      </div>\n    </div>\n    <div id=\"js-panel\">\n      <p id=\"info-sirka\">Kontrola šířky okna pomocí JavaScriptu...</p>\n    </div>\n    <div id=\"paticka\">\n      <p>&copy; 2026 Jan Novák &ndash; Maturitní projekt XHTML, CSS, JS, PHP</p>\n    </div>\n  </div>\n</body>\n</html>\n"
      },
      {
        nazev: "menu.php",
        jazyk: "php",
        prazdny: "<!-- Napište kód menu.php -->\n",
        kostra: "<div id=\"menu\">\n  <ul>\n    <li><a href=\"index.html\">Úvodní rozcestník</a></li>\n    <!-- TODO: Přidejte odkazy na varianta-a.php a varianta-b.php -->\n  </ul>\n</div>\n",
        vzor: "<!-- Sdílená navigace bez vnější obálky HTML -->\n<div id=\"menu\">\n  <ul>\n    <li><a href=\"index.html\">Úvodní rozcestník</a></li>\n    <li><a href=\"varianta-a.php\">Varianta A (pevná)</a></li>\n    <li><a href=\"varianta-b.php\">Varianta B (fluidní)</a></li>\n    <li><a href=\"#uvod\">Vývoj počítačů</a></li>\n    <li><a href=\"#milniky\">Generace</a></li>\n    <li><a href=\"#galerie\">Galerie</a></li>\n  </ul>\n</div>\n"
      },
      {
        nazev: "paticka.php",
        jazyk: "php",
        prazdny: "<!-- Napište kód paticka.php -->\n",
        kostra: "<div id=\"paticka\">\n  <p><!-- TODO: Copyright a jméno autora --></p>\n</div>\n",
        vzor: "<!-- Opakující se patička s dynamickým rokem a jménem autora -->\n<div id=\"paticka\">\n  <p>&copy; <?php echo date('Y'); ?> Jan Novák &ndash; Všechna práva vyhrazena. | <a href=\"index.html\">Zpět na rozcestník</a></p>\n</div>\n"
      },
      {
        nazev: "varianta-a.php",
        jazyk: "php",
        prazdny: "<!-- Napište kód varianta-a.php -->\n",
        kostra: "<!DOCTYPE html PUBLIC \"-//W3C//DTD XHTML 1.0 Strict//EN\"\n  \"http://www.w3.org/TR/xhtml1/DTD/xhtml1-strict.dtd\">\n<html xmlns=\"http://www.w3.org/1999/xhtml\" xml:lang=\"cs\" lang=\"cs\">\n<head>\n  <meta http-equiv=\"Content-Type\" content=\"text/html; charset=utf-8\" />\n  <title>Historie výpočetní techniky – Varianta A</title>\n  <link rel=\"stylesheet\" type=\"text/css\" href=\"styl-a.css\" />\n</head>\n<body>\n  <div id=\"stranka\">\n    <?php include 'menu.php'; ?>\n    <div id=\"obsah\"><h1>Historie výpočetní techniky</h1></div>\n    <?php include 'paticka.php'; ?>\n  </div>\n</body>\n</html>\n",
        vzor: "<!DOCTYPE html PUBLIC \"-//W3C//DTD XHTML 1.0 Strict//EN\"\n  \"http://www.w3.org/TR/xhtml1/DTD/xhtml1-strict.dtd\">\n<html xmlns=\"http://www.w3.org/1999/xhtml\" xml:lang=\"cs\" lang=\"cs\">\n<head>\n  <meta http-equiv=\"Content-Type\" content=\"text/html; charset=utf-8\" />\n  <title>Historie výpočetní techniky – Varianta A</title>\n  <link rel=\"stylesheet\" type=\"text/css\" href=\"styl-a.css\" />\n</head>\n<body>\n  <div id=\"stranka\">\n    <div id=\"hlavicka\">\n      <h1>Historie výpočetní techniky</h1>\n      <p class=\"podtitul\">Od mechanických kalkulátorů k osobním počítačům a moderním mikroprocesorům</p>\n    </div>\n    <?php include 'menu.php'; ?>\n    <div id=\"obsah\">\n      <div id=\"uvod\" class=\"sekce\">\n        <h2>Počátky výpočetních strojů</h2>\n        <p>První automatizované výpočty stavěly na ozubených soukolích a děrných štítcích. Ve 40. letech 20. století je nahradily elektronky v obřích sálových počítačích jako <strong>ENIAC</strong> a později tranzistory s integrovanými obvody.</p>\n      </div>\n      <div id=\"milniky\" class=\"sekce\">\n        <h2>Hlavní generace počítačů</h2>\n        <table class=\"tabulka-generace\">\n          <thead>\n            <tr><th>Generace</th><th>Období</th><th>Hlavní součástka</th></tr>\n          </thead>\n          <tbody>\n            <tr><td>1. generace</td><td>1945&ndash;1956</td><td>Elektronky</td></tr>\n            <tr><td>2. generace</td><td>1956&ndash;1963</td><td>Tranzistory</td></tr>\n            <tr><td>3. generace</td><td>1964&ndash;1971</td><td>Integrované obvody</td></tr>\n            <tr><td>4. generace</td><td>1971&ndash;současnost</td><td>Mikroprocesory</td></tr>\n          </tbody>\n        </table>\n      </div>\n      <div id=\"galerie\" class=\"sekce\">\n        <h2>Obrazová dokumentace</h2>\n        <div class=\"obrazky-rada\">\n          <div class=\"obrazek-box\">\n            <img src=\"obrazek1.svg\" alt=\"Ilustrační schéma rané výpočetní techniky\" width=\"320\" height=\"200\" />\n            <p>Obr. 1: Přechod od elektronek k integrovaným obvodům.</p>\n          </div>\n          <div class=\"obrazek-box\">\n            <img src=\"obrazek2.svg\" alt=\"Ilustrační schéma osobních počítačů\" width=\"320\" height=\"200\" />\n            <p>Obr. 2: Nástup mikroprocesorů a osobních stanic.</p>\n          </div>\n        </div>\n      </div>\n    </div>\n    <?php include 'paticka.php'; ?>\n  </div>\n</body>\n</html>\n"
      },
      {
        nazev: "styl-a.css",
        jazyk: "css",
        prazdny: "/* Napište styly styl-a.css */\n",
        kostra: "body { font-family: Arial, sans-serif; }\n#stranka { width: 960px; margin: 0 auto; }\n",
        vzor: "/* Varianta A: pevná šířka 960 px + vodorovné horní menu */\nbody { margin: 0; padding: 20px 0; background-color: #e8eef5; color: #1e293b; font-family: 'Segoe UI', Arial, sans-serif; line-height: 1.6; }\n#stranka { width: 960px; margin: 0 auto; background-color: #ffffff; border: 1px solid #cbd5e1; }\n#hlavicka { background-color: #1e3a5f; color: #ffffff; padding: 24px 30px; }\n#hlavicka h1 { margin: 0 0 6px 0; font-size: 28px; }\n.podtitul { margin: 0; color: #bfdbfe; }\n#menu { background-color: #2563eb; padding: 0 20px; }\n#menu ul { list-style: none; margin: 0; padding: 0; display: flex; flex-wrap: wrap; }\n#menu li { display: inline-block; margin: 0; }\n#menu a { display: inline-block; padding: 12px 16px; color: #ffffff; text-decoration: none; font-weight: bold; }\n#menu a:hover { background-color: #1d4ed8; }\n#obsah { padding: 24px 30px; }\n.sekce { margin-bottom: 24px; }\n.sekce h2 { color: #1e3a5f; border-bottom: 2px solid #e2e8f0; padding-bottom: 6px; }\n.tabulka-generace { width: 100%; border-collapse: collapse; margin-top: 10px; }\n.tabulka-generace th, .tabulka-generace td { border: 1px solid #cbd5e1; padding: 8px 12px; text-align: left; }\n.tabulka-generace th { background-color: #eff6ff; color: #1e3a5f; }\n.obrazky-rada { display: flex; gap: 20px; }\n.obrazek-box { flex: 1; background-color: #f8fafc; border: 1px solid #cbd5e1; padding: 12px; }\n.obrazek-box img { display: block; width: 100%; height: auto; }\n#paticka { background-color: #f1f5f9; border-top: 2px solid #2563eb; padding: 14px 30px; font-size: 13px; color: #475569; }\n"
      },
      {
        nazev: "varianta-b.php",
        jazyk: "php",
        prazdny: "<!-- Napište kód varianta-b.php -->\n",
        kostra: "<!DOCTYPE html PUBLIC \"-//W3C//DTD XHTML 1.0 Strict//EN\"\n  \"http://www.w3.org/TR/xhtml1/DTD/xhtml1-strict.dtd\">\n<html xmlns=\"http://www.w3.org/1999/xhtml\" xml:lang=\"cs\" lang=\"cs\">\n<head>\n  <meta http-equiv=\"Content-Type\" content=\"text/html; charset=utf-8\" />\n  <title>Historie výpočetní techniky – Varianta B</title>\n  <link rel=\"stylesheet\" type=\"text/css\" href=\"styl-b.css\" />\n</head>\n<body>\n  <div id=\"stranka\">\n    <?php include 'menu.php'; ?>\n    <div id=\"obsah\"><h1>Historie výpočetní techniky</h1></div>\n    <?php include 'paticka.php'; ?>\n  </div>\n</body>\n</html>\n",
        vzor: "<!DOCTYPE html PUBLIC \"-//W3C//DTD XHTML 1.0 Strict//EN\"\n  \"http://www.w3.org/TR/xhtml1/DTD/xhtml1-strict.dtd\">\n<html xmlns=\"http://www.w3.org/1999/xhtml\" xml:lang=\"cs\" lang=\"cs\">\n<head>\n  <meta http-equiv=\"Content-Type\" content=\"text/html; charset=utf-8\" />\n  <title>Historie výpočetní techniky – Varianta B</title>\n  <link rel=\"stylesheet\" type=\"text/css\" href=\"styl-b.css\" />\n</head>\n<body>\n  <div id=\"stranka\">\n    <div id=\"hlavicka\">\n      <h1>Historie výpočetní techniky</h1>\n      <p class=\"podtitul\">Od mechanických kalkulátorů k osobním počítačům a moderním mikroprocesorům</p>\n    </div>\n    <?php include 'menu.php'; ?>\n    <div id=\"obsah\">\n      <div id=\"uvod\" class=\"sekce\">\n        <h2>Počátky výpočetních strojů</h2>\n        <p>První automatizované výpočty stavěly na ozubených soukolích a děrných štítcích. Ve 40. letech 20. století je nahradily elektronky v obřích sálových počítačích jako <strong>ENIAC</strong> a později tranzistory s integrovanými obvody.</p>\n      </div>\n      <div id=\"milniky\" class=\"sekce\">\n        <h2>Hlavní generace počítačů</h2>\n        <table class=\"tabulka-generace\">\n          <thead>\n            <tr><th>Generace</th><th>Období</th><th>Hlavní součástka</th></tr>\n          </thead>\n          <tbody>\n            <tr><td>1. generace</td><td>1945&ndash;1956</td><td>Elektronky</td></tr>\n            <tr><td>2. generace</td><td>1956&ndash;1963</td><td>Tranzistory</td></tr>\n            <tr><td>3. generace</td><td>1964&ndash;1971</td><td>Integrované obvody</td></tr>\n            <tr><td>4. generace</td><td>1971&ndash;současnost</td><td>Mikroprocesory</td></tr>\n          </tbody>\n        </table>\n      </div>\n      <div id=\"galerie\" class=\"sekce\">\n        <h2>Obrazová dokumentace</h2>\n        <div class=\"obrazky-rada\">\n          <div class=\"obrazek-box\">\n            <img src=\"obrazek1.svg\" alt=\"Ilustrační schéma rané výpočetní techniky\" width=\"320\" height=\"200\" />\n            <p>Obr. 1: Přechod od elektronek k integrovaným obvodům.</p>\n          </div>\n          <div class=\"obrazek-box\">\n            <img src=\"obrazek2.svg\" alt=\"Ilustrační schéma osobních počítačů\" width=\"320\" height=\"200\" />\n            <p>Obr. 2: Nástup mikroprocesorů a osobních stanic.</p>\n          </div>\n        </div>\n      </div>\n    </div>\n    <?php include 'paticka.php'; ?>\n  </div>\n</body>\n</html>\n"
      },
      {
        nazev: "styl-b.css",
        jazyk: "css",
        prazdny: "/* Napište styly styl-b.css */\n",
        kostra: "body { font-family: Georgia, serif; }\n#stranka { width: 100%; }\n",
        vzor: "/* Varianta B: fluidní šířka 100 % okna + svislé boční menu + odlišná paleta a patkové písmo */\nbody { margin: 0; padding: 0; background-color: #1a1815; color: #f5efe6; font-family: Georgia, 'Times New Roman', serif; line-height: 1.65; }\n#stranka { width: 100%; margin: 0; display: flex; flex-wrap: wrap; align-items: stretch; }\n#hlavicka { width: 100%; box-sizing: border-box; background-color: #0f3d2e; color: #fef3c7; padding: 22px 28px; border-bottom: 4px solid #d97706; }\n#hlavicka h1 { margin: 0 0 6px 0; font-size: 30px; letter-spacing: 0.5px; }\n.podtitul { margin: 0; color: #fde68a; font-style: italic; }\n#menu { width: 220px; flex: 0 0 220px; background-color: #26211c; border-right: 3px solid #d97706; padding: 16px 0; box-sizing: border-box; }\n#menu ul { list-style: none; margin: 0; padding: 0; display: block; }\n#menu li { display: block; border-bottom: 1px solid #3f372e; }\n#menu a { display: block; padding: 12px 20px; color: #fcd34d; text-decoration: none; font-family: 'Courier New', monospace; font-weight: bold; }\n#menu a:hover { background-color: #0f3d2e; color: #ffffff; }\n#obsah { flex: 1; min-width: 0; padding: 26px 32px; background-color: #201c17; box-sizing: border-box; }\n.sekce { margin-bottom: 26px; }\n.sekce h2 { color: #fbbf24; border-bottom: 2px dashed #d97706; padding-bottom: 6px; }\n.tabulka-generace { width: 100%; border-collapse: collapse; margin-top: 10px; }\n.tabulka-generace th, .tabulka-generace td { border: 1px solid #574c41; padding: 10px 12px; text-align: left; }\n.tabulka-generace th { background-color: #0f3d2e; color: #fef3c7; }\n.obrazky-rada { display: flex; flex-wrap: wrap; gap: 20px; }\n.obrazek-box { flex: 1 1 240px; background-color: #2b251f; border: 2px solid #0f3d2e; padding: 12px; }\n.obrazek-box img { display: block; width: 100%; height: auto; }\n#paticka { width: 100%; box-sizing: border-box; background-color: #12100d; border-top: 3px solid #0f3d2e; padding: 14px 28px; color: #d6cfc2; font-size: 13px; }\n#paticka a { color: #fcd34d; }\n@media (max-width: 640px) { #menu { width: 100%; flex: 1 0 100%; border-right: none; border-bottom: 3px solid #d97706; } }\n"
      }
    ]
  },
  checklist: [
    "První řádek souboru obsahuje platnou hlavičku `<!DOCTYPE html ...>` (`XHTML 1.0 Strict` nebo `Transitional`).",
    "Kořenová značka `<html>` definuje `xmlns=\"http://www.w3.org/1999/xhtml\"` a jazyk `xml:lang=\"cs\" lang=\"cs\"`.",
    "Hlavička `<head>` obsahuje `<meta http-equiv=\"Content-Type\" content=\"text/html; charset=utf-8\" />` a soubor je v `UTF-8`.",
    "Všechny názvy značek a atributů jsou psány malými písmeny a hodnoty atributů jsou v uvozovkách.",
    "Všechny prázdné značky jsou správně uzavřeny (`<meta ... />`, `<link ... />`, `<img ... />`, `<br />`) a párové správně vnořeny.",
    "Každý obrázek `<img ... />` obsahuje smysluplný atribut `alt` a zadané rozměry.",
    "Úvodní stránka `index.html` odpovídá předloze a obsahuje funkční odkazy na `varianta-a.php` i `varianta-b.php`."
  ],
  doplnujici: [
    "Jaký je hlavní rozdíl mezi `XHTML 1.0 Strict`, `XHTML 1.0 Transitional` a moderním `HTML5` z hlediska syntaxe a validace?",
    "Co způsobí v prohlížeči vynechání hlavičky `<!DOCTYPE>` (`Standards Mode` vs. `Quirks Mode`)?",
    "Vyjmenujte alespoň pět povinných syntaktických pravidel jazyka `XHTML` (velikost písmen, uvozovky, prázdné tagy, vnořování, entity).",
    "Proč se v `XHTML` u prázdných značek píše mezera před lomítkem (např. `<br />`) a k čemu slouží atribut `xmlns`?",
    "Jaký je rozdíl mezi identifikátorem `id` a třídou `class` a proč nesmí být na stránce dvě stejná `id`?",
    "Jak postupujete při ladění situace, kdy validátor `W3C` ohlásí desítky chyb kvůli jediné drobné chybě na začátku dokumentu?"
  ]
});

/* ============================ 8. Varianta A webu – pevná šířka a vodorovné horní menu ============================ */
window.PRG_QUESTIONS.push({
  id: 8,
  skupina: "XHTML & CSS",
  nazev: "Varianta A webu – pevná šířka stránek (fixed layout) a vodorovné horní navigační menu",
  bloky: [
    {
      nadpis: "Úvod – koncept pevné šířky (fixed layout) v CSS",
      minuty: 20,
      body: [
        "Definice pevného rozvržení: `fixed layout` fixuje celkovou šířku hlavní oblasti stránky v absolutních pixelech (typicky `960 px`, `980 px` nebo `1000 px`), takže se délka řádků a pozice sloupců nemění se změnou šířky okna.",
        "Historický důvod šířky 960 px: rozměr `960 px` bezpečně zapadá do standardního monitoru `1024×768` s rezervou pro posuvník a je dělitelný `2`, `3`, `4`, `5`, `6`, `8`, `10`, `12` i `16` pro snadné dělení sloupců.",
        "Role v maturitním zadání: **Varianta A** webu musí mít pevnou šířku stránek a horní vodorovné menu, zatímco obsah sdílí totožný s **Variantou B**.",
        "Výhody a nevýhody pevné šířky: návrhář má absolutní kontrolu nad zalomením řádků, zarovnáním obrázků a délkou řádků (`60–80` znaků); nevýhodou je vodorovný posuvník na úzkých mobilech.",
        "Připojení externího stylu: `varianta-a.php` připojuje soubor `styl-a.css` v hlavičce značkou `<link rel=\"stylesheet\" type=\"text/css\" href=\"styl-a.css\" />` bez zásahu do samotných dat."
      ],
      priklady: [
        "Srovnání čtení na širokém monitoru: na displeji `1920×1080` zůstane text v kontejneru `960 px` uprostřed v pohodlném sloupci, neroztáhne se přes celý monitor jako nečitelně dlouhé řádky.",
        "Proč externí styl `styl-a.css`: oddělení stylu do jediného souboru umožní změnit šířku, písmo i barvu celé **Varianty A** jediným zápisem pro všechny podstránky."
      ]
    },
    {
      nadpis: "Krabicový model CSS (box-sizing, margin, padding, border)",
      minuty: 35,
      body: [
        "Čtyři vrstvy box modelu: každý element tvoří obdélník složený z vnitřního obsahu (`width`/`height`), vnitřního odsazení (`padding`), rámečku (`border`) a vnějšího okraje (`margin`).",
        "Výpočet šířky v režimu content-box: výchozí hodnota `box-sizing: content-box` přičítá `padding` a `border` ke stanovené šířce `width`, takže kontejner s `width: 960px; padding: 20px;` zabere ve skutečnosti `1000 px`.",
        "Výhoda režimu border-box: vlastnost `box-sizing: border-box` zahrne `padding` i `border` dovnitř zadané `width`, takže dva sloupce s `width: 480px` a okrajem se vedle sebe vejdou do `960 px` bez přetečení.",
        "Reset výchozích okrajů prohlížeče: prohlížeče přidávají elementu `<body>` vlastní `margin` (obvykle `8 px`), proto styly začínáme nulováním `body { margin: 0; padding: 0; }` pro přesné lícování hlavičky a patičky.",
        "Slučování svislých okrajů: sousední horní a dolní okraje (`margin-bottom` a `margin-top`) se v běžném toku nesčítají, ale slévají do větší z obou hodnot (`margin collapsing`)."
      ],
      priklady: [
        "Příklad přetečení bez border-box: sloupec `width: 300px; padding: 15px; border: 2px solid #ccc;` má reálnou šířku `300 + 2×15 + 2×2 = 334 px`, což by vedle druhého sloupce rozbilo rozvržení `960 px`.",
        "Zkrácený zápis hodinových ručiček: pravidlo `padding: 10px 20px 15px 20px;` nastavuje nahoře `10 px`, vpravo `20 px`, dole `15 px`, vlevo `20 px`."
      ]
    },
    {
      nadpis: "Vytvoření kontejneru pevné šířky a centrování stránky",
      minuty: 45,
      body: [
        "Hlavní obalovací div: celý obsah `varianta-a.php` (hlavička, menu, obsah, patička) vložíme do společného obalu `<div id=\"stranka\">` (nebo `#obal`), který drží jednotnou geometrii.",
        "Vycentrování blokového prvku: kombinace `width: 960px; margin: 0 auto;` nastaví horní a dolní okraj na `0` a levý s pravým na `auto`, čímž prohlížeč rovnoměrně rozdělí zbylé místo po stranách.",
        "Odlíšení těla a stránky: prvku `body` dáme jemně tónované pozadí (např. `#e8eef5`) a hlavnímu boxu `#stranka` bílou plochu (`#ffffff`) s jemným rámečkem `1px solid #cbd5e1` či stínem `box-shadow`.",
        "Chyba s pevnou výškou: u `#stranka` a `#obsah` NIKDY nenastavujeme pevnou výšku `height`, protože delší text či větší písmo by přeteklo přes patičku – výška se musí řídit obsahem (`min-height` jen volitelně).",
        "Hlavička banneru uvnitř 960 px: hlavička `#hlavicka` vyplní plnou šířku kontejneru (`960 px`), nese výrazný nadpis `<h1>` a případný podtitul s dostatečným vnitřním odsazením `padding: 24px 30px;`."
      ],
      priklady: [
        "Typické pravidlo pevného kontejneru: `#stranka { width: 960px; margin: 0 auto; background-color: #ffffff; border: 1px solid #cbd5e1; }` udrží stránku přesně uprostřed obrazovky.",
        "Proč nefunguje text-align: center pro box: `text-align: center` centruje jen řádkový obsah uvnitř bloku, nikoli samotný blok `#stranka` – k tomu slouží výhradně `margin: 0 auto` při známé šířce."
      ]
    },
    {
      nadpis: "Vodorovné horní navigační menu – Flexbox, inline-block i float",
      minuty: 45,
      body: [
        "Sémantický základ ze seznamu: horní menu stavíme vždy ze seznamu `<ul><li><a href=\"...\">...</a></li></ul>` uvnitř `<div id=\"menu\">`, nikoli ze série odkazů oddělených svislítky či tabulkou.",
        "Odstranění odrážek a odsazení: výchozí vzhled seznamu potlačíme pravidlem `#menu ul { list-style: none; margin: 0; padding: 0; }`, čímž zmizí puntíky i levé odsazení.",
        "Metoda Flexbox (moderní standard): pravidlo `#menu ul { display: flex; flex-wrap: wrap; }` postaví všechny položky `<li>` automaticky vedle sebe do jednoho vodorovného řádku bez mezer a nutnosti čistit obtékání.",
        "Metoda inline-block (klasická): nastavení `#menu li { display: inline-block; }` položí položky vedle sebe jako velká slova; drobnou mezeru mezi bílými znaky lze vyřešit nulováním `font-size: 0` na `ul` nebo přechodem na `flex`.",
        "Metoda float a čištění obtékání: starší `XHTML/CSS2` postup `#menu li { float: left; }` vyžaduje na rodiči `#menu ul` přidat `overflow: hidden;` (nebo `clear: both` za seznamem), jinak se pruh menu zhroutí na výšku `0 px`.",
        "Klikací plocha odkazu: prvek `<a>` uvnitř `<li>` změníme na `display: block;` nebo `inline-block;` s `padding: 12px 16px;`, takže uživatel nemusí trefovat jen samotná písmenka textu."
      ],
      priklady: [
        "Čisté vodorovné menu v CSS: `#menu ul { list-style: none; margin: 0; padding: 0; display: flex; } #menu a { display: block; padding: 12px 18px; color: #ffffff; text-decoration: none; }`.",
        "Prevence zhroucení při float: použijete-li `float: left` na `#menu li`, přidejte rodiči `#menu ul { overflow: hidden; }`, aby barevné pozadí lišty `#menu` zůstalo viditelné."
      ]
    },
    {
      nadpis: "Stavové efekty odkazů, aktivní položka a čitelnost obsahu",
      minuty: 35,
      body: [
        "Odstranění podtržení a barvy: u navigačního menu vypínáme výchozí modré podtržení vlastností `text-decoration: none;` a volíme kontrastní barvu písma oproti liště (např. bílá na `#2563eb`).",
        "Pořadí stavů odkazů (LoVe HAte): pseudotřídy v CSS píšeme v pořadí `:link`, `:visited`, `:hover`, `:focus`, `:active`, aby stav najetí myší `:hover` nepřebily navštívené odkazy `:visited`.",
        "Zvýraznění aktivní stránky: aktuálně otevřené položce v menu lze třídou `.aktivni` (případně nastavenou přes `PHP` nebo `JS`) dát výraznější pozadí či spodní linku pro okamžitou orientaci uživatele.",
        "Čitelnost textového obsahu: pro Variantu A volíme čisté bezpatkové písmo (`'Segoe UI', Arial, sans-serif`), velikost `15–16 px`, výšku řádku `line-height: 1.6` a dostatečný kontrast textu `#1e293b` na bílém podkladu.",
        "Úprava tabulek a podnadpisů: datovým tabulkám přidáme `border-collapse: collapse;` pro sloučení dvojitých okrajů buněk a jemné stínování hlavičky `th` v barvě ladící s horním panelem."
      ],
      priklady: [
        "Zvýraznění najetí a fokusu: `#menu a:hover, #menu a:focus { background-color: #1d4ed8; color: #ffffff; }` funguje jak pro myš, tak pro přechod klávesou `Tab`.",
        "Profesionální vzhled tabulky: bez `border-collapse: collapse;` kreslí prohlížeč kolem každé buňky dvojitou mezerou oddělenou čáru; jediná deklarace mřížku ztenčí a sjednotí."
      ]
    },
    {
      nadpis: "Vícesloupcové rozvržení obsahu a práce s obrázky uvnitř 960 px",
      minuty: 35,
      body: [
        "Dělení na sloupce v pevné šířce: uvnitř `#obsah` (po odečtení `2 × 30 px` paddingu zbývá `900 px` čisté šířky) můžeme umístit hlavní text a boční informační sloupec nebo vedlejší boxy obrázků.",
        "Dva obrázky vedle sebe: v kontejneru `900 px` se dvě karty obrázků o šířce např. `440 px` (nebo přes `display: flex; gap: 20px;`) pohodlně vyrovnají přesně na pravý i levý okraj textu.",
        "Ochrana proti roztažení obrázkem: každému obrázku nastavíme `max-width: 100%; height: auto; display: block;`, aby široký obrázek nevybočil z `960 px` kontejneru a nedeformoval se.",
        "Patička pevné šířky: patička `#paticka` sedí na dně `#stranka`, oddělená horní linkou `border-top: 2px solid #2563eb;`, a zobrazuje copyright i celé jméno autora vložené ze sdíleného PHP souboru.",
        "Konzistence s předlohou a čistota kódu: všechna pravidla pro Variantu A držíme výhradně v `styl-a.css`, takže v `varianta-a.php` nejsou žádné inline atributy `style=\"...\"`."
      ],
      priklady: [
        "Matematika dvou sloupců v 960 px: při `box-sizing: border-box` má `#obsah` vnitřní šířku `900 px`; dva boxy s `flex: 1` a `gap: 20px` mají automaticky každý přesně `440 px`.",
        "Odstranění mezery pod obrázkem: řádkový `<img>` má pod sebou zhruba `4 px` místo pro spodní dotahy písmen (`g`, `p`); přidáním `display: block;` v CSS nežádoucí škvíra zmizí."
      ]
    },
    {
      nadpis: "Závěr – ověření pevného layoutu a horní navigace v prohlížeči",
      minuty: 25,
      body: [
        "Test změnou šířky okna: zúžíme a roztáhneme okno prohlížeče – na širokém displeji zůstává `#stranka` vycentrovaná na `960 px` s okraji po stranách a horní menu tvoří souvislý vodorovný pás.",
        "Ověření stejného obsahu s Variantou B: zkontrolujeme, že texty, nadpisy, tabulky i obrázky uvnitř `#obsah` odpovídají přesně Variantě B a jediný rozdíl vzhledu pochází ze souboru `styl-a.css`.",
        "Kontrola odkazů horního menu: klikneme na každou položku horní navigace (`Úvodní rozcestník`, `Varianta A`, `Varianta B` i kotvy sekcí) a ověříme bezchybný přechod.",
        "Kontrola patičky a kontrastu: prověříme viditelnost autorského jména a roku copyrightu dole na stránce a čitelnost všech textů.",
        "Závěrečná obhajoba Variant A: student umí popsat pojmy `fixed layout`, `margin: 0 auto`, `box-sizing: border-box`, rozdíl mezi `flex`/`inline-block`/`float` i důvod oddělení `styl-a.css`."
      ],
      priklady: [
        "Rychlá zkouška v DevTools (`F12`): v nástrojích vývojáře vyberte `#stranka` a v záložce `Computed` ověřte, že vypočtená šířka činí přesně `960 px` a levý i pravý `margin` jsou shodné.",
        "Co zkontrolovat při zvětšení písma: přiblížením stránky (`Ctrl++`) nesmí položky vodorovného menu přetéct přes text pod nimi – `flex-wrap: wrap` zajistí bezpečné zalomení."
      ]
    }
  ],
  ukazky: [
    {
      blok: 1,
      titulek: "Box model s border-box a reset výchozích okrajů stránky",
      jazyk: "css",
      kod: "/* Bezpečné počítání rozměrů a reset výchozích okrajů */\n* { box-sizing: border-box; }\nbody {\n  margin: 0;\n  padding: 20px 0;\n  background-color: #e8eef5;\n  color: #1e293b;\n  font-family: 'Segoe UI', Arial, sans-serif;\n}"
    },
    {
      blok: 2,
      titulek: "Vycentrovaný kontejner pevné šířky 960 px pro Variantu A",
      jazyk: "css",
      kod: "/* Hlavní pevný kontejner Variant A */\n#stranka {\n  width: 960px;\n  margin: 0 auto;\n  background-color: #ffffff;\n  border: 1px solid #cbd5e1;\n}\n#hlavicka {\n  background-color: #1e3a5f;\n  color: #ffffff;\n  padding: 24px 30px;\n}\n#obsah {\n  padding: 24px 30px;\n}"
    },
    {
      blok: 3,
      titulek: "Vodorovné horní menu pomocí Flexboxu (styl-a.css)",
      jazyk: "css",
      kod: "/* Vodorovné horní navigační menu */\n#menu {\n  background-color: #2563eb;\n  padding: 0 20px;\n}\n#menu ul {\n  list-style: none;\n  margin: 0;\n  padding: 0;\n  display: flex;\n  flex-wrap: wrap;\n}\n#menu li {\n  display: inline-block;\n  margin: 0;\n}\n#menu a {\n  display: inline-block;\n  padding: 12px 16px;\n  color: #ffffff;\n  text-decoration: none;\n  font-weight: bold;\n}\n#menu a:hover, #menu a.aktivni {\n  background-color: #1d4ed8;\n}"
    },
    {
      blok: 4,
      titulek: "Alternativní zápis vodorovného menu přes float pro starší prohlížeče",
      jazyk: "css",
      kod: "/* Klasický CSS2 zápis vodorovné navigace pomocí float */\n#menu ul {\n  list-style: none;\n  margin: 0;\n  padding: 0;\n  overflow: hidden; /* Obnoví výšku kontejneru kolem plovoucích prvků */\n}\n#menu li {\n  float: left;\n}\n#menu a {\n  display: block;\n  padding: 12px 16px;\n  color: #ffffff;\n  text-decoration: none;\n}"
    },
    {
      blok: 5,
      titulek: "Kostra varianta-a.php s připojeným styl-a.css a sdílenými částmi",
      jazyk: "xhtml",
      kod: "<!DOCTYPE html PUBLIC \"-//W3C//DTD XHTML 1.0 Strict//EN\"\n  \"http://www.w3.org/TR/xhtml1/DTD/xhtml1-strict.dtd\">\n<html xmlns=\"http://www.w3.org/1999/xhtml\" xml:lang=\"cs\" lang=\"cs\">\n<head>\n  <meta http-equiv=\"Content-Type\" content=\"text/html; charset=utf-8\" />\n  <title>Historie výpočetní techniky – Varianta A</title>\n  <link rel=\"stylesheet\" type=\"text/css\" href=\"styl-a.css\" />\n</head>\n<body>\n  <div id=\"stranka\">\n    <div id=\"hlavicka\"><h1>Historie výpočetní techniky</h1></div>\n    <?php include 'menu.php'; ?>\n    <div id=\"obsah\"><p>Obsah sdílený oběma variantami.</p></div>\n    <?php include 'paticka.php'; ?>\n  </div>\n</body>\n</html>"
    },
    {
      blok: 5,
      titulek: "Dva boxy obrázků a stylování tabulky uvnitř šířky 960 px",
      jazyk: "css",
      kod: ".obrazky-rada { display: flex; gap: 20px; }\n.obrazek-box { flex: 1; background-color: #f8fafc; border: 1px solid #cbd5e1; padding: 12px; }\n.obrazek-box img { display: block; width: 100%; height: auto; }\n.tabulka-generace { width: 100%; border-collapse: collapse; margin-top: 12px; }\n.tabulka-generace th, .tabulka-generace td { border: 1px solid #cbd5e1; padding: 8px 12px; text-align: left; }\n.tabulka-generace th { background-color: #eff6ff; color: #1e3a5f; }"
    }
  ],
  ide: {
    engine: "web",
    zadani: "Vytvořte a nastylujte **Variantu A** webu (`varianta-a.php` a `styl-a.css`) s pevnou šířkou stránky `960 px` vycentrovanou na střed (`margin: 0 auto;`) a s vodorovným horním navigačním menu ze seznamu `<ul>`.",
    vzorce: [
      "Požadavek layoutu A: `#stranka { width: 960px; margin: 0 auto; }` (pevná šířka).",
      "Požadavek menu A: vodorovná horní lišta ze značek `<ul><li><a>` (`display: flex` nebo `inline-block`).",
      "Požadavek XHTML/PHP: platný XHTML 1.0 Strict, `<?php include 'menu.php'; ?>` a `<?php include 'paticka.php'; ?>`."
    ],
    soubory: [
      {
        nazev: "index.html",
        jazyk: "xhtml",
        prazdny: "<!-- Napište kód index.html -->\n",
        kostra: "<!DOCTYPE html PUBLIC \"-//W3C//DTD XHTML 1.0 Strict//EN\"\n  \"http://www.w3.org/TR/xhtml1/DTD/xhtml1-strict.dtd\">\n<html xmlns=\"http://www.w3.org/1999/xhtml\" xml:lang=\"cs\" lang=\"cs\">\n<head>\n  <meta http-equiv=\"Content-Type\" content=\"text/html; charset=utf-8\" />\n  <title>Historie výpočetní techniky – rozcestník</title>\n</head>\n<body>\n  <div id=\"stranka\">\n    <h1>Historie výpočetní techniky</h1>\n    <p><a href=\"varianta-a.php\">Varianta A</a> | <a href=\"varianta-b.php\">Varianta B</a></p>\n  </div>\n</body>\n</html>\n",
        vzor: "<!DOCTYPE html PUBLIC \"-//W3C//DTD XHTML 1.0 Strict//EN\"\n  \"http://www.w3.org/TR/xhtml1/DTD/xhtml1-strict.dtd\">\n<html xmlns=\"http://www.w3.org/1999/xhtml\" xml:lang=\"cs\" lang=\"cs\">\n<head>\n  <meta http-equiv=\"Content-Type\" content=\"text/html; charset=utf-8\" />\n  <title>Historie výpočetní techniky – rozcestník</title>\n  <style type=\"text/css\">\n    body { margin: 0; padding: 24px 12px; background-color: #e8eef5; color: #1e293b; font-family: 'Segoe UI', Arial, sans-serif; }\n    #stranka { max-width: 960px; margin: 0 auto; background-color: #ffffff; border: 1px solid #cbd5e1; padding: 24px; }\n    .rozcestnik { display: flex; gap: 20px; flex-wrap: wrap; }\n    .karta { flex: 1 1 260px; border: 1px solid #cbd5e1; padding: 16px; background-color: #f8fafc; }\n    .karta img { display: block; width: 100%; height: auto; margin-bottom: 10px; }\n    .btn { display: inline-block; padding: 10px 16px; background-color: #2563eb; color: #ffffff; text-decoration: none; font-weight: bold; }\n  </style>\n</head>\n<body>\n  <div id=\"stranka\">\n    <h1>Historie výpočetní techniky &ndash; rozcestník</h1>\n    <p>Vyberte si grafické zpracování webu:</p>\n    <div class=\"rozcestnik\">\n      <div class=\"karta\">\n        <img src=\"obrazek1.svg\" alt=\"Náhled Variant A\" width=\"320\" height=\"180\" />\n        <h2>Varianta A (pevná šířka)</h2>\n        <p>Pevná šířka 960 px s vodorovným horním menu.</p>\n        <p><a class=\"btn\" href=\"varianta-a.php\">Otevřít Variantu A</a></p>\n      </div>\n      <div class=\"karta\">\n        <img src=\"obrazek2.svg\" alt=\"Náhled Variant B\" width=\"320\" height=\"180\" />\n        <h2>Varianta B (fluidní šířka)</h2>\n        <p>Šířka 100 % dle okna prohlížeče a boční menu.</p>\n        <p><a class=\"btn\" href=\"varianta-b.php\">Otevřít Variantu B</a></p>\n      </div>\n    </div>\n  </div>\n</body>\n</html>\n"
      },
      {
        nazev: "menu.php",
        jazyk: "php",
        prazdny: "<!-- Napište kód menu.php -->\n",
        kostra: "<div id=\"menu\">\n  <ul>\n    <li><a href=\"index.html\">Úvod</a></li>\n    <li><a href=\"varianta-a.php\">Varianta A</a></li>\n    <li><a href=\"varianta-b.php\">Varianta B</a></li>\n  </ul>\n</div>\n",
        vzor: "<div id=\"menu\">\n  <ul>\n    <li><a href=\"index.html\">Úvodní rozcestník</a></li>\n    <li><a href=\"varianta-a.php\">Varianta A (pevná)</a></li>\n    <li><a href=\"varianta-b.php\">Varianta B (fluidní)</a></li>\n    <li><a href=\"#uvod\">Vývoj počítačů</a></li>\n    <li><a href=\"#milniky\">Generace</a></li>\n    <li><a href=\"#galerie\">Galerie</a></li>\n  </ul>\n</div>\n"
      },
      {
        nazev: "paticka.php",
        jazyk: "php",
        prazdny: "<!-- Napište kód paticka.php -->\n",
        kostra: "<div id=\"paticka\">\n  <p>&copy; <?php echo date('Y'); ?> Jan Novák</p>\n</div>\n",
        vzor: "<div id=\"paticka\">\n  <p>&copy; <?php echo date('Y'); ?> Jan Novák &ndash; Všechna práva vyhrazena. | <a href=\"index.html\">Rozcestník</a></p>\n</div>\n"
      },
      {
        nazev: "varianta-a.php",
        jazyk: "php",
        prazdny: "<!-- Napište kód varianta-a.php -->\n",
        kostra: "<!DOCTYPE html PUBLIC \"-//W3C//DTD XHTML 1.0 Strict//EN\"\n  \"http://www.w3.org/TR/xhtml1/DTD/xhtml1-strict.dtd\">\n<html xmlns=\"http://www.w3.org/1999/xhtml\" xml:lang=\"cs\" lang=\"cs\">\n<head>\n  <meta http-equiv=\"Content-Type\" content=\"text/html; charset=utf-8\" />\n  <title>Historie výpočetní techniky – Varianta A</title>\n  <link rel=\"stylesheet\" type=\"text/css\" href=\"styl-a.css\" />\n</head>\n<body>\n  <div id=\"stranka\">\n    <div id=\"hlavicka\"><h1>Historie výpočetní techniky</h1></div>\n    <?php include 'menu.php'; ?>\n    <div id=\"obsah\">\n      <!-- TODO: Doplňte obsah, tabulku a obrázky -->\n    </div>\n    <?php include 'paticka.php'; ?>\n  </div>\n</body>\n</html>\n",
        vzor: "<!DOCTYPE html PUBLIC \"-//W3C//DTD XHTML 1.0 Strict//EN\"\n  \"http://www.w3.org/TR/xhtml1/DTD/xhtml1-strict.dtd\">\n<html xmlns=\"http://www.w3.org/1999/xhtml\" xml:lang=\"cs\" lang=\"cs\">\n<head>\n  <meta http-equiv=\"Content-Type\" content=\"text/html; charset=utf-8\" />\n  <title>Historie výpočetní techniky – Varianta A</title>\n  <link rel=\"stylesheet\" type=\"text/css\" href=\"styl-a.css\" />\n</head>\n<body>\n  <div id=\"stranka\">\n    <div id=\"hlavicka\">\n      <h1>Historie výpočetní techniky</h1>\n      <p class=\"podtitul\">Od mechanických kalkulátorů k osobním počítačům a moderním mikroprocesorům</p>\n    </div>\n    <?php include 'menu.php'; ?>\n    <div id=\"obsah\">\n      <div id=\"uvod\" class=\"sekce\">\n        <h2>Počátky výpočetních strojů</h2>\n        <p>První automatizované výpočty stavěly na ozubených soukolích a děrných štítcích. Ve 40. letech 20. století je nahradily elektronky v obřích sálových počítačích jako <strong>ENIAC</strong> a později tranzistory s integrovanými obvody.</p>\n      </div>\n      <div id=\"milniky\" class=\"sekce\">\n        <h2>Hlavní generace počítačů</h2>\n        <table class=\"tabulka-generace\">\n          <thead>\n            <tr><th>Generace</th><th>Období</th><th>Hlavní součástka</th></tr>\n          </thead>\n          <tbody>\n            <tr><td>1. generace</td><td>1945&ndash;1956</td><td>Elektronky</td></tr>\n            <tr><td>2. generace</td><td>1956&ndash;1963</td><td>Tranzistory</td></tr>\n            <tr><td>3. generace</td><td>1964&ndash;1971</td><td>Integrované obvody</td></tr>\n            <tr><td>4. generace</td><td>1971&ndash;současnost</td><td>Mikroprocesory</td></tr>\n          </tbody>\n        </table>\n      </div>\n      <div id=\"galerie\" class=\"sekce\">\n        <h2>Obrazová dokumentace</h2>\n        <div class=\"obrazky-rada\">\n          <div class=\"obrazek-box\">\n            <img src=\"obrazek1.svg\" alt=\"Ilustrační schéma rané výpočetní techniky\" width=\"320\" height=\"200\" />\n            <p>Obr. 1: Přechod od elektronek k integrovaným obvodům.</p>\n          </div>\n          <div class=\"obrazek-box\">\n            <img src=\"obrazek2.svg\" alt=\"Ilustrační schéma osobních počítačů\" width=\"320\" height=\"200\" />\n            <p>Obr. 2: Nástup mikroprocesorů a osobních stanic.</p>\n          </div>\n        </div>\n      </div>\n    </div>\n    <?php include 'paticka.php'; ?>\n  </div>\n</body>\n</html>\n"
      },
      {
        nazev: "styl-a.css",
        jazyk: "css",
        prazdny: "/* Napište styly styl-a.css */\n",
        kostra: "/* TODO: Nastavte pevnou šířku 960 px pro #stranka a vodorovné horní menu pro #menu ul */\nbody { margin: 0; font-family: Arial, sans-serif; }\n",
        vzor: "/* Varianta A: pevná šířka 960 px + vodorovné horní navigační menu */\n* { box-sizing: border-box; }\nbody { margin: 0; padding: 20px 0; background-color: #e8eef5; color: #1e293b; font-family: 'Segoe UI', Arial, sans-serif; line-height: 1.6; }\n#stranka { width: 960px; margin: 0 auto; background-color: #ffffff; border: 1px solid #cbd5e1; }\n#hlavicka { background-color: #1e3a5f; color: #ffffff; padding: 24px 30px; }\n#hlavicka h1 { margin: 0 0 6px 0; font-size: 28px; }\n.podtitul { margin: 0; color: #bfdbfe; }\n#menu { background-color: #2563eb; padding: 0 20px; }\n#menu ul { list-style: none; margin: 0; padding: 0; display: flex; flex-wrap: wrap; }\n#menu li { display: inline-block; margin: 0; }\n#menu a { display: inline-block; padding: 12px 16px; color: #ffffff; text-decoration: none; font-weight: bold; }\n#menu a:hover { background-color: #1d4ed8; }\n#obsah { padding: 24px 30px; }\n.sekce { margin-bottom: 24px; }\n.sekce h2 { color: #1e3a5f; border-bottom: 2px solid #e2e8f0; padding-bottom: 6px; }\n.tabulka-generace { width: 100%; border-collapse: collapse; margin-top: 10px; }\n.tabulka-generace th, .tabulka-generace td { border: 1px solid #cbd5e1; padding: 8px 12px; text-align: left; }\n.tabulka-generace th { background-color: #eff6ff; color: #1e3a5f; }\n.obrazky-rada { display: flex; gap: 20px; }\n.obrazek-box { flex: 1; background-color: #f8fafc; border: 1px solid #cbd5e1; padding: 12px; }\n.obrazek-box img { display: block; width: 100%; height: auto; }\n#paticka { background-color: #f1f5f9; border-top: 2px solid #2563eb; padding: 14px 30px; font-size: 13px; color: #475569; }\n"
      },
      {
        nazev: "varianta-b.php",
        jazyk: "php",
        prazdny: "<!-- Napište kód varianta-b.php -->\n",
        kostra: "<!DOCTYPE html PUBLIC \"-//W3C//DTD XHTML 1.0 Strict//EN\"\n  \"http://www.w3.org/TR/xhtml1/DTD/xhtml1-strict.dtd\">\n<html xmlns=\"http://www.w3.org/1999/xhtml\" xml:lang=\"cs\" lang=\"cs\">\n<head>\n  <meta http-equiv=\"Content-Type\" content=\"text/html; charset=utf-8\" />\n  <title>Historie výpočetní techniky – Varianta B</title>\n  <link rel=\"stylesheet\" type=\"text/css\" href=\"styl-b.css\" />\n</head>\n<body>\n  <div id=\"stranka\">\n    <?php include 'menu.php'; ?>\n    <div id=\"obsah\"><h1>Historie výpočetní techniky</h1></div>\n    <?php include 'paticka.php'; ?>\n  </div>\n</body>\n</html>\n",
        vzor: "<!DOCTYPE html PUBLIC \"-//W3C//DTD XHTML 1.0 Strict//EN\"\n  \"http://www.w3.org/TR/xhtml1/DTD/xhtml1-strict.dtd\">\n<html xmlns=\"http://www.w3.org/1999/xhtml\" xml:lang=\"cs\" lang=\"cs\">\n<head>\n  <meta http-equiv=\"Content-Type\" content=\"text/html; charset=utf-8\" />\n  <title>Historie výpočetní techniky – Varianta B</title>\n  <link rel=\"stylesheet\" type=\"text/css\" href=\"styl-b.css\" />\n</head>\n<body>\n  <div id=\"stranka\">\n    <div id=\"hlavicka\">\n      <h1>Historie výpočetní techniky</h1>\n      <p class=\"podtitul\">Od mechanických kalkulátorů k osobním počítačům a moderním mikroprocesorům</p>\n    </div>\n    <?php include 'menu.php'; ?>\n    <div id=\"obsah\">\n      <div id=\"uvod\" class=\"sekce\">\n        <h2>Počátky výpočetních strojů</h2>\n        <p>První automatizované výpočty stavěly na ozubených soukolích a děrných štítcích. Ve 40. letech 20. století je nahradily elektronky v obřích sálových počítačích jako <strong>ENIAC</strong> a později tranzistory s integrovanými obvody.</p>\n      </div>\n      <div id=\"milniky\" class=\"sekce\">\n        <h2>Hlavní generace počítačů</h2>\n        <table class=\"tabulka-generace\">\n          <thead>\n            <tr><th>Generace</th><th>Období</th><th>Hlavní součástka</th></tr>\n          </thead>\n          <tbody>\n            <tr><td>1. generace</td><td>1945&ndash;1956</td><td>Elektronky</td></tr>\n            <tr><td>2. generace</td><td>1956&ndash;1963</td><td>Tranzistory</td></tr>\n            <tr><td>3. generace</td><td>1964&ndash;1971</td><td>Integrované obvody</td></tr>\n            <tr><td>4. generace</td><td>1971&ndash;současnost</td><td>Mikroprocesory</td></tr>\n          </tbody>\n        </table>\n      </div>\n      <div id=\"galerie\" class=\"sekce\">\n        <h2>Obrazová dokumentace</h2>\n        <div class=\"obrazky-rada\">\n          <div class=\"obrazek-box\">\n            <img src=\"obrazek1.svg\" alt=\"Ilustrační schéma rané výpočetní techniky\" width=\"320\" height=\"200\" />\n            <p>Obr. 1: Přechod od elektronek k integrovaným obvodům.</p>\n          </div>\n          <div class=\"obrazek-box\">\n            <img src=\"obrazek2.svg\" alt=\"Ilustrační schéma osobních počítačů\" width=\"320\" height=\"200\" />\n            <p>Obr. 2: Nástup mikroprocesorů a osobních stanic.</p>\n          </div>\n        </div>\n      </div>\n    </div>\n    <?php include 'paticka.php'; ?>\n  </div>\n</body>\n</html>\n"
      },
      {
        nazev: "styl-b.css",
        jazyk: "css",
        prazdny: "/* Napište styly styl-b.css */\n",
        kostra: "body { font-family: Georgia, serif; }\n#stranka { width: 100%; }\n",
        vzor: "/* Varianta B: fluidní šířka 100 % + svislé boční menu + odlišný tmavý lesní/jantarový styl */\n* { box-sizing: border-box; }\nbody { margin: 0; padding: 0; background-color: #1a1815; color: #f5efe6; font-family: Georgia, 'Times New Roman', serif; line-height: 1.65; }\n#stranka { width: 100%; margin: 0; display: flex; flex-wrap: wrap; align-items: stretch; }\n#hlavicka { width: 100%; background-color: #0f3d2e; color: #fef3c7; padding: 22px 28px; border-bottom: 4px solid #d97706; }\n#hlavicka h1 { margin: 0 0 6px 0; font-size: 30px; }\n.podtitul { margin: 0; color: #fde68a; font-style: italic; }\n#menu { width: 220px; flex: 0 0 220px; background-color: #26211c; border-right: 3px solid #d97706; padding: 16px 0; }\n#menu ul { list-style: none; margin: 0; padding: 0; display: block; }\n#menu li { display: block; border-bottom: 1px solid #3f372e; }\n#menu a { display: block; padding: 12px 20px; color: #fcd34d; text-decoration: none; font-family: 'Courier New', monospace; font-weight: bold; }\n#menu a:hover { background-color: #0f3d2e; color: #ffffff; }\n#obsah { flex: 1; min-width: 0; padding: 26px 32px; background-color: #201c17; }\n.sekce { margin-bottom: 26px; }\n.sekce h2 { color: #fbbf24; border-bottom: 2px dashed #d97706; padding-bottom: 6px; }\n.tabulka-generace { width: 100%; border-collapse: collapse; margin-top: 10px; }\n.tabulka-generace th, .tabulka-generace td { border: 1px solid #574c41; padding: 10px 12px; text-align: left; }\n.tabulka-generace th { background-color: #0f3d2e; color: #fef3c7; }\n.obrazky-rada { display: flex; flex-wrap: wrap; gap: 20px; }\n.obrazek-box { flex: 1 1 240px; background-color: #2b251f; border: 2px solid #0f3d2e; padding: 12px; }\n.obrazek-box img { display: block; width: 100%; height: auto; }\n#paticka { width: 100%; background-color: #12100d; border-top: 3px solid #0f3d2e; padding: 14px 28px; color: #d6cfc2; font-size: 13px; }\n#paticka a { color: #fcd34d; }\n@media (max-width: 640px) { #menu { width: 100%; flex: 1 0 100%; border-right: none; border-bottom: 3px solid #d97706; } }\n"
      }
    ]
  },
  checklist: [
    "Hlavní obal stránky `#stranka` má pevnou šířku (např. `width: 960px;`) a je vycentrován pomocí `margin: 0 auto;`.",
    "V `styl-a.css` je použito `box-sizing: border-box;` nebo přesně spočítaný padding tak, aby boxy nepřetékaly.",
    "Horní navigační menu je tvořeno sémantickým seznamem `<ul><li><a>` bez odrážek a bez podtržení odkazů.",
    "Položky horního menu jsou seřazeny vodorovně vedle sebe (`display: flex` nebo `inline-block` / `float`).",
    "Odkazy menu mají definovaný hover efekt (`:hover`) a dostatečný klikací `padding`.",
    "Obrázky uvnitř `#obsah` mají `max-width: 100%; height: auto;` a neroztahují pevný kontejner.",
    "Obsah stránky `varianta-a.php` je totožný s `varianta-b.php` a zahrnuje `menu.php` i `paticka.php`."
  ],
  doplnujici: [
    "Proč se u pevného layoutu tradičně volí šířka kolem `960 px` a jak přesně funguje vycentrování pomocí `margin: 0 auto`?",
    "Vysvětlete rozdíl mezi `box-sizing: content-box` a `box-sizing: border-box` při počítání šířky sloupců.",
    "Porovnejte tři způsoby vytvoření vodorovného menu ze seznamu `<ul>`: `display: flex`, `display: inline-block` a `float: left`.",
    "Proč se u prvků s `float: left` může rodičovský element zhroutit na nulovou výšku a jak tomu zabránit?",
    "V jakém pořadí se zapisují pseudotřídy odkazů (`:link`, `:visited`, `:hover`, `:active`) a proč na něm záleží?",
    "Jak zajistíte, aby větší fotografie uvnitř pevné šířky `960 px` nikdy nepřetekla přes pravý okraj kontejneru?"
  ]
});

/* ============================ 9. Varianta B webu – fluidní layout, boční menu a odlišný design ============================ */
window.PRG_QUESTIONS.push({
  id: 9,
  skupina: "XHTML & CSS",
  nazev: "Varianta B webu – šířka dle okna prohlížeče (fluidní layout), svislé boční menu a odlišný grafický design",
  bloky: [
    {
      nadpis: "Úvod – princip fluidního layoutu a porovnání s Variantou A",
      minuty: 20,
      body: [
        "Definice fluidního rozvržení: `fluidní layout` (`liquid layout`) nevyužívá pevnou šířku v pixelech, ale přizpůsobuje plochu stránky aktuální šířce okna prohlížeče (`width: 100%` nebo procentuální šířka).",
        "Role u maturitní zkoušky: **Varianta B** musí vyplňovat okno prohlížeče dle jeho šířky, mít svislé boční menu a výrazně se odlišovat grafickým designem při zachování totožného obsahu.",
        "Hlavní rozdíly oproti Variantě A: zatímco `Varianta A` sedí v centrovaném pruhu `960 px` s horní lištou, `Varianta B` se pružně roztahuje od kraje ke kraji a navigaci přesouvá do svislého postranního panelu.",
        "Oddělení identity designu: odlišný vzhled nevytváříme drobnou změnou jediné barvy, nýbrž cíleně měníme paletu (např. ze světlé modré na tmavou lesní zelenou s jantarovou), písmo (z bezpatkového na patkové), rámečky i rozložení bloků.",
        "Připojení styl-b.css: soubor `varianta-b.php` si zachovává identický obsah a stejné `include 'menu.php'` a `include 'paticka.php'`, mění se pouze připojený styl `<link ... href=\"styl-b.css\" />`."
      ],
      priklady: [
        "Okamžitý vizuální test: přepnete-li z `varianta-a.php` na `varianta-b.php` na monitoru `1600 px`, `Varianta A` nechá po stranách pruhy pozadí, kdežto `Varianta B` plynule vyplní celých `1600 px`.",
        "Zachování stejné struktury XHTML: díky totožnému `#hlavicka`, `#menu`, `#obsah` a `#paticka` nemusíte přepisovat ani jediný odstavec textu ani PHP menu."
      ]
    },
    {
      nadpis: "Relativní jednotky CSS (%, vw, em, rem) a pružné kontejnery",
      minuty: 35,
      body: [
        "Procentuální jednotka %: vyjadřuje podíl z rozměru rodičovského prvku – u `#stranka { width: 100%; }` nebo `#obsah { width: 78%; }` se obsah plynule natahuje i smršťuje s oknem prohlížeče.",
        "Jednotky výřezu vw a vh: `1 vw` odpovídá jednomu procentu šířky okna prohlížeče (`viewport width`) a `1 vh` jednomu procentu výšky, což je ideální například pro `min-height: 100vh;`.",
        "Typografické jednotky em a rem: `em` vychází z velikosti písma nadřazeného elementu (při vnořování se násobí), kdežto `rem` se vždy vztahuje ke kořenovému prvku `<html>`, což usnadňuje sjednocení nadpisů a mezer.",
        "Funkce calc() v CSS: dovoluje kombinovat pevné a pružné jednotky v jediném výpočtu, například `width: calc(100% - 220px);` pro hlavní obsah vedle `220 px` širokého bočního menu.",
        "Odstranění pevné šířky z obalu: v `styl-b.css` nepoužíváme `width: 960px; margin: 0 auto;` – naopak nastavujeme `body { margin: 0; padding: 0; }` a `#stranka { width: 100%; }`."
      ],
      priklady: [
        "Příklad kombinace přes Flexbox: `#menu { width: 220px; flex: 0 0 220px; }` drží přehledný pevný sloupec menu a `#obsah { flex: 1; min-width: 0; }` zabere veškerou zbývající fluidní šířku okna.",
        "Příklad čistě procentuálního layoutu: bez Flexboxu lze použít `#menu { float: left; width: 22%; }` a `#obsah { margin-left: 22%; }` s `clear: both` na patičce."
      ]
    },
    {
      nadpis: "Svislé boční navigační menu (sidebar) a dvousloupcové rozvržení",
      minuty: 45,
      body: [
        "Přestavba stejného menu.php na svislé: stejný seznam `<ul><li><a>` z `menu.php` změníme ve svislou navigaci pomocí `#menu ul { display: block; list-style: none; }` a `#menu li { display: block; }`.",
        "Klikací položky na celou šířku panelu: odkazům v bočním menu nastavíme `display: block; padding: 12px 20px;`, takže celá šířka sloupce reaguje na kliknutí a oddělovače `border-bottom` tvoří přehlednou svislou nabídku.",
        "Dvousloupcové uspořádání pomocí Flexboxu: na `#stranka` nastavíme `display: flex; flex-wrap: wrap; align-items: stretch;`, přičemž `#hlavicka` a `#paticka` mají `width: 100%`, `#menu` `220 px` vlevo a `#obsah` `flex: 1;` vpravo.",
        "Proč align-items: stretch: tato vlastnost zaručí, že pozadí svislého panelu `#menu` se vždy natáhne až k patičce podle výšky delšího sloupce `#obsah`, i když menu obsahuje jen pár odkazů.",
        "Alternativní zápis přes float: u staršího přístupu dáme `#menu { float: left; width: 220px; }`, `#obsah { margin-left: 220px; }` a `#paticka { clear: both; }`, aby patička neobtékala menu."
      ],
      priklady: [
        "Zákaz zalamování a šířka 100 %: protože `#hlavicka` i `#paticka` mají `width: 100%` v kontejneru s `flex-wrap: wrap`, zalomí se vždy na samostatný horní a dolní pruh kolem dvousloupcového středu.",
        "Výrazný ukazatel najetí v bočním panelu: pravidlo `#menu a:hover { background-color: #0f3d2e; border-left: 4px solid #f59e0b; }` okamžitě odliší vybranou položku svislé navigace."
      ]
    },
    {
      nadpis: "Výrazně odlišný grafický design – paleta, typografie a kontrasty",
      minuty: 45,
      body: [
        "Volba kontrastní barevné palety: má-li **Varianta A** světlé bílo-modré schéma, navrhneme **Variantu B** v naprosto odlišné atmosféře – například tmavý antracitově-kávový podklad `#1a1815` s hlubokou lesní zelenou `#0f3d2e` a zlatým akcentem `#d97706`.",
        "Změna typografického charakteru: namísto bezpatkového `Arial` / `Segoe UI` nasadíme ve `styl-b.css` klasické patkové písmo (`Georgia, 'Times New Roman', serif`) pro texty a strojopisné `Courier New` pro položky bočního menu.",
        "Kontrast a přístupnost barev: i u tmavého či barevného designu musíme hlídat dostatečný jasový kontrast textu vůči pozadí (`#f5efe6` nebo `#fef3c7` na `#201c17`), aby se text pohodlně četl.",
        "Odlišný styl nadpisů, boxů a tabulek: namísto plných modrých linek použijeme čárkované jantarové podtržení (`border-bottom: 2px dashed #d97706`), výraznější rámečky karet obrázků a tmavé záhlaví tabulky.",
        "Opatrnost při změně dekorací: vizuální odlišnost vychází z typografie, barev, rozvržení a okrajů, aniž by snižovala přehlednost a srozumitelnost obsahu."
      ],
      priklady: [
        "Kontrastní srovnání obou variant: `Varianta A` působí jako moderní denní technický magazín (světlá, `960 px`, sans-serif, horní lišta), zatímco `Varianta B` jako večerní archivní encyklopedie (tmavá, `100 %`, serif, levý panel).",
        "Nebezpečná chyba nízkého kontrastu: světle šedý text `#888888` na tmavě zeleném pozadí `#0f3d2e` se obtížně čte – vždy kontrolujte jasný kontrast písma `#fef3c7` nebo `#ffffff`."
      ]
    },
    {
      nadpis: "Zachování totožného obsahu a pružné přizpůsobení obrázků",
      minuty: 40,
      body: [
        "Totožný datový obsah: texty článků, nadpisy, tabulka generací i obrázky v `varianta-b.php` musí být naprosto shodné s `varianta-a.php` – maturitní komise kontroluje, že nejde o dva různé weby.",
        "Pružné chování obrázků: s rostoucím oknem prohlížeče se rozšiřují i karty obrázků v `#obsah`, proto jim nastavíme `flex: 1 1 260px;` a na obrázku `display: block; width: 100%; height: auto;`.",
        "Prevence rozmazání bitmap: u rastrových fotografií je bezpečnější použít `max-width: 100%; height: auto;` nebo horní limit `max-width: 520px;`, aby se malá fotka neroztáhla na `1200 px` do rozpixelované podoby.",
        "Pružné tabulky a dlouhé texty: tabulce dáme `width: 100%;`, a aby se na velmi úzkém okně nezablokoval flexbox, přidáme na pravý sloupec `#obsah` zásadní vlastnost `min-width: 0;`.",
        "Jednotné kotvy a ID: zachováním stejných identifikátorů (`#uvod`, `#milniky`, `#galerie`) fungují odkazy z `menu.php` zcela stejně v obou variantách."
      ],
      priklady: [
        "Proč je min-width: 0 u flex položky kritické: výchozí flexbox brání smrštění položky pod šířku nejširší tabulky či dlouhého slova; `min-width: 0` na `#obsah` přetečení vpravo spolehlivě zastaví.",
        "Sdílená galerie ve dvou stylech: v `Varianta A` leží dva boxy vedle sebe v přesné šířce `900 px`, kdežto v `Varianta B` se plynule roztáhnou a při zúžení okna pod `560 px` samy přeskočí pod sebe."
      ]
    },
    {
      nadpis: "Ochrana proti rozpadu na extrémních šířkách a responzivní prvky",
      minuty: 30,
      body: [
        "Omezení extrémů přes min-width a max-width: i u fluidního layoutu můžeme přidat například `min-width: 320px;` na `body`, aby se obsah na extrémně úzkém okně nezmačkal na pár pixelů.",
        "Čitelnost na ultraširokých monitorech: u velmi dlouhých souvislých odstavců na obrazovkách `2560 px` pomáhá `max-width: 72ch;` na samotném `<p>`, zatímco pozadí a karty zůstávají na celých `100 %`.",
        "Základní media query pro úzká okna: pravidlo `@media (max-width: 640px) { #menu { width: 100%; flex: 1 0 100%; } }` elegantně přepne svislé boční menu nad obsah při zúžení okna pod `640 px`.",
        "Zajištění nulového vodorovného posuvníku: na žádném běžném rozlišení nesmí vznikat nechtěný horizontální posuvník (`scrollWidth` větší než `clientWidth`), což hlídá `box-sizing: border-box;`.",
        "Testování roztažením okna: tažením hrany okna prohlížeče ověříme plynulý přechod rozměrů od širokého monitoru až po menší okno bez překrývání textů."
      ],
      priklady: [
        "Fluidní plocha bez zbytečného prázdna: i na monitoru `1920 px` zůstává levý panel `220 px` přehledně kompaktní a celou zbývající šířku vyplní obsah s tabulkami a obrázky.",
        "Chyba bez media query na úzkém displeji: na okně `360 px` by pevný `220 px` sidebar nechal textu jen `140 px` – jediné pravidlo `@media (max-width: 640px)` problém vyřeší."
      ]
    },
    {
      nadpis: "Závěr – vizuální srovnání obou variant před nasazením PHP",
      minuty: 25,
      body: [
        "Dvojí kontrola zadání: `Varianta A` (`960 px` pevná, vodorovné horní menu) a `Varianta B` (`100 %` šířky okna, svislé boční menu, zásadně jiný vzhled) tvoří kontrastní dvojici přesně dle zadání.",
        "Ověření přepínání přes menu: klikáním mezi odkazy `Varianta A` a `Varianta B` v navigaci sledujeme okamžitou proměnu rozvržení, barev a písma nad totožným obsahem.",
        "Čistota kódu v styl-b.css: žádná pravidla pro pevných `960 px` ze `styl-a.css` nesmí zůstat zapomenuta ve `styl-b.css`.",
        "Připravenost na sdílení přes PHP: protože mají `varianta-a.php` a `varianta-b.php` totožný obsah i navigační strukturu, stačí společné bloky udržovat v PHP modulech.",
        "Obhajoba před komisí: student vysvětlí rozdíl mezi `fixed` a `fluid` layoutem, použití `%`/`vw`/`calc()`/`flex`, postup přestavby `<ul>` na svislé menu i zásady odlišného designu."
      ],
      priklady: [
        "Rychlá kontrola při obhajobě: zmenšete okno prohlížeče na polovinu obrazovky – v `Varianta A` se objeví posuvník nebo se oříznou okraje, zatímco `Varianta B` se plynule stáhne podle hrany okna.",
        "Kontrola jednotného obsahu: otevřete `varianta-a.php` a `varianta-b.php` ve dvou záložkách vedle sebe a porovnejte první větu, tabulku i oba popisky obrázků – musí souhlasit slovo od slova."
      ]
    }
  ],
  ukazky: [
    {
      blok: 1,
      titulek: "Fluidní kontejner na 100 % šířky okna pomocí Flexboxu",
      jazyk: "css",
      kod: "/* Varianta B: šířka podle okna prohlížeče (fluidní layout) */\n* { box-sizing: border-box; }\nbody {\n  margin: 0;\n  padding: 0;\n  background-color: #1a1815;\n  color: #f5efe6;\n  font-family: Georgia, 'Times New Roman', serif;\n}\n#stranka {\n  width: 100%;\n  margin: 0;\n  display: flex;\n  flex-wrap: wrap;\n  align-items: stretch;\n}"
    },
    {
      blok: 2,
      titulek: "Svislé boční menu vlevo a roztažitelný obsah vpravo (styl-b.css)",
      jazyk: "css",
      kod: "#hlavicka {\n  width: 100%;\n  background-color: #0f3d2e;\n  color: #fef3c7;\n  padding: 22px 28px;\n  border-bottom: 4px solid #d97706;\n}\n#menu {\n  width: 220px;\n  flex: 0 0 220px;\n  background-color: #26211c;\n  border-right: 3px solid #d97706;\n  padding: 16px 0;\n}\n#menu ul { list-style: none; margin: 0; padding: 0; display: block; }\n#menu li { display: block; border-bottom: 1px solid #3f372e; }\n#menu a {\n  display: block;\n  padding: 12px 20px;\n  color: #fcd34d;\n  text-decoration: none;\n  font-family: 'Courier New', monospace;\n  font-weight: bold;\n}\n#menu a:hover { background-color: #0f3d2e; color: #ffffff; }\n#obsah {\n  flex: 1;\n  min-width: 0;\n  padding: 26px 32px;\n  background-color: #201c17;\n}"
    },
    {
      blok: 2,
      titulek: "Alternativní procentuální dvousloupcový layout pomocí float a calc",
      jazyk: "css",
      kod: "/* Klasický fluidní dvousloupcový layout pomocí procent a calc() */\n#menu {\n  float: left;\n  width: 22%;\n  min-width: 180px;\n  background-color: #26211c;\n}\n#obsah {\n  margin-left: 22%;\n  width: calc(78%);\n  padding: 24px;\n}\n#paticka {\n  clear: both;\n  width: 100%;\n}"
    },
    {
      blok: 3,
      titulek: "Odlišná typografie, patička a zvýraznění prvků pro Variantu B",
      jazyk: "css",
      kod: ".sekce h2 {\n  color: #fbbf24;\n  border-bottom: 2px dashed #d97706;\n  padding-bottom: 6px;\n}\n.tabulka-generace { width: 100%; border-collapse: collapse; }\n.tabulka-generace th, .tabulka-generace td {\n  border: 1px solid #574c41;\n  padding: 10px 12px;\n}\n.tabulka-generace th {\n  background-color: #0f3d2e;\n  color: #fef3c7;\n}\n#paticka {\n  width: 100%;\n  background-color: #12100d;\n  border-top: 3px solid #0f3d2e;\n  padding: 14px 28px;\n}"
    },
    {
      blok: 4,
      titulek: "Sdílené PHP vkládání v varianta-b.php nad totožným obsahem",
      jazyk: "xhtml",
      kod: "<div id=\"stranka\">\n  <div id=\"hlavicka\">\n    <h1>Historie výpočetní techniky</h1>\n    <p class=\"podtitul\">Od mechanických kalkulátorů k osobním počítačům</p>\n  </div>\n  <?php include 'menu.php'; ?>\n  <div id=\"obsah\">\n    <div class=\"obrazky-rada\">\n      <div class=\"obrazek-box\">\n        <img src=\"obrazek1.svg\" alt=\"Ilustrační schéma rané výpočetní techniky\" width=\"320\" height=\"200\" />\n        <p>Obr. 1: Přechod od elektronek k integrovaným obvodům.</p>\n      </div>\n    </div>\n  </div>\n  <?php include 'paticka.php'; ?>\n</div>"
    },
    {
      blok: 5,
      titulek: "Responzivní zabezpečení bočního menu a pružných obrázků",
      jazyk: "css",
      kod: ".obrazky-rada { display: flex; flex-wrap: wrap; gap: 20px; }\n.obrazek-box { flex: 1 1 240px; background-color: #2b251f; border: 2px solid #0f3d2e; padding: 12px; }\n.obrazek-box img { display: block; width: 100%; height: auto; }\n@media (max-width: 640px) {\n  #menu {\n    width: 100%;\n    flex: 1 0 100%;\n    border-right: none;\n    border-bottom: 3px solid #d97706;\n  }\n}"
    }
  ],
  ide: {
    engine: "web",
    zadani: "Vytvořte a nastylujte **Variantu B** webu (`varianta-b.php` a `styl-b.css`) se šířkou dle okna prohlížeče (`width: 100%;` fluidní layout), svislým bočním navigačním menu a výrazně odlišným designem při zachování totožného obsahu.",
    vzorce: [
      "Požadavek layoutu B: `#stranka { width: 100%; }` bez pevné šířky v pixelech (fluidní).",
      "Požadavek menu B: svislé boční menu (`#menu` vlevo s `display: block` odkazy pod sebou).",
      "Požadavek odlišnosti: výrazně jiná barevná paleta i typografie než ve `styl-a.css` nad shodným obsahem."
    ],
    soubory: [
      {
        nazev: "index.html",
        jazyk: "xhtml",
        prazdny: "<!-- Napište kód index.html -->\n",
        kostra: "<!DOCTYPE html PUBLIC \"-//W3C//DTD XHTML 1.0 Strict//EN\"\n  \"http://www.w3.org/TR/xhtml1/DTD/xhtml1-strict.dtd\">\n<html xmlns=\"http://www.w3.org/1999/xhtml\" xml:lang=\"cs\" lang=\"cs\">\n<head>\n  <meta http-equiv=\"Content-Type\" content=\"text/html; charset=utf-8\" />\n  <title>Historie výpočetní techniky – rozcestník</title>\n</head>\n<body>\n  <div id=\"stranka\">\n    <h1>Historie výpočetní techniky</h1>\n    <p><a href=\"varianta-a.php\">Varianta A</a> | <a href=\"varianta-b.php\">Varianta B</a></p>\n  </div>\n</body>\n</html>\n",
        vzor: "<!DOCTYPE html PUBLIC \"-//W3C//DTD XHTML 1.0 Strict//EN\"\n  \"http://www.w3.org/TR/xhtml1/DTD/xhtml1-strict.dtd\">\n<html xmlns=\"http://www.w3.org/1999/xhtml\" xml:lang=\"cs\" lang=\"cs\">\n<head>\n  <meta http-equiv=\"Content-Type\" content=\"text/html; charset=utf-8\" />\n  <title>Historie výpočetní techniky – rozcestník</title>\n  <style type=\"text/css\">\n    body { margin: 0; padding: 24px 12px; background-color: #e8eef5; color: #1e293b; font-family: 'Segoe UI', Arial, sans-serif; }\n    #stranka { max-width: 960px; margin: 0 auto; background-color: #ffffff; border: 1px solid #cbd5e1; padding: 24px; }\n    .rozcestnik { display: flex; gap: 20px; flex-wrap: wrap; }\n    .karta { flex: 1 1 260px; border: 1px solid #cbd5e1; padding: 16px; background-color: #f8fafc; }\n    .karta img { display: block; width: 100%; height: auto; margin-bottom: 10px; }\n    .btn { display: inline-block; padding: 10px 16px; background-color: #2563eb; color: #ffffff; text-decoration: none; font-weight: bold; }\n    .btn-b { background-color: #0f3d2e; }\n  </style>\n</head>\n<body>\n  <div id=\"stranka\">\n    <h1>Historie výpočetní techniky &ndash; rozcestník</h1>\n    <p>Porovnejte pevný layout (Varianta A) s fluidním rozvržením (Varianta B):</p>\n    <div class=\"rozcestnik\">\n      <div class=\"karta\">\n        <img src=\"obrazek1.svg\" alt=\"Náhled Variant A\" width=\"320\" height=\"180\" />\n        <h2>Varianta A (pevná šířka)</h2>\n        <p>Pevná šířka 960 px s vodorovným horním menu.</p>\n        <p><a class=\"btn\" href=\"varianta-a.php\">Otevřít Variantu A</a></p>\n      </div>\n      <div class=\"karta\">\n        <img src=\"obrazek2.svg\" alt=\"Náhled Variant B\" width=\"320\" height=\"180\" />\n        <h2>Varianta B (fluidní šířka)</h2>\n        <p>Šířka 100 % dle okna prohlížeče a svislé boční menu.</p>\n        <p><a class=\"btn btn-b\" href=\"varianta-b.php\">Otevřít Variantu B</a></p>\n      </div>\n    </div>\n  </div>\n</body>\n</html>\n"
      },
      {
        nazev: "menu.php",
        jazyk: "php",
        prazdny: "<!-- Napište kód menu.php -->\n",
        kostra: "<div id=\"menu\">\n  <ul>\n    <li><a href=\"index.html\">Úvod</a></li>\n    <li><a href=\"varianta-a.php\">Varianta A</a></li>\n    <li><a href=\"varianta-b.php\">Varianta B</a></li>\n  </ul>\n</div>\n",
        vzor: "<div id=\"menu\">\n  <ul>\n    <li><a href=\"index.html\">Úvodní rozcestník</a></li>\n    <li><a href=\"varianta-a.php\">Varianta A (pevná)</a></li>\n    <li><a href=\"varianta-b.php\">Varianta B (fluidní)</a></li>\n    <li><a href=\"#uvod\">Vývoj počítačů</a></li>\n    <li><a href=\"#milniky\">Generace</a></li>\n    <li><a href=\"#galerie\">Galerie</a></li>\n  </ul>\n</div>\n"
      },
      {
        nazev: "paticka.php",
        jazyk: "php",
        prazdny: "<!-- Napište kód paticka.php -->\n",
        kostra: "<div id=\"paticka\">\n  <p>&copy; <?php echo date('Y'); ?> Jan Novák</p>\n</div>\n",
        vzor: "<div id=\"paticka\">\n  <p>&copy; <?php echo date('Y'); ?> Jan Novák &ndash; Všechna práva vyhrazena. | <a href=\"index.html\">Rozcestník</a></p>\n</div>\n"
      },
      {
        nazev: "varianta-a.php",
        jazyk: "php",
        prazdny: "<!-- Napište kód varianta-a.php -->\n",
        kostra: "<!DOCTYPE html PUBLIC \"-//W3C//DTD XHTML 1.0 Strict//EN\"\n  \"http://www.w3.org/TR/xhtml1/DTD/xhtml1-strict.dtd\">\n<html xmlns=\"http://www.w3.org/1999/xhtml\" xml:lang=\"cs\" lang=\"cs\">\n<head>\n  <meta http-equiv=\"Content-Type\" content=\"text/html; charset=utf-8\" />\n  <title>Historie výpočetní techniky – Varianta A</title>\n  <link rel=\"stylesheet\" type=\"text/css\" href=\"styl-a.css\" />\n</head>\n<body>\n  <div id=\"stranka\">\n    <?php include 'menu.php'; ?>\n    <div id=\"obsah\"><h1>Historie výpočetní techniky</h1></div>\n    <?php include 'paticka.php'; ?>\n  </div>\n</body>\n</html>\n",
        vzor: "<!DOCTYPE html PUBLIC \"-//W3C//DTD XHTML 1.0 Strict//EN\"\n  \"http://www.w3.org/TR/xhtml1/DTD/xhtml1-strict.dtd\">\n<html xmlns=\"http://www.w3.org/1999/xhtml\" xml:lang=\"cs\" lang=\"cs\">\n<head>\n  <meta http-equiv=\"Content-Type\" content=\"text/html; charset=utf-8\" />\n  <title>Historie výpočetní techniky – Varianta A</title>\n  <link rel=\"stylesheet\" type=\"text/css\" href=\"styl-a.css\" />\n</head>\n<body>\n  <div id=\"stranka\">\n    <div id=\"hlavicka\">\n      <h1>Historie výpočetní techniky</h1>\n      <p class=\"podtitul\">Od mechanických kalkulátorů k osobním počítačům a moderním mikroprocesorům</p>\n    </div>\n    <?php include 'menu.php'; ?>\n    <div id=\"obsah\">\n      <div id=\"uvod\" class=\"sekce\">\n        <h2>Počátky výpočetních strojů</h2>\n        <p>První automatizované výpočty stavěly na ozubených soukolích a děrných štítcích. Ve 40. letech 20. století je nahradily elektronky v obřích sálových počítačích jako <strong>ENIAC</strong> a později tranzistory s integrovanými obvody.</p>\n      </div>\n      <div id=\"milniky\" class=\"sekce\">\n        <h2>Hlavní generace počítačů</h2>\n        <table class=\"tabulka-generace\">\n          <thead>\n            <tr><th>Generace</th><th>Období</th><th>Hlavní součástka</th></tr>\n          </thead>\n          <tbody>\n            <tr><td>1. generace</td><td>1945&ndash;1956</td><td>Elektronky</td></tr>\n            <tr><td>2. generace</td><td>1956&ndash;1963</td><td>Tranzistory</td></tr>\n            <tr><td>3. generace</td><td>1964&ndash;1971</td><td>Integrované obvody</td></tr>\n            <tr><td>4. generace</td><td>1971&ndash;současnost</td><td>Mikroprocesory</td></tr>\n          </tbody>\n        </table>\n      </div>\n      <div id=\"galerie\" class=\"sekce\">\n        <h2>Obrazová dokumentace</h2>\n        <div class=\"obrazky-rada\">\n          <div class=\"obrazek-box\">\n            <img src=\"obrazek1.svg\" alt=\"Ilustrační schéma rané výpočetní techniky\" width=\"320\" height=\"200\" />\n            <p>Obr. 1: Přechod od elektronek k integrovaným obvodům.</p>\n          </div>\n          <div class=\"obrazek-box\">\n            <img src=\"obrazek2.svg\" alt=\"Ilustrační schéma osobních počítačů\" width=\"320\" height=\"200\" />\n            <p>Obr. 2: Nástup mikroprocesorů a osobních stanic.</p>\n          </div>\n        </div>\n      </div>\n    </div>\n    <?php include 'paticka.php'; ?>\n  </div>\n</body>\n</html>\n"
      },
      {
        nazev: "styl-a.css",
        jazyk: "css",
        prazdny: "/* Napište styly styl-a.css */\n",
        kostra: "body { font-family: Arial, sans-serif; }\n#stranka { width: 960px; margin: 0 auto; }\n",
        vzor: "* { box-sizing: border-box; }\nbody { margin: 0; padding: 20px 0; background-color: #e8eef5; color: #1e293b; font-family: 'Segoe UI', Arial, sans-serif; line-height: 1.6; }\n#stranka { width: 960px; margin: 0 auto; background-color: #ffffff; border: 1px solid #cbd5e1; }\n#hlavicka { background-color: #1e3a5f; color: #ffffff; padding: 24px 30px; }\n#hlavicka h1 { margin: 0 0 6px 0; font-size: 28px; }\n.podtitul { margin: 0; color: #bfdbfe; }\n#menu { background-color: #2563eb; padding: 0 20px; }\n#menu ul { list-style: none; margin: 0; padding: 0; display: flex; flex-wrap: wrap; }\n#menu li { display: inline-block; margin: 0; }\n#menu a { display: inline-block; padding: 12px 16px; color: #ffffff; text-decoration: none; font-weight: bold; }\n#menu a:hover { background-color: #1d4ed8; }\n#obsah { padding: 24px 30px; }\n.sekce { margin-bottom: 24px; }\n.sekce h2 { color: #1e3a5f; border-bottom: 2px solid #e2e8f0; padding-bottom: 6px; }\n.tabulka-generace { width: 100%; border-collapse: collapse; margin-top: 10px; }\n.tabulka-generace th, .tabulka-generace td { border: 1px solid #cbd5e1; padding: 8px 12px; text-align: left; }\n.tabulka-generace th { background-color: #eff6ff; color: #1e3a5f; }\n.obrazky-rada { display: flex; gap: 20px; }\n.obrazek-box { flex: 1; background-color: #f8fafc; border: 1px solid #cbd5e1; padding: 12px; }\n.obrazek-box img { display: block; width: 100%; height: auto; }\n#paticka { background-color: #f1f5f9; border-top: 2px solid #2563eb; padding: 14px 30px; font-size: 13px; color: #475569; }\n"
      },
      {
        nazev: "varianta-b.php",
        jazyk: "php",
        prazdny: "<!-- Napište kód varianta-b.php -->\n",
        kostra: "<!DOCTYPE html PUBLIC \"-//W3C//DTD XHTML 1.0 Strict//EN\"\n  \"http://www.w3.org/TR/xhtml1/DTD/xhtml1-strict.dtd\">\n<html xmlns=\"http://www.w3.org/1999/xhtml\" xml:lang=\"cs\" lang=\"cs\">\n<head>\n  <meta http-equiv=\"Content-Type\" content=\"text/html; charset=utf-8\" />\n  <title>Historie výpočetní techniky – Varianta B</title>\n  <link rel=\"stylesheet\" type=\"text/css\" href=\"styl-b.css\" />\n</head>\n<body>\n  <div id=\"stranka\">\n    <div id=\"hlavicka\"><h1>Historie výpočetní techniky</h1></div>\n    <?php include 'menu.php'; ?>\n    <div id=\"obsah\">\n      <!-- TODO: Zkopírujte totožný obsah s Variantou A -->\n    </div>\n    <?php include 'paticka.php'; ?>\n  </div>\n</body>\n</html>\n",
        vzor: "<!DOCTYPE html PUBLIC \"-//W3C//DTD XHTML 1.0 Strict//EN\"\n  \"http://www.w3.org/TR/xhtml1/DTD/xhtml1-strict.dtd\">\n<html xmlns=\"http://www.w3.org/1999/xhtml\" xml:lang=\"cs\" lang=\"cs\">\n<head>\n  <meta http-equiv=\"Content-Type\" content=\"text/html; charset=utf-8\" />\n  <title>Historie výpočetní techniky – Varianta B</title>\n  <link rel=\"stylesheet\" type=\"text/css\" href=\"styl-b.css\" />\n</head>\n<body>\n  <div id=\"stranka\">\n    <div id=\"hlavicka\">\n      <h1>Historie výpočetní techniky</h1>\n      <p class=\"podtitul\">Od mechanických kalkulátorů k osobním počítačům a moderním mikroprocesorům</p>\n    </div>\n    <?php include 'menu.php'; ?>\n    <div id=\"obsah\">\n      <div id=\"uvod\" class=\"sekce\">\n        <h2>Počátky výpočetních strojů</h2>\n        <p>První automatizované výpočty stavěly na ozubených soukolích a děrných štítcích. Ve 40. letech 20. století je nahradily elektronky v obřích sálových počítačích jako <strong>ENIAC</strong> a později tranzistory s integrovanými obvody.</p>\n      </div>\n      <div id=\"milniky\" class=\"sekce\">\n        <h2>Hlavní generace počítačů</h2>\n        <table class=\"tabulka-generace\">\n          <thead>\n            <tr><th>Generace</th><th>Období</th><th>Hlavní součástka</th></tr>\n          </thead>\n          <tbody>\n            <tr><td>1. generace</td><td>1945&ndash;1956</td><td>Elektronky</td></tr>\n            <tr><td>2. generace</td><td>1956&ndash;1963</td><td>Tranzistory</td></tr>\n            <tr><td>3. generace</td><td>1964&ndash;1971</td><td>Integrované obvody</td></tr>\n            <tr><td>4. generace</td><td>1971&ndash;současnost</td><td>Mikroprocesory</td></tr>\n          </tbody>\n        </table>\n      </div>\n      <div id=\"galerie\" class=\"sekce\">\n        <h2>Obrazová dokumentace</h2>\n        <div class=\"obrazky-rada\">\n          <div class=\"obrazek-box\">\n            <img src=\"obrazek1.svg\" alt=\"Ilustrační schéma rané výpočetní techniky\" width=\"320\" height=\"200\" />\n            <p>Obr. 1: Přechod od elektronek k integrovaným obvodům.</p>\n          </div>\n          <div class=\"obrazek-box\">\n            <img src=\"obrazek2.svg\" alt=\"Ilustrační schéma osobních počítačů\" width=\"320\" height=\"200\" />\n            <p>Obr. 2: Nástup mikroprocesorů a osobních stanic.</p>\n          </div>\n        </div>\n      </div>\n    </div>\n    <?php include 'paticka.php'; ?>\n  </div>\n</body>\n</html>\n"
      },
      {
        nazev: "styl-b.css",
        jazyk: "css",
        prazdny: "/* Napište styly styl-b.css */\n",
        kostra: "/* TODO: Nastavte fluidní šířku 100 %, svislé boční menu vlevo a kontrastní design */\nbody { margin: 0; font-family: Georgia, serif; }\n",
        vzor: "/* Varianta B: fluidní šířka 100 % dle okna + svislé boční menu + odlišný tmavý lesní/jantarový styl */\n* { box-sizing: border-box; }\nbody { margin: 0; padding: 0; background-color: #1a1815; color: #f5efe6; font-family: Georgia, 'Times New Roman', serif; line-height: 1.65; }\n#stranka { width: 100%; margin: 0; display: flex; flex-wrap: wrap; align-items: stretch; }\n#hlavicka { width: 100%; background-color: #0f3d2e; color: #fef3c7; padding: 22px 28px; border-bottom: 4px solid #d97706; }\n#hlavicka h1 { margin: 0 0 6px 0; font-size: 30px; }\n.podtitul { margin: 0; color: #fde68a; font-style: italic; }\n#menu { width: 220px; flex: 0 0 220px; background-color: #26211c; border-right: 3px solid #d97706; padding: 16px 0; }\n#menu ul { list-style: none; margin: 0; padding: 0; display: block; }\n#menu li { display: block; border-bottom: 1px solid #3f372e; }\n#menu a { display: block; padding: 12px 20px; color: #fcd34d; text-decoration: none; font-family: 'Courier New', monospace; font-weight: bold; }\n#menu a:hover { background-color: #0f3d2e; color: #ffffff; }\n#obsah { flex: 1; min-width: 0; padding: 26px 32px; background-color: #201c17; }\n.sekce { margin-bottom: 26px; }\n.sekce h2 { color: #fbbf24; border-bottom: 2px dashed #d97706; padding-bottom: 6px; }\n.tabulka-generace { width: 100%; border-collapse: collapse; margin-top: 10px; }\n.tabulka-generace th, .tabulka-generace td { border: 1px solid #574c41; padding: 10px 12px; text-align: left; }\n.tabulka-generace th { background-color: #0f3d2e; color: #fef3c7; }\n.obrazky-rada { display: flex; flex-wrap: wrap; gap: 20px; }\n.obrazek-box { flex: 1 1 240px; background-color: #2b251f; border: 2px solid #0f3d2e; padding: 12px; }\n.obrazek-box img { display: block; width: 100%; height: auto; }\n#paticka { width: 100%; background-color: #12100d; border-top: 3px solid #0f3d2e; padding: 14px 28px; color: #d6cfc2; font-size: 13px; }\n#paticka a { color: #fcd34d; }\n@media (max-width: 640px) { #menu { width: 100%; flex: 1 0 100%; border-right: none; border-bottom: 3px solid #d97706; } }\n"
      }
    ]
  },
  checklist: [
    "Hlavní obal `#stranka` má pružnou šířku (`width: 100%;`) bez pevné šířky v pixelech.",
    "Navigace `#menu` je umístěna jako svislý boční sloupec s odkazy zobrazenými pod sebou (`display: block`).",
    "Soubor `styl-b.css` má výrazně odlišnou barevnou paletu i typografii oproti `styl-a.css`.",
    "Obsah uvnitř `#obsah` je zcela totožný s Variantou A (stejné texty, tabulka i obrázky).",
    "Kontejner `#obsah` má `min-width: 0;`, aby se na užším okně nerozbil dvousloupcový flexbox.",
    "Obrázky uvnitř `#obsah` jsou pružné (`width: 100%; height: auto;`) a plynule mění velikost s oknem.",
    "Na úzkých obrazovkách (např. pod `640 px`) se menu bezpečně složí nad obsah bez vodorovného posuvníku."
  ],
  doplnujici: [
    "V čem spočívá hlavní rozdíl mezi pevným (`fixed`) a fluidním (`liquid`) layoutem při změně velikosti okna prohlížeče?",
    "Jak přeměníte stejný HTML/PHP seznam `<ul><li><a>` z vodorovného menu na svislé boční menu čistě pomocí CSS?",
    "Jaký je rozdíl mezi jednotkami `%`, `vw`, `em` a `rem` a kdy použijete funkci `calc()`?",
    "Proč se u flex položky vedle bočního menu doporučuje uvést `flex: 1; min-width: 0;`?",
    "Co znamená vlastnost `align-items: stretch` na kontejneru `#stranka` pro vizuální délku bočního panelu?",
    "Jak prokážete komisi, že obě varianty mají naprosto stejný obsah, přestože vypadají zcela odlišně?"
  ]
});

/* ============================ 10. PHP modularizace – menu.php, include/require, copyright a autor ============================ */
window.PRG_QUESTIONS.push({
  id: 10,
  skupina: "PHP & Web",
  nazev: "PHP modularizace – samostatný soubor menu.php a opakující se části (include / require), copyright a jméno autora na podstránkách",
  bloky: [
    {
      nadpis: "Úvod – serverová povaha PHP a proč modularizovat web",
      minuty: 20,
      body: [
        "Princip jazyka PHP: `PHP` (`PHP: Hypertext Preprocessor`) je serverový skriptovací jazyk – kód uvnitř `<?php ... ?>` vykoná webový server (`Apache`, `Nginx`, vestavěný server PHP) a prohlížeči odešle až výsledný čistý `XHTML` dokument.",
        "Proč prohlížeč nevidí PHP kód: po zobrazení zdrojového kódu stránky v prohlížeči (`Ctrl+U`) uživatel vidí pouze vygenerované značky `XHTML`, nikoli příkazy `include` nebo `echo`, což chrání logiku aplikace na straně serveru.",
        "Požadavek maturitního zadání: menu musí být uloženo v samostatném souboru (např. `menu.php`) a vloženo do všech podstránek příkazem `PHP`, stejně jako ostatní opakující se části včetně copyrightu a jména autora.",
        "Princip DRY (Don't Repeat Yourself): místo ručního kopírování navigace a patičky do deseti podstránek upravíme položku na jediném místě v `menu.php` a změna se okamžitě projeví na celém webu.",
        "Pojmenování podstránek koncovkou .php: aby webový server kód `<?php include ... ?>` skutečně vykonal, musí mít vkládající soubory příponu `.php` (`varianta-a.php`, `varianta-b.php`), nikoli `.html`."
      ],
      priklady: [
        "Chyba přípony souboru v praxi: napíšete-li `<?php include 'menu.php'; ?>` do souboru `varianta-a.html`, server Apache jej pošle prohlížeči nezpracovaný a v kódu zůstane viditelný PHP komentář.",
        "Údržba webu o pěti podstránkách: přidání nového odkazu `Kontakt` do `menu.php` zabere pět sekund v jednom souboru místo pěti ručních úprav s rizikem překlepu."
      ]
    },
    {
      nadpis: "Základy syntaxe PHP – značky, proměnné, výpis a komentáře",
      minuty: 35,
      body: [
        "Otevírací a uzavírací značky: blok kódu `PHP` začíná `<?php` a končí `?>`; krátké značky `<?` nepoužíváme, protože na řadě serverů bývají vypnuté (`short_open_tag = Off`) a kolidují s `<?xml` deklarací v `XHTML`.",
        "Výpis textu pomocí echo: příkaz `echo` vypisuje řetězec do výsledného `XHTML` výstupu (např. `<?php echo date('Y'); ?>` pro aktuální rok), přičemž každý příkaz povinně končí středníkem `;`.",
        "Proměnné a spojování řetězců: proměnné v `PHP` vždy začínají znakem dolar `$` (`$autor = 'Jan Novák';`, `$titulek = 'Varianta A';`) a textové řetězce se spojují tečkou `.` nikoli znaménkem plus.",
        "Jednoduché vs. dvojité uvozovky: v jednoduchých uvozovkách `'text'` se proměnné nevyhodnocují (jsou rychlejší a bezpečné pro vkládání `HTML`), kdežto ve dvojitých `\"Ahoj $jmeno\"` se proměnná nahradí svou hodnotou.",
        "Komentáře v PHP vs. XHTML: jednořádkový komentář v `PHP` (`// text` nebo `# text`) a víceřádkový (`/* text */`) se do prohlížeče vůbec nepošlou, na rozdíl od komentáře `<!-- text -->` viditelného ve zdrojovém kódu stránky."
      ],
      priklady: [
        "Dynamický rok v copyrightu: zápis `&copy; <?php echo date('Y'); ?> Jan Novák` vypíše automaticky `&copy; 2026 Jan Novák`, aniž by bylo nutné údaj po Novém roce ručně přepisovat.",
        "Nastavení aktivního stylu pomocí proměnné: před `include` lze nastavit `$aktivni = 'a';` a v šabloně podle ní přidat zvýrazňující třídu k příslušnému odkazu."
      ]
    },
    {
      nadpis: "Příkazy include, require, include_once a require_once v praxi",
      minuty: 45,
      body: [
        "Chování příkazu include: `<?php include 'menu.php'; ?>` vyhledá daný soubor, načte jej a na místě příkazu vyhodnotí jeho obsah; pokud soubor chybí, `PHP` vypíše pouze varování (`Warning`) a pokračuje ve vykreslování zbytku stránky.",
        "Chování příkazu require: `<?php require 'menu.php'; ?>` funguje stejně při vložení, avšak při nenalezení souboru okamžitě vyvolá fatální chybu (`Fatal Error`) a zastaví zpracování skriptu – hodí se pro kritické konfigurační či databázové soubory.",
        "Varianty s příponou _once: příkazy `include_once` a `require_once` si pamatují již vložené soubory a zabrání jejich vícenásobnému načtení, čímž chrání před chybou redefinice funkcí či duplicitní patičkou.",
        "Závorky nejsou povinné: `include` a `require` jsou jazykové konstrukce (nikoli běžné funkce), proto se standardně píšou přehledně bez závorek jako `<?php include 'menu.php'; ?>`.",
        "Relativní cesty vůči složkám: leží-li moduly v podsložce `inc/`, píšeme `include 'inc/menu.php';`, nebo spolehlivěji absolutní cestu pomocí kouzelné konstanty `include __DIR__ . '/inc/menu.php';`."
      ],
      priklady: [
        "Volba include vs. require u maturity: pro vložení `menu.php` a `paticka.php` je ideální `include` (nebo `require`), přičemž zkoušející často ověřují, zda student zná přesný rozdíl reakce při chybějícím souboru (`Warning` vs. `Fatal Error`).",
        "Chyba duplicitního vložení funkcí: pokud soubor `pomocne.php` obsahuje funkci `vypisRok()` a vložíte jej dvakrát přes `include`, PHP spadne; `require_once` druhé vložení tiše přeskočí."
      ]
    },
    {
      nadpis: "Samostatný soubor menu.php bez vnější obálky HTML",
      minuty: 40,
      body: [
        "Pravidlo částečného fragmentu: samostatně vkládaný soubor `menu.php` nesmí obsahovat `<!DOCTYPE>`, `<html>`, `<head>` ani `<body>` – jde o pouhý výsek (`fragment`), který se vkládá dovnitř těla podstránky.",
        "Prevence nevalidního XHTML: kdyby `menu.php` obsahoval vlastní `<html>` nebo `<body>`, po spojení pomocí `include` by prohlížeč dostal vnořené duplicitní značky a stránka by neprošla validátorem `W3C`.",
        "Obsah souboru menu.php: tvoří jej pouze blok `<div id=\"menu\"><ul>...</ul></div>` s odkazy na úvodní `index.html`, `varianta-a.php`, `varianta-b.php` a případné další podstránky či kotvy sekcí.",
        "Kompatibilita s oběma styly: protože `menu.php` neobsahuje žádné inline styly ani vzhledové atributy, vykreslí se v `varianta-a.php` vodorovně nahoře a v `varianta-b.php` svisle v bočním panelu.",
        "Pozice vložení v kostře podstránky: v obou variantách umístíme `<?php include 'menu.php'; ?>` přesně mezi `<div id=\"hlavicka\">...</div>` a `<div id=\"obsah\">...</div>`, aby struktura `DOM` zůstala totožná."
      ],
      priklady: [
        "Kontrola výsledného kódu po spojení: otevřete `varianta-a.php` přes server, stiskněte `Ctrl+U` a ověřte, že mezi `hlavicka` a `obsah` leží přesně jedno `<div id=\"menu\">` a v celém dokumentu je pouze jedno `<body>`.",
        "Sdílení mezi dvěma designy: přidáním položky `<li><a href=\"#galerie\">Galerie</a></li>` do `menu.php` se nový odkaz ihned objeví jak v horní liště Varianty A, tak v levém panelu Varianty B."
      ]
    },
    {
      nadpis: "Opakující se části stránek, patička, copyright a jméno autora",
      minuty: 40,
      body: [
        "Povinné náležitosti patičky: podle maturitního zadání musí být na všech podstránkách uveden symbol copyrightu (`&copy;` nebo `Copyright`), aktuální rok a celé jméno i příjmení autora stránek (např. `Jan Novák`).",
        "Samostatný soubor paticka.php: celou spodní oblast vložíme do souboru `paticka.php` (bez obálky `<html>`/`<body>`) a připojíme ji do každé podstránky pomocí `<?php include 'paticka.php'; ?>`.",
        "Další opakující se moduly: stejně lze oddělit horní hlavičku (`hlavicka.php`), boční kontaktní box nebo dokonce samotný sdílený článek (`obsah.php`), takže se obě varianty neliší ani znakem obsahu.",
        "Správný zápis znaku copyrightu: v `XHTML` upřednostňujeme pojmenovanou entitu `&copy;` (případně znak `©` v `UTF-8`), která se spolehlivě zobrazí v každém prohlížeči i kódování.",
        "Jednoduchá údržba autorských údajů: stačí definovat jméno autora a dynamický rok `date('Y')` v jediném souboru `paticka.php` a všechny podstránky zůstanou vždy konzistentní."
      ],
      priklady: [
        "Čistá patička v paticka.php: `<div id=\"paticka\"><p>&copy; <?php echo date('Y'); ?> Jan Novák &ndash; Všechna práva vyhrazena.</p></div>`.",
        "Modularizace sdílené hlavičky a obsahu: chcete-li mít texty opravdu na jediném místě, vložte `<div id=\"obsah\"><?php include 'obsah.php'; ?></div>` do `varianta-a.php` i `varianta-b.php`."
      ]
    },
    {
      nadpis: "Sdílení obsahu mezi variantami a bezpečné escapování výstupu",
      minuty: 35,
      body: [
        "Ochrana před XSS pomocí htmlspecialchars: vypisujeme-li v `PHP` jakýkoli text pocházející z proměnné nebo parametru uživatele (`$_GET`), musíme jej ošetřit funkcí `htmlspecialchars($text, ENT_QUOTES, 'UTF-8')`.",
        "Rozdíl mezi textem v UTF-8 a entitami: escapování brání tomu, aby se znaky `<`, `>` nebo `&` v proměnných interpretovaly jako nechtěné či škodlivé značky `HTML`/`XHTML`.",
        "Jednotné kódování všech modulů: každý `.php` soubor (`menu.php`, `paticka.php`, `varianta-a.php`, `varianta-b.php`) musí být uložen v `UTF-8 bez BOM`, jinak se v textu objeví rozbitá diakritika nebo chyba hlaviček.",
        "Ošetření chybějícího souboru při testování: při překlepu v názvu souboru (`include 'mennu.php';`) prohlásí server chybu `Failed to open stream: No such file or directory`, která jasně ukazuje na cestu nebo název souboru.",
        "Oddělení šablon a konfigurace: v přehledných projektech se opakované konstanty (jméno autora, titulek webu) dají uložit na začátek konfiguračního modulu a vypsat v šablonách."
      ],
      priklady: [
        "Ukázka bezpečného výpisu názvu stránky: `$nazev = 'XHTML & CSS'; echo htmlspecialchars($nazev, ENT_QUOTES, 'UTF-8');` vygeneruje validní `XHTML &amp; CSS`.",
        "Rychlá diagnostika bílé obrazovky v PHP: při vývoji lokálně zapněte zobrazení chyb nebo kontrolujte log serveru Apache, abyste odhalili zapomenutý středník `;` či chybějící apostrof."
      ]
    },
    {
      nadpis: "Závěr – lokální PHP server (XAMPP/Laragon) a kontrola výsledného XHTML",
      minuty: 25,
      body: [
        "Nutnost spuštění přes webový server: soubory `.php` nelze otvírat dvojklikem z průzkumníku (`file:///...`), protože prohlížeč sám `PHP` neumí vykonat – vždy je otevíráme přes `http://localhost/...`.",
        "Lokální vývojové balíky: ve školních učebnách a doma používáme balíky `XAMPP` (složka `htdocs`), `Laragon` (`www`), `WampServer` nebo vestavěný vývojový server příkazem `php -S localhost:8000`.",
        "Kontrola vygenerovaného XHTML: validátor `W3C` neumí číst zdrojový kód PHP z disku, proto po zpracování serverem zkopírujeme vygenerovaný kód z prohlížeče (`Ctrl+U`) a zvalidujeme jej.",
        "Ověření obou variant v prohlížeči: po spuštění na `localhost` ověříme, že `varianta-a.php` i `varianta-b.php` vykreslují menu z `menu.php` a patičku s copyrightem i jménem autora z `paticka.php`.",
        "Obhajoba PHP modularizace: student vysvětlí práci serveru před odesláním stránky, rozdíl `include` vs. `require`, absenci vnějších značek v `menu.php` a význam `date('Y')` či `htmlspecialchars()`."
      ],
      priklady: [
        "Spuštění webu v XAMPP: složku projektu zkopírujeme do `C:\\xampp\\htdocs\\maturita\\`, v ovládacím panelu spustíme modul `Apache` a do prohlížeče zadáme `http://localhost/maturita/index.html`.",
        "Spuštění vestavěného PHP serveru: ve složce projektu stačí v terminálu spustit `php -S localhost:8080` a otevřít `http://localhost:8080/index.html`."
      ]
    }
  ],
  ukazky: [
    {
      blok: 1,
      titulek: "Základní výstup, proměnné a komentáře v PHP",
      jazyk: "php",
      kod: "<?php\n// Proměnná se jménem autora a aktuální rok\n$autor = 'Jan Novák';\n$rok = date('Y');\n\n/* Spojování řetězců pomocí tečky a bezpečné escapování */\necho '<p>&copy; ' . $rok . ' ' . htmlspecialchars($autor, ENT_QUOTES, 'UTF-8') . '</p>';\n?>"
    },
    {
      blok: 2,
      titulek: "Porovnání include, require a variant s _once",
      jazyk: "php",
      kod: "<?php\n// include: při chybějícím souboru vydá Warning a pokračuje\ninclude 'menu.php';\n\n// require: při chybějícím souboru zastaví skript (Fatal Error)\nrequire 'paticka.php';\n\n// require_once: vloží soubor nejvýše jednou (prevence duplicit)\nrequire_once __DIR__ . '/menu.php';\n?>"
    },
    {
      blok: 3,
      titulek: "Samostatný modul menu.php bez obalovacích značek HTML",
      jazyk: "php",
      kod: "<!-- Soubor menu.php neobsahuje DOCTYPE, html, head ani body -->\n<div id=\"menu\">\n  <ul>\n    <li><a href=\"index.html\">Úvodní rozcestník</a></li>\n    <li><a href=\"varianta-a.php\">Varianta A (pevná)</a></li>\n    <li><a href=\"varianta-b.php\">Varianta B (fluidní)</a></li>\n    <li><a href=\"#uvod\">Vývoj počítačů</a></li>\n    <li><a href=\"#milniky\">Generace</a></li>\n    <li><a href=\"#galerie\">Galerie</a></li>\n  </ul>\n</div>"
    },
    {
      blok: 4,
      titulek: "Samostatný modul paticka.php s copyrightem, rokem a jménem autora",
      jazyk: "php",
      kod: "<!-- Soubor paticka.php sdílený napříč všemi podstránkami -->\n<div id=\"paticka\">\n  <p>&copy; <?php echo date('Y'); ?> Jan Novák &ndash; Všechna práva vyhrazena. | <a href=\"index.html\">Zpět na rozcestník</a></p>\n</div>"
    },
    {
      blok: 4,
      titulek: "Vložení menu.php a paticka.php do podstránky varianta-a.php",
      jazyk: "xhtml",
      kod: "<div id=\"stranka\">\n  <div id=\"hlavicka\">\n    <h1>Historie výpočetní techniky</h1>\n    <p class=\"podtitul\">Sdílená hlavička a PHP moduly</p>\n  </div>\n  <?php include 'menu.php'; ?>\n  <div id=\"obsah\">\n    <h2>Počátky výpočetních strojů</h2>\n    <p>Textový obsah shodný pro Variantu A i Variantu B.</p>\n  </div>\n  <?php include 'paticka.php'; ?>\n</div>"
    },
    {
      blok: 5,
      titulek: "Ukázka zvýraznění aktivní položky menu v PHP podle názvu skriptu",
      jazyk: "php",
      kod: "<?php\n$stranka = basename($_SERVER['PHP_SELF']);\n?>\n<div id=\"menu\">\n  <ul>\n    <li><a href=\"index.html\">Úvod</a></li>\n    <li><a href=\"varianta-a.php\"<?php if ($stranka === 'varianta-a.php') echo ' class=\"aktivni\"'; ?>>Varianta A</a></li>\n    <li><a href=\"varianta-b.php\"<?php if ($stranka === 'varianta-b.php') echo ' class=\"aktivni\"'; ?>>Varianta B</a></li>\n  </ul>\n</div>"
    }
  ],
  ide: {
    engine: "web",
    zadani: "Modularizujte web pomocí PHP: oddělte společnou navigaci do souboru `menu.php` a patičku s copyrightem a jménem autora do souboru `paticka.php` (bez vnější HTML obálky) a vložte je příkazem `<?php include '...'; ?>` do `varianta-a.php` i `varianta-b.php`.",
    vzorce: [
      "Požadavek menu.php: samostatný soubor pouze s `<div id=\"menu\"><ul>...</ul></div>` bez `<html>`/`<body>`.",
      "Požadavek paticka.php: `&copy; <?php echo date('Y'); ?> Jméno Příjmení` vložené do všech podstránek.",
      "Požadavek vkládání: `<?php include 'menu.php'; ?>` a `<?php include 'paticka.php'; ?>` v `varianta-a.php` i `varianta-b.php`."
    ],
    soubory: [
      {
        nazev: "index.html",
        jazyk: "xhtml",
        prazdny: "<!-- Napište kód index.html -->\n",
        kostra: "<!DOCTYPE html PUBLIC \"-//W3C//DTD XHTML 1.0 Strict//EN\"\n  \"http://www.w3.org/TR/xhtml1/DTD/xhtml1-strict.dtd\">\n<html xmlns=\"http://www.w3.org/1999/xhtml\" xml:lang=\"cs\" lang=\"cs\">\n<head>\n  <meta http-equiv=\"Content-Type\" content=\"text/html; charset=utf-8\" />\n  <title>Historie výpočetní techniky – rozcestník</title>\n</head>\n<body>\n  <div id=\"stranka\">\n    <h1>Historie výpočetní techniky</h1>\n    <p><a href=\"varianta-a.php\">Varianta A</a> | <a href=\"varianta-b.php\">Varianta B</a></p>\n  </div>\n</body>\n</html>\n",
        vzor: "<!DOCTYPE html PUBLIC \"-//W3C//DTD XHTML 1.0 Strict//EN\"\n  \"http://www.w3.org/TR/xhtml1/DTD/xhtml1-strict.dtd\">\n<html xmlns=\"http://www.w3.org/1999/xhtml\" xml:lang=\"cs\" lang=\"cs\">\n<head>\n  <meta http-equiv=\"Content-Type\" content=\"text/html; charset=utf-8\" />\n  <title>Historie výpočetní techniky – rozcestník</title>\n  <style type=\"text/css\">\n    body { margin: 0; padding: 24px 12px; background-color: #e8eef5; color: #1e293b; font-family: 'Segoe UI', Arial, sans-serif; }\n    #stranka { max-width: 960px; margin: 0 auto; background-color: #ffffff; border: 1px solid #cbd5e1; padding: 24px; }\n    .rozcestnik { display: flex; gap: 20px; flex-wrap: wrap; }\n    .karta { flex: 1 1 260px; border: 1px solid #cbd5e1; padding: 16px; background-color: #f8fafc; }\n    .karta img { display: block; width: 100%; height: auto; margin-bottom: 10px; }\n    .btn { display: inline-block; padding: 10px 16px; background-color: #2563eb; color: #ffffff; text-decoration: none; font-weight: bold; }\n    .btn-b { background-color: #0f3d2e; }\n  </style>\n</head>\n<body>\n  <div id=\"stranka\">\n    <h1>Historie výpočetní techniky &ndash; rozcestník</h1>\n    <p>Obě podstránky sdílejí soubory <code>menu.php</code> a <code>paticka.php</code> vložené přes PHP <code>include</code>:</p>\n    <div class=\"rozcestnik\">\n      <div class=\"karta\">\n        <img src=\"obrazek1.svg\" alt=\"Schéma Varianty A\" width=\"320\" height=\"180\" />\n        <h2>Varianta A (pevná)</h2>\n        <p>Pevná šířka 960 px s vodorovným horním menu.</p>\n        <p><a class=\"btn\" href=\"varianta-a.php\">Otevřít Variantu A</a></p>\n      </div>\n      <div class=\"karta\">\n        <img src=\"obrazek2.svg\" alt=\"Schéma Varianty B\" width=\"320\" height=\"180\" />\n        <h2>Varianta B (fluidní)</h2>\n        <p>Fluidní šířka 100 % se svislým bočním menu.</p>\n        <p><a class=\"btn btn-b\" href=\"varianta-b.php\">Otevřít Variantu B</a></p>\n      </div>\n    </div>\n  </div>\n</body>\n</html>\n"
      },
      {
        nazev: "menu.php",
        jazyk: "php",
        prazdny: "<!-- Napište kód menu.php -->\n",
        kostra: "<!-- TODO: Vytvořte samostatný fragment navigace bez <!DOCTYPE> a <html> -->\n<div id=\"menu\">\n  <ul>\n    <li><a href=\"index.html\">Úvod</a></li>\n  </ul>\n</div>\n",
        vzor: "<!-- Samostatný modul navigace bez obálky HTML -->\n<div id=\"menu\">\n  <ul>\n    <li><a href=\"index.html\">Úvodní rozcestník</a></li>\n    <li><a href=\"varianta-a.php\">Varianta A (pevná)</a></li>\n    <li><a href=\"varianta-b.php\">Varianta B (fluidní)</a></li>\n    <li><a href=\"#uvod\">Vývoj počítačů</a></li>\n    <li><a href=\"#milniky\">Generace</a></li>\n    <li><a href=\"#galerie\">Galerie</a></li>\n  </ul>\n</div>\n"
      },
      {
        nazev: "paticka.php",
        jazyk: "php",
        prazdny: "<!-- Napište kód paticka.php -->\n",
        kostra: "<!-- TODO: Doplňte &copy;, <?php echo date('Y'); ?> a celé jméno autora -->\n<div id=\"paticka\">\n  <p></p>\n</div>\n",
        vzor: "<!-- Sdílená patička se symbolem copyright, dynamickým rokem a jménem autora -->\n<div id=\"paticka\">\n  <p>&copy; <?php echo date('Y'); ?> Jan Novák &ndash; Všechna práva vyhrazena. | <a href=\"index.html\">Zpět na rozcestník</a></p>\n</div>\n"
      },
      {
        nazev: "varianta-a.php",
        jazyk: "php",
        prazdny: "<!-- Napište kód varianta-a.php -->\n",
        kostra: "<!DOCTYPE html PUBLIC \"-//W3C//DTD XHTML 1.0 Strict//EN\"\n  \"http://www.w3.org/TR/xhtml1/DTD/xhtml1-strict.dtd\">\n<html xmlns=\"http://www.w3.org/1999/xhtml\" xml:lang=\"cs\" lang=\"cs\">\n<head>\n  <meta http-equiv=\"Content-Type\" content=\"text/html; charset=utf-8\" />\n  <title>Historie výpočetní techniky – Varianta A</title>\n  <link rel=\"stylesheet\" type=\"text/css\" href=\"styl-a.css\" />\n</head>\n<body>\n  <div id=\"stranka\">\n    <div id=\"hlavicka\"><h1>Historie výpočetní techniky</h1></div>\n    <!-- TODO: Vložte menu.php pomocí PHP include -->\n    <div id=\"obsah\"><p>Obsah podstránky.</p></div>\n    <!-- TODO: Vložte paticka.php pomocí PHP include -->\n  </div>\n</body>\n</html>\n",
        vzor: "<!DOCTYPE html PUBLIC \"-//W3C//DTD XHTML 1.0 Strict//EN\"\n  \"http://www.w3.org/TR/xhtml1/DTD/xhtml1-strict.dtd\">\n<html xmlns=\"http://www.w3.org/1999/xhtml\" xml:lang=\"cs\" lang=\"cs\">\n<head>\n  <meta http-equiv=\"Content-Type\" content=\"text/html; charset=utf-8\" />\n  <title>Historie výpočetní techniky – Varianta A</title>\n  <link rel=\"stylesheet\" type=\"text/css\" href=\"styl-a.css\" />\n</head>\n<body>\n  <div id=\"stranka\">\n    <div id=\"hlavicka\">\n      <h1>Historie výpočetní techniky</h1>\n      <p class=\"podtitul\">Od mechanických kalkulátorů k osobním počítačům a moderním mikroprocesorům</p>\n    </div>\n    <?php include 'menu.php'; ?>\n    <div id=\"obsah\">\n      <div id=\"uvod\" class=\"sekce\">\n        <h2>Počátky výpočetních strojů</h2>\n        <p>První automatizované výpočty stavěly na ozubených soukolích a děrných štítcích. Ve 40. letech 20. století je nahradily elektronky v obřích sálových počítačích jako <strong>ENIAC</strong> a později tranzistory s integrovanými obvody.</p>\n      </div>\n      <div id=\"milniky\" class=\"sekce\">\n        <h2>Hlavní generace počítačů</h2>\n        <table class=\"tabulka-generace\">\n          <thead>\n            <tr><th>Generace</th><th>Období</th><th>Hlavní součástka</th></tr>\n          </thead>\n          <tbody>\n            <tr><td>1. generace</td><td>1945&ndash;1956</td><td>Elektronky</td></tr>\n            <tr><td>2. generace</td><td>1956&ndash;1963</td><td>Tranzistory</td></tr>\n            <tr><td>3. generace</td><td>1964&ndash;1971</td><td>Integrované obvody</td></tr>\n            <tr><td>4. generace</td><td>1971&ndash;současnost</td><td>Mikroprocesory</td></tr>\n          </tbody>\n        </table>\n      </div>\n      <div id=\"galerie\" class=\"sekce\">\n        <h2>Obrazová dokumentace</h2>\n        <div class=\"obrazky-rada\">\n          <div class=\"obrazek-box\">\n            <img src=\"obrazek1.svg\" alt=\"Ilustrační schéma rané výpočetní techniky\" width=\"320\" height=\"200\" />\n            <p>Obr. 1: Přechod od elektronek k integrovaným obvodům.</p>\n          </div>\n          <div class=\"obrazek-box\">\n            <img src=\"obrazek2.svg\" alt=\"Ilustrační schéma osobních počítačů\" width=\"320\" height=\"200\" />\n            <p>Obr. 2: Nástup mikroprocesorů a osobních stanic.</p>\n          </div>\n        </div>\n      </div>\n    </div>\n    <?php include 'paticka.php'; ?>\n  </div>\n</body>\n</html>\n"
      },
      {
        nazev: "styl-a.css",
        jazyk: "css",
        prazdny: "/* Napište styly styl-a.css */\n",
        kostra: "body { margin: 0; font-family: Arial, sans-serif; }\n#stranka { width: 960px; margin: 0 auto; }\n",
        vzor: "* { box-sizing: border-box; }\nbody { margin: 0; padding: 20px 0; background-color: #e8eef5; color: #1e293b; font-family: 'Segoe UI', Arial, sans-serif; line-height: 1.6; }\n#stranka { width: 960px; margin: 0 auto; background-color: #ffffff; border: 1px solid #cbd5e1; }\n#hlavicka { background-color: #1e3a5f; color: #ffffff; padding: 24px 30px; }\n#hlavicka h1 { margin: 0 0 6px 0; font-size: 28px; }\n.podtitul { margin: 0; color: #bfdbfe; }\n#menu { background-color: #2563eb; padding: 0 20px; }\n#menu ul { list-style: none; margin: 0; padding: 0; display: flex; flex-wrap: wrap; }\n#menu li { display: inline-block; margin: 0; }\n#menu a { display: inline-block; padding: 12px 16px; color: #ffffff; text-decoration: none; font-weight: bold; }\n#menu a:hover { background-color: #1d4ed8; }\n#obsah { padding: 24px 30px; }\n.sekce { margin-bottom: 24px; }\n.sekce h2 { color: #1e3a5f; border-bottom: 2px solid #e2e8f0; padding-bottom: 6px; }\n.tabulka-generace { width: 100%; border-collapse: collapse; margin-top: 10px; }\n.tabulka-generace th, .tabulka-generace td { border: 1px solid #cbd5e1; padding: 8px 12px; text-align: left; }\n.tabulka-generace th { background-color: #eff6ff; color: #1e3a5f; }\n.obrazky-rada { display: flex; gap: 20px; }\n.obrazek-box { flex: 1; background-color: #f8fafc; border: 1px solid #cbd5e1; padding: 12px; }\n.obrazek-box img { display: block; width: 100%; height: auto; }\n#paticka { background-color: #f1f5f9; border-top: 2px solid #2563eb; padding: 14px 30px; font-size: 13px; color: #475569; }\n"
      },
      {
        nazev: "varianta-b.php",
        jazyk: "php",
        prazdny: "<!-- Napište kód varianta-b.php -->\n",
        kostra: "<!DOCTYPE html PUBLIC \"-//W3C//DTD XHTML 1.0 Strict//EN\"\n  \"http://www.w3.org/TR/xhtml1/DTD/xhtml1-strict.dtd\">\n<html xmlns=\"http://www.w3.org/1999/xhtml\" xml:lang=\"cs\" lang=\"cs\">\n<head>\n  <meta http-equiv=\"Content-Type\" content=\"text/html; charset=utf-8\" />\n  <title>Historie výpočetní techniky – Varianta B</title>\n  <link rel=\"stylesheet\" type=\"text/css\" href=\"styl-b.css\" />\n</head>\n<body>\n  <div id=\"stranka\">\n    <div id=\"hlavicka\"><h1>Historie výpočetní techniky</h1></div>\n    <!-- TODO: Vložte menu.php pomocí PHP include -->\n    <div id=\"obsah\"><p>Obsah podstránky.</p></div>\n    <!-- TODO: Vložte paticka.php pomocí PHP include -->\n  </div>\n</body>\n</html>\n",
        vzor: "<!DOCTYPE html PUBLIC \"-//W3C//DTD XHTML 1.0 Strict//EN\"\n  \"http://www.w3.org/TR/xhtml1/DTD/xhtml1-strict.dtd\">\n<html xmlns=\"http://www.w3.org/1999/xhtml\" xml:lang=\"cs\" lang=\"cs\">\n<head>\n  <meta http-equiv=\"Content-Type\" content=\"text/html; charset=utf-8\" />\n  <title>Historie výpočetní techniky – Varianta B</title>\n  <link rel=\"stylesheet\" type=\"text/css\" href=\"styl-b.css\" />\n</head>\n<body>\n  <div id=\"stranka\">\n    <div id=\"hlavicka\">\n      <h1>Historie výpočetní techniky</h1>\n      <p class=\"podtitul\">Od mechanických kalkulátorů k osobním počítačům a moderním mikroprocesorům</p>\n    </div>\n    <?php include 'menu.php'; ?>\n    <div id=\"obsah\">\n      <div id=\"uvod\" class=\"sekce\">\n        <h2>Počátky výpočetních strojů</h2>\n        <p>První automatizované výpočty stavěly na ozubených soukolích a děrných štítcích. Ve 40. letech 20. století je nahradily elektronky v obřích sálových počítačích jako <strong>ENIAC</strong> a později tranzistory s integrovanými obvody.</p>\n      </div>\n      <div id=\"milniky\" class=\"sekce\">\n        <h2>Hlavní generace počítačů</h2>\n        <table class=\"tabulka-generace\">\n          <thead>\n            <tr><th>Generace</th><th>Období</th><th>Hlavní součástka</th></tr>\n          </thead>\n          <tbody>\n            <tr><td>1. generace</td><td>1945&ndash;1956</td><td>Elektronky</td></tr>\n            <tr><td>2. generace</td><td>1956&ndash;1963</td><td>Tranzistory</td></tr>\n            <tr><td>3. generace</td><td>1964&ndash;1971</td><td>Integrované obvody</td></tr>\n            <tr><td>4. generace</td><td>1971&ndash;současnost</td><td>Mikroprocesory</td></tr>\n          </tbody>\n        </table>\n      </div>\n      <div id=\"galerie\" class=\"sekce\">\n        <h2>Obrazová dokumentace</h2>\n        <div class=\"obrazky-rada\">\n          <div class=\"obrazek-box\">\n            <img src=\"obrazek1.svg\" alt=\"Ilustrační schéma rané výpočetní techniky\" width=\"320\" height=\"200\" />\n            <p>Obr. 1: Přechod od elektronek k integrovaným obvodům.</p>\n          </div>\n          <div class=\"obrazek-box\">\n            <img src=\"obrazek2.svg\" alt=\"Ilustrační schéma osobních počítačů\" width=\"320\" height=\"200\" />\n            <p>Obr. 2: Nástup mikroprocesorů a osobních stanic.</p>\n          </div>\n        </div>\n      </div>\n    </div>\n    <?php include 'paticka.php'; ?>\n  </div>\n</body>\n</html>\n"
      },
      {
        nazev: "styl-b.css",
        jazyk: "css",
        prazdny: "/* Napište styly styl-b.css */\n",
        kostra: "body { margin: 0; font-family: Georgia, serif; }\n#stranka { width: 100%; }\n",
        vzor: "* { box-sizing: border-box; }\nbody { margin: 0; padding: 0; background-color: #1a1815; color: #f5efe6; font-family: Georgia, 'Times New Roman', serif; line-height: 1.65; }\n#stranka { width: 100%; margin: 0; display: flex; flex-wrap: wrap; align-items: stretch; }\n#hlavicka { width: 100%; background-color: #0f3d2e; color: #fef3c7; padding: 22px 28px; border-bottom: 4px solid #d97706; }\n#hlavicka h1 { margin: 0 0 6px 0; font-size: 30px; }\n.podtitul { margin: 0; color: #fde68a; font-style: italic; }\n#menu { width: 220px; flex: 0 0 220px; background-color: #26211c; border-right: 3px solid #d97706; padding: 16px 0; }\n#menu ul { list-style: none; margin: 0; padding: 0; display: block; }\n#menu li { display: block; border-bottom: 1px solid #3f372e; }\n#menu a { display: block; padding: 12px 20px; color: #fcd34d; text-decoration: none; font-family: 'Courier New', monospace; font-weight: bold; }\n#menu a:hover { background-color: #0f3d2e; color: #ffffff; }\n#obsah { flex: 1; min-width: 0; padding: 26px 32px; background-color: #201c17; }\n.sekce { margin-bottom: 26px; }\n.sekce h2 { color: #fbbf24; border-bottom: 2px dashed #d97706; padding-bottom: 6px; }\n.tabulka-generace { width: 100%; border-collapse: collapse; margin-top: 10px; }\n.tabulka-generace th, .tabulka-generace td { border: 1px solid #574c41; padding: 10px 12px; text-align: left; }\n.tabulka-generace th { background-color: #0f3d2e; color: #fef3c7; }\n.obrazky-rada { display: flex; flex-wrap: wrap; gap: 20px; }\n.obrazek-box { flex: 1 1 240px; background-color: #2b251f; border: 2px solid #0f3d2e; padding: 12px; }\n.obrazek-box img { display: block; width: 100%; height: auto; }\n#paticka { width: 100%; background-color: #12100d; border-top: 3px solid #0f3d2e; padding: 14px 28px; color: #d6cfc2; font-size: 13px; }\n#paticka a { color: #fcd34d; }\n@media (max-width: 640px) { #menu { width: 100%; flex: 1 0 100%; border-right: none; border-bottom: 3px solid #d97706; } }\n"
      }
    ]
  },
  checklist: [
    "Soubor `menu.php` obsahuje výhradně `<div id=\"menu\"><ul>...</ul></div>` bez značek `<!DOCTYPE>`, `<html>`, `<head>` a `<body>`.",
    "Soubor `paticka.php` je samostatný fragment bez vnější HTML obálky a vypisuje `&copy;`, `<?php echo date('Y'); ?>` i celé jméno autora.",
    "Obě podstránky (`varianta-a.php` i `varianta-b.php`) vkládají navigaci pomocí `<?php include 'menu.php'; ?>` a patičku přes `<?php include 'paticka.php'; ?>`.",
    "Vkládající soubory nesou příponu `.php` a všechny soubory jsou uloženy v kódování `UTF-8 bez BOM`.",
    "V kódu nejsou použity zkrácené značky `<?`, ale výhradně plné `<?php ... ?>`.",
    "Ve zdrojovém kódu vygenerovaném serverem (`Ctrl+U`) se nenacházejí nezpracované PHP značky ani duplicitní `<html>`/`<body>`.",
    "Při úpravě odkazu v `menu.php` se změna okamžitě promítne v obou variantách."
  ],
  doplnujici: [
    "Proč musíme PHP kód spouštět přes lokální webový server (`localhost` / `Apache`) a nelze jej otevřít přímo z disku přes `file:///`?",
    "Jaký je přesný rozdíl mezi příkazy `include`, `require`, `include_once` a `require_once` v `PHP`?",
    "Proč vkládané soubory `menu.php` a `paticka.php` nesmějí obsahovat značky `<!DOCTYPE>`, `<html>` a `<body>`?",
    "Jakým způsobem zajistíte automatickou aktualizaci roku v copyrightu patičky a k čemu slouží funkce `htmlspecialchars()`?",
    "Co se stane, když omylem použijete `<?php include 'menu.php'; ?>` v souboru s příponou `.html`?",
    "Proč se v kombinaci s `XHTML` vyhýbáme zkrácené otevírací značce `<?` a píšeme vždy `<?php`?"
  ]
});

/* ============================ 11. JavaScript a organizace souborů na webu ============================ */
window.PRG_QUESTIONS.push({
  id: 11,
  skupina: "PHP & Web",
  nazev: "JavaScript a organizace souborů na webu – propojení úvodní stránky s oběma variantami, práce s obrázky a kontrola požadavků",
  bloky: [
    {
      nadpis: "Úvod – adresářová struktura webového projektu a konvence názvů",
      minuty: 20,
      body: [
        "Přehledná organizace složek: dobře navržený web odděluje vstupní bod `index.html` a hlavní `.php` stránky v kořenové složce, styly do `css/` (případně `styl-a.css`, `styl-b.css` podle zadání), skripty do `js/`, obrázky do `img/` a vkládané PHP moduly do `inc/` nebo kořene.",
        "Pravidla pojmenování souborů: používáme výhradně malá písmena anglické abecedy, číslice a pomlčky či podtržítka (`varianta-a.php`, `obrazek-1.jpg`) bez mezer a bez diakritiky.",
        "Citlivost na velikost písmen: zatímco `Windows` velikost písmen v názvech nerozlišuje (`Styl-A.css` najde `styl-a.css`), školní i produkční linuxové servery jsou `case-sensitive` a překlep způsobí chybu `404 Not Found`.",
        "Název výchozího souboru index: webový server automaticky hledá ve složce `index.html` nebo `index.php`, proto úvodní rozcestník nese název `index.html`.",
        "Přenositelnost celého projektu: díky správnému uspořádání a relativním cestám funguje celý web beze změny po zkopírování na flash disk, do `XAMPP` i na ostrý hosting."
      ],
      priklady: [
        "Past přenosu z Windows na Linux: na školním počítači s Windows funguje `<img src=\"Foto1.JPG\" />` i pro soubor `foto1.jpg`, ale po nahrání na webhosting se zobrazí prázdný rámeček rozbitého obrázku.",
        "Čistý kořen projektu: pro menší maturitní projekt držíme `index.html`, `varianta-a.php`, `varianta-b.php`, `menu.php`, `paticka.php`, `styl-a.css` a `styl-b.css` přehledně pohromadě a média v podsložce `img/`."
      ]
    },
    {
      nadpis: "Relativní vs. absolutní cesty a propojení rozcestníku s variantami",
      minuty: 35,
      body: [
        "Relativní cesta ve stejné složce: odkaz `href=\"varianta-a.php\"` hledá soubor v témže adresáři jako aktuálně otevřená stránka, takže funguje na `localhost/projekt/` i v jakékoli jiné složce.",
        "Cesta do podsložky a o úroveň výš: zápis `img/uvod.jpg` vstupuje do podsložky `img`, zatímco `../styl-a.css` se vrací o jednu úroveň nad aktuální adresář.",
        "Nebezpečí absolutních diskových cest: cesta `C:\\Users\\Student\\web\\foto.jpg` nebo `file:///D:/...` NIKDY nepatří do webového kódu, protože na jiném počítači ani na serveru neexistuje.",
        "Propojení z index.html i zpět: úvodní stránka musí jasně odkazovat na `varianta-a.php` i `varianta-b.php`, a obě varianty naopak přes `menu.php` a patičku umožňují návrat na `index.html` i přepnutí druhé varianty.",
        "Chyba kořenového lomítka: cesta `/varianta-a.php` s úvodním lomítkem míří vždy do úplného kořene domény `localhost/`, nikoli do podsložky `localhost/maturita/` – bezpečnější je relativní cesta bez úvodního lomítka."
      ],
      priklady: [
        "Oprava nefunkčního odkazu po nahrání do podsložky: odkaz `<a href=\"/varianta-a.php\">` selže v `http://localhost/web2/index.html`, kdežto relativní `<a href=\"varianta-a.php\">` funguje spolehlivě všude.",
        "Obousměrná navigace webu: z `index.html` přejdete na `varianta-a.php`, odtud jediným kliknutím v horním menu na `varianta-b.php` a z obou variant se vrátíte zpět na úvodní rozcestník."
      ]
    },
    {
      nadpis: "Práce s obrázky na webu – formáty, optimalizace a atributy v XHTML",
      minuty: 40,
      body: [
        "Volba obrazového formátu: pro fotografie používáme ztrátový `JPEG` (`.jpg`) nebo moderní `WebP`, pro grafiku s průhledností či ostrým textem bezztrátový `PNG` a pro loga či schémata nekonečně ostrý vektorový `SVG`.",
        "Povinný atribut alt v XHTML: každý element `<img ... />` musí mít atribut `alt=\"Výstižný popis\"` pro čtečky obrazovky, vyhledávače a případ výpadku souboru (u čistě dekorativního obrázku `alt=\"\"`).",
        "Uvedení atributů width a height: zadáním skutečných rozměrů (`width=\"320\" height=\"200\"`) prohlížeč předem vyhradí místo před stažením souboru a stránka při načítání neposkakuje (`CLS`).",
        "Optimalizace rozměrů a datové velikosti: čtyřmegabajtovou fotku `4000×3000 px` z fotoaparátu nikdy nezmenšujeme jen pomocí `CSS` na `320 px` – zmenšíme ji předem v grafickém editoru na cílové rozlišení pod zhruba `150 kB`.",
        "Vložení obrázku v CSS vs. XHTML: obsahové fotografie a schémata k článkům vkládáme značkou `<img src=\"...\" alt=\"...\" />`, zatímco dekorativní textury a pozadí patří v `CSS` do `background-image: url(...)`."
      ],
      priklady: [
        "Validní obrázek podle zadání: `<img src=\"obrazek1.svg\" alt=\"Ilustrační schéma rané výpočetní techniky\" width=\"320\" height=\"200\" />` spolu s CSS `max-width: 100%; height: auto;` drží poměr stran.",
        "Dopad neoptimalizované fotky: pět originálních fotek z mobilu (`5× 6 MB`) zpomalí načtení stránky a zbytečně zahltí paměť, zatímco po zmenšení na šířku `800 px` v `JPG` (`80 %` kvality) má celá galerie pod `400 kB`."
      ]
    },
    {
      nadpis: "JavaScript na webu – vkládání v XHTML (CDATA), DOM a události",
      minuty: 40,
      body: [
        "Role JavaScriptu na klientské straně: `JavaScript` běží přímo v prohlížeči uživatele, reaguje na kliknutí či změnu okna bez znovunačítání stránky a upravuje strom prvků `DOM` (`Document Object Model`).",
        "Připojení externího i vnitřního skriptu: externí skript připojíme v `<head>` nebo před `</body>` značkou `<script type=\"text/javascript\" src=\"skript.js\"></script>` (vždy párovou, NIKDY samouzavírací `<script ... />`!).",
        "Sekce CDATA u vloženého skriptu v XHTML: protože znaky `<` a `&` v podmínkách (`if (a < b && c > 0)`) by v `XHTML` rozbily `XML` parser, obalujeme vložený kód komentovanou sekcí `//<![CDATA[` a `//]]>`.",
        "Práce se stromem DOM: prvky získáváme metodou `document.getElementById('id')` nebo `document.querySelectorAll('#menu a')`, měníme text přes `textContent`, přidáváme třídy přes `classList.add('aktivni')` a styly přes `style`.",
        "Registrace událostí: moderní a čistý způsob bez znečišťování XHTML atributy `onclick` představuje `element.addEventListener('click', funkce)` případně `window.addEventListener('load', ...)`."
      ],
      priklady: [
        "Ochrana JS operátorů v XHTML: uvnitř `<script type=\"text/javascript\">` napíšeme na první řádek `//<![CDATA[` a před `</script>` řádek `//]]>`, takže `if (sirka < 960 && sirka > 0)` projde validátorem `W3C` bez chyby.",
        "Chyba prázdné značky script: zápis `<script type=\"text/javascript\" src=\"app.js\" />` prohlížeče v režimu `text/html` neuzavřou a spolknou zbytek stránky – značka `<script>` musí mít vždy explicitní `</script>`."
      ]
    },
    {
      nadpis: "Praktické skripty pro web – zvýraznění aktivní stránky a náhled variant",
      minuty: 40,
      body: [
        "Automatické zvýraznění aktivního odkazu: krátký skript po načtení projde všechny odkazy v `#menu a`, porovná jejich `href` s aktuální adresou `window.location.pathname` a shodné položce přidá třídu `.aktivni`.",
        "Detekce šířky okna na rozcestníku: funkce na `index.html` přečte `window.innerWidth`, vypíše návštěvníkovi aktuální šířku výřezu a doporučí vhodnou variantu zobrazení.",
        "Interaktivní přepínání detailů a velikosti písma: jednoduchý JavaScript v `#obsah` může uživateli nabídnout tlačítko pro zvětšení písma článku nebo zobrazení doplňující technické poznámky bez zatížení serveru.",
        "Průběžná kontrola konzole DevTools: každá chyba v názvu proměnné či chybějícího `id` se okamžitě objeví v kartě `Console` nástrojů vývojáře (`F12`), což zrychluje ladění.",
        "Progresivní vylepšení (Progressive Enhancement): základní navigace, texty i obrázky musí fungovat i při vypnutém `JavaScriptu` – `JS` přidává nadstavbovou interaktivitu a komfort."
      ],
      priklady: [
        "Zvýraznění aktivního odkazu v menu přes JS: `var odkazy = document.querySelectorAll('#menu a');` projde cyklem `for`, zkontroluje `window.location.href.indexOf(odkaz.getAttribute('href')) !== -1` a přidá `aktivni`.",
        "Přepínač doplňujících informací v obsahu: tlačítko zavolá `panel.style.display = (panel.style.display === 'none') ? 'block' : 'none';` a přepne popisek tlačítka."
      ]
    },
    {
      nadpis: "Systematická kontrola všech maturitních požadavků a ladění v DevTools",
      minuty: 40,
      body: [
        "Kontrola zadání bod po bodu: na závěr projdeme zadání větu po větě – shoda úvodní stránky s předlohou, odkazy na obě varianty, pevná vs. fluidní šířka, horní vs. boční menu, výrazně odlišný design, totožný obsah.",
        "Kontrola PHP a autorství: ověříme, že `menu.php` i opakující se části (`paticka.php`) jsou vloženy příkazem `PHP` a na všech podstránkách je viditelný copyright spolu se jménem i příjmením autora.",
        "Kontrola sítě a konzolových chyb v DevTools: v záložce `Network` zkontrolujeme, že každý požadavek na `.css`, `.js` a obrázky vrací stav `200 OK` (žádná chyba `404`), a v `Console` je nula chyb.",
        "Kontrola zdrojového kódu a validátoru: vygenerovaný výstup každé stránky otestujeme v `W3C` validátoru i při zvětšení či zmenšení okna prohlížeče.",
        "Záloha a balení k odevzdání: před odevzdáním projektu zkontrolujeme, že ve složce nejsou dočasné zálohy editoru (`*.bak`) a zkusíme projekt spustit z čisté cílové složky."
      ],
      priklady: [
        "Odhalení neplatné cesty v záložce Network: svítí-li řádek `obrazek1.jpg` červeně se stavem `404`, porovnejte přesný název a velikost písmen souboru na disku s hodnotou atributu `src`.",
        "Testování před odevzdáním: zkopírujte celou složku do nového adresáře `htdocs/test-odevzdani/` a proklikejte celý web od `index.html` přes obě varianty zpět."
      ]
    },
    {
      nadpis: "Závěr – předání finálního projektu a kontrola přenositelnosti",
      minuty: 25,
      body: [
        "Jednota struktury a interaktivity: propojení čisté adresářové organizace, validních obrázků, progresivního `JavaScriptu` a modulárního `PHP` vytváří profesionální a spolehlivý web.",
        "Kontrola bezchybnosti v prohlížečích: otestujeme web alespoň ve dvou prohlížečích (`Chrome`/`Edge` a `Firefox`), aby se neprojevily rozdíly výchozích stylů.",
        "Připravenost vysvětlit každý řádek: komise se často ptá na smysl konkrétní relativní cesty, význam atributu `alt`, důvod obalu `CDATA` v `XHTML` nebo funkci konkrétního selektoru v `JS`.",
        "Ověření absence tvrdých cest: v celém projektu nesmí zůstat jediný odkaz ukazující na `C:\\` nebo do osobní složky studenta.",
        "Závěrečná jistota: seznam kontrolních kroků z tohoto okruhu slouží jako bezpečná pojistka proti zbytečným bodovým srážkám na konci praktické zkoušky."
      ],
      priklady: [
        "Závěrečná pětiminutová prohlídka: otevřete `index.html`, zkontrolujte výpis šířky přes `JS`, přejděte do `varianta-a.php`, zkontrolujte zobrazení obrázků a patičky, přepněte na `varianta-b.php` a zúžením okna ověřte fluidní chování.",
        "Rychlý test vypnutého JavaScriptu: i bez skriptů musí zůstat oba odkazy na `varianta-a.php` a `varianta-b.php` plně funkční a čitelné."
      ]
    }
  ],
  ukazky: [
    {
      blok: 1,
      titulek: "Přehledná adresářová struktura webu a relativní cesty",
      jazyk: "xhtml",
      kod: "<!-- Příklad organizace souborů a relativních cest v XHTML -->\n<link rel=\"stylesheet\" type=\"text/css\" href=\"styl-a.css\" />\n<img src=\"obrazek1.svg\" alt=\"Schéma výpočetní techniky\" width=\"320\" height=\"200\" />\n<p>\n  <a href=\"index.html\">Úvod</a> |\n  <a href=\"varianta-a.php\">Varianta A</a> |\n  <a href=\"varianta-b.php\">Varianta B</a>\n</p>"
    },
    {
      blok: 2,
      titulek: "Validní vložení obrázku s povinným alt, rozměry a CSS ochranou",
      jazyk: "xhtml",
      kod: "<div class=\"obrazek-box\">\n  <img src=\"obrazek1.svg\" alt=\"Ilustrační schéma rané výpočetní techniky\" width=\"320\" height=\"200\" />\n  <p class=\"popisek\">Obr. 1: Vývoj od elektronek k integrovaným obvodům.</p>\n</div>"
    },
    {
      blok: 3,
      titulek: "Bezpečné vložení JavaScriptu v XHTML 1.0 pomocí sekce CDATA",
      jazyk: "xhtml",
      kod: "<script type=\"text/javascript\">\n//<![CDATA[\n  /* Znaky < a && v JS nezpůsobí chybu XML parseru díky obalu CDATA */\n  function zkontrolujRozliseni() {\n    var sirka = window.innerWidth || document.documentElement.clientWidth;\n    var el = document.getElementById('info-sirka');\n    if (el && sirka < 980) {\n      el.textContent = 'Okno (' + sirka + ' px) je užší než 980 px – doporučujeme Variantu B.';\n    } else if (el) {\n      el.textContent = 'Okno (' + sirka + ' px) pohodlně zobrazí Variantu A i Variantu B.';\n    }\n  }\n//]]>\n</script>"
    },
    {
      blok: 4,
      titulek: "Skript pro zvýraznění aktivního odkazu v PHP menu a přepínání detailu",
      jazyk: "js",
      kod: "// Zvýraznění aktivní položky menu podle aktuální URL\nfunction zvyrazniAktivniMenu() {\n  var odkazy = document.querySelectorAll('#menu a');\n  var cesta = window.location.pathname;\n  for (var i = 0; i < odkazy.length; i++) {\n    var cil = odkazy[i].getAttribute('href');\n    if (cil && cil.charAt(0) !== '#' && cesta.indexOf(cil) !== -1) {\n      odkazy[i].className = (odkazy[i].className ? odkazy[i].className + ' ' : '') + 'aktivni';\n    }\n  }\n}\n\n// Přepnutí zobrazení technické poznámky u obrázků\nfunction prepniDetail() {\n  var box = document.getElementById('detail-poznamka');\n  if (!box) return;\n  box.style.display = (box.style.display === 'none') ? 'block' : 'none';\n}"
    },
    {
      blok: 4,
      titulek: "Interaktivní změna velikosti písma obsahu pomocí JavaScriptu",
      jazyk: "js",
      kod: "// Jednoduché přepínání velikosti písma v #obsah pro čtenáře\nvar aktualniVelikost = 16;\nfunction zmenPismo(krok) {\n  var obsah = document.getElementById('obsah');\n  if (!obsah) return;\n  aktualniVelikost = Math.max(13, Math.min(22, aktualniVelikost + krok));\n  obsah.style.fontSize = aktualniVelikost + 'px';\n}"
    },
    {
      blok: 5,
      titulek: "Kontrola požadavků a přenositelnosti – CSS pro aktivní položku a obrázky",
      jazyk: "css",
      kod: "/* Zvýraznění aktivního odkazu přidaného JavaScriptem */\n#menu a.aktivni {\n  text-decoration: underline;\n  outline: 2px solid #ffffff;\n}\n/* Ochrana všech obrázků před přetečením a zkreslením */\nimg {\n  max-width: 100%;\n  height: auto;\n  border: 0;\n}"
    }
  ],
  ide: {
    engine: "web",
    zadani: "Propojte úvodní stránku `index.html` s oběma variantami (`varianta-a.php`, `varianta-b.php`), doplňte validní obrázky `<img ... />` s atributy `alt` a rozměry a přidejte do `XHTML` validní `JavaScript` (v sekci `//<![CDATA[ ... //]]>`) pro kontrolu šířky okna, zvýraznění aktivní položky menu a interaktivní detail.",
    vzorce: [
      "Požadavek propojení: funkční relativní odkazy mezi `index.html`, `varianta-a.php` a `varianta-b.php`.",
      "Požadavek obrázků: `<img src=\"...\" alt=\"...\" width=\"...\" height=\"...\" />` + `max-width: 100%; height: auto;`.",
      "Požadavek JS v XHTML: `<script type=\"text/javascript\">` s obalem `//<![CDATA[ ... //]]>` bez chyb v konzoli."
    ],
    soubory: [
      {
        nazev: "index.html",
        jazyk: "xhtml",
        prazdny: "<!-- Napište kód index.html -->\n",
        kostra: "<!DOCTYPE html PUBLIC \"-//W3C//DTD XHTML 1.0 Strict//EN\"\n  \"http://www.w3.org/TR/xhtml1/DTD/xhtml1-strict.dtd\">\n<html xmlns=\"http://www.w3.org/1999/xhtml\" xml:lang=\"cs\" lang=\"cs\">\n<head>\n  <meta http-equiv=\"Content-Type\" content=\"text/html; charset=utf-8\" />\n  <title>Historie výpočetní techniky – rozcestník</title>\n  <script type=\"text/javascript\">\n  //<![CDATA[\n    /* TODO: Doplňte funkci zkontrolujRozliseni() */\n  //]]>\n  </script>\n</head>\n<body>\n  <div id=\"stranka\">\n    <h1>Historie výpočetní techniky</h1>\n    <!-- TODO: Přidejte obrázky s alt a odkazy na varianta-a.php i varianta-b.php -->\n  </div>\n</body>\n</html>\n",
        vzor: "<!DOCTYPE html PUBLIC \"-//W3C//DTD XHTML 1.0 Strict//EN\"\n  \"http://www.w3.org/TR/xhtml1/DTD/xhtml1-strict.dtd\">\n<html xmlns=\"http://www.w3.org/1999/xhtml\" xml:lang=\"cs\" lang=\"cs\">\n<head>\n  <meta http-equiv=\"Content-Type\" content=\"text/html; charset=utf-8\" />\n  <title>Historie výpočetní techniky – rozcestník</title>\n  <style type=\"text/css\">\n    body { margin: 0; padding: 24px 12px; background-color: #e8eef5; color: #1e293b; font-family: 'Segoe UI', Arial, sans-serif; line-height: 1.5; }\n    #stranka { max-width: 960px; margin: 0 auto; background-color: #ffffff; border: 1px solid #cbd5e1; }\n    #hlavicka { background-color: #1e3a5f; color: #ffffff; padding: 24px 28px; text-align: center; border-bottom: 4px solid #2563eb; }\n    #hlavicka h1 { margin: 0 0 6px 0; }\n    #rozcestnik { display: flex; flex-wrap: wrap; gap: 20px; padding: 20px 28px; }\n    .karta-varianta { flex: 1 1 280px; border: 1px solid #cbd5e1; background-color: #f8fafc; padding: 16px; }\n    .karta-varianta.doporucena { border: 2px solid #2563eb; background-color: #eff6ff; }\n    .karta-varianta img { display: block; width: 100%; height: auto; margin-bottom: 10px; }\n    .tlacitko { display: inline-block; padding: 10px 16px; background-color: #2563eb; color: #ffffff; text-decoration: none; font-weight: bold; }\n    .tlacitko-b { background-color: #0f3d2e; }\n    #js-panel { margin: 0 28px 20px 28px; padding: 12px 16px; background-color: #eff6ff; border-left: 4px solid #2563eb; }\n    #paticka { background-color: #f1f5f9; border-top: 1px solid #cbd5e1; padding: 14px 28px; text-align: center; font-size: 13px; color: #475569; }\n  </style>\n  <script type=\"text/javascript\">\n  //<![CDATA[\n    function zkontrolujRozliseni() {\n      var sirka = window.innerWidth || document.documentElement.clientWidth;\n      var info = document.getElementById('info-sirka');\n      var kartaA = document.getElementById('karta-a');\n      var kartaB = document.getElementById('karta-b');\n      if (!info || !kartaA || !kartaB) return;\n      if (sirka >= 980) {\n        kartaA.className = 'karta-varianta doporucena';\n        kartaB.className = 'karta-varianta';\n        info.textContent = 'Šířka okna je ' + sirka + ' px – bez potíží zobrazíte pevnou Variantu A (960 px) i fluidní Variantu B.';\n      } else {\n        kartaA.className = 'karta-varianta';\n        kartaB.className = 'karta-varianta doporucena';\n        info.textContent = 'Šířka okna je ' + sirka + ' px – pro užší obrazovku doporučujeme pružnou Variantu B.';\n      }\n    }\n  //]]>\n  </script>\n</head>\n<body onload=\"zkontrolujRozliseni()\" onresize=\"zkontrolujRozliseni()\">\n  <div id=\"stranka\">\n    <div id=\"hlavicka\">\n      <h1>Historie výpočetní techniky</h1>\n      <p>Organizace souborů, obrázky a interaktivní rozcestník</p>\n    </div>\n    <div id=\"rozcestnik\">\n      <div class=\"karta-varianta\" id=\"karta-a\">\n        <img src=\"obrazek1.svg\" alt=\"Ilustrační schéma pevné Varianty A\" width=\"320\" height=\"180\" />\n        <h2>Varianta A – pevná šířka</h2>\n        <p>Centrovaný kontejner 960 px s vodorovným horním menu.</p>\n        <p><a class=\"tlacitko\" href=\"varianta-a.php\">Otevřít Variantu A &rarr;</a></p>\n      </div>\n      <div class=\"karta-varianta\" id=\"karta-b\">\n        <img src=\"obrazek2.svg\" alt=\"Ilustrační schéma fluidní Varianty B\" width=\"320\" height=\"180\" />\n        <h2>Varianta B – šířka okna</h2>\n        <p>Fluidní layout 100 % se svislým bočním menu a jiným vzhledem.</p>\n        <p><a class=\"tlacitko tlacitko-b\" href=\"varianta-b.php\">Otevřít Variantu B &rarr;</a></p>\n      </div>\n    </div>\n    <div id=\"js-panel\">\n      <p id=\"info-sirka\">Kontroluji šířku okna...</p>\n    </div>\n    <div id=\"paticka\">\n      <p>&copy; 2026 Jan Novák &ndash; Maturitní projekt</p>\n    </div>\n  </div>\n</body>\n</html>\n"
      },
      {
        nazev: "menu.php",
        jazyk: "php",
        prazdny: "<!-- Napište kód menu.php -->\n",
        kostra: "<div id=\"menu\">\n  <ul>\n    <li><a href=\"index.html\">Úvod</a></li>\n    <li><a href=\"varianta-a.php\">Varianta A</a></li>\n    <li><a href=\"varianta-b.php\">Varianta B</a></li>\n  </ul>\n</div>\n",
        vzor: "<div id=\"menu\">\n  <ul>\n    <li><a href=\"index.html\">Úvodní rozcestník</a></li>\n    <li><a href=\"varianta-a.php\">Varianta A (pevná)</a></li>\n    <li><a href=\"varianta-b.php\">Varianta B (fluidní)</a></li>\n    <li><a href=\"#uvod\">Vývoj počítačů</a></li>\n    <li><a href=\"#milniky\">Generace</a></li>\n    <li><a href=\"#galerie\">Galerie</a></li>\n  </ul>\n</div>\n"
      },
      {
        nazev: "paticka.php",
        jazyk: "php",
        prazdny: "<!-- Napište kód paticka.php -->\n",
        kostra: "<div id=\"paticka\">\n  <p>&copy; <?php echo date('Y'); ?> Jan Novák</p>\n</div>\n",
        vzor: "<div id=\"paticka\">\n  <p>&copy; <?php echo date('Y'); ?> Jan Novák &ndash; Všechna práva vyhrazena. | <a href=\"index.html\">Zpět na rozcestník</a></p>\n</div>\n"
      },
      {
        nazev: "varianta-a.php",
        jazyk: "php",
        prazdny: "<!-- Napište kód varianta-a.php -->\n",
        kostra: "<!DOCTYPE html PUBLIC \"-//W3C//DTD XHTML 1.0 Strict//EN\"\n  \"http://www.w3.org/TR/xhtml1/DTD/xhtml1-strict.dtd\">\n<html xmlns=\"http://www.w3.org/1999/xhtml\" xml:lang=\"cs\" lang=\"cs\">\n<head>\n  <meta http-equiv=\"Content-Type\" content=\"text/html; charset=utf-8\" />\n  <title>Historie výpočetní techniky – Varianta A</title>\n  <link rel=\"stylesheet\" type=\"text/css\" href=\"styl-a.css\" />\n</head>\n<body>\n  <div id=\"stranka\">\n    <?php include 'menu.php'; ?>\n    <div id=\"obsah\">\n      <img src=\"obrazek1.svg\" alt=\"\" />\n    </div>\n    <?php include 'paticka.php'; ?>\n  </div>\n</body>\n</html>\n",
        vzor: "<!DOCTYPE html PUBLIC \"-//W3C//DTD XHTML 1.0 Strict//EN\"\n  \"http://www.w3.org/TR/xhtml1/DTD/xhtml1-strict.dtd\">\n<html xmlns=\"http://www.w3.org/1999/xhtml\" xml:lang=\"cs\" lang=\"cs\">\n<head>\n  <meta http-equiv=\"Content-Type\" content=\"text/html; charset=utf-8\" />\n  <title>Historie výpočetní techniky – Varianta A</title>\n  <link rel=\"stylesheet\" type=\"text/css\" href=\"styl-a.css\" />\n  <script type=\"text/javascript\">\n  //<![CDATA[\n    function prepniPoznamku() {\n      var box = document.getElementById('detail-poznamka');\n      if (!box) return;\n      box.style.display = (box.style.display === 'none') ? 'block' : 'none';\n    }\n  //]]>\n  </script>\n</head>\n<body>\n  <div id=\"stranka\">\n    <div id=\"hlavicka\">\n      <h1>Historie výpočetní techniky</h1>\n      <p class=\"podtitul\">Od mechanických kalkulátorů k osobním počítačům a moderním mikroprocesorům</p>\n    </div>\n    <?php include 'menu.php'; ?>\n    <div id=\"obsah\">\n      <div id=\"uvod\" class=\"sekce\">\n        <h2>Počátky výpočetních strojů</h2>\n        <p>První automatizované výpočty stavěly na ozubených soukolích a děrných štítcích. Ve 40. letech 20. století je nahradily elektronky v obřích sálových počítačích jako <strong>ENIAC</strong> a později tranzistory s integrovanými obvody.</p>\n      </div>\n      <div id=\"milniky\" class=\"sekce\">\n        <h2>Hlavní generace počítačů</h2>\n        <table class=\"tabulka-generace\">\n          <thead>\n            <tr><th>Generace</th><th>Období</th><th>Hlavní součástka</th></tr>\n          </thead>\n          <tbody>\n            <tr><td>1. generace</td><td>1945&ndash;1956</td><td>Elektronky</td></tr>\n            <tr><td>2. generace</td><td>1956&ndash;1963</td><td>Tranzistory</td></tr>\n            <tr><td>3. generace</td><td>1964&ndash;1971</td><td>Integrované obvody</td></tr>\n            <tr><td>4. generace</td><td>1971&ndash;současnost</td><td>Mikroprocesory</td></tr>\n          </tbody>\n        </table>\n      </div>\n      <div id=\"galerie\" class=\"sekce\">\n        <h2>Obrazová dokumentace</h2>\n        <div class=\"obrazky-rada\">\n          <div class=\"obrazek-box\">\n            <img src=\"obrazek1.svg\" alt=\"Ilustrační schéma rané výpočetní techniky\" width=\"320\" height=\"200\" />\n            <p>Obr. 1: Přechod od elektronek k integrovaným obvodům.</p>\n          </div>\n          <div class=\"obrazek-box\">\n            <img src=\"obrazek2.svg\" alt=\"Ilustrační schéma osobních počítačů\" width=\"320\" height=\"200\" />\n            <p>Obr. 2: Nástup mikroprocesorů a osobních stanic.</p>\n          </div>\n        </div>\n        <p class=\"akce\"><button type=\"button\" class=\"js-btn\" onclick=\"prepniPoznamku()\">Zobrazit / skrýt technickou poznámku (JS)</button></p>\n        <div id=\"detail-poznamka\" class=\"poznamka-box\" style=\"display: none;\">\n          <p><strong>Technická poznámka:</strong> Oba obrázky mají vyplněný atribut <code>alt</code>, zadané rozměry <code>320×200</code> a pružné CSS pravidlo <code>max-width: 100%; height: auto;</code>.</p>\n        </div>\n      </div>\n    </div>\n    <?php include 'paticka.php'; ?>\n  </div>\n</body>\n</html>\n"
      },
      {
        nazev: "styl-a.css",
        jazyk: "css",
        prazdny: "/* Napište styly styl-a.css */\n",
        kostra: "body { margin: 0; font-family: Arial, sans-serif; }\n#stranka { width: 960px; margin: 0 auto; }\n",
        vzor: "* { box-sizing: border-box; }\nbody { margin: 0; padding: 20px 0; background-color: #e8eef5; color: #1e293b; font-family: 'Segoe UI', Arial, sans-serif; line-height: 1.6; }\n#stranka { width: 960px; margin: 0 auto; background-color: #ffffff; border: 1px solid #cbd5e1; }\n#hlavicka { background-color: #1e3a5f; color: #ffffff; padding: 24px 30px; }\n#hlavicka h1 { margin: 0 0 6px 0; font-size: 28px; }\n.podtitul { margin: 0; color: #bfdbfe; }\n#menu { background-color: #2563eb; padding: 0 20px; }\n#menu ul { list-style: none; margin: 0; padding: 0; display: flex; flex-wrap: wrap; }\n#menu li { display: inline-block; margin: 0; }\n#menu a { display: inline-block; padding: 12px 16px; color: #ffffff; text-decoration: none; font-weight: bold; }\n#menu a:hover { background-color: #1d4ed8; }\n#obsah { padding: 24px 30px; }\n.sekce { margin-bottom: 24px; }\n.sekce h2 { color: #1e3a5f; border-bottom: 2px solid #e2e8f0; padding-bottom: 6px; }\n.tabulka-generace { width: 100%; border-collapse: collapse; margin-top: 10px; }\n.tabulka-generace th, .tabulka-generace td { border: 1px solid #cbd5e1; padding: 8px 12px; text-align: left; }\n.tabulka-generace th { background-color: #eff6ff; color: #1e3a5f; }\n.obrazky-rada { display: flex; gap: 20px; }\n.obrazek-box { flex: 1; background-color: #f8fafc; border: 1px solid #cbd5e1; padding: 12px; }\n.obrazek-box img { display: block; max-width: 100%; width: 100%; height: auto; }\n.js-btn { padding: 8px 14px; background-color: #2563eb; color: #ffffff; border: 0; cursor: pointer; font-weight: bold; }\n.poznamka-box { padding: 12px; background-color: #eff6ff; border-left: 4px solid #2563eb; margin-top: 8px; }\n#paticka { background-color: #f1f5f9; border-top: 2px solid #2563eb; padding: 14px 30px; font-size: 13px; color: #475569; }\n"
      },
      {
        nazev: "varianta-b.php",
        jazyk: "php",
        prazdny: "<!-- Napište kód varianta-b.php -->\n",
        kostra: "<!DOCTYPE html PUBLIC \"-//W3C//DTD XHTML 1.0 Strict//EN\"\n  \"http://www.w3.org/TR/xhtml1/DTD/xhtml1-strict.dtd\">\n<html xmlns=\"http://www.w3.org/1999/xhtml\" xml:lang=\"cs\" lang=\"cs\">\n<head>\n  <meta http-equiv=\"Content-Type\" content=\"text/html; charset=utf-8\" />\n  <title>Historie výpočetní techniky – Varianta B</title>\n  <link rel=\"stylesheet\" type=\"text/css\" href=\"styl-b.css\" />\n</head>\n<body>\n  <div id=\"stranka\">\n    <?php include 'menu.php'; ?>\n    <div id=\"obsah\"><p>Obsah.</p></div>\n    <?php include 'paticka.php'; ?>\n  </div>\n</body>\n</html>\n",
        vzor: "<!DOCTYPE html PUBLIC \"-//W3C//DTD XHTML 1.0 Strict//EN\"\n  \"http://www.w3.org/TR/xhtml1/DTD/xhtml1-strict.dtd\">\n<html xmlns=\"http://www.w3.org/1999/xhtml\" xml:lang=\"cs\" lang=\"cs\">\n<head>\n  <meta http-equiv=\"Content-Type\" content=\"text/html; charset=utf-8\" />\n  <title>Historie výpočetní techniky – Varianta B</title>\n  <link rel=\"stylesheet\" type=\"text/css\" href=\"styl-b.css\" />\n  <script type=\"text/javascript\">\n  //<![CDATA[\n    function prepniPoznamku() {\n      var box = document.getElementById('detail-poznamka');\n      if (!box) return;\n      box.style.display = (box.style.display === 'none') ? 'block' : 'none';\n    }\n  //]]>\n  </script>\n</head>\n<body>\n  <div id=\"stranka\">\n    <div id=\"hlavicka\">\n      <h1>Historie výpočetní techniky</h1>\n      <p class=\"podtitul\">Od mechanických kalkulátorů k osobním počítačům a moderním mikroprocesorům</p>\n    </div>\n    <?php include 'menu.php'; ?>\n    <div id=\"obsah\">\n      <div id=\"uvod\" class=\"sekce\">\n        <h2>Počátky výpočetních strojů</h2>\n        <p>První automatizované výpočty stavěly na ozubených soukolích a děrných štítcích. Ve 40. letech 20. století je nahradily elektronky v obřích sálových počítačích jako <strong>ENIAC</strong> a později tranzistory s integrovanými obvody.</p>\n      </div>\n      <div id=\"milniky\" class=\"sekce\">\n        <h2>Hlavní generace počítačů</h2>\n        <table class=\"tabulka-generace\">\n          <thead>\n            <tr><th>Generace</th><th>Období</th><th>Hlavní součástka</th></tr>\n          </thead>\n          <tbody>\n            <tr><td>1. generace</td><td>1945&ndash;1956</td><td>Elektronky</td></tr>\n            <tr><td>2. generace</td><td>1956&ndash;1963</td><td>Tranzistory</td></tr>\n            <tr><td>3. generace</td><td>1964&ndash;1971</td><td>Integrované obvody</td></tr>\n            <tr><td>4. generace</td><td>1971&ndash;současnost</td><td>Mikroprocesory</td></tr>\n          </tbody>\n        </table>\n      </div>\n      <div id=\"galerie\" class=\"sekce\">\n        <h2>Obrazová dokumentace</h2>\n        <div class=\"obrazky-rada\">\n          <div class=\"obrazek-box\">\n            <img src=\"obrazek1.svg\" alt=\"Ilustrační schéma rané výpočetní techniky\" width=\"320\" height=\"200\" />\n            <p>Obr. 1: Přechod od elektronek k integrovaným obvodům.</p>\n          </div>\n          <div class=\"obrazek-box\">\n            <img src=\"obrazek2.svg\" alt=\"Ilustrační schéma osobních počítačů\" width=\"320\" height=\"200\" />\n            <p>Obr. 2: Nástup mikroprocesorů a osobních stanic.</p>\n          </div>\n        </div>\n        <p class=\"akce\"><button type=\"button\" class=\"js-btn\" onclick=\"prepniPoznamku()\">Zobrazit / skrýt technickou poznámku (JS)</button></p>\n        <div id=\"detail-poznamka\" class=\"poznamka-box\" style=\"display: none;\">\n          <p><strong>Technická poznámka:</strong> Oba obrázky mají vyplněný atribut <code>alt</code>, zadané rozměry <code>320×200</code> a pružné CSS pravidlo <code>max-width: 100%; height: auto;</code>.</p>\n        </div>\n      </div>\n    </div>\n    <?php include 'paticka.php'; ?>\n  </div>\n</body>\n</html>\n"
      },
      {
        nazev: "styl-b.css",
        jazyk: "css",
        prazdny: "/* Napište styly styl-b.css */\n",
        kostra: "body { margin: 0; font-family: Georgia, serif; }\n#stranka { width: 100%; }\n",
        vzor: "* { box-sizing: border-box; }\nbody { margin: 0; padding: 0; background-color: #1a1815; color: #f5efe6; font-family: Georgia, 'Times New Roman', serif; line-height: 1.65; }\n#stranka { width: 100%; margin: 0; display: flex; flex-wrap: wrap; align-items: stretch; }\n#hlavicka { width: 100%; background-color: #0f3d2e; color: #fef3c7; padding: 22px 28px; border-bottom: 4px solid #d97706; }\n#hlavicka h1 { margin: 0 0 6px 0; font-size: 30px; }\n.podtitul { margin: 0; color: #fde68a; font-style: italic; }\n#menu { width: 220px; flex: 0 0 220px; background-color: #26211c; border-right: 3px solid #d97706; padding: 16px 0; }\n#menu ul { list-style: none; margin: 0; padding: 0; display: block; }\n#menu li { display: block; border-bottom: 1px solid #3f372e; }\n#menu a { display: block; padding: 12px 20px; color: #fcd34d; text-decoration: none; font-family: 'Courier New', monospace; font-weight: bold; }\n#menu a:hover { background-color: #0f3d2e; color: #ffffff; }\n#obsah { flex: 1; min-width: 0; padding: 26px 32px; background-color: #201c17; }\n.sekce { margin-bottom: 26px; }\n.sekce h2 { color: #fbbf24; border-bottom: 2px dashed #d97706; padding-bottom: 6px; }\n.tabulka-generace { width: 100%; border-collapse: collapse; margin-top: 10px; }\n.tabulka-generace th, .tabulka-generace td { border: 1px solid #574c41; padding: 10px 12px; text-align: left; }\n.tabulka-generace th { background-color: #0f3d2e; color: #fef3c7; }\n.obrazky-rada { display: flex; flex-wrap: wrap; gap: 20px; }\n.obrazek-box { flex: 1 1 240px; background-color: #2b251f; border: 2px solid #0f3d2e; padding: 12px; }\n.obrazek-box img { display: block; max-width: 100%; width: 100%; height: auto; }\n.js-btn { padding: 9px 15px; background-color: #d97706; color: #12100d; border: 0; cursor: pointer; font-weight: bold; }\n.poznamka-box { padding: 12px; background-color: #2b251f; border-left: 4px solid #d97706; margin-top: 8px; }\n#paticka { width: 100%; background-color: #12100d; border-top: 3px solid #0f3d2e; padding: 14px 28px; color: #d6cfc2; font-size: 13px; }\n#paticka a { color: #fcd34d; }\n@media (max-width: 640px) { #menu { width: 100%; flex: 1 0 100%; border-right: none; border-bottom: 3px solid #d97706; } }\n"
      }
    ]
  },
  checklist: [
    "Všechny názvy souborů a složek používají malá písmena bez mezer a diakritiky (`index.html`, `varianta-a.php`, `styl-a.css`).",
    "Veškeré odkazy, styly i obrázky používají relativní cesty bez pevných cest na lokální disk (`C:\\`).",
    "Úvodní stránka `index.html` funguje oběma směry – odkazuje na `varianta-a.php` i `varianta-b.php` a z obou se dá vrátit zpět.",
    "Každý obrázek `<img ... />` má vyplněný atribut `alt`, rozměry a optimalizovanou datovou velikost.",
    "Vložený `JavaScript` v `XHTML` je bezpečně obalen sekcí `//<![CDATA[ ... //]]>` a negeneruje v konzoli žádné chyby.",
    "V záložce `Network` vývojářských nástrojů (`F12`) se všechny soubory načítají se stavem `200` (žádné `404`).",
    "Web plně funguje i po vypnutí `JavaScriptu` (základní navigace a čtení obsahu jsou zachovány)."
  ],
  doplnujici: [
    "Proč jsou na webu nepřípustné názvy souborů s mezerami, diakritikou a rozdílnou velikostí písmen?",
    "Jaký je rozdíl mezi relativní cestou `varianta-a.php`, kořenovou cestou `/varianta-a.php` a absolutní cestou na disk?",
    "Jaký obrazový formát zvolíte pro fotografii, jaký pro logo s průhledností a jak správně optimalizovat velikost souboru?",
    "Proč se v `XHTML` vkládá kolem inline `JavaScriptu` komentovaná sekce `//<![CDATA[ ... //]]>`?",
    "Proč nesmí být značka `<script src=\"skript.js\">` zapsána jako samouzavírací `<script ... />`?",
    "Jak pomocí vývojářských nástrojů prohlížeče (`F12`) rychle odhalíte nenačtený obrázek nebo chybu v JavaScriptu?"
  ]
});

/* ============================ 12. Modelové zadání 2 (kompletní řešení XHTML + CSS + JS + PHP) ============================ */
window.PRG_QUESTIONS.push({
  id: 12,
  skupina: "PHP & Web",
  nazev: "Modelové zadání 2 (kompletní řešení XHTML + CSS + JS + PHP): Rozcestník a dvě varianty webu se sdíleným PHP menu",
  bloky: [
    {
      nadpis: "Analýza modelového zadání a rozvržení 4hodinové maturitní práce",
      minuty: 15,
      body: [
        "Komplexní úkol z předlohy: za `240 minut` (`4 hodiny`) vytvoříme úvodní stránku podle přiložené předlohy a dvě graficky odlišné varianty téhož webu se sdílenými PHP částmi a funkčním JavaScriptem.",
        "Rozklad povinných požadavků: `index.html` věrně kopíruje předlohu a odkazuje na obě varianty; **Varianta A** má pevnou šířku a horní menu; **Varianta B** má šířku dle okna prohlížeče, boční menu a jiný design.",
        "Sdílené moduly a autorství: na všech podstránkách je zobrazen copyright, jméno a příjmení autora, a navigace (`menu.php`) i opakující se části (`paticka.php`) jsou vloženy příkazem `PHP`.",
        "Ideální časový harmonogram: `25 min` příprava podkladů a serveru, `30 min` úvodní rozcestník, `35 min` PHP moduly, `75 min` styly obou variant, `35 min` JavaScript a `40 min` testování a validace.",
        "Strategie čisté práce: nejprve postavíme pevnou `XHTML` kostru s jedním obsahem a teprve na ověřený základ vrstvíme vzhledy `styl-a.css` a `styl-b.css`."
      ],
      priklady: [
        "Rychlá kontrolní matice před startem: ještě před prvním řádkem kódu si na papír nakreslíte 7 souborů (`index.html`, `menu.php`, `paticka.php`, `varianta-a.php`, `styl-a.css`, `varianta-b.php`, `styl-b.css`) a jejich vzájemné vazby.",
        "Proč nezačínat laděním barev před kostrou: pokud nejdříve nevytvoříte sémantický základ a `menu.php`, museli byste případnou změnu struktury provádět na více místech."
      ]
    },
    {
      nadpis: "Krok 1 – adresářová struktura projektu a příprava společných podkladů",
      minuty: 25,
      body: [
        "Založení složky na serveru: v kořeni webového serveru (`htdocs/web-maturita/` nebo v lokální složce projektu) založíme prázdné soubory v kódování `UTF-8 bez BOM`.",
        "Příprava dodaných textů a obrázků: poskytnuté texty pročteme a rozdělíme do sémantických celků (hlavní nadpis, úvodní odstavec, tabulka/přehled, obrazová galerie) a obrázky pojmenujeme bez diakritiky.",
        "Sjednocení identifikátorů XHTML: domluvíme jednotné názvy bloků (`#stranka`, `#hlavicka`, `#menu`, `#obsah`, `#paticka`), aby s nimi mohly pracovat oba soubory `CSS` i `JavaScript`.",
        "Ověření běhu PHP prostředí: na jednoduchém testu `<?php echo 'OK'; ?>` ověříme, že lokální server správně spouští `.php` soubory přes `http://localhost/...`.",
        "Kontrola dodaných médií: u obrázků si ověříme rozměry a formát tak, aby se vešly jak do `960 px` verze, tak do pružné verze bez deformace."
      ],
      priklady: [
        "Pracovní složka projektu: obsahuje `index.html`, `menu.php`, `paticka.php`, `varianta-a.php`, `styl-a.css`, `varianta-b.php`, `styl-b.css` a soubory `obrazek1.svg`, `obrazek2.svg`.",
        "Včasná zkouška serveru: otestujete-li `Apache` v prvních 10 minutách, neztratíte na konci zkoušky čas hledáním, proč se `menu.php` nevkládá."
      ]
    },
    {
      nadpis: "Krok 2 – úvodní rozcestníková stránka index.html podle předlohy",
      minuty: 30,
      body: [
        "Hlavička XHTML 1.0 Strict: `index.html` začíná plnou deklarací `DOCTYPE`, jmenným prostorem `xmlns`, kódováním `UTF-8` a popisným `<title>`.",
        "Přesné rozvržení dle předlohy: horní pruh představuje téma webu, úvodní odstavec vysvětluje účel a dvě přehledné vedlejší karty nabízejí náhledové obrázky a nápadné odkazy na `varianta-a.php` a `varianta-b.php`.",
        "Přehlednost odkazů bez matení uživatele: tlačítka a odkazy nesou jasné popisky (`Otevřít Variantu A – pevná šířka` a `Otevřít Variantu B – šířka okna`), nikoli nicneříkající `Klikněte zde`.",
        "Patička úvodní stránky: i úvodní `index.html` obsahuje čistou patičku s copyrightem a celým jménem autora pro jednotnou vizuální úroveň celého odevzdání.",
        "Estetické doladění a čistota kódu: styly rozcestníku umístíme přehledně do `<style type=\"text/css\">` (nebo externího souboru) a nepoužíváme zastaralé tabulky pro layout."
      ],
      priklady: [
        "Dvě karty rozcestníku: obě mají shodnou vnitřní strukturu (`<img ... />`, `<h2>`, `<p>`, `<a class=\"tlacitko\" ...>`), díky Flexboxu drží stejnou výšku a na úzkém okně se samy srovnají pod sebe.",
        "Vizuální nápověda v rozcestníku: tlačítko pro **Variantu A** použije modrou barvu ze `styl-a.css` a tlačítko pro **Variantu B** lesní zelenou ze `styl-b.css`, takže uživatel tuší odlišnost předem."
      ]
    },
    {
      nadpis: "Krok 3 – modularizace menu.php, paticka.php a autorství",
      minuty: 35,
      body: [
        "Vytvoření souboru menu.php: obsahuje výhradně `<div id=\"menu\"><ul>...</ul></div>` s odkazy na `index.html`, `varianta-a.php`, `varianta-b.php` a vnitřní sekce `#uvod`, `#milniky`, `#galerie`.",
        "Vytvoření souboru paticka.php: obsahuje `<div id=\"paticka\">` s entitou `&copy;`, dynamickým rokem `<?php echo date('Y'); ?>`, jménem a příjmením autora (`Jan Novák`) a odkazem zpět na rozcestník.",
        "Zákaz vnější obálky v modulech: v `menu.php` ani `paticka.php` nejsou žádné značky `<!DOCTYPE>`, `<html>`, `<head>` či `<body>`, aby výsledný spojený dokument zůstal 100% validní.",
        "Napojení do obou variant: v `varianta-a.php` i `varianta-b.php` vkládáme oba moduly na totožné místo příkazy `<?php include 'menu.php'; ?>` a `<?php include 'paticka.php'; ?>`.",
        "Ověření jednotného obsahu: všechny textové odstavce, nadpisy, tabulka i popisky obrázků mezi `menu.php` a `paticka.php` jsou v obou souborech shodné znak po znaku."
      ],
      priklady: [
        "Jediná úprava pro všechny podstránky: změna popisku odkazu nebo přidání položky v `menu.php` okamžitě aktualizuje horní navigaci Variant A i svislou navigaci Variant B.",
        "Splnění autorského požadavku zadání: výrazný podpis `&copy; 2026 Jan Novák` v `paticka.php` zaručuje automatické splnění požadavku na copyright, jméno a příjmení na všech podstránkách."
      ]
    },
    {
      nadpis: "Krok 4 – Varianta A (pevná šířka 960 px a vodorovné horní menu)",
      minuty: 35,
      body: [
        "Pevný kontejner v styl-a.css: hlavní obal `#stranka` má `width: 960px; margin: 0 auto;`, bílé pozadí `#ffffff` a jemný rámeček na světle modrošedém podkladu stránky `#e8eef5`.",
        "Vodorovné horní menu: pro `#menu ul` nastavíme `display: flex; flex-wrap: wrap; list-style: none; margin: 0; padding: 0;` a odkazy `<a>` jako `display: inline-block; padding: 12px 16px;`.",
        "Moderní bezpatková typografie: text sázíme písmem `'Segoe UI', Arial, sans-serif`, hlavička má tmavě modré pozadí `#1e3a5f` a navigační pruh kontrastní modrou `#2563eb`.",
        "Přehledné členění prvků uvnitř 960 px: tabulka generací má modře podbarvenou hlavičku a oba obrázky galerie sedí v dvousloupcové řadě vedle sebe.",
        "Stavové přechody a ergonomie: najetí myší na odkaz v horním menu změní pozadí na `#1d4ed8` a aktivní položka zůstává zřetelně podtržená či odlišená."
      ],
      priklady: [
        "Ověření pevné šířky v prohlížeči: po zobrazení `varianta-a.php` na monitoru `1920 px` zůstává celá stránka v čistém středovém bloku `960 px` s rovnoměrnými okraji po stranách.",
        "Rychlá kontrola horního menu: všechny odkazy z `menu.php` leží v jedné vodorovné řadě bez odrážek a mají pohodlnou klikací plochu."
      ]
    },
    {
      nadpis: "Krok 5 – Varianta B (fluidní šířka 100 %, boční menu a odlišný design)",
      minuty: 40,
      body: [
        "Fluidní rozvržení na šířku okna: v `styl-b.css` nastavíme `#stranka { width: 100%; margin: 0; display: flex; flex-wrap: wrap; align-items: stretch; }`, takže stránka vždy vyplní celé okno prohlížeče.",
        "Svislé boční navigační menu: `#menu` dostane pevnou šířku levého panelu `width: 220px; flex: 0 0 220px;`, seznam `#menu ul` zobrazíme jako `display: block` a odkazy `a` pod sebou s oddělovači.",
        "Pružný pravý sloupec obsahu: hlavní blok `#obsah` má `flex: 1; min-width: 0;`, takže se automaticky roztahuje i smršťuje s oknem prohlížeče vedle svislého menu.",
        "Radikálně odlišný grafický design: namísto světlého modrého vzhledu nasadíme teplou tmavou paletu (kávová `#1a1815`, lesní zelená `#0f3d2e`, jantarová `#d97706`), patkové písmo `Georgia` a strojopisnou navigaci `Courier New`.",
        "Responzivní ochrana úzkého okna: pravidlem `@media (max-width: 640px)` složíme boční menu bezpečně nad obsah, takže se stránka nerozsype ani na mobilu."
      ],
      priklady: [
        "Porovnání obou variant vedle sebe: identický text o `ENIAC`, shodná 4řádková tabulka i oba obrázky vypadají ve `Varianta B` jako úplně jiný, kontrastní večerní magazín s levým bočním menu.",
        "Kontrola fluidního chování: plynulé tažení pravého okraje okna v prohlížeči okamžitě přepočítá šířku tabulky i odstavců v `#obsah` bez vodorovného posuvníku."
      ]
    },
    {
      nadpis: "Krok 6 – JavaScriptové doplňky, obrázky a funkční propojení",
      minuty: 35,
      body: [
        "Interaktivní prvek na rozcestníku: skript v `index.html` při načtení i změně velikosti okna změří `window.innerWidth`, vypíše doporučení a zvýrazní vhodnější kartu.",
        "Interaktivní prvky v obou variantách: v `varianta-a.php` i `varianta-b.php` běží validní JS v sekci `//<![CDATA[ ... //]]>`, který zvýrazní aktivní odkaz v `menu.php` a umožňuje přepínat velikost písma nebo doplňující poznámku.",
        "Validní obrázky v celé prezentaci: všechny prvky `<img ... />` mají relativní `src`, smysluplný `alt`, rozměry `width`/`height` a v CSS `max-width: 100%; height: auto;`.",
        "Bezchybná navigace mezi všemi třemi soubory: odkazy z `index.html` vedou na `varianta-a.php` i `varianta-b.php`, a z obou variant se jedním kliknutím přepnete na druhou variantu nebo zpět na rozcestník.",
        "Čistá konzole prohlížeče: při proklikání všech funkcí zůstává karta `Console` ve vývojářských nástrojích bez jediné červené chyby."
      ],
      priklady: [
        "Funkční přepínač velikosti písma: tlačítka `A+` a `A-` v `#obsah` mění `fontSize` v rozsahu `13–22 px`, což usnadňuje čtení obsahu v obou variantách.",
        "Zvýraznění aktuální varianty v sdíleném `menu.php`: bez jediného `if` v `menu.php` přidá JavaScript na `varianta-a.php` třídu `.aktivni` druhé položce a na `varianta-b.php` třetí položce."
      ]
    },
    {
      nadpis: "Krok 7 – komplexní testování, W3C validace a obhajoba před komisí",
      minuty: 25,
      body: [
        "Finální validace XHTML a CSS: vygenerovaný výstup `index.html`, `varianta-a.php` i `varianta-b.php` i oba styly `styl-a.css` a `styl-b.css` projdou bez chyb validátory `W3C`.",
        "Testovací průchod celého webu: zkontrolujeme všechna kliknutí na odkazy, zobrazení obrázků, běh `JavaScriptu`, dynamický rok v `paticka.php` a plynulé roztahování **Varianty B**.",
        "Kontrola zadání před odevzdáním: projdeme bodový kontrolní seznam (shoda s předlohou, dvě varianty se stejným obsahem, odlišný design, pevná vs. fluidní šířka, horní vs. boční menu, `menu.php`, copyright + jméno autora).",
        "Příprava na otázky zkušební komise: otevřeme si zdrojové soubory v editoru i živý náhled v prohlížeči a připravíme stručné ukázky `include`, `styl-a.css` vs. `styl-b.css` a `CDATA`.",
        "Klidná a strukturovaná prezentace práce: při obhajobě nejprve ukážeme rozcestník `index.html` vedle předlohy, poté `Variantu A`, přepnutí na `Variantu B` se změnou šířky okna a nakonec modularizaci v `menu.php` a `paticka.php`."
      ],
      priklady: [
        "Třicetisekundová zkouška komise: examinátor často zúží okno prohlížeče na `varianta-b.php`, zobrazí zdrojový kód pro kontrolu `<!DOCTYPE>` a otevře `menu.php`, aby viděl čistý PHP modul.",
        "Ověření před zvoněním: zkontrolujte, že jste v odevzdané složce nenechali původní pracovní verze `zaloha.php` a že patička nese vaše skutečné jméno a příjmení."
      ]
    }
  ],
  ukazky: [
    {
      blok: 2,
      titulek: "Kompletní rozcestník index.html s předlohou a kontrolou šířky okna",
      jazyk: "xhtml",
      kod: "<!DOCTYPE html PUBLIC \"-//W3C//DTD XHTML 1.0 Strict//EN\"\n  \"http://www.w3.org/TR/xhtml1/DTD/xhtml1-strict.dtd\">\n<html xmlns=\"http://www.w3.org/1999/xhtml\" xml:lang=\"cs\" lang=\"cs\">\n<head>\n  <meta http-equiv=\"Content-Type\" content=\"text/html; charset=utf-8\" />\n  <title>Historie výpočetní techniky – úvod</title>\n</head>\n<body>\n  <div id=\"stranka\">\n    <div id=\"hlavicka\"><h1>Historie výpočetní techniky</h1></div>\n    <div id=\"rozcestnik\">\n      <div class=\"karta-varianta\"><a href=\"varianta-a.php\">Varianta A</a></div>\n      <div class=\"karta-varianta\"><a href=\"varianta-b.php\">Varianta B</a></div>\n    </div>\n    <div id=\"paticka\"><p>&copy; 2026 Jan Novák</p></div>\n  </div>\n</body>\n</html>"
    },
    {
      blok: 3,
      titulek: "Sdílené moduly menu.php a paticka.php v modelovém zadání",
      jazyk: "php",
      kod: "<!-- menu.php -->\n<div id=\"menu\">\n  <ul>\n    <li><a href=\"index.html\">Úvodní rozcestník</a></li>\n    <li><a href=\"varianta-a.php\">Varianta A (pevná)</a></li>\n    <li><a href=\"varianta-b.php\">Varianta B (fluidní)</a></li>\n    <li><a href=\"#uvod\">Vývoj počítačů</a></li>\n    <li><a href=\"#milniky\">Generace</a></li>\n    <li><a href=\"#galerie\">Galerie</a></li>\n  </ul>\n</div>\n\n<!-- paticka.php -->\n<div id=\"paticka\">\n  <p>&copy; <?php echo date('Y'); ?> Jan Novák &ndash; Všechna práva vyhrazena. | <a href=\"index.html\">Rozcestník</a></p>\n</div>"
    },
    {
      blok: 3,
      titulek: "Šablona podstránky s oběma PHP include a jednotným obsahem",
      jazyk: "php",
      kod: "<body>\n  <div id=\"stranka\">\n    <div id=\"hlavicka\">\n      <h1>Historie výpočetní techniky</h1>\n      <p class=\"podtitul\">Od mechanických kalkulátorů k osobním počítačům</p>\n    </div>\n    <?php include 'menu.php'; ?>\n    <div id=\"obsah\">\n      <h2>Počátky výpočetních strojů</h2>\n      <p>Identický obsah pro Variantu A i Variantu B.</p>\n    </div>\n    <?php include 'paticka.php'; ?>\n  </div>\n</body>"
    },
    {
      blok: 4,
      titulek: "styl-a.css – pevná šířka 960 px a vodorovné horní menu",
      jazyk: "css",
      kod: "body { margin: 0; padding: 20px 0; background-color: #e8eef5; color: #1e293b; font-family: 'Segoe UI', Arial, sans-serif; }\n#stranka { width: 960px; margin: 0 auto; background-color: #ffffff; border: 1px solid #cbd5e1; }\n#hlavicka { background-color: #1e3a5f; color: #ffffff; padding: 24px 30px; }\n#menu { background-color: #2563eb; padding: 0 20px; }\n#menu ul { list-style: none; margin: 0; padding: 0; display: flex; flex-wrap: wrap; }\n#menu li { display: inline-block; }\n#menu a { display: inline-block; padding: 12px 16px; color: #ffffff; text-decoration: none; font-weight: bold; }\n#menu a:hover, #menu a.aktivni { background-color: #1d4ed8; }"
    },
    {
      blok: 5,
      titulek: "styl-b.css – fluidní šířka 100 %, svislé boční menu a kontrastní design",
      jazyk: "css",
      kod: "body { margin: 0; padding: 0; background-color: #1a1815; color: #f5efe6; font-family: Georgia, serif; }\n#stranka { width: 100%; margin: 0; display: flex; flex-wrap: wrap; align-items: stretch; }\n#hlavicka { width: 100%; background-color: #0f3d2e; color: #fef3c7; padding: 22px 28px; border-bottom: 4px solid #d97706; }\n#menu { width: 220px; flex: 0 0 220px; background-color: #26211c; border-right: 3px solid #d97706; padding: 16px 0; }\n#menu ul { list-style: none; margin: 0; padding: 0; display: block; }\n#menu li { display: block; border-bottom: 1px solid #3f372e; }\n#menu a { display: block; padding: 12px 20px; color: #fcd34d; text-decoration: none; font-family: 'Courier New', monospace; font-weight: bold; }\n#obsah { flex: 1; min-width: 0; padding: 26px 32px; background-color: #201c17; }\n#paticka { width: 100%; background-color: #12100d; border-top: 3px solid #0f3d2e; padding: 14px 28px; }"
    },
    {
      blok: 6,
      titulek: "JavaScriptové zvýraznění menu a ovládání písma v XHTML CDATA",
      jazyk: "js",
      kod: "var velikostPisma = 16;\nfunction zmenitPismo(krok) {\n  var obsah = document.getElementById('obsah');\n  if (!obsah) return;\n  velikostPisma = Math.max(13, Math.min(22, velikostPisma + krok));\n  obsah.style.fontSize = velikostPisma + 'px';\n}\nfunction oznacitAktualni() {\n  var odkazy = document.querySelectorAll('#menu a');\n  var url = window.location.href;\n  for (var i = 0; i < odkazy.length; i++) {\n    var cil = odkazy[i].getAttribute('href');\n    if (cil && cil.charAt(0) !== '#' && url.indexOf(cil) !== -1) {\n      odkazy[i].className = 'aktivni';\n    }\n  }\n}"
    }
  ],
  ide: {
    engine: "web",
    zadani: "Sestavte kompletní maturitní webové řešení podle zadání č. 2: úvodní rozcestník `index.html` dle předlohy propojený s oběma variantami, **Variantu A** (`960 px` pevná šířka, vodorovné horní menu), **Variantu B** (`100 %` šířky okna, svislé boční menu, výrazně odlišný design), shodný obsah, platné `XHTML 1.0 Strict`, interaktivní `JavaScript` a sdílené moduly `menu.php` a `paticka.php` s copyrightem a jménem autora.",
    vzorce: [
      "Rozcestník: `index.html` s odkazy na `varianta-a.php` a `varianta-b.php` + náhledové obrázky a JS detekce šířky.",
      "Varianta A: `styl-a.css` (`width: 960px; margin: 0 auto;` + vodorovné horní menu + světlý sans-serif design).",
      "Varianta B: `styl-b.css` (`width: 100%;` + svislé boční menu + tmavý lesní/jantarový serif design nad shodným obsahem).",
      "PHP modularizace: `menu.php` a `paticka.php` (`© <?php echo date('Y'); ?> Jan Novák`) vložené přes `include` do obou podstránek."
    ],
    soubory: [
      {
        nazev: "index.html",
        jazyk: "xhtml",
        prazdny: "<!-- Napište kompletní kód index.html -->\n",
        kostra: "<!DOCTYPE html PUBLIC \"-//W3C//DTD XHTML 1.0 Strict//EN\"\n  \"http://www.w3.org/TR/xhtml1/DTD/xhtml1-strict.dtd\">\n<html xmlns=\"http://www.w3.org/1999/xhtml\" xml:lang=\"cs\" lang=\"cs\">\n<head>\n  <meta http-equiv=\"Content-Type\" content=\"text/html; charset=utf-8\" />\n  <title>Historie výpočetní techniky – úvod</title>\n</head>\n<body>\n  <div id=\"stranka\">\n    <h1>Historie výpočetní techniky</h1>\n    <!-- TODO: Karty podle předlohy a odkazy na varianta-a.php / varianta-b.php -->\n  </div>\n</body>\n</html>\n",
        vzor: "<!DOCTYPE html PUBLIC \"-//W3C//DTD XHTML 1.0 Strict//EN\"\n  \"http://www.w3.org/TR/xhtml1/DTD/xhtml1-strict.dtd\">\n<html xmlns=\"http://www.w3.org/1999/xhtml\" xml:lang=\"cs\" lang=\"cs\">\n<head>\n  <meta http-equiv=\"Content-Type\" content=\"text/html; charset=utf-8\" />\n  <title>Historie výpočetní techniky – úvodní rozcestník</title>\n  <style type=\"text/css\">\n    * { box-sizing: border-box; }\n    body { margin: 0; padding: 24px 12px; background-color: #e8eef5; color: #1e293b; font-family: 'Segoe UI', Arial, sans-serif; line-height: 1.55; }\n    #stranka { max-width: 960px; margin: 0 auto; background-color: #ffffff; border: 1px solid #cbd5e1; }\n    #hlavicka { background-color: #1e3a5f; color: #ffffff; padding: 26px 30px; text-align: center; border-bottom: 4px solid #2563eb; }\n    #hlavicka h1 { margin: 0 0 6px 0; font-size: 28px; }\n    #hlavicka p { margin: 0; color: #bfdbfe; }\n    #uvod-text { padding: 20px 28px 6px 28px; }\n    #rozcestnik { display: flex; flex-wrap: wrap; gap: 20px; padding: 14px 28px 24px 28px; }\n    .karta-varianta { flex: 1 1 280px; border: 1px solid #cbd5e1; background-color: #f8fafc; padding: 18px; }\n    .karta-varianta.doporucena { border: 2px solid #2563eb; background-color: #eff6ff; }\n    .karta-varianta img { display: block; max-width: 100%; width: 100%; height: auto; border: 1px solid #cbd5e1; margin-bottom: 12px; }\n    .karta-varianta h2 { margin: 0 0 8px 0; font-size: 20px; color: #1e3a5f; }\n    .tlacitko { display: inline-block; padding: 10px 18px; background-color: #2563eb; color: #ffffff; text-decoration: none; font-weight: bold; }\n    .tlacitko:hover { background-color: #1d4ed8; }\n    .tlacitko-b { background-color: #0f3d2e; }\n    .tlacitko-b:hover { background-color: #092b20; }\n    #js-panel { margin: 0 28px 22px 28px; padding: 12px 16px; background-color: #eff6ff; border-left: 4px solid #2563eb; }\n    #paticka { background-color: #f1f5f9; border-top: 2px solid #2563eb; padding: 14px 28px; text-align: center; font-size: 13px; color: #475569; }\n  </style>\n  <script type=\"text/javascript\">\n  //<![CDATA[\n    function zkontrolujRozliseni() {\n      var sirka = window.innerWidth || document.documentElement.clientWidth;\n      var info = document.getElementById('info-sirka');\n      var kartaA = document.getElementById('karta-a');\n      var kartaB = document.getElementById('karta-b');\n      if (!info || !kartaA || !kartaB) return;\n      if (sirka >= 980) {\n        kartaA.className = 'karta-varianta doporucena';\n        kartaB.className = 'karta-varianta';\n        info.textContent = 'Aktuální šířka okna: ' + sirka + ' px – pohodlně zobrazíte Variantu A (pevných 960 px) i Variantu B.';\n      } else {\n        kartaA.className = 'karta-varianta';\n        kartaB.className = 'karta-varianta doporucena';\n        info.textContent = 'Aktuální šířka okna: ' + sirka + ' px – pro užší obrazovku je optimální fluidní Varianta B.';\n      }\n    }\n  //]]>\n  </script>\n</head>\n<body onload=\"zkontrolujRozliseni()\" onresize=\"zkontrolujRozliseni()\">\n  <div id=\"stranka\">\n    <div id=\"hlavicka\">\n      <h1>Historie výpočetní techniky</h1>\n      <p>Maturitní webová prezentace &ndash; úvodní rozcestník podle předlohy</p>\n    </div>\n    <div id=\"uvod-text\">\n      <p>Tento web představuje vývoj výpočetních strojů od prvních elektronek po moderní mikroprocesory. Obě níže uvedené varianty sdílejí totožný obsah i navigaci v PHP, avšak liší se rozvržením a grafickým stylem:</p>\n    </div>\n    <div id=\"rozcestnik\">\n      <div class=\"karta-varianta\" id=\"karta-a\">\n        <img src=\"obrazek1.svg\" alt=\"Schéma pevné Varianty A\" width=\"320\" height=\"180\" />\n        <h2>Varianta A &ndash; pevná šířka</h2>\n        <p>Centrovaný layout o pevné šířce <strong>960 px</strong> s vodorovným horním navigačním menu ve světlém akademickém designu.</p>\n        <p><a class=\"tlacitko\" href=\"varianta-a.php\">Otevřít Variantu A &rarr;</a></p>\n      </div>\n      <div class=\"karta-varianta\" id=\"karta-b\">\n        <img src=\"obrazek2.svg\" alt=\"Schéma fluidní Varianty B\" width=\"320\" height=\"180\" />\n        <h2>Varianta B &ndash; šířka okna</h2>\n        <p>Pružný fluidní layout na <strong>100 %</strong> šířky okna prohlížeče se svislým bočním menu v tmavém kontrastním designu.</p>\n        <p><a class=\"tlacitko tlacitko-b\" href=\"varianta-b.php\">Otevřít Variantu B &rarr;</a></p>\n      </div>\n    </div>\n    <div id=\"js-panel\">\n      <p id=\"info-sirka\">Zjišťuji šířku okna prohlížeče pomocí JavaScriptu...</p>\n    </div>\n    <div id=\"paticka\">\n      <p>&copy; 2026 Jan Novák &ndash; Všechna práva vyhrazena. | Maturitní projekt XHTML, CSS, JS a PHP</p>\n    </div>\n  </div>\n</body>\n</html>\n"
      },
      {
        nazev: "menu.php",
        jazyk: "php",
        prazdny: "<!-- Napište kód menu.php -->\n",
        kostra: "<div id=\"menu\">\n  <ul>\n    <li><a href=\"index.html\">Úvod</a></li>\n  </ul>\n</div>\n",
        vzor: "<!-- Sdílený navigační modul vkládaný příkazem PHP include -->\n<div id=\"menu\">\n  <ul>\n    <li><a href=\"index.html\">Úvodní rozcestník</a></li>\n    <li><a href=\"varianta-a.php\">Varianta A (pevná)</a></li>\n    <li><a href=\"varianta-b.php\">Varianta B (fluidní)</a></li>\n    <li><a href=\"#uvod\">Vývoj počítačů</a></li>\n    <li><a href=\"#milniky\">Generace</a></li>\n    <li><a href=\"#galerie\">Galerie</a></li>\n  </ul>\n</div>\n"
      },
      {
        nazev: "paticka.php",
        jazyk: "php",
        prazdny: "<!-- Napište kód paticka.php -->\n",
        kostra: "<div id=\"paticka\">\n  <p><!-- TODO: Copyright + jméno autora --></p>\n</div>\n",
        vzor: "<!-- Sdílená patička se symbolem copyright, rokem a jménem autora -->\n<div id=\"paticka\">\n  <p>&copy; <?php echo date('Y'); ?> Jan Novák &ndash; Všechna práva vyhrazena. | <a href=\"index.html\">Zpět na úvodní rozcestník</a></p>\n</div>\n"
      },
      {
        nazev: "varianta-a.php",
        jazyk: "php",
        prazdny: "<!-- Napište kód varianta-a.php -->\n",
        kostra: "<!DOCTYPE html PUBLIC \"-//W3C//DTD XHTML 1.0 Strict//EN\"\n  \"http://www.w3.org/TR/xhtml1/DTD/xhtml1-strict.dtd\">\n<html xmlns=\"http://www.w3.org/1999/xhtml\" xml:lang=\"cs\" lang=\"cs\">\n<head>\n  <meta http-equiv=\"Content-Type\" content=\"text/html; charset=utf-8\" />\n  <title>Historie výpočetní techniky – Varianta A</title>\n  <link rel=\"stylesheet\" type=\"text/css\" href=\"styl-a.css\" />\n</head>\n<body>\n  <div id=\"stranka\">\n    <!-- TODO: Hlavička, include menu.php, obsah, include paticka.php -->\n  </div>\n</body>\n</html>\n",
        vzor: "<!DOCTYPE html PUBLIC \"-//W3C//DTD XHTML 1.0 Strict//EN\"\n  \"http://www.w3.org/TR/xhtml1/DTD/xhtml1-strict.dtd\">\n<html xmlns=\"http://www.w3.org/1999/xhtml\" xml:lang=\"cs\" lang=\"cs\">\n<head>\n  <meta http-equiv=\"Content-Type\" content=\"text/html; charset=utf-8\" />\n  <title>Historie výpočetní techniky – Varianta A</title>\n  <link rel=\"stylesheet\" type=\"text/css\" href=\"styl-a.css\" />\n  <script type=\"text/javascript\">\n  //<![CDATA[\n    var velikostPisma = 16;\n    function zmenitPismo(krok) {\n      var obsah = document.getElementById('obsah');\n      if (!obsah) return;\n      velikostPisma = Math.max(13, Math.min(22, velikostPisma + krok));\n      obsah.style.fontSize = velikostPisma + 'px';\n    }\n    function prepniPoznamku() {\n      var box = document.getElementById('detail-poznamka');\n      if (!box) return;\n      box.style.display = (box.style.display === 'none') ? 'block' : 'none';\n    }\n  //]]>\n  </script>\n</head>\n<body>\n  <div id=\"stranka\">\n    <div id=\"hlavicka\">\n      <h1>Historie výpočetní techniky</h1>\n      <p class=\"podtitul\">Od mechanických kalkulátorů k osobním počítačům a moderním mikroprocesorům</p>\n    </div>\n    <?php include 'menu.php'; ?>\n    <div id=\"obsah\">\n      <div class=\"ovladani-js\">\n        <span>Velikost textu:</span>\n        <button type=\"button\" class=\"js-btn\" onclick=\"zmenitPismo(-1)\">A-</button>\n        <button type=\"button\" class=\"js-btn\" onclick=\"zmenitPismo(1)\">A+</button>\n        <button type=\"button\" class=\"js-btn\" onclick=\"prepniPoznamku()\">Technická poznámka</button>\n      </div>\n      <div id=\"detail-poznamka\" class=\"poznamka-box\" style=\"display: none;\">\n        <p><strong>Info:</strong> Tato stránka používá pevnou šířku <code>960 px</code>, vodorovné horní menu a sdílené PHP moduly <code>menu.php</code> a <code>paticka.php</code>.</p>\n      </div>\n      <div id=\"uvod\" class=\"sekce\">\n        <h2>Počátky výpočetních strojů</h2>\n        <p>První automatizované výpočty stavěly na ozubených soukolích a děrných štítcích. Ve 40. letech 20. století je nahradily elektronky v obřích sálových počítačích jako <strong>ENIAC</strong> a později tranzistory s integrovanými obvody.</p>\n      </div>\n      <div id=\"milniky\" class=\"sekce\">\n        <h2>Hlavní generace počítačů</h2>\n        <table class=\"tabulka-generace\">\n          <thead>\n            <tr><th>Generace</th><th>Období</th><th>Hlavní součástka</th></tr>\n          </thead>\n          <tbody>\n            <tr><td>1. generace</td><td>1945&ndash;1956</td><td>Elektronky</td></tr>\n            <tr><td>2. generace</td><td>1956&ndash;1963</td><td>Tranzistory</td></tr>\n            <tr><td>3. generace</td><td>1964&ndash;1971</td><td>Integrované obvody</td></tr>\n            <tr><td>4. generace</td><td>1971&ndash;současnost</td><td>Mikroprocesory</td></tr>\n          </tbody>\n        </table>\n      </div>\n      <div id=\"galerie\" class=\"sekce\">\n        <h2>Obrazová dokumentace</h2>\n        <div class=\"obrazky-rada\">\n          <div class=\"obrazek-box\">\n            <img src=\"obrazek1.svg\" alt=\"Ilustrační schéma rané výpočetní techniky\" width=\"320\" height=\"200\" />\n            <p>Obr. 1: Přechod od elektronek k integrovaným obvodům.</p>\n          </div>\n          <div class=\"obrazek-box\">\n            <img src=\"obrazek2.svg\" alt=\"Ilustrační schéma osobních počítačů\" width=\"320\" height=\"200\" />\n            <p>Obr. 2: Nástup mikroprocesorů a osobních stanic.</p>\n          </div>\n        </div>\n      </div>\n    </div>\n    <?php include 'paticka.php'; ?>\n  </div>\n</body>\n</html>\n"
      },
      {
        nazev: "styl-a.css",
        jazyk: "css",
        prazdny: "/* Napište kompletní styl-a.css */\n",
        kostra: "/* TODO: Varianta A – pevná šířka 960 px a vodorovné horní menu */\nbody { margin: 0; font-family: Arial, sans-serif; }\n",
        vzor: "/* Varianta A: pevná šířka 960 px, vodorovné horní menu, světlý modro-bílý bezpatkový design */\n* { box-sizing: border-box; }\nbody { margin: 0; padding: 20px 0; background-color: #e8eef5; color: #1e293b; font-family: 'Segoe UI', Arial, sans-serif; line-height: 1.6; }\n#stranka { width: 960px; margin: 0 auto; background-color: #ffffff; border: 1px solid #cbd5e1; }\n#hlavicka { background-color: #1e3a5f; color: #ffffff; padding: 24px 30px; }\n#hlavicka h1 { margin: 0 0 6px 0; font-size: 28px; }\n.podtitul { margin: 0; color: #bfdbfe; }\n#menu { background-color: #2563eb; padding: 0 20px; }\n#menu ul { list-style: none; margin: 0; padding: 0; display: flex; flex-wrap: wrap; }\n#menu li { display: inline-block; margin: 0; }\n#menu a { display: inline-block; padding: 12px 16px; color: #ffffff; text-decoration: none; font-weight: bold; }\n#menu a:hover { background-color: #1d4ed8; }\n#obsah { padding: 24px 30px; }\n.ovladani-js { margin-bottom: 16px; display: flex; gap: 8px; align-items: center; flex-wrap: wrap; }\n.js-btn { padding: 6px 12px; background-color: #2563eb; color: #ffffff; border: 0; cursor: pointer; font-weight: bold; }\n.js-btn:hover { background-color: #1d4ed8; }\n.poznamka-box { padding: 12px 16px; background-color: #eff6ff; border-left: 4px solid #2563eb; margin-bottom: 18px; }\n.sekce { margin-bottom: 24px; }\n.sekce h2 { color: #1e3a5f; border-bottom: 2px solid #e2e8f0; padding-bottom: 6px; }\n.tabulka-generace { width: 100%; border-collapse: collapse; margin-top: 10px; }\n.tabulka-generace th, .tabulka-generace td { border: 1px solid #cbd5e1; padding: 8px 12px; text-align: left; }\n.tabulka-generace th { background-color: #eff6ff; color: #1e3a5f; }\n.obrazky-rada { display: flex; gap: 20px; }\n.obrazek-box { flex: 1; background-color: #f8fafc; border: 1px solid #cbd5e1; padding: 12px; }\n.obrazek-box img { display: block; max-width: 100%; width: 100%; height: auto; }\n#paticka { background-color: #f1f5f9; border-top: 2px solid #2563eb; padding: 14px 30px; font-size: 13px; color: #475569; }\n"
      },
      {
        nazev: "varianta-b.php",
        jazyk: "php",
        prazdny: "<!-- Napište kód varianta-b.php -->\n",
        kostra: "<!DOCTYPE html PUBLIC \"-//W3C//DTD XHTML 1.0 Strict//EN\"\n  \"http://www.w3.org/TR/xhtml1/DTD/xhtml1-strict.dtd\">\n<html xmlns=\"http://www.w3.org/1999/xhtml\" xml:lang=\"cs\" lang=\"cs\">\n<head>\n  <meta http-equiv=\"Content-Type\" content=\"text/html; charset=utf-8\" />\n  <title>Historie výpočetní techniky – Varianta B</title>\n  <link rel=\"stylesheet\" type=\"text/css\" href=\"styl-b.css\" />\n</head>\n<body>\n  <div id=\"stranka\">\n    <!-- TODO: Hlavička, include menu.php, totožný obsah, include paticka.php -->\n  </div>\n</body>\n</html>\n",
        vzor: "<!DOCTYPE html PUBLIC \"-//W3C//DTD XHTML 1.0 Strict//EN\"\n  \"http://www.w3.org/TR/xhtml1/DTD/xhtml1-strict.dtd\">\n<html xmlns=\"http://www.w3.org/1999/xhtml\" xml:lang=\"cs\" lang=\"cs\">\n<head>\n  <meta http-equiv=\"Content-Type\" content=\"text/html; charset=utf-8\" />\n  <title>Historie výpočetní techniky – Varianta B</title>\n  <link rel=\"stylesheet\" type=\"text/css\" href=\"styl-b.css\" />\n  <script type=\"text/javascript\">\n  //<![CDATA[\n    var velikostPisma = 16;\n    function zmenitPismo(krok) {\n      var obsah = document.getElementById('obsah');\n      if (!obsah) return;\n      velikostPisma = Math.max(13, Math.min(22, velikostPisma + krok));\n      obsah.style.fontSize = velikostPisma + 'px';\n    }\n    function prepniPoznamku() {\n      var box = document.getElementById('detail-poznamka');\n      if (!box) return;\n      box.style.display = (box.style.display === 'none') ? 'block' : 'none';\n    }\n  //]]>\n  </script>\n</head>\n<body>\n  <div id=\"stranka\">\n    <div id=\"hlavicka\">\n      <h1>Historie výpočetní techniky</h1>\n      <p class=\"podtitul\">Od mechanických kalkulátorů k osobním počítačům a moderním mikroprocesorům</p>\n    </div>\n    <?php include 'menu.php'; ?>\n    <div id=\"obsah\">\n      <div class=\"ovladani-js\">\n        <span>Velikost textu:</span>\n        <button type=\"button\" class=\"js-btn\" onclick=\"zmenitPismo(-1)\">A-</button>\n        <button type=\"button\" class=\"js-btn\" onclick=\"zmenitPismo(1)\">A+</button>\n        <button type=\"button\" class=\"js-btn\" onclick=\"prepniPoznamku()\">Technická poznámka</button>\n      </div>\n      <div id=\"detail-poznamka\" class=\"poznamka-box\" style=\"display: none;\">\n        <p><strong>Info:</strong> Tato stránka používá fluidní šířku <code>100 %</code> podle okna prohlížeče, svislé boční menu a sdílené PHP moduly <code>menu.php</code> a <code>paticka.php</code>.</p>\n      </div>\n      <div id=\"uvod\" class=\"sekce\">\n        <h2>Počátky výpočetních strojů</h2>\n        <p>První automatizované výpočty stavěly na ozubených soukolích a děrných štítcích. Ve 40. letech 20. století je nahradily elektronky v obřích sálových počítačích jako <strong>ENIAC</strong> a později tranzistory s integrovanými obvody.</p>\n      </div>\n      <div id=\"milniky\" class=\"sekce\">\n        <h2>Hlavní generace počítačů</h2>\n        <table class=\"tabulka-generace\">\n          <thead>\n            <tr><th>Generace</th><th>Období</th><th>Hlavní součástka</th></tr>\n          </thead>\n          <tbody>\n            <tr><td>1. generace</td><td>1945&ndash;1956</td><td>Elektronky</td></tr>\n            <tr><td>2. generace</td><td>1956&ndash;1963</td><td>Tranzistory</td></tr>\n            <tr><td>3. generace</td><td>1964&ndash;1971</td><td>Integrované obvody</td></tr>\n            <tr><td>4. generace</td><td>1971&ndash;současnost</td><td>Mikroprocesory</td></tr>\n          </tbody>\n        </table>\n      </div>\n      <div id=\"galerie\" class=\"sekce\">\n        <h2>Obrazová dokumentace</h2>\n        <div class=\"obrazky-rada\">\n          <div class=\"obrazek-box\">\n            <img src=\"obrazek1.svg\" alt=\"Ilustrační schéma rané výpočetní techniky\" width=\"320\" height=\"200\" />\n            <p>Obr. 1: Přechod od elektronek k integrovaným obvodům.</p>\n          </div>\n          <div class=\"obrazek-box\">\n            <img src=\"obrazek2.svg\" alt=\"Ilustrační schéma osobních počítačů\" width=\"320\" height=\"200\" />\n            <p>Obr. 2: Nástup mikroprocesorů a osobních stanic.</p>\n          </div>\n        </div>\n      </div>\n    </div>\n    <?php include 'paticka.php'; ?>\n  </div>\n</body>\n</html>\n"
      },
      {
        nazev: "styl-b.css",
        jazyk: "css",
        prazdny: "/* Napište kompletní styl-b.css */\n",
        kostra: "/* TODO: Varianta B – fluidní šířka 100 %, svislé boční menu a odlišný design */\nbody { margin: 0; font-family: Georgia, serif; }\n",
        vzor: "/* Varianta B: šířka 100 % dle okna, svislé boční menu vlevo, tmavý lesní/jantarový patkový design */\n* { box-sizing: border-box; }\nbody { margin: 0; padding: 0; background-color: #1a1815; color: #f5efe6; font-family: Georgia, 'Times New Roman', serif; line-height: 1.65; }\n#stranka { width: 100%; margin: 0; display: flex; flex-wrap: wrap; align-items: stretch; }\n#hlavicka { width: 100%; background-color: #0f3d2e; color: #fef3c7; padding: 22px 28px; border-bottom: 4px solid #d97706; }\n#hlavicka h1 { margin: 0 0 6px 0; font-size: 30px; }\n.podtitul { margin: 0; color: #fde68a; font-style: italic; }\n#menu { width: 220px; flex: 0 0 220px; background-color: #26211c; border-right: 3px solid #d97706; padding: 16px 0; }\n#menu ul { list-style: none; margin: 0; padding: 0; display: block; }\n#menu li { display: block; border-bottom: 1px solid #3f372e; }\n#menu a { display: block; padding: 12px 20px; color: #fcd34d; text-decoration: none; font-family: 'Courier New', monospace; font-weight: bold; }\n#menu a:hover { background-color: #0f3d2e; color: #ffffff; }\n#obsah { flex: 1; min-width: 0; padding: 26px 32px; background-color: #201c17; }\n.ovladani-js { margin-bottom: 16px; display: flex; gap: 8px; align-items: center; flex-wrap: wrap; }\n.js-btn { padding: 7px 13px; background-color: #d97706; color: #12100d; border: 0; cursor: pointer; font-weight: bold; font-family: 'Courier New', monospace; }\n.js-btn:hover { background-color: #f59e0b; }\n.poznamka-box { padding: 12px 16px; background-color: #2b251f; border-left: 4px solid #d97706; margin-bottom: 18px; }\n.sekce { margin-bottom: 26px; }\n.sekce h2 { color: #fbbf24; border-bottom: 2px dashed #d97706; padding-bottom: 6px; }\n.tabulka-generace { width: 100%; border-collapse: collapse; margin-top: 10px; }\n.tabulka-generace th, .tabulka-generace td { border: 1px solid #574c41; padding: 10px 12px; text-align: left; }\n.tabulka-generace th { background-color: #0f3d2e; color: #fef3c7; }\n.obrazky-rada { display: flex; flex-wrap: wrap; gap: 20px; }\n.obrazek-box { flex: 1 1 240px; background-color: #2b251f; border: 2px solid #0f3d2e; padding: 12px; }\n.obrazek-box img { display: block; max-width: 100%; width: 100%; height: auto; }\n#paticka { width: 100%; background-color: #12100d; border-top: 3px solid #0f3d2e; padding: 14px 28px; color: #d6cfc2; font-size: 13px; }\n#paticka a { color: #fcd34d; }\n@media (max-width: 640px) { #menu { width: 100%; flex: 1 0 100%; border-right: none; border-bottom: 3px solid #d97706; } }\n"
      }
    ]
  },
  checklist: [
    "Úvodní stránka `index.html` věrně odpovídá předloze a obsahuje funkční odkazy na `varianta-a.php` i `varianta-b.php`.",
    "Všechny stránky mají platný `DOCTYPE` (`XHTML 1.0`), `xmlns`, kódování `UTF-8`, malá písmena a uzavřené prázdné značky.",
    "Varianta A (`styl-a.css`) používá pevnou vycentrovanou šířku (`width: 960px; margin: 0 auto;`) a vodorovné horní menu.",
    "Varianta B (`styl-b.css`) používá pružnou šířku podle okna (`width: 100%;`), svislé boční menu a výrazně jiný vzhled.",
    "Obě varianty zobrazují naprosto shodný hlavní obsah i obrázky s atributem `alt`.",
    "Navigace `menu.php` a patička `paticka.php` (s copyrightem a celým jménem autora) jsou vloženy přes `<?php include ... ?>` na všech podstránkách.",
    "JavaScript běží v prohlížeči bez chyb (detekce šířky na úvodu, změna velikosti textu/poznámka na podstránkách)."
  ],
  doplnujici: [
    "Proč jsme zvolili totožnou kostru `#stranka` / `#hlavicka` / `#menu` / `#obsah` / `#paticka` pro `varianta-a.php` i `varianta-b.php`?",
    "Jak prokážete, že `Varianta A` má pevnou šířku s horním menu a `Varianta B` fluidní šířku s bočním menu nad stejným obsahem?",
    "Které části webu jsou uloženy v samostatných PHP souborech a jakým příkazem je vkládáte do podstránek?",
    "Jakým způsobem je na všech podstránkách zajištěn copyright, aktuální rok a jméno i příjmení autora?",
    "Proč vkládáme `JavaScript` do `XHTML` přes `//<![CDATA[ ... //]]>` a jak funguje přepínání velikosti textu?",
    "Jaké kroky závěrečné kontroly (validace, `DevTools`, test šířky okna, `localhost`) provedete před odevzdáním projektu?"
  ]
});
