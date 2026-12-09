window.AS_QUIZ = window.AS_QUIZ || [];

/* ============================ 14. MS Access – nastavení, prostředí, ERD, tabulky, relace ============================ */
window.AS_QUIZ.push({
  qid: 14,
  items: [
    {
      id: "14-01",
      typ: "abcd",
      otazka: "Jaké je maximální omezení velikosti databázového souboru `.accdb` v MS Accessu a v čem spočívá jeho hlavní výhoda oproti MS Excelu?",
      moznosti: [
        "Limit je `100 MB`; hlavní výhodou jsou kontingenční grafy a více než `1 048 576` sloupců.",
        "Limit je `2 GB`; hlavní výhodou je relační rozdělení do tabulek bez duplicit a vynucená integrita dat.",
        "Limit neexistuje; hlavní výhodou je nativní běh na Windows, macOS i Linuxu.",
        "Limit je `4 GiB` jako u `FAT32`; hlavní výhodou je možnost editace jediného souboru tisícovkou uživatelů současně."
      ],
      spravne: 1,
      vysvetleni: "Celý soubor `.accdb` smí mít nejvýše `2 GB` a Access vyniká normalizovanými tabulkami s referenční integritou, zatímco Excel slouží spíše pro výpočty v plochých tabulkách.",
      blok: 0
    },
    {
      id: "14-02",
      typ: "abcd",
      otazka: "Které přiřazení správně popisuje přípony souborů `.accdb`, `.accde` a `.laccdb` v MS Accessu?",
      moznosti: [
        "`.accdb` je standardní databáze, `.accde` je kompilovaná zamčená verze bez úprav návrhu a `VBA` a `.laccdb` je dočasný zamykací soubor.",
        "`.accdb` je starý formát Accessu 97, `.accde` je záloha tabulek do Excelu a `.laccdb` je šablona sestavy.",
        "`.accdb` je dočasný zamykací soubor, `.accde` je šablona databáze a `.laccdb` je běhový soubor Access Runtime.",
        "`.accdb` ukládá pouze dotazy, `.accde` ukládá pouze formuláře a `.laccdb` uchovává makra."
      ],
      spravne: 0,
      vysvetleni: "Standardní databáze od Accessu 2007+ má příponu `.accdb`, zkompilovaná distribuční verze `.accde` chrání `VBA` a návrh před změnami a `.laccdb` řídí souběžné přístupy.",
      blok: 1
    },
    {
      id: "14-03",
      typ: "pn",
      otazka: "Pokud upravíte text v záznamu tabulky MS Accessu a před zavřením nestisknete `Ctrl+S`, zapsané změny v řádku se ztratí.",
      spravne: false,
      vysvetleni: "Access ukládá data jednotlivého záznamu automaticky v okamžiku opuštění řádku (zmizí ikona tužky). Klávesová zkratka `Ctrl+S` ukládá pouze změny návrhu objektů.",
      blok: 1
    },
    {
      id: "14-04",
      typ: "abcd",
      otazka: "Co v entitně-relačním diagramu (`diagram ERD`) představují obdélníky, jejich vlastnosti a podtržený identifikátor?",
      moznosti: [
        "Obdélníky představují formuláře, vlastnosti jsou tlačítka a podtržený identifikátor je makro.",
        "Obdélníky jsou SQL dotazy, vlastnosti představují sestavy a podtržený identifikátor značí cizí klíč.",
        "Obdélníky představují entity (budoucí tabulky), vlastnosti jsou atributy (sloupce) a podtržený identifikátor značí primární klíč (`PK`).",
        "Obdélníky představují externí soubory `.xlsx`, vlastnosti jsou ověřovací pravidla a podtržení znamená volitelné pole."
      ],
      spravne: 2,
      vysvetleni: "Každá entita z `diagramu ERD` se při návrhu databáze převádí na samostatnou tabulku a její atributy na sloupce s jednoznačným primárním klíčem.",
      blok: 2
    },
    {
      id: "14-05",
      typ: "abcd",
      otazka: "Tabulka `Zakaznici` má primární klíč `ID_Zakaznika` a obsahuje zároveň sloupce `PSC` a `Mesto`, přičemž `Mesto` závisí na `PSC`. Kterou normální formu taková tabulka porušuje?",
      moznosti: [
        "Žádnou, tabulka již splňuje třetí normální formu (`3. NF`).",
        "Pouze `1. NF`, protože `PSC` obsahuje více číslic.",
        "Pouze `2. NF`, protože jde o částečnou závislost na jednoduchém klíči.",
        "`3. NF`, protože mezi neklíčovými atributy `PSC` a `Mesto` existuje tranzitivní závislost."
      ],
      spravne: 3,
      vysvetleni: "V `3. NF` nesmí žádný neklíčový atribut záviset na jiném neklíčovém atributu. Vyčleněním číselníku obcí (`PSC` jako `PK` a `Mesto`) tranzitivní závislost odstraníme.",
      blok: 3
    },
    {
      id: "14-06",
      typ: "karta",
      otazka: "Kdy je v databázi naopak záměrně nutná mírná denormalizace (uložení zdánlivě duplicitního údaje)?",
      odpoved: "Například uložení aktuální `JednotkoveCeny` přímo do tabulky `PolozkyObjednavky`, aby pozdější zdražení v katalogu produktů zpětně nezměnilo částku na starých fakturách.",
      vysvetleni: "Historické doklady musí zachovat stav platný v době jejich vzniku, nikoli pouze dynamický odkaz na dnešní ceník.",
      blok: 3
    },
    {
      id: "14-07",
      typ: "abcd",
      otazka: "Které datové typy v `Návrhovém zobrazení tabulky` MS Accessu zvolíte správně pro české `PSČ` a pro prodejní cenu zboží?",
      moznosti: [
        "`Číslo – Dlouhé celé číslo` pro `PSČ` a `Číslo – Dvojitá přesnost` pro cenu.",
        "`Krátký text` pro `PSČ` a `Měna` pro cenu.",
        "`Dlouhý text` pro `PSČ` a `Automatické číslo` pro cenu.",
        "`Velké číslo` pro `PSČ` a `Vypočítané` pro cenu."
      ],
      spravne: 1,
      vysvetleni: "`Krátký text` uchová u `PSČ` případnou úvodní nulu a mezery, zatímco `Měna` ukládá částky s pevnou přesností na 4 desetinná místa bez zaokrouhlovacích chyb.",
      blok: 4
    },
    {
      id: "14-08",
      typ: "abcd",
      otazka: "Má-li nadřízená tabulka primární klíč typu `Automatické číslo`, jaký přesný datový typ a velikost musí mít odpovídající cizí klíč v podřízené tabulce?",
      moznosti: [
        "Také `Automatické číslo`, aby se hodnoty generovaly stejně.",
        "`Krátký text` o velikosti `10` znaků.",
        "`Číslo` o velikosti `Dlouhé celé číslo` (`Long Integer`).",
        "`Číslo` o velikosti `Bajt` nebo `Desítkové`."
      ],
      spravne: 2,
      vysvetleni: "`Automatické číslo` je interně 32bitové `Dlouhé celé číslo`. Pro vytvoření relace se shodným datovým typem musí mít cizí klíč nastaveno `Číslo – Dlouhé celé číslo`.",
      blok: 4
    },
    {
      id: "14-09",
      typ: "pn",
      otazka: "Vlastnost pole `Formát` mění pouze způsob vizuálního zobrazení dat, zatímco `Ověřovací pravidlo` aktivně hlídá přípustné hodnoty před uložením záznamu.",
      spravne: true,
      vysvetleni: "`Formát` například přidá měnovou značku nebo upraví tvar datumu na obrazovce. `Ověřovací pravidlo` (např. `>= 0`) zápis nepovolené hodnoty zablokuje a zobrazí `Ověřovací text`.",
      blok: 5
    },
    {
      id: "14-10",
      typ: "karta",
      otazka: "Co ve `Vstupní masce` pole tabulky znamenají zástupné znaky `0`, `9` a `L`?",
      odpoved: "`0` vyžaduje povinnou číslici, `9` dovoluje nepovinnou číslici nebo mezeru a `L` vyžaduje povinné písmeno (A–Z).",
      vysvetleni: "Například česká maska PSČ `000\\ 00;0;_` vynutí přesně pět číslic oddělených mezerou.",
      blok: 5
    },
    {
      id: "14-11",
      typ: "abcd",
      otazka: "Co přesně vynucuje zaškrtnutá volba `Zajistit referenční integritu` v dialogu úpravy relace?",
      moznosti: [
        "Brání vzniku sirotků: nelze vložit cizí klíč bez existujícího rodiče ani smazat nadřízený záznam, na který odkazují podřízené řádky.",
        "Automaticky převede všechny relace `M:N` na relace `1:1`.",
        "Zašifruje primární klíče v souboru `.laccdb` a zamkne `VBA` kód.",
        "Při každém otevření tabulky spustí nástroj `Komprimovat a opravit databázi`."
      ],
      spravne: 0,
      vysvetleni: "Referenční integrita udržuje logickou konzistenci mezi propojenými tabulkami a nedovolí neplatné odkazy cizích klíčů.",
      blok: 6
    },
    {
      id: "14-12",
      typ: "pn",
      otazka: "Zapnutí volby `Kaskádově odstranit související záznamy` u relace `Zakaznici (1) → (N) Objednavky` je vždy bezpečné a doporučované pro ochranu účetní historie.",
      spravne: false,
      vysvetleni: "Při zapnutém kaskádovém odstranění by smazání zákazníka automaticky a nenávratně smazalo i všechny jeho faktury a objednávky. Tato volba se hodí spíše u `Objednavka → PolozkyObjednavky`.",
      blok: 6
    },
    {
      id: "14-13",
      typ: "abcd",
      otazka: "Proč je po smazání tisíců zkušebních záznamů z databáze `.accdb` nutné spustit `Komprimovat a opravit databázi`?",
      moznosti: [
        "Aby se zkompilovaly formuláře do formátu `.accde`.",
        "Aby se smazané záznamy obnovily z koše Windows.",
        "Aby se přepnulo zobrazení na `Překrývající se okna`.",
        "Protože Access prostor po smazaných řádcích sám neuvolní; komprimace soubor defragmentuje, zmenší a opraví indexy."
      ],
      spravne: 3,
      vysvetleni: "Při běžném mazání zůstávají prázdné stránky v souboru `.accdb` alokované, čímž se databáze zbytečně přibližuje limitu `2 GB`.",
      blok: 1
    },
    {
      id: "14-14",
      typ: "karta",
      otazka: "Které čtyři hlavní typy objektů tvoří základ databázové aplikace v `Navigačním podokně` (`F11`) MS Accessu a k čemu slouží?",
      odpoved: "`Tabulky` (uložení dat), `Dotazy` (výběr, filtrování, výpočty a změny dat), `Formuláře` (uživatelské rozhraní pro zápis a úpravy) a `Sestavy` (tiskové a `PDF` výstupy).",
      vysvetleni: "Doplnit je mohou `Makra` a programové moduly `VBA` pro pokročilou automatizaci.",
      blok: 7
    }
  ]
});

/* ============================ 15. MS Access – filtrace, řazení, dotazy ============================ */
window.AS_QUIZ.push({
  qid: 15,
  items: [
    {
      id: "15-01",
      typ: "abcd",
      otazka: "Co se stane po uložení a spuštění běžného `Výběrového dotazu` z hlediska uložení dat v databázi?",
      moznosti: [
        "Dotaz vytvoří na disku statickou kopii tabulky, která se při změně zdrojových tabulek už nemění.",
        "Dotaz převede databázi do režimu pouze pro čtení.",
        "Dotaz vrací dynamickou sadu (`Dynaset`) vyhodnocenou v okamžiku spuštění nad aktuálními daty z tabulek.",
        "Dotaz vymaže z původních tabulek nefiltrované záznamy."
      ],
      spravne: 2,
      vysvetleni: "Výběrový dotaz neukládá vlastní data, ale pouze svou definici. Při každém otevření zobrazí aktuální stav dat a jednoduché pohledy umožňují i přímou editaci.",
      blok: 0
    },
    {
      id: "15-02",
      typ: "abcd",
      otazka: "Jak v nástroji `Filtr podle formuláře` v datovém listu zapíšete alternativní podmínku odpovídající logickému `OR` (např. `Praha` nebo `VIP z Brna`)?",
      moznosti: [
        "Oba výrazy se napíšou do téhož políčka vedle sebe se středníkem.",
        "První sada podmínek se zadá na kartě `Hledat` a alternativní sada na spodní záložku `Nebo`.",
        "Filtr podle formuláře umí pouze logiku `AND`, pro `OR` je nutné napsat makro `VBA`.",
        "Do řádku hlavičky sloupce se klikne pravým tlačítkem a zvolí `Křížový filtr`."
      ],
      spravne: 1,
      vysvetleni: "Podmínky zadané na jedné kartě platí současně (`AND`). Přidáním podmínek na spodní záložky `Nebo` vytváříte logické alternativy (`OR`), které aktivujete tlačítkem `Přepnout filtr`.",
      blok: 1
    },
    {
      id: "15-03",
      typ: "pn",
      otazka: "Zrušení zaškrtnutí v řádku `Zobrazit` mřížky `QBE` dovolí podle daného sloupce v dotazu filtrovat nebo řadit, aniž by se tento sloupec zobrazil ve výsledné tabulce.",
      spravne: true,
      vysvetleni: "Skrytá pole v `QBE` se běžně používají u pomocných kritérií (např. filtrování podle roku nebo klauzule `Kde` v souhrnném dotazu) či řazení podle skrytého kódu.",
      blok: 2
    },
    {
      id: "15-04",
      typ: "abcd",
      otazka: "Co zobrazí dotaz spojující `Zakaznici` a `Objednavky` přes `Levé vnější spojení` (`LEFT JOIN`, volba 2 ve vlastnostech spojení)?",
      moznosti: [
        "Všechny zákazníky z tabulky `Zakaznici` včetně těch, kteří dosud nevytvořili žádnou objednávku.",
        "Pouze zákazníky, kteří mají alespoň jednu objednávku.",
        "Pouze neexistující objednávky bez přiřazeného zákazníka.",
        "Kartézský součin každého zákazníka s každou objednávkou."
      ],
      spravne: 0,
      vysvetleni: "`LEFT JOIN` zachová všechny záznamy z levé (nadřízené) tabulky a doplní k nim shodné záznamy z pravé tabulky; u zákazníků bez nákupu zůstanou pole objednávky `Null`.",
      blok: 2
    },
    {
      id: "15-05",
      typ: "abcd",
      otazka: "Které zástupné znaky vyhledají v klasické `QBE` mřížce MS Accessu text začínající na `Jan` a pětiznakový kód začínající číslicí `2` a dvěma libovolnými písmeny/znaky?",
      moznosti: [
        "`Like \"Jan%\"` a `Like \"2__\"`",
        "`Like \"Jan?\"` a `Like \"2**\"`",
        "`Like \"Jan#\"` a `Like \"2%%\"`",
        "`Like \"Jan*\"` a `Like \"2??\"` (resp. pro číslice `#`)"
      ],
      spravne: 3,
      vysvetleni: "Výchozí režim Accessu (`ANSI-89`) používá `*` pro libovolný počet znaků, `?` pro jeden libovolný znak a `#` pro jednu číslici. Znaky `%` a `_` patří do standardu `ANSI SQL-92`.",
      blok: 3
    },
    {
      id: "15-06",
      typ: "karta",
      otazka: "Jaký je rozdíl při zápisu podmínek v mřížce `QBE` na stejný řádek `Kritéria` oproti zápisu do řádků `Kritéria` a `Nebo`?",
      odpoved: "Podmínky na stejném řádku se spojují logickým `AND` (musí platit současně); podmínky v různých řádcích (`Kritéria` a `Nebo`) se spojují logickým `OR` (stačí alespoň jedna).",
      vysvetleni: "Pozor u kombinace: podmínka s `AND` platná pro obě větve se musí zapsat do řádku `Kritéria` i do řádku `Nebo`.",
      blok: 3
    },
    {
      id: "15-07",
      typ: "abcd",
      otazka: "Jak se v souhrnném dotazu (`Σ`) liší volba `Kde` (`WHERE`) od kritéria zapsaného ke sloupci s funkcí `Součet` (`HAVING`)?",
      moznosti: [
        "`Kde` filtruje až výsledné skupiny, zatímco `HAVING` filtruje vstupní řádky před výpočtem.",
        "`Kde` (`WHERE`) vyřadí vstupní řádky ještě před seskupením a nelze ho zobrazit; `HAVING` filtruje až agregované hodnoty skupin.",
        "Obě možnosti fungují totožně, liší se pouze názvem v českém a anglickém rozhraní.",
        "`Kde` smí být použito jen v křížovém dotazu, nikoli v souhrnném."
      ],
      spravne: 1,
      vysvetleni: "V souhrnném dotazu nejprve `WHERE` omezí jednotlivé řádky (např. jen rok `2026`), poté `GROUP BY` vytvoří skupiny a `HAVING` zkontroluje podmínku nad součtem skupiny (např. `> 100000`).",
      blok: 4
    },
    {
      id: "15-08",
      typ: "pn",
      otazka: "Agregační funkce `Count(*)` ignoruje řádky obsahující prázdnou hodnotu `Null` úplně stejně jako funkce `Count([NazevPole])`.",
      spravne: false,
      vysvetleni: "`Count(*)` spočítá všechny řádky ve skupině včetně těch s hodnotami `Null`, kdežto `Count([NazevPole])` započítá jen záznamy, kde uvedené pole není `Null`.",
      blok: 4
    },
    {
      id: "15-09",
      typ: "abcd",
      otazka: "Který akční dotaz v MS Accessu odpovídá SQL příkazu `SELECT ... INTO NovaTabulka FROM Zdroj`?",
      moznosti: [
        "Přidávací dotaz (`Append Query`)",
        "Aktualizační dotaz (`Update Query`)",
        "Vytvářecí dotaz (`Make-Table Query`)",
        "Křížový dotaz (`Crosstab Query`)"
      ],
      spravne: 2,
      vysvetleni: "`Vytvářecí dotaz` vytvoří z výsledků dotazu zcela novou samostatnou tabulku (`SELECT ... INTO`). Přidávací dotaz používá `INSERT INTO` do již existující tabulky.",
      blok: 5
    },
    {
      id: "15-10",
      typ: "pn",
      otazka: "Změny provedené spuštěním `Aktualizačního` nebo `Odstraňovacího` dotazu nelze vzít zpět příkazem `Ctrl+Z`, proto je nutné dotčené řádky předem zkontrolovat v `Datovém listu`.",
      spravne: true,
      vysvetleni: "Akční dotazy mění fyzická data v tabulkách nevratně. Před kliknutím na červený vykřičník `Spustit` vždy nejprve ověříme rozsah změn přepnutím do `Datového listu` a uděláme zálohu.",
      blok: 5
    },
    {
      id: "15-11",
      typ: "abcd",
      otazka: "Jaké tři role sloupců musíte určit v návrhu `Křížového dotazu` (SQL konstrukce `TRANSFORM ... PIVOT`)?",
      moznosti: [
        "`Záhlaví řádků` (1+), `Záhlaví sloupců` (přesně 1) a `Hodnota` (přesně 1 s agregační funkcí)",
        "`Primární klíč`, `Cizí klíč` a `Podrobnosti`",
        "`Aktualizovat na`, `Přidat k` a `Kritérium`",
        "`Záhlaví sestavy`, `Záhlaví stránky` a `Zápatí skupiny`"
      ],
      spravne: 0,
      vysvetleni: "Křížový dotaz převádí data do 2D matice: vyžaduje alespoň jedno `Záhlaví řádků`, právě jedno `Záhlaví sloupců` (klauzule `PIVOT`) a právě jednu `Hodnotu` (`TRANSFORM Sum/Count/...`).",
      blok: 6
    },
    {
      id: "15-12",
      typ: "karta",
      otazka: "Jak zapíšete výzvu v `Parametrickém dotazu` a jaké zásadní pravidlo nesmí porušit text v hranatých závorkách?",
      odpoved: "Text výzvy se píše do hranatých závorek v řádku `Kritéria`, např. `[Zadejte město:]` nebo `Between [Od:] And [Do:]`; text v závorkách se nesmí shodovat s názvem žádného pole v tabulce.",
      vysvetleni: "Při shodě s názvem sloupce by Access porovnával sloupec s jeho vlastní hodnotou místo zobrazení dialogu pro zadání parametru.",
      blok: 6
    },
    {
      id: "15-13",
      typ: "abcd",
      otazka: "Který typ dotazu nelze zobrazit ani upravit v grafické mřížce `QBE`, a proto se zapisuje výhradně v `Zobrazení SQL`?",
      moznosti: [
        "`Výběrový dotaz` s `LEFT JOIN`",
        "`Parametrický dotaz`",
        "`Křížový dotaz`",
        "`Sjednocovací dotaz` (`UNION` / `UNION ALL`)"
      ],
      spravne: 3,
      vysvetleni: "Sjednocovací dotaz (`UNION`) skládá výsledky dvou a více dotazů pod sebe a podporuje jej pouze textové `Zobrazení SQL` (podobně jako dotaz `Pass-Through`).",
      blok: 6
    },
    {
      id: "15-14",
      typ: "karta",
      otazka: "Jakými znaky se v `QBE` mřížce Accessu oddělují textové řetězce a jakými konstanty typu datum?",
      odpoved: "Textové řetězce se obklopují uvozovkami (např. `\"Praha\"`) a datumy mřížkami (např. `#31.12.2026#`, v čistém `SQL` pak `#2026-12-31#` nebo `#12/31/2026#`).",
      vysvetleni: "Číselné hodnoty se v kritériích zapisují bez jakýchkoli oddělovačů (např. `>= 500`).",
      blok: 3
    }
  ]
});

/* ============================ 16. MS Access – formuláře ============================ */
window.AS_QUIZ.push({
  qid: 16,
  items: [
    {
      id: "16-01",
      typ: "abcd",
      otazka: "Proč se v MS Accessu doporučuje nastavit jako `Zdroj záznamů` (`Record Source`) formuláře vhodný výběrový dotaz místo samotné tabulky?",
      moznosti: [
        "Umožňuje předem záznamy seřadit, filtrovat, spojit údaje z více tabulek a doplnit vypočítaná pole.",
        "Protože formulář napojený přímo na tabulku nedovoluje vkládat nové záznamy.",
        "Protože formulář napojený na dotaz neukazuje cizí klíče ani při vložení `Pole se seznamem`.",
        "Aby bylo možné formulář vytisknout jako `PDF` štítky."
      ],
      spravne: 0,
      vysvetleni: "Vazba na výběrový dotaz zajistí čisté výchozí řazení (např. abecedně podle příjmení), filtrování aktuálních záznamů i zobrazení souvisejících údajů.",
      blok: 0
    },
    {
      id: "16-02",
      typ: "abcd",
      otazka: "Který typ formuláře z karty `Vytvoření → Formuláře` zobrazuje současně detail jednoho záznamu nahoře a synchronizovaný datový list dole?",
      moznosti: [
        "`Více položek` (Multiple Items)",
        "`Navigační formulář`",
        "`Rozdělený formulář` (Split Form)",
        "`Modální dialog`"
      ],
      spravne: 2,
      vysvetleni: "`Rozdělený formulář` kombinuje výhody podrobného formulářového zobrazení pro editaci jednoho záznamu a přehledné tabulky dole pro rychlé přepínání a filtrování.",
      blok: 1
    },
    {
      id: "16-03",
      typ: "pn",
      otazka: "Oddíly `Záhlaví stránky` a `Zápatí stránky` jsou trvale zobrazeny nahoře a dole při běžném používání formuláře ve `Formulářovém zobrazení`.",
      spravne: false,
      vysvetleni: "Ve `Formulářovém zobrazení` na obrazovce jsou trvale vidět `Záhlaví formuláře` a `Zápatí formuláře`. Oddíly stránky se zobrazují pouze při tisku formuláře.",
      blok: 2
    },
    {
      id: "16-04",
      typ: "abcd",
      otazka: "Jaký je hlavní rozdíl mezi `Zobrazením rozložení` (`Layout View`) a `Návrhovým zobrazením` (`Design View`) formuláře?",
      moznosti: [
        "V `Zobrazení rozložení` nelze měnit šířky polí ani barvy motivu.",
        "`Zobrazení rozložení` ukazuje živá data při snadném zarovnávání prvků; `Návrhové zobrazení` data skrývá a nabízí plnou kontrolu nad oddíly, souřadnicemi a událostmi.",
        "`Návrhové zobrazení` dovoluje zapisovat nové záznamy do tabulky, kdežto `Zobrazení rozložení` je pouze pro čtení.",
        "`Návrhové zobrazení` vznikne pouze přes `Průvodce formulářem`, nelze jej otevřít ručně."
      ],
      spravne: 1,
      vysvetleni: "V `Zobrazení rozložení` vidíte reálný obsah dat (např. délku jmen) přímo při úpravě šířek, zatímco v `Návrhovém zobrazení` řešíte přesnou pozici, oddíly, vzorce a `VBA` události.",
      blok: 2
    },
    {
      id: "16-05",
      typ: "abcd",
      otazka: "Jak nastavíte vlastnosti `Pole se seznamem` (`Combo Box`) s dotazem `SELECT ID, Nazev FROM Kategorie`, aby uživatel viděl pouze `Nazev`, ale uložilo se `ID`?",
      moznosti: [
        "`Počet sloupců: 1`, `Šířky sloupců: 4cm`, `Vázaný sloupec: 2`",
        "`Počet sloupců: 2`, `Šířky sloupců: 4cm;0cm`, `Vázaný sloupec: 2`",
        "`Počet sloupců: 2`, `Šířky sloupců: 0cm;4cm`, `Vázaný sloupec: 2`",
        "`Počet sloupců: 2`, `Šířky sloupců: 0cm;4cm`, `Vázaný sloupec: 1`"
      ],
      spravne: 3,
      vysvetleni: "Nastavením `Šířky sloupců: 0cm;4cm` se první sloupec (`ID`) vizuálně skryje a druhý (`Nazev`) zobrazí; `Vázaný sloupec: 1` pak zajistí uložení prvního sloupce (`ID`) do cizího klíče.",
      blok: 3
    },
    {
      id: "16-06",
      typ: "karta",
      otazka: "Jaký je rozdíl mezi `vázaným`, `nevázaným` a `vypočítaným` ovládacím prvkem ve formuláři?",
      odpoved: "`Vázaný` prvek je napojen na pole tabulky/dotazu a data ukládá; `nevázaný` nemá zdroj dat (popisek, čára, tlačítko); `vypočítaný` zobrazuje výraz začínající `=` (např. `=[Cena]*[Mnozstvi]`) a nelze jej editovat.",
      vysvetleni: "Typ vazby určuje vlastnost `Zdroj ovládacího prvku` na kartě `Data` v Seznamu vlastností.",
      blok: 3
    },
    {
      id: "16-07",
      typ: "abcd",
      otazka: "Které dvě vlastnosti ovládacího prvku `Podformulář/podsestava` zajišťují automatické filtrování a předávání cizího klíče u relace `1:N`?",
      moznosti: [
        "`Propojit hlavní pole` (`Link Master Fields`) a `Propojit podřízená pole` (`Link Child Fields`)",
        "`Zdroj záznamů` a `Výchozí hodnota`",
        "`Pořadí prvků` a `Zarážka tabulátoru`",
        "`Vázaný sloupec` a `Počet sloupců`"
      ],
      spravne: 0,
      vysvetleni: "Propojením `PK` hlavního formuláře (`Link Master Fields`) na `FK` podformuláře (`Link Child Fields`) se podformulář vždy přefiltruje a novým řádkům automaticky doplní cizí klíč.",
      blok: 4
    },
    {
      id: "16-08",
      typ: "abcd",
      otazka: "Jakým způsobem správně zobrazíte v hlavním formuláři `fFaktury` celkový součet položek z vnořeného podformuláře `fPolozky_sub`?",
      moznosti: [
        "Přímo v hlavním formuláři napíšete `=Sum([fPolozky_sub]![Cena])` bez pomocného pole v podformuláři.",
        "Přidáte do `Záhlaví stránky` hlavního formuláře funkci `=Count(*)`.",
        "V `Zápatí podformuláře` vytvoříte pole `txtSoucet` se vzorcem `=Sum([Cena]*[Mnozstvi])` a z hlavního formuláře na něj odkážete přes `=[fPolozky_sub].[Form]![txtSoucet]`.",
        "Vlastnost `Průběžný součet` hlavního formuláře nastavíte na `Přes vše`."
      ],
      spravne: 2,
      vysvetleni: "Funkce `Sum` umí sčítat jen data ze zdroje aktuálního formuláře. Proto se součet spočítá v zápatí podformuláře a hlavní formulář pak přečte hodnotu daného pole (ideálně s `Nz(..., 0)`).",
      blok: 4
    },
    {
      id: "16-09",
      typ: "pn",
      otazka: "Klávesa `F4` v návrhovém zobrazení formuláře nebo sestavy otevírá a zavírá `Seznam vlastností` vybraného objektu.",
      spravne: true,
      vysvetleni: "`Seznam vlastností` (`F4`) soustřeďuje všechna nastavení formátu, zdroje dat, událostí a chování na kartách `Formát`, `Data`, `Událost`, `Jiné` a `Vše`.",
      blok: 5
    },
    {
      id: "16-10",
      typ: "abcd",
      otazka: "Která kombinace vlastností na kartě `Data` formuláře zajistí, že uživatel může existující záznamy pouze prohlížet bez možnosti úprav, přidávání či mazání?",
      moznosti: [
        "`Zadávání dat: Ano`, `Uzamčeno: Ne`",
        "`Povolit úpravy: Ne`, `Povolit přidávání: Ne`, `Povolit odstraňování: Ne`",
        "`Zarážka tabulátoru: Ne`, `Modální: Ano`",
        "`Překryvný: Ano`, `Povoleno: Ne`"
      ],
      spravne: 1,
      vysvetleni: "Vypnutím úprav, přidávání a odstraňování na úrovni celého formuláře vytvoříte bezpečný prohlížecí katalog. Naopak vlastnost `Zadávání dat: Ano` skryje staré záznamy a dovolí jen vkládat nové.",
      blok: 5
    },
    {
      id: "16-11",
      typ: "pn",
      otazka: "Nastavení `Pořadí prvků` (`Tab Order`) určuje, v jakém pořadí přeskakuje kurzor mezi ovládacími prvky při stisku kláves `Tab` a `Enter`.",
      spravne: true,
      vysvetleni: "Správné `Pořadí prvků` zrychluje vyplňování formulářů z klávesnice a u vypočítaných či uzamčených polí je vhodné vypnout `Zarážka tabulátoru: Ne`.",
      blok: 5
    },
    {
      id: "16-12",
      typ: "karta",
      otazka: "K čemu slouží v `Návrhovém zobrazení` vlastnost `Ukotvení` (`Anchoring`) u ovládacích prvků formuláře?",
      odpoved: "Řídí, jak se prvek automaticky posune nebo roztáhne při změně velikosti okna formuláře (např. `Roztáhnout dolů a doprava` pro podformulář nebo poznámkové pole).",
      vysvetleni: "Díky správnému ukotvení využije formulář plynule celou plochu menších i velkých monitorů.",
      blok: 5
    },
    {
      id: "16-13",
      typ: "abcd",
      otazka: "Které prvky z pásu karet `Návrh formuláře` jsou nejvhodnější pro výběr jedné z malého pevného počtu číselných možností (např. stav `1–3`) a pro rozdělení rozsáhlého formuláře do záložek?",
      moznosti: [
        "`Popisek` a `Příkazové tlačítko`",
        "`Zaškrtávací políčko` a `Čára`",
        "`Textové pole` a `Rozdělený formulář`",
        "`Skupina možností` (`Option Group`) a `Karta` (`Tab Control`)"
      ],
      spravne: 3,
      vysvetleni: "`Skupina možností` ukládá číselnou volbu z přepínačů a `Karta` rozčlení desítky polí nebo více podformulářů do přehledných záložek.",
      blok: 3
    },
    {
      id: "16-14",
      typ: "karta",
      otazka: "Jaký je hlavní rozdíl mezi zobrazením `Jeden formulář` a `Souvislé formuláře` v oddílu `Podrobnosti`?",
      odpoved: "V režimu `Jeden formulář` se na obrazovce zobrazuje vždy jen jeden záznam; v režimu `Souvislé formuláře` se oddíl `Podrobnosti` opakuje pod sebou pro více záznamů najednou.",
      vysvetleni: "Režim `Souvislé formuláře` se hodí např. pro vlastní tabulkově laděné podformuláře nebo přehledové seznamy.",
      blok: 2
    }
  ]
});

/* ============================ 17. MS Access – sestavy ============================ */
window.AS_QUIZ.push({
  qid: 17,
  items: [
    {
      id: "17-01",
      typ: "abcd",
      otazka: "Jaký je hlavní rozdíl mezi `Formulářem` a `Sestavou` v MS Accessu?",
      moznosti: [
        "`Formulář` umí seskupovat data a exportovat do `PDF`, kdežto `Sestava` slouží k zápisu nových řádků.",
        "`Formulář` je interaktivní rozhraní pro zadávání a úpravy dat, zatímco `Sestava` je výstup pouze pro čtení určený k seskupení, souhrnům a tisku či exportu.",
        "`Formulář` je určen pro tiskové štítky, kdežto `Sestava` je úvodní menu databáze.",
        "Mezi objekty není funkční rozdíl, liší se pouze ikonou v navigačním podokně."
      ],
      spravne: 1,
      vysvetleni: "V sestavě nelze měnit hodnoty v tabulkách. Je optimalizována pro přehlednou prezentaci velkého množství záznamů na papíře `A4` nebo v `PDF`.",
      blok: 0
    },
    {
      id: "17-02",
      typ: "abcd",
      otazka: "V kterém režimu zobrazení sestavy uvidíte skutečné rozdělení na tiskové stránky `A4`, okraje a správně vyhodnocený celkový počet stran `[Pages]`?",
      moznosti: [
        "`Návrhové zobrazení`",
        "`Zobrazení sestavy`",
        "`Náhled tisku` (`Print Preview`)",
        "`Datový list`"
      ],
      spravne: 2,
      vysvetleni: "`Zobrazení sestavy` zobrazuje plynulý seznam na obrazovce bez konců stran, zatímco teprve `Náhled tisku` přesně vykreslí tiskové stránky a exportní náhled.",
      blok: 0
    },
    {
      id: "17-03",
      typ: "pn",
      otazka: "Specializovaný `Průvodce štítky` na kartě `Vytvoření → Sestavy → Štítky` obsahuje databázi rozměrů samolepicích archů a vytvoří vícesloupcovou tiskovou sestavu.",
      spravne: true,
      vysvetleni: "Uživatel vybere typ štítku (např. `Avery Zweckform`), nakliká pole adresy či skladu a Access automaticky rozvrhne sloupce i mezery na arch.",
      blok: 1
    },
    {
      id: "17-04",
      typ: "abcd",
      otazka: "Který oddíl sestavy se vytiskne pouze jednou na samotném konci celé sestavy za všemi skupinami a slouží pro celkový součet?",
      moznosti: [
        "`Zápatí sestavy` (`Report Footer`)",
        "`Zápatí stránky` (`Page Footer`)",
        "`Zápatí skupiny` (`Group Footer`)",
        "`Podrobnosti` (`Detail`)"
      ],
      spravne: 0,
      vysvetleni: "`Zápatí sestavy` se tiskne jednorázově za posledním záznamem celé sestavy, zatímco `Zápatí stránky` leží dole na každém listu a `Zápatí skupiny` za každou skupinou.",
      blok: 2
    },
    {
      id: "17-05",
      typ: "abcd",
      otazka: "Kam v `Návrhovém zobrazení` sestavy umístíte popisky názvů sloupců opakované nahoře na každé stránce a kam mezisoučet pro jednotlivou kategorii zboží?",
      moznosti: [
        "Názvy sloupců do `Podrobností` a mezisoučet do `Záhlaví sestavy`.",
        "Názvy sloupců do `Záhlaví sestavy` a mezisoučet do `Zápatí stránky`.",
        "Obojí do `Záhlaví skupiny`.",
        "Názvy sloupců do `Záhlaví stránky` a mezisoučet kategorie do `Zápatí skupiny`."
      ],
      spravne: 3,
      vysvetleni: "`Záhlaví stránky` se opakuje nad daty na každé vytištěné straně a `Zápatí skupiny` se vytiskne vždy ihned po skončení jedné skupiny.",
      blok: 2
    },
    {
      id: "17-06",
      typ: "karta",
      otazka: "Jaký výraz zapíšete do `Zápatí stránky` sestavy pro zobrazení čísla aktuální stránky a celkového počtu stran (např. `Strana 2 z 5`)?",
      odpoved: "`=\"Strana \" & [Page] & \" z \" & [Pages]`",
      vysvetleni: "Proměnné `[Page]` a `[Pages]` jsou v MS Accessu vestavěné a automaticky se plní při stránkování v `Náhledu tisku`.",
      blok: 2
    },
    {
      id: "17-07",
      typ: "abcd",
      otazka: "Jak v sestavě zajistíte, aby každá nová skupina (např. samostatná faktura nebo oddělení) začala při tisku vždy na čisté nové stránce?",
      moznosti: [
        "Nastavením vlastnosti `Lze zvětšit: Ano` u oddílu `Podrobnosti`.",
        "Nastavením vlastnosti `Vynutit novou stránku` (`Force New Page`) na `Před oddílem` u `Záhlaví skupiny` nebo `Po oddílu` u `Zápatí skupiny`.",
        "Přepnutím orientace stránky na `Na šířku`.",
        "Zapnutím volby `Skrýt duplicity: Ano`."
      ],
      spravne: 1,
      vysvetleni: "Vlastnost `Vynutit novou stránku` na kartě `Formát` daného skupinového oddílu spolehlivě oddělí jednotlivé faktury či skupiny na samostatné listy.",
      blok: 3
    },
    {
      id: "17-08",
      typ: "pn",
      otazka: "Pokud po vytvoření sestavy průvodcem potřebujete přidat novou úroveň seskupení nebo změnit řazení, musíte sestavu smazat a průvodce spustit znovu.",
      spravne: false,
      vysvetleni: "Seskupování i řazení lze kdykoli upravovat, přidávat i přesouvat v dolním panelu `Seskupit, seřadit a souhrny` na kartě `Návrh sestavy`.",
      blok: 3
    },
    {
      id: "17-09",
      typ: "abcd",
      otazka: "Proč vzorec `=Sum([txtRadekCena])` v zápatí sestavy selže dotazem na parametr, když `txtRadekCena` je vypočítané pole `=[Cena]*[Mnozstvi]` v `Podrobnostech`, a jak ho opravíte?",
      moznosti: [
        "V zápatí se místo `Sum` musí použít `Count([txtRadekCena])`.",
        "Vzorec se musí napsat bez rovnítka na začátku.",
        "`Sum` neumí sčítat název ovládacího prvku formuláře/sestavy; musí odkazovat přímo na pole datového zdroje: `=Sum([Cena]*[Mnozstvi])`.",
        "Výpočet se musí přesunout do `Záhlaví stránky`."
      ],
      spravne: 2,
      vysvetleni: "Agregační funkce v sestavě pracují výhradně nad poli zdrojové tabulky nebo dotazu, nikoli nad jmény jiných textových polí v oddílu `Podrobnosti`.",
      blok: 4
    },
    {
      id: "17-10",
      typ: "karta",
      otazka: "Jak pomocí vlastnosti `Průběžný součet` (`Running Sum`) vytvoříte v oddílu `Podrobnosti` automatické pořadové číslování položek v rámci každé skupiny?",
      odpoved: "Vložíte do `Podrobností` textové pole se vzorcem `=1` a nastavíte mu vlastnost `Průběžný součet` na hodnotu `Přes skupinu`.",
      vysvetleni: "Hodnota se s každým řádkem zvýší o `1` a na začátku nové skupiny se automaticky vynuluje.",
      blok: 4
    },
    {
      id: "17-11",
      typ: "abcd",
      otazka: "Co je nejčastější příčinou jevu, kdy při tisku sestavy vychází každá druhá stránka úplně prázdná?",
      moznosti: [
        "Součet šířky plátna návrhu plus levý a pravý okraj stránky přesahuje šířku papíru (`21 cm` na výšku / `29,7 cm` na šířku).",
        "Zapomenuté číslování stran v `Zápatí stránky`.",
        "Použití `Střídavé barvy pozadí` v `Podrobnostech`.",
        "Vložení obrázku do `Záhlaví sestavy`."
      ],
      spravne: 0,
      vysvetleni: "Když šířka návrhu přeteče byť o jediný milimetr za dostupnou šířku papíru, přebytek se vytiskne na vedlejší prázdnou stránku. Zúžení plátna či okrajů problém ihned odstraní.",
      blok: 5
    },
    {
      id: "17-12",
      typ: "pn",
      otazka: "Zapnutí vlastnosti `Lze zvětšit: Ano` (`Can Grow`) u textového pole s dlouhou poznámkou i u oddílu `Podrobnosti` zabrání oříznutí textu při tisku.",
      spravne: true,
      vysvetleni: "Při `Lze zvětšit: Ano` Access dynamicky zvětší výšku pole i celého řádku podle skutečného počtu řádků textu.",
      blok: 5
    },
    {
      id: "17-13",
      typ: "abcd",
      otazka: "Do kterého formátu je nejvhodnější sestavu vyexportovat přímo z `Náhledu tisku`, pokud ji chcete poslat e-mailem se zachováním přesného rozvržení i bez instalovaného MS Accessu?",
      moznosti: [
        "`.accdb`",
        "`.csv`",
        "`.laccdb`",
        "`.pdf` (případně `.xps`)"
      ],
      spravne: 3,
      vysvetleni: "Export do `PDF` nebo `XPS` zamkne písma, okraje, tabulky i grafy a příjemce soubor otevře v libovolném prohlížeči.",
      blok: 5
    },
    {
      id: "17-14",
      typ: "karta",
      otazka: "Které tři typy rozložení nabízí `Průvodce sestavou` při zakládání seskupené sestavy?",
      odpoved: "`Odsazené` (Stepped), `Blokové` (Block) a `Osnova` (Outline).",
      vysvetleni: "Výběr rozložení spolu s orientací `Na výšku` nebo `Na šířku` ovlivní umístění záhlaví skupin a šířku datových sloupců.",
      blok: 1
    }
  ]
});

/* ============================ 18. MS Access – relace 1:1, 1:N, M:N a import/export ============================ */
window.AS_QUIZ.push({
  qid: 18,
  items: [
    {
      id: "18-01",
      typ: "abcd",
      otazka: "Co technicky určuje v okně `Relace` MS Accessu, zda mezi dvěma propojenými tabulkami vznikne relace `1:1` nebo `1:N`?",
      moznosti: [
        "Ruční přepnutí přepínače v kartě `Databázové nástroje`.",
        "Jedinečnost indexů na propojovaných polích (`PK ↔ PK/jedinečný FK` vytváří `1:1`, `PK ↔ pole s povolenými duplicitami` vytváří `1:N`).",
        "Počet řádků, které jsou v okamžiku tvorby relace v tabulkách uloženy.",
        "Datový typ sloupce (`Krátký text` dává `1:1`, `Číslo` dává `1:N`)."
      ],
      spravne: 1,
      vysvetleni: "Access odvozuje kardinalitu automaticky z indexů: má-li cizí klíč nastaveno `Indexováno: Ano (bez duplicit)`, vzniká `1:1`; jsou-li duplicity povoleny, vzniká `1:N`.",
      blok: 0
    },
    {
      id: "18-02",
      typ: "abcd",
      otazka: "Kdy má v praxi smysl rozdělit údaje do dvou tabulek propojených vzácnější relací `1:1`?",
      moznosti: [
        "Vždy, když jeden zákazník může mít více objednávek.",
        "Vždy, když více studentů navštěvuje více kroužků.",
        "Při oddělení citlivých údajů s odlišnými právy (např. mzdy zaměstnanců) nebo volitelných polí s mnoha hodnotami `NULL`.",
        "Nikdy, relace `1:1` v relačních databázích nejde vytvořit."
      ],
      spravne: 2,
      vysvetleni: "Relace `1:1` je užitečná pro bezpečnostní oddělení citlivých sloupců, zúžení velmi širokých tabulek nad `255` polí nebo modelování specializace entit.",
      blok: 1
    },
    {
      id: "18-03",
      typ: "pn",
      otazka: "V MS Accessu lze v okně `Relace` vytvořit přímou vazbu `M:N` mezi dvěma tabulkami bez použití třetí spojovací tabulky.",
      spravne: false,
      vysvetleni: "Relační databáze přímou vazbu `M:N` nepodporuje. Vztah mnoho ku mnoha se vždy rozkládá pomocí třetí spojovací tabulky na dvě relace `1:N`.",
      blok: 2
    },
    {
      id: "18-04",
      typ: "abcd",
      otazka: "Jaký je správný směr dvou relací při rozkladu vazby `M:N` mezi tabulkami `Objednavky` a `Produkty` přes spojovací tabulku `PolozkyObjednavky`?",
      moznosti: [
        "Dvě relace `1:N` směřující z vnějších tabulek do spojovací (`Objednavky (1) → (∞) PolozkyObjednavky (∞) ← (1) Produkty`).",
        "Dvě relace `1:1` směřující ze spojovací tabulky ven.",
        "Jedna relace `1:N` z `Objednavky` do `Produkty` a jedna `1:1` do spojovací tabulky.",
        "Dvě relace `N:1` z vnějších tabulek do spojovací (`PolozkyObjednavky` je na straně `1`)."
      ],
      spravne: 0,
      vysvetleni: "Spojovací tabulka nese oba cizí klíče (`id_objednavky` a `id_produktu`), proto leží vždy na straně `N` (`∞`) obou relací `1:N`.",
      blok: 2
    },
    {
      id: "18-05",
      typ: "karta",
      otazka: "Kdy ve spojovací tabulce u `M:N` použijete složený primární klíč `[FK_A, FK_B]` a kdy raději samostatné `Automatické číslo`?",
      odpoved: "Složený klíč `[FK_A, FK_B]` brání opakování téže dvojice (např. tentýž produkt dvakrát na jedné objednávce); `Automatické číslo` zvolíme, když se stejná dvojice může v čase opakovat (např. opakované výpůjčky téže knihy jedním čtenářem).",
      vysvetleni: "Složený primární klíč zároveň automaticky chrání před nechtěnými duplicitními řádky přiřazení.",
      blok: 2
    },
    {
      id: "18-06",
      typ: "abcd",
      otazka: "Tabulka `Lety` má dvě pole `ID_LetisteOdletu` a `ID_LetistePriletu` odkazující na tutéž tabulku `Letiste`. Jak ji správně propojíte v okně `Relace`?",
      moznosti: [
        "Stačí propojit jedno z polí a druhé se odvodí automaticky.",
        "Pro letiště příletu je nutné založit druhou fyzickou tabulku `LetistePriletu` se stejnými daty.",
        "V Accessu nelze mít dva cizí klíče na stejnou tabulku.",
        "Tabulku `Letiste` přidáte do okna `Relace` podruhé jako alias `Letiste_1` a každé pole propojíte se svou kopií."
      ],
      spravne: 3,
      vysvetleni: "Přidání téže tabulky podruhé v okně `Relace` vytvoří pouze druhý vizuální alias (`Letiste_1`) téže tabulky bez duplikování dat.",
      blok: 3
    },
    {
      id: "18-07",
      typ: "pn",
      otazka: "Odmítne-li Access zapnout referenční integritu po importu dat kvůli existujícím sirotkům v podřízené tabulce, nejrychleji je odhalíte dotazem `Neshodné záznamy` (`LEFT JOIN ... WHERE PK Is Null`).",
      spravne: true,
      vysvetleni: "Dotaz pro vyhledání neshodných záznamů okamžitě vypíše řádky s neplatnými cizími klíči; po jejich opravě nebo doplnění do hlavní tabulky již integritu zapnout lze.",
      blok: 3
    },
    {
      id: "18-08",
      typ: "abcd",
      otazka: "Jaký je hlavní rozdíl mezi volbou `Importovat zdrojová data do nové tabulky` a `Propojit se zdrojem dat vytvořením připojené tabulky` při načítání souboru `.xlsx`?",
      moznosti: [
        "`Importovat` přenese pouze vzorce bez hodnot; `Propojit` vytvoří kopii v `.accde`.",
        "`Importovat` data zkopíruje do samostatné accessovské tabulky (s integritou a indexy); `Propojit` čte živý Excel bez kopírování, ale nedovolí měnit strukturu ani nastavit referenční integritu.",
        "`Propojit` převede `.xlsx` na soubor `.csv`.",
        "Mezi oběma volbami není žádný technický rozdíl."
      ],
      spravne: 1,
      vysvetleni: "Připojená tabulka Excelu (ikona se zelenou šipkou) zobrazuje vždy aktuální změny ze sešitu `.xlsx`, ale plnohodnotnou databázovou tabulku s relacemi a integritou získáte jen importem.",
      blok: 4
    },
    {
      id: "18-09",
      typ: "abcd",
      otazka: "Jak při importu tabulky zákazníků z Excelu zabráníte tomu, aby Access ořízl úvodní nuly u `PSČ` (např. `01200` → `1200`) nebo u telefonních čísel?",
      moznosti: [
        "V průvodci importem ručně přepnete datový typ daného sloupce na `Krátký text` místo automaticky odhadnutého čísla.",
        "Nastavíte v průvodci parametr `Vstupní maska` na `Dvojitou přesnost`.",
        "Zapnete před importem volbu `Komprimovat a opravit databázi`.",
        "Sloupec `PSČ` vynecháte a necháte Access přidat `Automatické číslo`."
      ],
      spravne: 0,
      vysvetleni: "Excel často předá obecný sloupec jako číslo; v kroku definice polí průvodce importem musíme kódové a identifikační sloupce výslovně přepnout na `Krátký text`.",
      blok: 4
    },
    {
      id: "18-10",
      typ: "karta",
      otazka: "Co musíte upravit v průvodci importem textového souboru `.csv`, pokud se po načtení místo českých znaků zobrazují paznaky jako `DvoÅ™Ã¡k`?",
      odpoved: "V průvodci kliknete na tlačítko `Upřesnit` a přepnete `Znakovou sadu` na správné kódování (`Unicode (UTF-8)` – `65001` nebo `Windows-1250`), případně zkontrolujete oddělovač polí (`;` vs. `,`).",
      vysvetleni: "Rozsypaná diakritika vzniká nesouladem mezi kódováním zdrojového `.csv` a výchozí znakovou sadou systému.",
      blok: 4
    },
    {
      id: "18-11",
      typ: "abcd",
      otazka: "Co vše lze naimportovat z jiné accessovské databáze (`.accdb` / `.mdb`) a k čemu slouží volba `Pouze definice` pod tlačítkem `Možnosti >>`?",
      moznosti: [
        "Pouze tabulky; volba `Pouze definice` zkopíruje jen jejich primární klíče.",
        "Pouze data bez struktury; volba `Pouze definice` smaže cílovou tabulku.",
        "Tabulky, dotazy, formuláře, sestavy, makra, moduly i relace; `Pouze definice` přenese prázdnou strukturu tabulky bez testovacích řádků.",
        "Pouze formuláře a sestavy v zamčeném souboru `.accde`."
      ],
      spravne: 2,
      vysvetleni: "Import z jiného Accessu umí přenést všechny objekty včetně definic relací. Volba `Pouze definice` je ideální při přebírání prázdných vzorových tabulek do nového projektu.",
      blok: 5
    },
    {
      id: "18-12",
      typ: "abcd",
      otazka: "Jak funguje architektura `Frontend / Backend` po rozdělení databáze nástrojem `Databáze Accessu` (`Database Splitter`) a k čemu slouží `Správce připojených tabulek`?",
      moznosti: [
        "`Backend` obsahuje jen formuláře na internetu a `Frontend` tabulky na flash disku.",
        "Nástroj rozdělí databázi na `.xlsx` a `.pdf` soubory pro tisk.",
        "`Frontend` je zamčen na jednom počítači a `Správce připojených tabulek` převádí relace `M:N` na `1:1`.",
        "`Backend` (`_be.accdb`) na síti nese pouze tabulky a relace, `Frontend` u každého uživatele má připojené tabulky, dotazy, formuláře a sestavy; správce přepojuje cesty při přesunu serveru."
      ],
      spravne: 3,
      vysvetleni: "Rozdělení na `Frontend / Backend` zásadně zvyšuje rychlost a stabilitu při práci více uživatelů po síti a usnadňuje aktualizaci formulářů bez zásahu do živých dat.",
      blok: 5
    },
    {
      id: "18-13",
      typ: "pn",
      otazka: "Pro analytické zpracování v MS Excelu je výhodnější exportovat připravený `Výběrový dotaz` spojující tabulky než surovou tabulku s číselnými cizími klíči.",
      spravne: true,
      vysvetleni: "Výběrový dotaz přeloží číselné cizí klíče na čitelné názvy zákazníků či produktů a doplní vypočtené sloupce, takže výstup v `.xlsx` lze rovnou použít v kontingenční tabulce.",
      blok: 5
    },
    {
      id: "18-14",
      typ: "karta",
      otazka: "Co je reflexivní (rekurzivní) relace v MS Accessu a jak ji vytvoříte na příkladu tabulky `Zamestnanci`?",
      odpoved: "Vazba tabulky na sebe samu (např. `Zamestnanci.ID_Nadrizeneho → Zamestnanci.ID_Zamestnance`); v okně `Relace` přidáte tabulku `Zamestnanci` podruhé (`Zamestnanci_1`) a propojíte klíče.",
      vysvetleni: "Tento vzor umožňuje jednoduše modelovat libovolně hlubokou hierarchii podřízených a nadřízených v jediné tabulce.",
      blok: 6
    }
  ]
});
