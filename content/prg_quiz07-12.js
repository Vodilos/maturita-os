window.PRG_QUIZ = window.PRG_QUIZ || [];

/* ============================ 7. XHTML – syntaxe, DOCTYPE, kostra a rozcestník ============================ */
window.PRG_QUIZ.push({
  qid: 7,
  items: [
    {
      id: "7-01",
      typ: "abcd",
      otazka: "Na základě jakého standardu je definován jazyk `XHTML 1.0` a co z toho plyne pro zápis kódu?",
      moznosti: [
        "Vychází z `CSS 2` a povoluje vynechání všech uzavíracích značek.",
        "Je přeformulováním `HTML 4.01` podle přísných syntaktických pravidel jazyka `XML`.",
        "Jedná se o serverový jazyk obdobný `PHP`, který běží výhradně na `Apache`.",
        "Umožňuje míchat velká i malá písmena značek bez jakýchkoli uvozovek."
      ],
      spravne: 1,
      vysvetleni: "`XHTML 1.0` spojuje slovník `HTML 4.01` s přísnou syntaxí jazyka `XML`. Vyžaduje proto bezchybné uzavírání značek, správné vnořování a jednoznačnou strukturu dokumentu.",
      blok: 0
    },
    {
      id: "7-02",
      typ: "abcd",
      otazka: "Co způsobí v prohlížeči vynechání deklarace `<!DOCTYPE ...>` na prvním řádku dokumentu?",
      moznosti: [
        "Prohlížeč odmítne načíst externí obrázky a skripty.",
        "Dokument se automaticky přepne do režimu `XHTML 1.0 Strict`.",
        "Prohlížeč přejde do zpětného režimu `Quirks Mode`, kde se rozbíjí box model a centrování.",
        "Server vrátí chybu `404 Not Found`."
      ],
      spravne: 2,
      vysvetleni: "Bez platné deklarace `<!DOCTYPE>` prohlížeč opustí standardní režim (`Standards Mode`) a aktivuje `Quirks Mode`. V něm se chybně počítají šířky boxů a centrování přes `margin: 0 auto`.",
      blok: 1
    },
    {
      id: "7-03",
      typ: "pn",
      otazka: "V dokumentu `XHTML 1.0` musí kořenová značka `<html>` obsahovat povinný atribut `xmlns=\"http://www.w3.org/1999/xhtml\"` a kódování stránky musí odpovídat `UTF-8 bez BOM`.",
      spravne: true,
      vysvetleni: "Atribut `xmlns` určuje `XML` jmenný prostor prvků `XHTML`. Kódování `UTF-8 bez BOM` zabrání zobrazení neviditelných znaků před `<!DOCTYPE>` a rozbití české diakritiky.",
      blok: 1
    },
    {
      id: "7-04",
      typ: "abcd",
      otazka: "Který z následujících zápisů je z hlediska syntaxe `XHTML 1.0 Strict` zcela správný?",
      moznosti: [
        "`<IMG src=foto.jpg alt=Ukázka>`",
        "`<br><hr><img src=\"foto.jpg\">`",
        "`<DIV ID=\"hlavicka\"><p><strong>Text</p></strong></DIV>`",
        "`<img src=\"foto.jpg\" alt=\"Ukázka zapojení\" width=\"320\" height=\"200\" />`"
      ],
      spravne: 3,
      vysvetleni: "V `XHTML` jsou všechny značky a atributy malými písmeny, hodnoty v uvozovkách a prázdné prvky uzavřeny lomítkem `/>`. Povinný je také popisný atribut `alt` u každého obrázku.",
      blok: 2
    },
    {
      id: "7-05",
      typ: "abcd",
      otazka: "Jak správně zapíšete v `XHTML` odkaz obsahující parametr `a=1` a `b=2` v adrese `URL`?",
      moznosti: [
        "`<a href=\"stranka.php?a=1&amp;b=2\">Odkaz</a>`",
        "`<a href=\"stranka.php?a=1&b=2\">Odkaz</a>`",
        "`<A HREF='stranka.php?a=1&b=2' target=_blank>Odkaz</A>`",
        "`<a href=stranka.php?a=1&b=2 />Odkaz</a>`"
      ],
      spravne: 0,
      vysvetleni: "Znak `&` uvádí v `XML`/`XHTML` entitu, proto se musí i uvnitř atributu `href` zapsat jako `&amp;`. Samotný text pak nekončí chybou parseru.",
      blok: 2
    },
    {
      id: "7-06",
      typ: "karta",
      otazka: "Jak zapíšete booleovské atributy (například `disabled`, `selected`, `checked`) v přísném `XHTML 1.0`?",
      odpoved: "V `XHTML` nesmí existovat atribut bez hodnoty, proto se zapisují ve tvaru `disabled=\"disabled\"`, `selected=\"selected\"` a `checked=\"checked\"`.",
      vysvetleni: "Zkrácený zápis bez hodnoty platí v `HTML`, ale v `XML` syntaxi `XHTML` vyvolá chybu validace.",
      blok: 2
    },
    {
      id: "7-07",
      typ: "abcd",
      otazka: "Který atribut a která značka jsou v `XHTML 1.0 Strict` zakázány na rozdíl od varianty `Transitional`?",
      moznosti: [
        "Značka `<div>` a atribut `id`",
        "Atribut `target=\"_blank\"` na odkazu a vzhledová značka `<font>`",
        "Značka `<ul>` a atribut `alt` na obrázku",
        "Značka `<table>` a atribut `class`"
      ],
      spravne: 1,
      vysvetleni: "Norma `Strict` striktně odděluje vzhled od obsahu a zakazuje prezentační prvky jako `<font>`, `<center>` i atributy `target`, `align` či `bgcolor`. Tyto prvky řešíme pomocí `CSS` nebo `JS`.",
      blok: 1
    },
    {
      id: "7-08",
      typ: "pn",
      otazka: "V `XHTML 1.0 Strict` smí volný text nebo prvek `<input />` ležet přímo uvnitř `<form>` bez obalení v blokovém elementu, jako je `<p>`, `<div>` nebo `<fieldset>`.",
      spravne: false,
      vysvetleni: "Pravidla `Strict DTD` vyžadují, aby přímými potomky `<form>` i `<body>` byly výhradně blokové elementy. Prvky formuláře proto obalujeme například značkami `<fieldset>` a `<p>`.",
      blok: 3
    },
    {
      id: "7-09",
      typ: "abcd",
      otazka: "Proč je na jedné stránce nutné používat stejnou hodnotu `id` nejvýše jednou, zatímco `class` lze opakovat libovolně?",
      moznosti: [
        "`id` slouží pro `PHP` soubory a `class` výhradně pro `JavaScript`.",
        "Validátor `W3C` dovoluje použít `id` pouze u obrázků `<img />`.",
        "`id` jednoznačně identifikuje jediný unikátní prvek na stránce, kdežto `class` označuje skupinu prvků se stejným stylem.",
        "`class` nelze použít v souboru `styl-a.css`."
      ],
      spravne: 2,
      vysvetleni: "Atribut `id` tvoří unikátní identifikátor konkrétního bloku (například `#hlavicka` nebo `#menu`) pro `CSS` i `DOM`. Opakované komponenty jako karty rozcestníku označujeme třídou `class`.",
      blok: 3
    },
    {
      id: "7-10",
      typ: "karta",
      otazka: "Jakou hlavní úlohu má úvodní stránka `index.html` v zadaném webovém projektu?",
      odpoved: "Slouží jako rozcestník co nejvěrněji odpovídající přiložené grafické předloze a obsahuje jasné odkazy na obě varianty webu (`varianta-a.php` a `varianta-b.php`).",
      vysvetleni: "Úvodní stránka vítá návštěvníka, představuje téma webu a srozumitelně jej nasměruje do vybrané varianty.",
      blok: 4
    },
    {
      id: "7-11",
      typ: "abcd",
      otazka: "Které značky tvoří typickou sémantickou kostru rozcestníku a podstránek v `XHTML 1.0`?",
      moznosti: [
        "Prázdná tabulka `<table>` pro celou stránku bez hlaviček",
        "Série značek `<font>` oddělených pouze pomocí `<br />`",
        "Nové značky `HTML5` `<header>`, `<nav>` a `<footer>` v dokumentu s hlavičkou `XHTML 1.0`",
        "Logické bloky `<div id=\"stranka\">`, `#hlavicka`, `#menu`, `#obsah`, `#paticka` s hierarchií `<h1>` a `<h2>`"
      ],
      spravne: 3,
      vysvetleni: "Standard `XHTML 1.0` ještě nezná značky z `HTML5`, proto strukturu stavíme z pojmenovaných `<div>` bloků. Uvnitř používáme sémantické nadpisy `<h1>` až `<h3>`, odstavce `<p>` a seznamy `<ul>`.",
      blok: 3
    },
    {
      id: "7-12",
      typ: "pn",
      otazka: "Zapomenuté uzavírací lomítko u prázdné značky `<meta ... />` v hlavičce `<head>` může ve validátoru `W3C` vyvolat řadu zdánlivých chyb na dalších řádcích dokumentu.",
      spravne: true,
      vysvetleni: "Protože `XML` parser očekává konec neuzavřeného elementu, posune se vyhodnocování celé struktury a vznikají kaskádové chyby. Vždy proto opravujeme chyby shora od prvního řádku výpisu.",
      blok: 5
    },
    {
      id: "7-13",
      typ: "abcd",
      otazka: "Který kontrolní postup je nejspolehlivější před odevzdáním hotové stránky `index.html`?",
      moznosti: [
        "Zkontrolovat kód v `validator.w3.org` (`0 Errors`), ověřit funkčnost odkazů na `varianta-a.php` i `varianta-b.php` a porovnat vzhled s předlohou.",
        "Přejmenovat soubor na `index.txt` a otevřít jej v Poznámkovém bloku.",
        "Odstranit deklaraci `<!DOCTYPE>` kvůli kratšímu kódu.",
        "Přidat ke všem tagům `style=\"...\"` místo externího stylu."
      ],
      spravne: 0,
      vysvetleni: "Validace v `W3C`, kontrola všech odkazů rozcestníku a porovnání proporcí s předlohou zaručí splnění technických i grafických požadavků. Zdrojový kód pak působí čistě i při obhajobě.",
      blok: 6
    },
    {
      id: "7-14",
      typ: "karta",
      otazka: "Proč píšeme v `XHTML 1.0` u prázdných značek mezeru před lomítkem (například `<br />` nebo `<img ... />`)?",
      odpoved: "Mezera před lomítkem zajišťuje zpětnou kompatibilitu se staršími parsery `HTML`, které by zápis bez mezery mohly chybně přečíst jako neznámý název značky.",
      vysvetleni: "Tento zápis doporučuje příloha C specifikace `XHTML 1.0` při doručování dokumentu s `MIME` typem `text/html`.",
      blok: 2
    }
  ]
});

/* ============================ 8. Varianta A webu – pevná šířka a vodorovné horní menu ============================ */
window.PRG_QUIZ.push({
  qid: 8,
  items: [
    {
      id: "8-01",
      typ: "abcd",
      otazka: "Co přesně charakterizuje **Variantu A** webu podle maturitního zadání?",
      moznosti: [
        "Pružná šířka `100 %` podle okna prohlížeče a svislé boční menu",
        "Pevná šířka stránek v pixelech (například `960 px`) a vodorovné horní navigační menu",
        "Pouze jediný soubor bez jakéhokoli připojeného `CSS`",
        "Rozvržení celé stránky pomocí rámů `<frameset>`"
      ],
      spravne: 1,
      vysvetleni: "Zadání výslovně rozděluje projekt na **Variantu A** s pevnou šířkou a horním menu a **Variantu B** se šířkou dle okna a bočním menu. Obě varianty sdílejí totožný obsah.",
      blok: 0
    },
    {
      id: "8-02",
      typ: "abcd",
      otazka: "Jakou reálnou šířku zabere prvek s `width: 300px; padding: 20px; border: 5px solid #000;`, pokud je aktivní výchozí `box-sizing: content-box`?",
      moznosti: [
        "`300 px`",
        "`325 px`",
        "`350 px`",
        "`250 px`"
      ],
      spravne: 2,
      vysvetleni: "V režimu `content-box` se k šířce `300 px` přičte levý i pravý `padding` (`40 px`) a oba okraje `border` (`10 px`), tedy celkem `350 px`. S volbou `box-sizing: border-box` by celková šířka zůstala `300 px`.",
      blok: 1
    },
    {
      id: "8-03",
      typ: "pn",
      otazka: "Vlastnost `text-align: center` zapsaná na `body` vycentruje samotný blokový kontejner `#stranka` o pevné šířce `960 px` na střed okna.",
      spravne: false,
      vysvetleni: "`text-align: center` zarovnává pouze řádkový obsah uvnitř bloku, nikoli blok samotný. Pro vycentrování kontejneru se známou šířkou slouží kombinace `width: 960px; margin: 0 auto;`.",
      blok: 2
    },
    {
      id: "8-04",
      typ: "abcd",
      otazka: "Která dvojice CSS pravidel spolehlivě vycentruje pevný obal stránky `#stranka` uprostřed obrazovky?",
      moznosti: [
        "`width: 100%; float: center;`",
        "`position: fixed; left: 50%;`",
        "`height: 960px; padding: 0 auto;`",
        "`width: 960px; margin: 0 auto;`"
      ],
      spravne: 3,
      vysvetleni: "Nastavení `margin: 0 auto;` přikáže prohlížeči rozdělit zbývající vodorovný prostor rovnoměrně na levý i pravý okraj. Díky tomu zůstává blok `960 px` přesně na středu libovolně širokého monitoru.",
      blok: 2
    },
    {
      id: "8-05",
      typ: "abcd",
      otazka: "Jak nejčistěji proměníte sémantický seznam `<ul><li><a>` v `styl-a.css` na vodorovné horní menu bez odrážek?",
      moznosti: [
        "`#menu ul { list-style: none; margin: 0; padding: 0; display: flex; flex-wrap: wrap; }` a stylování odkazů `a`",
        "`#menu li { display: table-caption; }`",
        "`#menu ul { position: absolute; width: 10px; }`",
        "Přepsáním seznamu v `menu.php` na obyčejné odkazy oddělené tagy `<br />`"
      ],
      spravne: 0,
      vysvetleni: "Odstranění odrážek (`list-style: none`) a použití `display: flex` (případně `inline-block`) postaví položky čistě vedle sebe bez nutnosti měnit `menu.php`. Díky tomu stejné `menu.php` funguje i pro Variant B.",
      blok: 3
    },
    {
      id: "8-06",
      typ: "karta",
      otazka: "Co se stane s pozadím elementu `#menu ul`, pokud na jeho položky `li` použijete `float: left;` bez vyčištění obtékání?",
      odpoved: "Rodičovský seznam `<ul>` se výškově zhroutí na `0 px` a jeho barva pozadí zmizí; nápravou je přidat `#menu ul { overflow: hidden; }` nebo `clear: both`.",
      vysvetleni: "Plovoucí potomci vypadávají z běžného toku dokumentu, takže rodič bez `overflow: hidden` či `clearfixu` nezná jejich výšku.",
      blok: 3
    },
    {
      id: "8-07",
      typ: "abcd",
      otazka: "V jakém pořadí se správně zapisují pseudotřídy odkazů v CSS (`LoVe HAte`), aby najetí myší fungovalo i u již navštívených odkazů?",
      moznosti: [
        "`:hover`, `:active`, `:visited`, `:link`",
        "`:link`, `:visited`, `:hover`, `:focus`, `:active`",
        "`:active`, `:hover`, `:link`, `:visited`",
        "`:visited`, `:active`, `:link`, `:hover`"
      ],
      spravne: 1,
      vysvetleni: "Podle pravidla kaskády musí `:hover` a `:active` stát až za `:link` a `:visited`. Jinak by barva navštíveného odkazu `:visited` přepsala zvýraznění při najetí myší.",
      blok: 4
    },
    {
      id: "8-08",
      typ: "pn",
      otazka: "U kontejnerů `#stranka` a `#obsah` je výhodné nastavit pevnou výšku `height: 600px;`, aby všechny podstránky byly stejně vysoké i při delším textu.",
      spravne: false,
      vysvetleni: "Pevná výška `height` způsobí při delším textu nebo zvětšení písma přetečení obsahu přes patičku. Správné je nechat výšku řídit obsahem nebo použít `min-height`.",
      blok: 2
    },
    {
      id: "8-09",
      typ: "abcd",
      otazka: "Jaká kombinace CSS vlastností u obrázků uvnitř pevné šířky `960 px` brání roztažení kontejneru a deformaci fotografie?",
      moznosti: [
        "`width: 960px; height: 960px;`",
        "`overflow: scroll; float: right;`",
        "`display: block; max-width: 100%; height: auto;`",
        "`position: fixed; z-index: -1;`"
      ],
      spravne: 2,
      vysvetleni: "Pravidlo `max-width: 100%; height: auto;` zajistí proporcionální zmenšení příliš velkého obrázku na dostupnou šířku. Vlastnost `display: block` navíc odstraní úzkou mezeru pod spodní hranou obrázku.",
      blok: 5
    },
    {
      id: "8-10",
      typ: "karta",
      otazka: "Proč na začátku `styl-a.css` nastavujeme `body { margin: 0; }` a tabulkám přidáváme `border-collapse: collapse;`?",
      odpoved: "Nulování okraje `body` odstraní výchozí `8px` mezeru prohlížeče kolem stránky a `border-collapse: collapse` sloučí dvojité rámečky sousedních buněk tabulky do jediné čisté linky.",
      vysvetleni: "Obě pravidla patří k základní hygieně kaskádových stylů pro profesionálně zarovnaný vzhled.",
      blok: 4
    },
    {
      id: "8-11",
      typ: "abcd",
      otazka: "Proč u odkazů v horním menu nastavujeme na `<a>` vlastnost `display: inline-block;` (nebo `block`) a `padding: 12px 16px;`?",
      moznosti: [
        "Aby prohlížeč automaticky vložil číslo stránky před název odkazu.",
        "Aby se prohlížeč přepnul do mobilního zobrazení.",
        "Aby šlo definovat šířku v procentech tabulky.",
        "Aby celá plocha obdélníkového tlačítka včetně odsazení reagovala na najetí myší a kliknutí."
      ],
      spravne: 3,
      vysvetleni: "Řádkový odkaz `<a>` má výchozí klikací plochu omezenou jen na výšku písma. Změnou na `block` či `inline-block` s dostatečným `padding` získá menu pohodlná a přehledná tlačítka.",
      blok: 3
    },
    {
      id: "8-12",
      typ: "pn",
      otazka: "V nástrojích vývojáře prohlížeče (`F12`) můžeme na záložce `Computed` ověřit, že šířka `#stranka` činí přesně `960 px` a levý i pravý vnější okraj (`margin`) jsou shodné.",
      spravne: true,
      vysvetleni: "Záložka `Computed` ukazuje konečné vypočtené rozměry box modelu po aplikaci všech pravidel `CSS`. Je to nejrychlejší způsob kontroly přesného vycentrování pevného rozvržení.",
      blok: 6
    },
    {
      id: "8-13",
      typ: "abcd",
      otazka: "Kde jsou v dobře navržené Variantě A uložena všechna pravidla vzhledu (`960 px`, barvy, písmo, vodorovné menu)?",
      moznosti: [
        "Výhradně v externím souboru `styl-a.css` připojeném značkou `<link ... />` v `varianta-a.php`",
        "V atributech `style=\"...\"` u každé značky v `menu.php`",
        "Uvnitř `paticka.php` pod značkou `<center>`",
        "V souboru `styl-b.css`"
      ],
      spravne: 0,
      vysvetleni: "Všechna pravidla Variant A patří výhradně do `styl-a.css`, aby `menu.php`, `paticka.php` i samotný obsah zůstaly čistě sémantické a znovupoužitelné pro Variant B.",
      blok: 5
    },
    {
      id: "8-14",
      typ: "karta",
      otazka: "Proč je při pevné šířce `960 px` a horním menu s šesti položkami dobré doplnit na `#menu ul` vlastnost `flex-wrap: wrap;`?",
      odpoved: "Pokud uživatel v prohlížeči zvětší písmo nebo přibude další položka v `menu.php`, `flex-wrap: wrap;` dovolí odkazům bezpečně se zalomit na druhý řádek místo přetečení ven z lišty.",
      vysvetleni: "Chybějící zalomení by při zvětšení textu porušilo pravý okraj pevného kontejneru.",
      blok: 6
    }
  ]
});

/* ============================ 9. Varianta B webu – fluidní layout, boční menu a odlišný design ============================ */
window.PRG_QUIZ.push({
  qid: 9,
  items: [
    {
      id: "9-01",
      typ: "abcd",
      otazka: "Jak se liší **Varianta B** webu od **Varianty A** podle maturitního zadání?",
      moznosti: [
        "Má pevnou šířku `800 px` a horní menu se stejným modrým designem.",
        "Přizpůsobuje šířku aktuálnímu oknu prohlížeče (`fluidní layout`), má svislé boční menu a výrazně odlišný design nad totožným obsahem.",
        "Neobsahuje obrázky ani patičku s autorem.",
        "Používá pouze `HTML` bez jakéhokoli souboru `CSS`."
      ],
      spravne: 1,
      vysvetleni: "**Varianta B** musí vyplňovat okno podle jeho šířky (`width: 100%`), mít svislou boční navigaci a zásadně odlišný grafický vzhled při zachování stejného obsahu jako Varianta A.",
      blok: 0
    },
    {
      id: "9-02",
      typ: "abcd",
      otazka: "Které CSS jednotky slouží k tvorbě pružného (fluidního) rozvržení nezávislého na pevné šířce monitoru?",
      moznosti: [
        "Výhradně `pt` a `cm`",
        "Výhradně pevné `px` na hlavním obalu `#stranka`",
        "`%`, `vw`, `vh` a pružné poměry `flex` (případně `calc()`) bez pevné pixelové šířky stránky",
        "Jednotky `dpi` a `ppi`"
      ],
      spravne: 2,
      vysvetleni: "Procenta `%` i jednotky výřezu `vw`/`vh` a vlastnost `flex: 1` reagují dynamicky na aktuální rozměry okna prohlížeče. Pevné `px` na hlavním obalu by naopak fluiditu zničily.",
      blok: 1
    },
    {
      id: "9-03",
      typ: "pn",
      otazka: "Jednotka `rem` se vždy odvozuje od velikosti písma bezprostředně nadřazeného elementu, kdežto `em` od kořenového elementu `<html>`.",
      spravne: false,
      vysvetleni: "Je to přesně naopak – `rem` (`root em`) vychází vždy z velikosti písma kořene `<html>`, zatímco `em` se odvozuje z rodičovského prvku a při vnořování se násobí.",
      blok: 1
    },
    {
      id: "9-04",
      typ: "abcd",
      otazka: "Jak upravíte tentýž HTML seznam `<ul><li><a>` z `menu.php` do podoby svislého bočního menu vlevo vedle `#obsah`?",
      moznosti: [
        "Duplikujete `menu.php` pod názvem `menu-svisle.php` s tabulkou.",
        "Nastavíte `#menu ul { display: inline; }` a `#stranka { width: 960px; }`.",
        "Nastavíte `#menu a { float: right; }` bez změny `<ul>`.",
        "V `styl-b.css` nastavíte `#stranka { display: flex; flex-wrap: wrap; }`, `#menu { width: 220px; flex: 0 0 220px; }`, `#obsah { flex: 1; }` a `#menu li, #menu a { display: block; }`."
      ],
      spravne: 3,
      vysvetleni: "Pouhým přepnutím seznamu a odkazů na `display: block` uvnitř levého flex sloupce získáte čisté svislé boční menu. Soubor `menu.php` tak zůstává pro obě varianty zcela totožný.",
      blok: 2
    },
    {
      id: "9-05",
      typ: "abcd",
      otazka: "K čemu slouží na pravém obsahovém sloupci `#obsah` vlastnost `min-width: 0;` vedle bočního menu ve Flexboxu?",
      moznosti: [
        "Zabrání přetečení obsahu (například široké tabulky) doprava mimo okno prohlížeče a dovolí sloupci zúžit se podle okna.",
        "Skryje celý textový obsah na mobilních telefonech.",
        "Nastaví písmo na nulovou velikost.",
        "Zamkne šířku okna na pevných `960 px`."
      ],
      spravne: 0,
      vysvetleni: "Flex položky mají výchozí `min-width: auto`, takže se odmítají zmenšit pod nejmenší šířku tabulky či obrázku uvnitř. Zápis `min-width: 0;` tento limit ruší a zachová plynulé smrštění.",
      blok: 4
    },
    {
      id: "9-06",
      typ: "karta",
      otazka: "Co zajistí vlastnost `align-items: stretch;` na kontejneru `#stranka` při dvousloupcovém rozvržení s bočním menu?",
      odpoved: "Zaručí, že pozadí svislého bočního panelu `#menu` se automaticky natáhne na celou výšku sousedního sloupce `#obsah` až k patičce, i když má menu jen několik odkazů.",
      vysvetleni: "U staršího rozvržení pomocí `float` by se boční sloupec zastavil hned pod posledním odkazem a nechal pod sebou prázdnou mezeru.",
      blok: 2
    },
    {
      id: "9-07",
      typ: "abcd",
      otazka: "Co znamená požadavek zadání, aby se **Varianta B** od **Varianty A** výrazně lišila designem při zachování stejného obsahu?",
      moznosti: [
        "Stačí změnit pouze barvu ohraničení jedné tabulky a přepsat všechny nadpisy.",
        "Výrazně změníme barevnou paletu (například světlou modrou na tmavou lesní a jantarovou), typografii (bezpatkovou na patkovou `Georgia`), rámečky i rozložení bloků při totožném textu.",
        "V Variantě B smažeme polovinu odstavců a oba obrázky.",
        "V Variantě B nahradíme celý text obrázkem."
      ],
      spravne: 1,
      vysvetleni: "Výrazná odlišnost designu spočívá v souhře nové palety barev, jiného typu písma, odlišného pozadí a svislého bočního rozložení. Samotný obsah článků, tabulek a obrázků přitom zůstává totožný.",
      blok: 3
    },
    {
      id: "9-08",
      typ: "pn",
      otazka: "U fluidního rozvržení používajícího `float: left;` pro `#menu` a `margin-left` pro `#obsah` je nutné dát na patičku `#paticka` pravidlo `clear: both;`, aby se nepodsouvala pod boční menu.",
      spravne: true,
      vysvetleni: "Bez vlastnosti `clear: both;` by se patička při krátkém obsahu `#obsah` snažila obtékat kolem vyššího plovoucího panelu `#menu`. Pravidlo `clear: both;` ji vždy posune pod oba sloupce.",
      blok: 2
    },
    {
      id: "9-09",
      typ: "abcd",
      otazka: "Jak zajistíte, aby se svislé boční menu ve `styl-b.css` na úzkém mobilním okně (pod `640 px`) nezmačkalo vedle obsahu a nevytvořilo vodorovný posuvník?",
      moznosti: [
        "Nastavením pevné šířky `#stranka { width: 1200px; }`",
        "Odstraněním `menu.php` na mobilech",
        "Pomocí `@media (max-width: 640px) { #menu { width: 100%; flex: 1 0 100%; } }` přesuneme menu nad obsah",
        "Použitím `overflow: hidden` na celý element `body`"
      ],
      spravne: 2,
      vysvetleni: "Jednoduchá `media query` na `640 px` změní rozvržení bočního panelu na plnou šířku nad obsahem. Obsah tak získá celý prostor obrazovky bez přetékání.",
      blok: 5
    },
    {
      id: "9-10",
      typ: "karta",
      otazka: "Proč je při volbě tmavého pozadí ve `styl-b.css` nutné hlídat vysoký barevný kontrast textu a odkazů?",
      odpoved: "Nízký kontrast mezi tmavým pozadím a nevýrazným písmem činí text nečitelným; světle krémové či zlaté písmo (například `#f5efe6` a `#fcd34d`) na tmavém podkladu `#201c17` zaručí pohodlné čtení.",
      vysvetleni: "Čitelnost a přístupnost mají vždy přednost před efektními, ale málo kontrastními kombinacemi barev.",
      blok: 3
    },
    {
      id: "9-11",
      typ: "abcd",
      otazka: "Jak byste v CSS zapsali šířku pravého obsahového sloupce `#obsah` bez Flexboxu, má-li levé boční menu pevnou šířku `220 px` a stránka má vyplňovat `100 %` okna?",
      moznosti: [
        "`width: 960px;`",
        "`width: 100% - 220px;`",
        "`width: 220%;`",
        "`width: calc(100% - 220px);`"
      ],
      spravne: 3,
      vysvetleni: "Funkce `calc(100% - 220px)` umožňuje v CSS míchat procentuální a pixelové jednotky s povinnými mezerami kolem operátoru `-`. Stránka tak přesně vyplní celé okno.",
      blok: 1
    },
    {
      id: "9-12",
      typ: "pn",
      otazka: "Pokud na obrázcích v pružném kontejneru `#obsah` použijeme `width: 100%; height: auto;`, při roztažení okna na `1400 px` se obrázek plynule zvětší spolu s kartou bez deformace poměru stran.",
      spravne: true,
      vysvetleni: "Hodnota `height: auto;` automaticky přepočítává výšku obrázku podle poměru stran aktuální šířky. U malých rastrových fotografií však hlídáme i horní limit, aby se příliš nerozmazaly.",
      blok: 4
    },
    {
      id: "9-13",
      typ: "abcd",
      otazka: "Jak při obhajobě před maturitní komisí nejlépe předvedete fluidní chování **Varianty B** oproti **Variantě A**?",
      moznosti: [
        "Otevřete `varianta-b.php`, plynule měníte šířku okna prohlížeče tažením myši a ukážete, že se obsah i boční rozvržení pružně přizpůsobují bez okrajů a posuvníků.",
        "Ukážete pouze vytištěný snímek obrazovky v programu `MS Word`.",
        "Změníte příponu souboru z `.php` na `.css`.",
        "Vypnete v prohlížeči načítání stylů `CSS`."
      ],
      spravne: 0,
      vysvetleni: "Živá změna šířky okna okamžitě dokazuje rozdíl mezi fixním `960 px` pruhem a fluidním rozvržením přes celou plochu okna. Komise současně uvidí zachovaný totožný obsah i svislé boční menu.",
      blok: 6
    },
    {
      id: "9-14",
      typ: "karta",
      otazka: "Proč mohou **Varianta A** i **Varianta B** zobrazovat naprosto odlišné rozložení, i když obsahují shodný kód `XHTML` mezi `<body>` a `</body>`?",
      odpoved: "Protože `XHTML` popisuje pouze logickou strukturu bloků (`#hlavicka`, `#menu`, `#obsah`, `#paticka`), zatímco jejich pozice, šířku, směr menu, barvy a písmo řídí nezávislé soubory `styl-a.css` a `styl-b.css`.",
      vysvetleni: "Princip oddělení struktury od prezentace dovoluje měnit vzhled celého webu pouhou výměnou připojeného stylu.",
      blok: 0
    }
  ]
});

/* ============================ 10. PHP modularizace – menu.php, include/require, copyright a autor ============================ */
window.PRG_QUIZ.push({
  qid: 10,
  items: [
    {
      id: "10-01",
      typ: "abcd",
      otazka: "Kde se zpracovává kód uvnitř `<?php ... ?>` a co obdrží webový prohlížeč uživatele?",
      moznosti: [
        "Zpracuje jej prohlížeč uživatele a v nástroji `Ctrl+U` je celý PHP kód veřejně čitelný.",
        "Vykoná jej webový server před odesláním odpovědi a prohlížeč obdrží až výsledný čistý `XHTML` kód.",
        "Přeloží jej `JavaScript` v souboru `styl-a.css`.",
        "Zpracovává jej operační systém klienta až po uložení stránky na plochu."
      ],
      spravne: 1,
      vysvetleni: "`PHP` běží výhradně na straně webového serveru (`Apache`, `Nginx`). Po zobrazení zdrojového kódu stránky v prohlížeči (`Ctrl+U`) proto vidíme pouze výsledné `XHTML` značky.",
      blok: 0
    },
    {
      id: "10-02",
      typ: "abcd",
      otazka: "Co se stane, pokud do souboru s příponou `.html` vložíte příkaz `<?php include 'menu.php'; ?>` a otevřete jej na běžně nastaveném serveru?",
      moznosti: [
        "Server `Apache` jej automaticky vyhodnotí stejně jako `.php`.",
        "Prohlížeč spustí vestavěný interpret `PHP` sám.",
        "Server soubor nepošle přes modul `PHP`, takže se příkaz zobrazí v kódu nezpracovaný a menu se nevloží.",
        "Stránka se automaticky přesměruje na `index.html`."
      ],
      spravne: 2,
      vysvetleni: "Webový server předává k výpočtu modulu `PHP` standardně jen soubory s příponou `.php`. Podstránky využívající `include` proto pojmenováváme `varianta-a.php` a `varianta-b.php`.",
      blok: 0
    },
    {
      id: "10-03",
      typ: "pn",
      otazka: "Vkládané moduly `menu.php` a `paticka.php` musí vždy začínat kompletní hlavičkou `<!DOCTYPE>`, `<html>` a `<body>`, aby byly samy o sobě platným dokumentem.",
      spravne: false,
      vysvetleni: "Vkládané soubory jsou pouze částečné výseky (`fragmenty`) bez vnější obálky. Kdyby obsahovaly `<html>` a `<body>`, vznikl by po spojení přes `include` nevalidní dokument s duplicitními značkami.",
      blok: 3
    },
    {
      id: "10-04",
      typ: "abcd",
      otazka: "Jaký je přesný rozdíl mezi příkazy `include 'menu.php';` a `require 'menu.php';`, pokud soubor `menu.php` na disku chybí?",
      moznosti: [
        "`include` zastaví celý skript fatální chybou, kdežto `require` jen tiše pokračuje.",
        "Oba příkazy vyvolají úplně stejnou fatální chybu bez rozdílu.",
        "`require` načte soubor až při kliknutí myší na odkaz.",
        "`include` vypíše varování (`Warning`) a skript pokračuje dál, zatímco `require` vyvolá `Fatal Error` a skript ihned zastaví."
      ],
      spravne: 3,
      vysvetleni: "Příkaz `include` je mírnější a hodí se pro volitelné bloky šablony, protože zbytek stránky se stále vykreslí. Příkaz `require` použijeme u nezbytných souborů, bez nichž stránka nesmí pokračovat.",
      blok: 2
    },
    {
      id: "10-05",
      typ: "abcd",
      otazka: "Jak správně zapíšete v `paticka.php` dynamický aktuální rok pomocí `PHP`, aby patička splňovala zadání s copyrightem a jménem autora?",
      moznosti: [
        "`<p>&copy; <?php echo date('Y'); ?> Jan Novák</p>`",
        "`<p>&copy; <?php print year(); ?> Jan Novák</p>`",
        "`<p>&copy; <? echo Date(rok); ?> Jan Novák</p>`",
        "`<p>&copy; <php date('Y'); ?> Jan Novák</p>`"
      ],
      spravne: 0,
      vysvetleni: "Funkce `date('Y')` vrací čtyřmístný letopočet a příkaz `echo` jej vypíše na místo značky `<?php ... ?>`. Vždy používáme plnou značku `<?php` a středník na konci příkazu.",
      blok: 1
    },
    {
      id: "10-06",
      typ: "karta",
      otazka: "K čemu slouží v `PHP` varianty příkazů `include_once` a `require_once`?",
      odpoved: "Kontrolují, zda už byl daný soubor v průběhu zpracování stránky jednou načten; pokud ano, podruhé jej nevloží, čímž brání duplicitám či chybě redefinice funkcí.",
      vysvetleni: "Hodí se zejména při vkládání knihoven pomocných funkcí, konfigurace nebo spojení s databází.",
      blok: 2
    },
    {
      id: "10-07",
      typ: "abcd",
      otazka: "Proč se v souborech `XHTML` vyvarujeme zkrácených značek `<? ... ?>` a píšeme vždy plné `<?php ... ?>`?",
      moznosti: [
        "Krátké značky umí v `PHP` vypisovat pouze celá čísla.",
        "Krátké značky bývají na serverech zakázány (`short_open_tag = Off`) a kolidují s hlavičkou `<?xml ... ?>`.",
        "Plná značka `<?php` automaticky validuje přiložené `CSS`.",
        "Krátká značka `<?` funguje jen v prohlížeči `Firefox`."
      ],
      spravne: 1,
      vysvetleni: "Pokud by bylo `short_open_tag` zapnuto, `PHP` by se pokusilo spustit deklaraci `<?xml version=\"1.0\"?>` jako PHP kód a spadlo na syntaktické chybě. Plná značka `<?php` funguje spolehlivě na každém serveru.",
      blok: 1
    },
    {
      id: "10-08",
      typ: "pn",
      otazka: "V jazyce `PHP` se dva textové řetězce spojují tečkou (`.`), zatímco proměnné vždy začínají znakem dolar (`$`).",
      spravne: true,
      vysvetleni: "Operátor tečka `.` spojuje řetězce například v zápisu `echo 'Autor: ' . $autor;`, zatímco operátor `+` provádí v PHP číselný součet. Každá proměnná musí začínat znakem `$`.",
      blok: 1
    },
    {
      id: "10-09",
      typ: "abcd",
      otazka: "Kterou funkcí v `PHP` bezpečně ošetříte řetězec před výpisem do `XHTML`, aby znaky `<`, `>`, `&` a uvozovky nezpůsobily chybu nebo zranitelnost `XSS`?",
      moznosti: [
        "`trim($text)`",
        "`strlen($text)`",
        "`htmlspecialchars($text, ENT_QUOTES, 'UTF-8')`",
        "`date('Y', $text)`"
      ],
      spravne: 2,
      vysvetleni: "Funkce `htmlspecialchars()` převede nebezpečné znaky na entity `&lt;`, `&gt;` a `&amp;`. Zabraňuje tak jak chybám `XHTML`, tak vložení cizího skriptu (`XSS`).",
      blok: 5
    },
    {
      id: "10-10",
      typ: "karta",
      otazka: "Jaký je rozdíl mezi komentářem v PHP (`// poznámka` nebo `/* ... */`) a komentářem v XHTML (`<!-- poznámka -->`)?",
      odpoved: "Komentář v `PHP` zůstává pouze na serveru a ve vygenerované stránce vůbec není, kdežto komentář `<!-- ... -->` server odešle a každý návštěvník jej uvidí přes `Ctrl+U`.",
      vysvetleni: "Citlivé poznámky k serverové logice proto píšeme výhradně uvnitř PHP značek jako `//` nebo `/* ... */`.",
      blok: 1
    },
    {
      id: "10-11",
      typ: "abcd",
      otazka: "Co musíte udělat pro spuštění a otestování stránek `varianta-a.php` a `varianta-b.php` na školním nebo domácím počítači?",
      moznosti: [
        "Otevřít soubor dvojklikem z plochy přes protokol `file:///`",
        "Přejmenovat je na `varianta-a.txt` a otevřít v editoru `MS Word`",
        "Nahrát je do kořenové složky `CSS` stylů",
        "Umístit projekt do složky lokálního serveru (`htdocs` v `XAMPP` nebo `php -S localhost:8000`) a otevřít přes `http://localhost/...`"
      ],
      spravne: 3,
      vysvetleni: "Samotný prohlížeč neumí `PHP` vykonat a při otevření z disku přes `file:///` zobrazí zdrojový kód místo menu. Web proto vždy testujeme přes lokální server na adrese `http://localhost/...`.",
      blok: 6
    },
    {
      id: "10-12",
      typ: "pn",
      otazka: "Pokud upravíte text odkazu v jednom společném souboru `menu.php`, změna se automaticky projeví v `varianta-a.php` i `varianta-b.php` bez úprav obou podstránek.",
      spravne: true,
      vysvetleni: "Přesně v tom spočívá výhoda PHP modularizace podle principu `DRY` (`Don't Repeat Yourself`). Společné části jako menu či patička se udržují na jediném místě.",
      blok: 4
    },
    {
      id: "10-13",
      typ: "abcd",
      otazka: "Jak v `PHP` zkombinujete vkládání modulu `inc/menu.php` tak, aby cesta fungovala spolehlivě bez ohledu na aktuální pracovní adresář?",
      moznosti: [
        "`include __DIR__ . '/inc/menu.php';`",
        "`include 'C:\\web\\inc\\menu.php';`",
        "`include 'http://localhost/inc/menu.php';`",
        "`echo 'inc/menu.php';`"
      ],
      spravne: 0,
      vysvetleni: "Kouzelná konstanta `__DIR__` vrací absolutní adresář aktuálního PHP skriptu na serveru. Spojením se složkou projektu je vložení spolehlivé i při vnořených podsložkách.",
      blok: 2
    },
    {
      id: "10-14",
      typ: "karta",
      otazka: "Jak nejlépe zkontrolujete validitu `XHTML` kódu u dynamické stránky `varianta-a.php`, která obsahuje `<?php include ... ?>`?",
      odpoved: "Stránku nejprve otevřeme přes `http://localhost/...`, v prohlížeči zobrazíme vygenerovaný zdrojový kód (`Ctrl+U`) a teprve ten vložíme do validátoru `W3C`.",
      vysvetleni: "Nahrání surového `.php` souboru přímo z disku do validátoru by selhalo na značkách `<?php`, které validátor nezná.",
      blok: 6
    }
  ]
});

/* ============================ 11. JavaScript a organizace souborů na webu ============================ */
window.PRG_QUIZ.push({
  qid: 11,
  items: [
    {
      id: "11-01",
      typ: "abcd",
      otazka: "Proč je při pojmenovávání webových souborů a obrázků nutné používat malá písmena bez mezer a bez diakritiky?",
      moznosti: [
        "Protože prohlížeč `Chrome` odmítá stahovat soubory delší než 8 znaků.",
        "Protože linuxové webové servery rozlišují velikost písmen (`case-sensitive`) a diakritika s mezerami způsobují v `URL` chyby `404`.",
        "Protože soubory `.php` nesmějí obsahovat pomlčku.",
        "Protože `CSS` neumí načítat soubory bez velkých písmen."
      ],
      spravne: 1,
      vysvetleni: "Zatímco lokální Windows velikost písmen v názvech ignoruje, na produkčních linuxových serverech jsou `obrazek1.jpg` a `Obrazek1.JPG` dva odlišné soubory. Jednotná malá písmena bez diakritiky zaručují přenositelnost.",
      blok: 0
    },
    {
      id: "11-02",
      typ: "abcd",
      otazka: "Proč nesmíte v atributech `href` a `src` nikdy uvést cestu typu `C:\\Users\\Student\\web\\foto.jpg`?",
      moznosti: [
        "Protože zpětné lomítko zakazuje validátor `CSS`.",
        "Protože taková cesta funguje jen v prohlížeči `Mozilla Firefox`.",
        "Protože taková cesta existuje pouze na jediném lokálním disku a na serveru ani na jiném počítači nebude fungovat.",
        "Protože prohlížeč obrázek automaticky převede na černobílý."
      ],
      spravne: 2,
      vysvetleni: "Webový projekt musí používat relativní cesty vůči složce projektu (například `obrazek1.svg` nebo `img/foto.jpg`). Díky tomu poběží stejně na jakémkoli serveru i po zkopírování na flash disk.",
      blok: 1
    },
    {
      id: "11-03",
      typ: "pn",
      otazka: "Relativní cesta s úvodním lomítkem `/varianta-a.php` odkazuje vždy relativně do aktuální podsložky, ve které leží `index.html`.",
      spravne: false,
      vysvetleni: "Úvodní lomítko `/` míří do úplného kořene domény (například `http://localhost/varianta-a.php`), nikoli do podsložky `http://localhost/maturita/`. Bez úvodního lomítka (`varianta-a.php`) funguje odkaz v jakékoli podsložce.",
      blok: 1
    },
    {
      id: "11-04",
      typ: "abcd",
      otazka: "Která trojice obrazových formátů nejlépe odpovídá fotografii, průhlednému ikonovému obrázku a ostrému vektorovému schématu?",
      moznosti: [
        "Fotografie: `.bmp`; ikona: `.jpg`; schéma: `.tiff`",
        "Fotografie: `.svg`; ikona: `.jpg`; schéma: `.gif`",
        "Fotografie: `.png`; ikona: `.bmp`; schéma: `.jpg`",
        "Fotografie: `.jpg` (`WebP`); ikona s průhledností: `.png`; vektorové schéma: `.svg`"
      ],
      spravne: 3,
      vysvetleni: "Ztrátový `JPEG`/`WebP` komprimuje plynulé barevné přechody fotografií s malou velikostí, `PNG` zachová ostrou grafiku s alfa průhledností a `SVG` zůstává ostrý při každém zvětšení.",
      blok: 2
    },
    {
      id: "11-05",
      typ: "abcd",
      otazka: "Proč je kromě vyplnění atributu `alt` vhodné u každého `<img ... />` uvést i `width` a `height` a předem obrázek zmenšit v editoru?",
      moznosti: [
        "Prohlížeč si vyhradí místo bez poskakování rozvržení (`CLS`) a uživatel nestahuje zbytečně mnohamegabajtové originály z fotoaparátu.",
        "Bez `width` a `height` nedovolí `PHP` použít příkaz `include`.",
        "Zmenšením souboru zmizí nutnost používat `DOCTYPE`.",
        "Atribut `alt` slouží pouze pro nastavení barvy pozadí obrázku."
      ],
      spravne: 0,
      vysvetleni: "Zadání rozměrů v XHTML stabilizuje vykreslování stránky ještě před stažením souboru. Zmenšení velké fotografie na reálnou potřebnou šířku pak dramaticky zrychlí načtení webu.",
      blok: 2
    },
    {
      id: "11-06",
      typ: "karta",
      otazka: "Proč musíme vložený `JavaScript` uvnitř dokumentu `XHTML 1.0` obalit komentovanou sekcí `//<![CDATA[` a `//]]>`?",
      odpoved: "Znaky `<` a `&` v podmínkách JavaScriptu (například `if (a < 10 && b > 0)`) by jinak vyvolaly chybu `XML` parseru při validaci `XHTML`; obal `CDATA` je před `XML` parserem skryje a `//` je skryje před JS enginem.",
      vysvetleni: "U externího skriptu načteného přes `<script src=\"...\">` sekce `CDATA` není potřeba.",
      blok: 3
    },
    {
      id: "11-07",
      typ: "abcd",
      otazka: "Jak správně připojíte externí soubor `skript.js` v dokumentu `XHTML 1.0`?",
      moznosti: [
        "`<script type=\"text/javascript\" src=\"skript.js\" />`",
        "`<script type=\"text/javascript\" src=\"skript.js\"></script>`",
        "`<link rel=\"script\" href=\"skript.js\" />`",
        "`<?php include 'skript.js'; ?>`"
      ],
      spravne: 1,
      vysvetleni: "Prvek `<script>` musí mít vždy explicitní uzavírací značku `</script>`, i když nemá žádný vnitřní obsah. Samouzavírací zápis `<script ... />` prohlížeče v režimu `text/html` nesprávně vyhodnotí a poškodí zbytek stránky.",
      blok: 3
    },
    {
      id: "11-08",
      typ: "pn",
      otazka: "Dobře navržený web musí umožnit čtení základního obsahu i přechod mezi `index.html`, `varianta-a.php` a `varianta-b.php` i v případě, že má návštěvník vypnutý `JavaScript`.",
      spravne: true,
      vysvetleni: "Zásada progresivního vylepšení (`Progressive Enhancement`) vyžaduje, aby hlavní navigace i text stály na `XHTML`, `CSS` a `PHP`. `JavaScript` přidává interaktivní komfort, například přepínání detailů či velikosti písma.",
      blok: 4
    },
    {
      id: "11-09",
      typ: "abcd",
      otazka: "Která metoda DOM vybere všechny odkazy `<a>` uvnitř kontejneru `#menu`, aby jim `JavaScript` mohl podle aktuální `URL` přidat třídu `.aktivni`?",
      moznosti: [
        "`document.getElementById('#menu a')`",
        "`window.location.getElements('#menu')`",
        "`document.querySelectorAll('#menu a')`",
        "`document.createElement('#menu a')`"
      ],
      spravne: 2,
      vysvetleni: "Metoda `document.querySelectorAll('#menu a')` vrátí seznam všech odkazů vyhovujících danému CSS selektoru. V cyklu `for` pak snadno porovnáme `href` s aktuální adresou stránky.",
      blok: 4
    },
    {
      id: "11-10",
      typ: "karta",
      otazka: "Co znamená červený stav `404` na záložce `Network` ve vývojářských nástrojích prohlížeče (`F12`) při načtení stránky?",
      odpoved: "Požadovaný soubor (například obrázek nebo `CSS`) nebyl na zadané cestě nalezen – příčinou bývá překlep v názvu, jiná velikost písmen nebo chybná relativní cesta do podsložky.",
      vysvetleni: "V kartě `Network` hned vidíte přesnou `URL`, na níž prohlížeč soubor marně hledal.",
      blok: 5
    },
    {
      id: "11-11",
      typ: "abcd",
      otazka: "Kde v nástrojích vývojáře (`F12`) okamžitě zjistíte překlep v názvu proměnné nebo chybu neexistujícího `id` v JavaScriptu?",
      moznosti: [
        "Na kartě `Application` v sekci `Cookies`",
        "V nastavení tisku `Ctrl+P`",
        "V dialogu `Uložit jako`",
        "Na kartě `Console` (`Konzole`), která zobrazí přesný text výjimky i číslo řádku"
      ],
      spravne: 3,
      vysvetleni: "Karta `Console` vypisuje běhové i syntaktické chyby JavaScriptu včetně souboru a čísla řádku. Před odevzdáním projektu by měla zůstat bez jediné červené chyby.",
      blok: 5
    },
    {
      id: "11-12",
      typ: "pn",
      otazka: "Před odevzdáním maturitního projektu je užitečné zkopírovat celou složku do nového čistého adresáře a otestovat všechny odkazy i obrázky z `index.html` na obě varianty i zpět.",
      spravne: true,
      vysvetleni: "Test v čisté cílové složce okamžitě odhalí zapomenuté absolutní cesty nebo chybějící obrázky. Zároveň ověříte plnou přenositelnost projektu.",
      blok: 6
    },
    {
      id: "11-13",
      typ: "abcd",
      otazka: "Jaký je správný význam atributu `alt` u obsahového obrázku `<img src=\"obrazek1.svg\" alt=\"...\" />`?",
      moznosti: [
        "Poskytuje textový popis obrázku pro čtečky obrazovky a zobrazí se, pokud se obrázek nenačte.",
        "Nastavuje automatické zarovnání obrázku na pravý okraj.",
        "Určuje cestu k náhradnímu obrázku ve vysokém rozlišení.",
        "Připojí k obrázku soubor `PHP`."
      ],
      spravne: 0,
      vysvetleni: "Alternativní text `alt` zajišťuje přístupnost pro nevidomé uživatele, pomáhá vyhledávačům a nahradí obrázek při výpadku spojení. V `XHTML 1.0 Strict` je povinný u každého `<img>`.",
      blok: 2
    },
    {
      id: "11-14",
      typ: "karta",
      otazka: "Proč je při registraci reakce na kliknutí tlačítka lepší použít `addEventListener('click', funkce)` než zápis `onclick=\"...\"` přímo v tagu?",
      odpoved: "Metoda `addEventListener` čistě odděluje chování v JavaScriptu od struktury v XHTML, dovoluje připojit více obsluh k jednomu prvku a zpřehledňuje údržbu kódu.",
      vysvetleni: "Oddělení `XHTML`, `CSS` a `JS` udržuje dokumenty čitelné a snáze testovatelné.",
      blok: 3
    }
  ]
});

/* ============================ 12. Modelové zadání 2 (kompletní řešení XHTML + CSS + JS + PHP) ============================ */
window.PRG_QUIZ.push({
  qid: 12,
  items: [
    {
      id: "12-01",
      typ: "abcd",
      otazka: "Jaké hlavní soubory tvoří kompletní modulární kostru modelového zadání č. 2?",
      moznosti: [
        "Pouze `index.html` a jediný společný styl `style.css`",
        "`index.html`, `menu.php`, `paticka.php`, `varianta-a.php`, `styl-a.css`, `varianta-b.php` a `styl-b.css`",
        "Pouze `varianta-a.html` a `varianta-b.html` s kopírovaným menu",
        "Jediný soubor `web.docx` exportovaný do `HTML`"
      ],
      spravne: 1,
      vysvetleni: "Tato sedmisouborová struktura jasně odděluje rozcestník `index.html`, sdílené PHP moduly (`menu.php`, `paticka.php`) a obě samostatně stylované varianty (`styl-a.css`, `styl-b.css`).",
      blok: 0
    },
    {
      id: "12-02",
      typ: "abcd",
      otazka: "Které dva kroky je nejlepší provést hned v první fázi 240minutové zkoušky před samotným stylováním?",
      moznosti: [
        "Nejprve napsat složité animace v `JavaScriptu` a zapomenout na `DOCTYPE`.",
        "Nakopírovat texty desetkrát do různých záložních složek.",
        "Připravit čistou složku v `UTF-8 bez BOM`, ověřit běh PHP na `localhost` a stanovit jednotné bloky `#stranka`, `#hlavicka`, `#menu`, `#obsah`, `#paticka`.",
        "Vytvořit samostatnou databázi pro každý odstavec textu."
      ],
      spravne: 2,
      vysvetleni: "Včasná kontrola PHP serveru a jednotná sémantická kostra předcházejí zbytečným chybám a zmatkům na konci zkoušky. Na ověřenou kostru se pak styluje rychle a bez přepisování obsahu.",
      blok: 1
    },
    {
      id: "12-03",
      typ: "pn",
      otazka: "V modelovém zadání č. 2 smí **Varianta B** obsahovat zcela jiné články a obrázky než **Varianta A**, aby se obě verze více odlišovaly.",
      spravne: false,
      vysvetleni: "Zadání výslovně přikazuje, že obě varianty mají **stejný obsah**, ale **výrazně se liší designem**. Změna se tedy týká výhradně `CSS` rozvržení, barev, písma a umístění menu.",
      blok: 3
    },
    {
      id: "12-04",
      typ: "abcd",
      otazka: "Co musí obsahovat úvodní rozcestník `index.html`, aby splnil všechny požadavky zadání?",
      moznosti: [
        "Tabulku s hesly uživatelů a formulář bez `DOCTYPE`",
        "Pouze jediný odkaz na `varianta-a.php` bez obrázků",
        "Příkazy `<?php include 'menu.php'; ?>` bez spuštěného PHP serveru",
        "Vzhled věrně odpovídající přiložené předloze, platný `XHTML` kód a zřetelné odkazy na `varianta-a.php` i `varianta-b.php`"
      ],
      spravne: 3,
      vysvetleni: "Úvodní stránka představuje projekt podle předlohy a propojuje návštěvníka s oběma variantami. Vzorové řešení navíc doplňuje náhledové obrázky a interaktivní JS kontrolu šířky okna.",
      blok: 2
    },
    {
      id: "12-05",
      typ: "abcd",
      otazka: "Které dva údaje musí být podle zadání zřetelně uvedeny na všech podstránkách v opakující se části vložené přes PHP?",
      moznosti: [
        "Symbol copyrightu (`&copy;`), rok a celé jméno i příjmení autora (například `&copy; <?php echo date('Y'); ?> Jan Novák`)",
        "Pouze přezdívka autora bez symbolu copyrightu",
        "Číslo občanského průkazu a adresa trvalého bydliště",
        "Seznam všech nainstalovaných programů na počítači"
      ],
      spravne: 0,
      vysvetleni: "Zadání výslovně vyžaduje copyright a jméno i příjmení autora na všech podstránkách. Vložením `paticka.php` přes `<?php include 'paticka.php'; ?>` tento požadavek splníme jedním souborem.",
      blok: 3
    },
    {
      id: "12-06",
      typ: "karta",
      otazka: "Jaké vlastnosti má `styl-a.css` v porovnání se `styl-b.css` nad identickým XHTML obsahem podstránek?",
      odpoved: "`styl-a.css` nastavuje pevnou centrovanou šířku (`width: 960px; margin: 0 auto;`), vodorovné horní menu a světlý bezpatkový design, zatímco `styl-b.css` nastavuje pružnou šířku `100 %`, svislé boční menu vlevo a kontrastní tmavý patkový design.",
      vysvetleni: "Porovnání obou stylů nad stejným kódem názorně prokazuje sílu oddělení obsahu od grafické prezentace.",
      blok: 5
    },
    {
      id: "12-07",
      typ: "abcd",
      otazka: "Které JS vylepšení je v modelovém řešení bezpečně vloženo pomocí sekce `//<![CDATA[ ... //]]>` na podstránkách variant?",
      moznosti: [
        "Skript mažící deklaraci `<!DOCTYPE>` po načtení",
        "Přepínač velikosti písma (`A-`/`A+`) a rozbalovací technická poznámka v `#obsah`",
        "Přímý zápis do databáze serveru bez `PHP`",
        "Nekonečná smyčka `alert()` při otevření stránky"
      ],
      spravne: 1,
      vysvetleni: "Ovládání velikosti textu a přepínání technické poznámky přináší reálný užitek čtenářům bez narušení čitelnosti při vypnutém JS. Díky `CDATA` navíc kód projde kontrolou `XHTML`.",
      blok: 6
    },
    {
      id: "12-08",
      typ: "pn",
      otazka: "V modelovém řešení má `varianta-a.php` i `varianta-b.php` totožné bloky `#hlavicka`, `<?php include 'menu.php'; ?>`, `#obsah` a `<?php include 'paticka.php'; ?>`, liší se pouze titulek a připojený CSS styl.",
      spravne: true,
      vysvetleni: "Shodná kostra `DOM` zaručuje, že obě varianty nesou do písmene stejný obsah i stejnou navigaci. Rozdílný vzhled obstarává výhradně `styl-a.css` oproti `styl-b.css`.",
      blok: 4
    },
    {
      id: "12-09",
      typ: "abcd",
      otazka: "Jakou chybu odhalí kontrola vygenerovaného zdrojového kódu `varianta-a.php` (`Ctrl+U`), pokud jste omylem vložili `<!DOCTYPE>` i do `menu.php`?",
      moznosti: [
        "Obrázky zmizí z patičky.",
        "`styl-a.css` změní písmo na `Georgia`.",
        "Uprostřed stránky uvnitř `<body>` se objeví druhá hlavička `<!DOCTYPE>` a duplicitní `<html>`, což validátor `W3C` odmítne.",
        "PHP se automaticky vypne na celém serveru."
      ],
      spravne: 2,
      vysvetleni: "Příkaz `include` vloží celý obsah `menu.php` doslovně na místo volání. Vložený modul proto musí obsahovat pouze čistý výsek `<div id=\"menu\">...</div>`.",
      blok: 3
    },
    {
      id: "12-10",
      typ: "karta",
      otazka: "Kterou klíčovou věc zkontrolujete jako úplně poslední před odevzdáním projektu po skončení čtyřhodinové práce?",
      odpoved: "Zda projekt běží přes `http://localhost/...` bez chyb `404` či chyb v konzoli JS, všechny soubory jsou pojmenovány malými písmeny bez mezer, validátor `W3C` hlásí `Passed` a patička nese naše jméno a příjmení.",
      vysvetleni: "Závěrečný pětibodový audit odhalí drobné opomenutí dříve, než projekt zhodnotí zkušební komise.",
      blok: 7
    },
    {
      id: "12-11",
      typ: "abcd",
      otazka: "Co byste předvedli zkušební komisi, když vás požádá o důkaz, že menu je skutečně sdílené přes `PHP`?",
      moznosti: [
        "Otevřete `styl-a.css` a ukážete barvu odkazu.",
        "Odpojíte počítač od sítě.",
        "Smažete `index.html`.",
        "Ukážete `<?php include 'menu.php'; ?>` v kódu obou variant a přidáte novou položku do `menu.php`, která se ihned objeví na `varianta-a.php` i `varianta-b.php`."
      ],
      spravne: 3,
      vysvetleni: "Okamžitá propagace jediné úpravy z `menu.php` do obou odlišných variant je nejjasnějším důkazem funkční PHP modularizace. Komise tím vidí praktický přínos i čistou realizaci.",
      blok: 7
    },
    {
      id: "12-12",
      typ: "pn",
      otazka: "Ve `styl-b.css` je použití pevné šířky `width: 220px;` na samotném bočním panelu `#menu` přípustné, pokud hlavní celek `#stranka` má `width: 100%;` a pravý obsah `#obsah` má `flex: 1; min-width: 0;`.",
      spravne: true,
      vysvetleni: "Celkový layout zůstává plně fluidní dle šířky okna, protože obsahový sloupec plynule vyplňuje veškerý zbývající prostor. Na úzkých displejích pod `640 px` se navíc menu složí na `100 %` nad obsah.",
      blok: 5
    },
    {
      id: "12-13",
      typ: "abcd",
      otazka: "Které nastavení v `styl-a.css` zaručí, že dvousloupcová galerie obrázků uvnitř `960 px` nezpůsobí přetečení a obrázky si zachovají správný poměr stran?",
      moznosti: [
        "`.obrazky-rada { display: flex; gap: 20px; }` a `.obrazek-box img { display: block; max-width: 100%; height: auto; }`",
        "`.obrazek-box img { width: 1000px; height: 100px; }`",
        "`.obrazky-rada { position: absolute; }`",
        "`.obrazek-box img { float: none; width: 200%; }`"
      ],
      spravne: 0,
      vysvetleni: "Flexbox rozdělí šířku kontejneru přesně mezi oba boxy a `max-width: 100%; height: auto;` udrží přirozený poměr stran bez deformace obrázku.",
      blok: 4
    },
    {
      id: "12-14",
      typ: "karta",
      otazka: "Jaké dvě výhody přináší interaktivní JS kontrola šířky okna (`window.innerWidth`) přímo na úvodní stránce `index.html`?",
      odpoved: "Dynamicky vypíše uživateli rozměr okna a barevně zvýrazní doporučenou variantu (pevnou `960 px` na širokém displeji nebo fluidní `Variantu B` v užším okně), přičemž oba odkazy zůstávají vždy dostupné.",
      vysvetleni: "Demonstruje tak smysluplné propojení `JavaScriptu` a `DOM` přímo v kontextu rozcestníku.",
      blok: 6
    }
  ]
});
