window.AS_QUESTIONS = window.AS_QUESTIONS || [];

/* ============================ 14. MS Access – nastavení, prostředí, ERD, tabulky, relace ============================ */
window.AS_QUESTIONS.push({
  id: 14,
  skupina: "Access",
  nazev: "MS Access – nastavení, prostředí, návrh databáze (diagram ERD), návrh tabulek, relace",
  bloky: [
    {
      nadpis: "Úvod – podstata relační databáze a role MS Accessu",
      minuty: 1,
      body: [
        "Charakteristika MS Accessu: desktopový systém řízení báze dat (`SŘBD` / `DBMS`) z balíku Microsoft Office (pouze pro Windows), který v jediném souboru spojuje databázový stroj `ACE` (Access Connectivity Engine) s nástroji pro tvorbu tabulek, dotazů, formulářů a sestav.",
        "Princip relační databáze: data neukládá do jedné obří tabulky jako běžný seznam, ale člení je do logicky oddělených tematických tabulek propojených klíči a relacemi, čímž odstraňuje opakování stejných údajů (`redundanci`).",
        "Porovnání s MS Excelem: Excel je tabulkový procesor určený pro výpočty, grafy a ad-hoc analýzy (limit `1 048 576` řádků bez kontroly vazeb), zatímco Access je určen pro dlouhodobou evidenci velkého množství záznamů, integritu dat a víceuživatelské formuláře.",
        "Srovnání se serverovými SŘBD: Access má limit velikosti databázového souboru `2 GB` (včetně systémových objektů) a optimální souběžný provoz zhruba pro 5–20 uživatelů v lokální síti; pro rozsáhlé podnikové a webové aplikace se používá `MS SQL Server`, `PostgreSQL` nebo `MySQL`.",
        "Čtyři hlavní pilíře databáze: každá dobře navržená databáze stojí na `Tabulkách` (uložení dat), `Dotazech` (výběr a zpracování), `Formulářích` (uživatelské rozhraní pro zápis) a `Sestavách` (tiskové výstupy), doplněných případně o `Makra` a moduly `VBA`."
      ],
      priklady: [
        "Problém ploché tabulky v Excelu: v jedné tabulce objednávek se u každé položky opakuje celé jméno, adresa i e-mail zákazníka; při změně adresy by bylo nutné opravit desítky řádků ručně a hrozí nekonzistence dat.",
        "Relační řešení v Accessu: zákazníci leží v tabulce `Zakaznici` a objednávky v tabulce `Objednavky` propojené jen přes číselné `ID_Zakaznika`, takže změna adresy na jednom místě se okamžitě projeví u všech objednávek."
      ]
    },
    {
      nadpis: "Prostředí, formáty souborů a nastavení Accessu",
      minuty: 2,
      body: [
        "Databázové formáty souborů: výchozím formátem od verze 2007 je `.accdb` (nahradil starší `.mdb` z Accessu 97–2003 a podporuje přílohy, vícedělová pole a vypočítané sloupce); kompilovaná verze `.accde` zamkne kód `VBA` a zakáže úpravy návrhu formulářů a sestav.",
        "Pomocné a zamykací soubory: při otevření `.accdb` vzniká vedle něj dočasný zamykací soubor `.laccdb` (Lock File), který řídí souběžnou práci více uživatelů a brání kolizi zápisu; šablony nesou příponu `.accdt` a soubory pro bezplatný běhový režim Access Runtime příponu `.accdr`.",
        "Odlišné chování ukládání: jednotlivé záznamy (řádky v tabulce) ukládá Access automaticky v okamžiku opuštění řádku nebo přesunu fokusu (zmizí ikona tužky v záhlaví řádku), zatímco zkratka `Ctrl+S` ukládá pouze změny struktury a návrhu objektů.",
        "Pás karet a pracovní plocha: hlavní karty tvoří `Soubor` (zobrazení Backstage), `Domů`, `Vytvoření`, `Externí data`, `Databázové nástroje` a kontextové karty návrhu; vlevo leží `Navigační podokno` (skrytí/zobrazení klávesou `F11`), které seskupuje objekty podle typu nebo souvisejících tabulek.",
        "Přepínání zobrazení a vzhledu: mezi pohledy se přepíná v pravém dolním rohu stavového řádku nebo na kartě `Domů → Zobrazení` (např. `Datový list` pro data vs. `Návrhové zobrazení` pro strukturu); v `Soubor → Možnosti → Aktuální databáze` lze přepínat `Dokumenty s kartami` vs. `Překrývající se okna` a nastavit úvodní formulář.",
        "Správa, údržba a bezpečnost: příkaz `Soubor → Informace → Komprimovat a opravit databázi` defragmentuje soubor a uvolní místo po smazaných záznamech (důležité kvůli limitu `2 GB`); v `Soubor → Možnosti → Centrum zabezpečení` se definují `Důvěryhodná umístění`, aby Access neblokoval makra `VBA` a akční dotazy."
      ],
      priklady: [
        "Ztráta velikosti po mazání testovacích dat: po smazání 50 000 dočasných řádků zůstane soubor `.accdb` stejně velký; až funkce `Komprimovat a opravit databázi` zmenší jeho objem a opraví případně poškozené indexy.",
        "Nasazení aplikace pro uživatele: vývojář ponechá zdrojový soubor `Evidence.accdb` pro úpravy a uživatelům předá uzamčený soubor `Evidence.accde`, v němž nemohou nechtěně smazat pole formuláře ani zobrazit `VBA` kód."
      ]
    },
    {
      nadpis: "Návrh databáze a diagram ERD (entity, atributy, vazby)",
      minuty: 2.5,
      body: [
        "Etapy návrhu databáze: postupuje se od analýzy zadání (zjištění účelu a požadovaných výstupů) přes konceptuální model (`diagram ERD`) a logický model (normalizované tabulky, datové typy, klíče) až po fyzickou implementaci a testování v MS Accessu.",
        "Pojem diagram ERD: Entity-Relationship Diagram (entitně-relační diagram) je vizuální plán databáze zobrazující objekty reálného světa (`entity`), jejich vlastnosti (`atributy`) a vzájemné propojení (`vztahy/relace`).",
        "Entity a atributy v diagramu: každá entita (obdélník v diagramu, např. `Student`, `Kniha`, `Výpůjčka`) se při implementaci promění v samostatnou tabulku a její atributy (vlastnosti) ve sloupce tabulky, přičemž identifikující atribut (`PK`) se graficky podtrhává nebo označuje symbolem klíče.",
        "Kardinalita a opcionalita vztahů: v diagramu ERD (často v notaci „vraní nožka“ / Crow's Foot nebo Chenově notaci) se vyznačuje násobnost vazeb `1:1` (jeden k jednomu), `1:N` (jeden k mnoha) a `M:N` (mnoho k mnoha), včetně povinnosti účasti (`čárka` = povinné min. 1, `kroužek` = nepovinné 0).",
        "Transformace ERD do relačního schématu: entity se převedou na tabulky, vazba `1:N` se realizuje přidáním cizího klíče na stranu `N` a každá vazba `M:N` se v konceptuálním ERD již v logickém modelu rozloží na dvě vazby `1:N` pomocí nové spojovací tabulky.",
        "Význam dokumentace návrhu: vytvoření diagramu `ERD` před otevřením Accessu šetří hodiny pozdějšího předělávání formulářů a dotazů, protože okamžitě odhalí chybějící vazby, duplicitní data i nevhodné složené atributy."
      ],
      priklady: [
        "Ukázka čtení ERD pro autoškolu: entity `Žák`, `Instruktor`, `Vozidlo` a `Jízda` mají vazby `Žák (1) → (N) Jízda`, `Instruktor (1) → (N) Jízda` a `Vozidlo (1) → (N) Jízda`, takže tabulka `Jízda` nese tři cizí klíče plus datum a délku jízdy.",
        "Rozpoznání entity vs. atributu: u evidence knih v knihovně není `Autor` pouhý textový atribut knihy, pokud jeden autor napsal více knih a jedna kniha má více autorů – stává se samostatnou entitou propojenou vazbou `M:N`."
      ]
    },
    {
      nadpis: "Normalizace databáze – 1., 2. a 3. normální forma",
      minuty: 2.5,
      body: [
        "Cíl normalizace dat: postupný rozklad velkých nesourodých tabulek do menších vzájemně provázaných tabulek, aby každá informace byla uložena pouze jednou a nevznikaly aktualizační, vkládací ani mazací anomálie.",
        "První normální forma (1. NF): tabulka je v `1. NF`, pokud všechna její pole obsahují pouze atomické (dále nedělitelné) hodnoty, neobsahuje opakující se skupiny sloupců (např. `Predmet1`, `Predmet2`, `Predmet3`) a každý řádek je jednoznačně určen primárním klíčem.",
        "Praktické dopady 1. NF: složené údaje jako `Celé jméno` nebo `Celá adresa` se dělí na samostatné sloupce (`Jmeno`, `Prijmeni`, `Ulice`, `Mesto`, `PSC`), aby podle nich šlo snadno třídit, filtrovat a řadit (např. podle příjmení).",
        "Druhá normální forma (2. NF): tabulka je v `2. NF`, pokud splňuje `1. NF` a každý neklíčový atribut je plně funkčně závislý na celém primárním klíči (nikoli jen na jeho části); týká se výhradně tabulek se složeným primárním klíčem.",
        "Třetí normální forma (3. NF): tabulka je v `3. NF`, pokud splňuje `2. NF` a neobsahuje žádné tranzitivní závislosti – tedy žádný neklíčový atribut nesmí záviset na jiném neklíčovém atributu, ale výhradně přímo na primárním klíči.",
        "Kdy normalizaci vědomě zastavit: v praxi se databáze navrhují standardně do `3. NF` (případně `BCNF`); mírná denormalizace (např. uložení `JednotkoveCeny` v položce objednávky vedle ceny v katalogu) je však nutná záměrně tam, kde se historická cena na faktuře nesmí změnit při budoucím zdražení zboží."
      ],
      priklady: [
        "Oprava porušení 1. NF: sloupec `Telefony` s textem `\"602111222, 777333444\"` nebo sloupce `Tel1`, `Tel2`, `Tel3` porušují `1. NF`; správně vznikne podřízená tabulka `Kontakty` s vazbou `1:N` na uživatele.",
        "Oprava porušení 2. NF: v tabulce `PolozkyObjednavky` se složeným klíčem `[ID_Objednavky, ID_Produktu]` nesmí ležet sloupec `NazevProduktu`, protože název závisí jen na `ID_Produktu` – patří do tabulky `Produkty`.",
        "Oprava porušení 3. NF: v tabulce `Zakaznici` (`ID_Zakaznika` jako `PK`) závisí sloupec `Mesto` na `PSC`, nikoli přímo na zákazníkovi; vyčleněním tabulky `Obce` (`PSC` jako `PK`, `Mesto`) dosáhneme `3. NF`."
      ]
    },
    {
      nadpis: "Návrh tabulek a datové typy MS Accessu",
      minuty: 2.5,
      body: [
        "Způsoby vytvoření tabulky: na kartě `Vytvoření` lze zvolit rychlé zadání v `Datovém listu` (Access typ odhadne podle prvních dat), mnohem přesnější a profesionálnější je však práce v `Návrhovém zobrazení tabulky`, kde nastavíme názvy polí, přesné datové typy a vlastnosti.",
        "Pravidla pojmenování polí: technické názvy polí píšeme bez diakritiky a mezer (např. `id_knihy`, `datum_vypujcky` nebo `DatumVypujcky`), což výrazně zjednoduší psaní výrazů, dotazů `SQL` a maker `VBA`; čitelný název pro formuláře a sestavy doplníme do vlastnosti `Titulek`.",
        "Textové typy a volba délky: `Krátký text` (Short Text, max. `255` znaků) slouží pro jména, kódy, PSČ a telefonní čísla (PSČ i telefon patří do textu, aby se neztratily úvodní nuly a šly zapisovat mezery či předvolba `+420`); `Dlouhý text` (Long Text, dříve Memo) pojme až ~`64 000` znaků poznámek a podporuje formátování `RTF`.",
        "Číselné typy a měna: typ `Číslo` se dělí podle rozsahu na `Bajt` (`0–255`), `Celé číslo` (16 bitů), `Dlouhé celé číslo` (32 bitů – standard pro cizí klíče), `Jednoduchá` a `Dvojitá přesnost` (desetinná čísla s plovoucí čárkou) a `Desítkové`; `Velké číslo` nabízí 64bitová celá čísla a typ `Měna` ukládá částky s pevnou přesností na 4 desetinná místa bez zaokrouhlovacích chyb.",
        "Datum, logika a automatika: `Datum a čas` (případně přesnější `Rozšířené datum a čas`) uchovává datum i čas v jediné hodnotě pro snadné výpočty rozdílů dnů; `Ano/Ne` představuje booleovskou hodnotu (zobrazuje se jako zaškrtávací políčko, interně `-1` a `0`); `Automatické číslo` generuje unikátní `Dlouhé celé číslo` pro primární klíč.",
        "Speciální datové typy Accessu: `Hypertextový odkaz` pro URL a e-maily, `Příloha` pro komprimované soubory uložené přímo v `.accdb`, zastaralý `Objekt OLE` (silně zvětšuje velikost databáze), `Vypočítané` pro výrazy z polí téhož řádku (např. `[Cena]*[Mnozstvi]`) a `Průvodce vyhledáváním` pro cizí klíče.",
        "Nevýhoda vyhledávacích polí v tabulce: `Průvodce vyhledáváním` přímo v návrhu tabulky sice uživateli ukáže text místo čísla ID, ale v dotazech a výrazech často mate skrytým podkladovým číslem – v profesionálním návrhu se proto `Pole se seznamem` tvoří až ve formulářích."
      ],
      priklady: [
        "Výběr typu pro věk, cenu a PSČ: věk nebo ročník postačí jako `Číslo – Celé číslo`, cena zboží vyžaduje typ `Měna` (nikoli `Dvojitá přesnost`) a `PSC` musí mít typ `Krátký text` o velikosti `5` nebo `6` znaků.",
        "Výpočet v tabulce vs. v dotazu: pole `Celkem` typu `Vypočítané` s výrazem `[Pocet]*[Cena]` funguje u jednoduchých tabulek, avšak pro výpočty přes více tabulek nebo agregace je nutné použít vypočítané pole v dotazu.",
        "Častý omyl s číselným ID: pokud má tabulka `Zakaznici` klíč `Automatické číslo`, musí mít cizí klíč `id_zakaznika` v tabulce `Objednavky` typ `Číslo` o velikosti `Dlouhé celé číslo`, nikoli znovu `Automatické číslo`."
      ]
    },
    {
      nadpis: "Vlastnosti polí, vstupní masky a ověřovací pravidla",
      minuty: 2,
      body: [
        "Spodní panel Vlastnosti pole: v návrhovém zobrazení tabulky umožňuje detailně řídit chování každého vybraného sloupce na kartách `Obecné` a `Vyhledávání`, čímž zajišťuje tzv. doménovou integritu dat již na úrovni tabulky.",
        "Velikost pole, titulek a výchozí hodnota: `Velikost pole` omezí maximální počet znaků textu (např. `50` místo zbytečných `255`) nebo rozsah čísla; `Titulek` nastaví čitelný popisek sloupců s diakritikou; `Výchozí hodnota` předvyplní nový záznam automaticky (např. `Date()` pro dnešní datum nebo `\"CZ\"` pro stát).",
        "Formát zobrazení a desetinná místa: vlastnost `Formát` mění pouze vizuální podobu dat bez zásahu do uložené hodnoty (např. `dd.mm.yyyy`, `0.00 \"Kč\"`, `>` pro převod zobrazení na velká písmena), přičemž pro čísla s pevnou přesností se nastavuje i `Desetinná místa`.",
        "Vstupní maska (`Input Mask`): šablona vynucující přesný tvar zapisovaného řetězce znak po znaku pomocí zástupných symbolů – `0` znamená povinnou číslici, `9` nepovinnou číslici, `L` povinné písmeno, `?` nepovinné písmeno a `>` převádí následující znaky na velká písmena.",
        "Ověřovací pravidlo a text: `Ověřovací pravidlo` kontroluje přípustný rozsah hodnot před uložením záznamu (např. `>= 0` pro cenu nebo `<= Date()` pro datum narození), zatímco `Ověřovací text` definuje srozumitelnou českou chybovou hlášku při porušení podmínky.",
        "Povinnost vyplnění a indexace: vlastnost `Požadováno` (`Ano`/`Ne`) zakáže ponechat pole prázdné (`NULL`), `Povolit nulovou délku` (`Ne`) brání uložení prázdného řetězce `\"\"` a vlastnost `Indexováno` (`Ano – bez duplicit` vs. `Ano – duplicity povoleny`) výrazně zrychluje vyhledávání a třídění nebo vynucuje unikátnost (např. u e-mailu či rodného čísla)."
      ],
      priklady: [
        "Vstupní maska pro české PSČ a SPZ: maska `000\\ 00;0;_` vynutí pět povinných číslic s automatickou mezerou uprostřed (`0` v druhé části uloží i mezeru, `1` uloží jen číslice); pro registrační značku lze použít např. `>0L0\\ 0000`.",
        "Doménové omezení věku a slevy: u pole `SlevaProcent` nastavíme `Ověřovací pravidlo` na `Between 0 And 50` a `Ověřovací text` na `\"Sleva musí být v rozmezí 0 až 50 %.\"`."
      ]
    },
    {
      nadpis: "Primární a cizí klíče, relace a referenční integrita",
      minuty: 1.5,
      body: [
        "Primární klíč (`PK`, Primary Key): jednoznačně identifikuje každý záznam tabulky, nesmí obsahovat duplicity ani prázdnou hodnotu `NULL`; tvoří jej buď jediné pole (umělý zástupný klíč typu `Automatické číslo` či přirozený unikátní kód jako `ISBN`), nebo složený klíč ze dvou a více polí.",
        "Cizí klíč (`FK`, Foreign Key): sloupec v podřízené tabulce, jehož hodnota odkazuje na primární klíč tabulky nadřízené; oba propojované sloupce musí mít shodný datový typ a velikost (např. `Automatické číslo` ↔ `Číslo – Dlouhé celé číslo`).",
        "Definice relací v Accessu: na kartě `Databázové nástroje → Relace` přidáme potřebné tabulky a přetáhneme myší primární klíč nadřízené tabulky na odpovídající cizí klíč podřízené tabulky; před úpravou nebo založením relace musí být dotčené tabulky zavřené.",
        "Zajištění referenční integrity: zaškrtnutím volby `Zajistit referenční integritu` v dialogu `Upravit relace` zabráníme vzniku tzv. sirotků – nelze vložit podřízený záznam s neexistujícím `FK` a nelze smazat ani změnit nadřízený záznam, pokud na něj odkazují podřízené řádky.",
        "Kaskádová aktualizace souvisejících polí: po zapnutí této volby se úprava hodnoty primárního klíče automaticky propíše do všech odpovídajících cizích klíčů (smysl má u smysluplných textových či kódových klíčů, nikoli u neměnného `Automatického čísla`).",
        "Kaskádové odstranění souvisejících záznamů: po smazání nadřízeného záznamu Access automaticky odstraní všechny navázané podřízené řádky (užitečné např. u `Objednávka → Položky objednávky`, velmi nebezpečné však u `Zákazník → Faktury`, kde by omylem smazalo účetní doklady)."
      ],
      priklady: [
        "Kdy kaskádové odstranění zapnout a kdy ne: u vazby `Objednavka (1) → (N) PolozkyObjednavky` je `Kaskádově odstranit` praktické, protože položky bez objednávky nedávají smysl; u vazby `Zakaznik (1) → (N) Objednavky` jej nezapínáme, aby smazání zákazníka nezničilo historii tržeb.",
        "Chyba při zapínání referenční integrity: Access odmítne integritu zapnout, pokud v podřízené tabulce již existuje starý řádek s `ID_Zakaznika = 99`, který v tabulce `Zakaznici` chybí, nebo když se neshoduje datový typ klíčů."
      ]
    },
    {
      nadpis: "Závěr – kontrolní zásady dobrého návrhu databáze",
      minuty: 1,
      body: [
        "Shrnutí správného postupu: kvalitní databáze v MS Accessu nevzniká bezmyšlenkovitým klikáním tabulek, ale promyšlenou analýzou, zakreslením diagramu `ERD` a normalizací schématu alespoň do `3. NF`.",
        "Technická čistota schématu: bezmezerné názvy polí bez diakritiky doplněné čitelnými titulky, vhodně zvolené datové typy (zejména `Měna` pro peníze a `Krátký text` pro PSČ/telefon) a pečlivá ověřovací pravidla šetří čas ve všech navazujících dotazech a formulářích.",
        "Ochrana konzistence dat: každá relace v okně `Relace` má mít zapnutou `Referenční integritu`, přičemž kaskádové mazání nasazujeme pouze tam, kde podřízené záznamy ztrácejí samostatný smysl.",
        "Provozní a bezpečnostní návyky: pravidelné zálohování souboru `.accdb`, průběžné spouštění nástroje `Komprimovat a opravit databázi` a u týmové práce důvěryhodné umístění či kompilace do `.accde` zajišťují spolehlivost systému.",
        "Navazující práce s databází: na pevném základě správně navržených a propojených tabulek pak přímo staví výběrové a akční dotazy, přehledné uživatelské formuláře i tiskové sestavy."
      ],
      priklady: [
        "Komplexní příklad před komisí: zadání „Evidence školní knihovny“ rozdělíme do tabulek `Ctenari`, `Knihy`, `Autori`, `KnihyAutori` (rozklad `M:N`) a `Vypujcky`, určíme `PK`/`FK`, nastavíme integritu a ověřovací pravidlo `DatumVraceni >= DatumVypujceni`.",
        "Nejčastější chyba začátečníků: uložení více hodnot do jedné buňky (porušení `1. NF`), uložení výpočtu ceny přímo bez zohlednění změn v čase nebo ponechání relací bez zaškrtnuté referenční integrity."
      ]
    }
  ],
  doplnujici: [
    "Jaký je zásadní rozdíl mezi ukládáním dat v tabulce MS Accessu a ukládáním návrhu objektů pomocí klávesové zkratky `Ctrl+S`?",
    "Vysvětlete rozdíl mezi datovými formáty `.accdb`, `.accde`, `.mdb` a úlohou dočasného souboru `.laccdb`.",
    "Popište princip `1.`, `2.` a `3. normální formy` a uveďte konkrétní situaci, kdy je v praxi naopak nutná vědomá denormalizace.",
    "Proč by se PSČ, telefonní číslo nebo číslo popisné neměly ukládat jako datový typ `Číslo`, a proč se ceny ukládají jako `Měna` místo `Dvojité přesnosti`?",
    "Jak se v `Návrhovém zobrazení tabulky` liší funkce vlastností `Formát`, `Vstupní maska` a `Ověřovací pravidlo`?",
    "Co přesně zaručuje `Referenční integrita` a v jakých situacích je vhodné či naopak nebezpečné zapnout `Kaskádově odstranit související záznamy`?"
  ]
});

/* ============================ 15. MS Access – filtrace, řazení, dotazy ============================ */
window.AS_QUESTIONS.push({
  id: 15,
  skupina: "Access",
  nazev: "MS Access – filtrace a řazení, dotazy – výběrový, vytvářecí, aktualizační, křížový, parametrický,…",
  bloky: [
    {
      nadpis: "Úvod – význam dotazů a rozdíl oproti tabulce",
      minuty: 1,
      body: [
        "Úloha dotazů v databázi: dotaz (Query) je uložený požadavek nad jednou či více tabulkami (případně jinými dotazy), který data vybírá, propojuje, filtruje, řadí, počítá z nich nové hodnoty, agreguje souhrny nebo hromadně mění záznamy.",
        "Dynamická sada dat vs. fyzická kopie: běžný výběrový dotaz neukládá vlastní kopii záznamů (nezabírá zbytečné místo a nemůže zastarat), ale při každém spuštění vrací aktuální dynamickou sadu (`Dynaset`), v níž lze obvykle data i živě upravovat.",
        "Rozdíl mezi filtrem a dotazem: filtrace v datovém listu slouží pro rychlé jednorázové hledání přímo v otevřené tabulce či formuláři, kdežto dotaz je trvale pojmenovaný objekt databáze, který kombinuje více tabulek a slouží jako zdroj pro formuláře, sestavy a exporty.",
        "Přehled typů dotazů v Accessu: základní `Výběrový dotaz`, `Souhrnný dotaz`, `Křížový dotaz`, `Parametrický dotaz`, čtyři druhy akčních dotazů (`Vytvářecí`, `Aktualizační`, `Přidávací`, `Odstraňovací`) a speciální dotazy (`Vyhledání duplicit`, `Neshodné záznamy`, `Sjednocovací SQL UNION`).",
        "Dva způsoby definice dotazu: grafická návrhová mřížka `QBE` (Query By Example) pro intuitivní práci myší a textový editor `Zobrazení SQL` využívající dialekt `Access SQL` (`ACE SQL`)."
      ],
      priklady: [
        "Dotaz jako zdroj sestavy: místo tisku celé tabulky `Objednavky` vytvoříme výběrový dotaz `qNezaplaceneFaktury`, který spojí zákazníka s objednávkou, spočítá dny po splatnosti a zobrazí jen neuhrazené položky.",
        "Aktuálnost výsledku: pokud prodavač přidá v tabulce či formuláři novou objednávku, po opětovném otevření uloženého dotazu se nový záznam automaticky objeví ve výsledku."
      ]
    },
    {
      nadpis: "Filtrace a řazení v datovém listu",
      minuty: 2,
      body: [
        "Rychlé řazení sloupců: v `Datovém listu` tabulky, dotazu i formuláře lze na kartě `Domů → Seřadit a filtrovat` (nebo přes šipku v záhlaví sloupce) okamžitě řadit `Vzestupně` (`A–Z`, od nejmenšího) či `Sestupně` (`Z–A`, od největšího); volba `Odebrat řazení` původní pořadí zruší.",
        "Víceúrovňové řazení v pohledu: v datovém listu se řadí zprava doleva podle pořadí klikání na sloupce, pro stabilní a opakovatelné řazení podle více kritérií (např. `Příjmení`, poté `Jméno`) je však přehlednější použít uložený dotaz.",
        "Filtr podle výběru (`Selection`): po označení konkrétní hodnoty nebo jen části textu v buňce nabízí tlačítko `Výběr` kontextové volby typu `Rovná se`, `Nerovná se`, `Obsahuje`, `Začíná na` nebo u čísel a datumů `Menší/Větší než`.",
        "Rozbalovací filtry v záhlaví: kliknutím na šipku v hlavičce sloupce otevřeme zaškrtávací seznam unikátních hodnot společně s podnabídkami `Textové filtry`, `Číselné filtry` nebo `Filtry data` (např. `Tento měsíc`, `Minulý rok`, `Mezi`).",
        "Filtr podle formuláře (`Filter by Form`): příkaz `Domů → Upřesnit → Filtr podle formuláře` změní mřížku na prázdný vzor, kam lze zapsat podmínky do více sloupců najednou (logické `AND`) a pomocí spodních záložek `Nebo` přidat alternativní sady podmínek (`OR`).",
        "Rozšířený filtr / řazení a přepínání: volba `Upřesnit → Rozšířený filtr / řazení` otevře návrhovou mřížku podobnou dotazu nad jedinou tabulkou (lze ji uložit jako plnohodnotný dotaz); aktivní filtr v datovém listu zapíná a vypíná tlačítko `Přepnout filtr`."
      ],
      priklady: [
        "Rychlý výběr z jednoho města: v tabulce `Zakaznici` klikneme na buňku `Brno`, zvolíme `Domů → Výběr → Rovná se \"Brno\"` a stavový řádek dole ihned ukáže indikátor `Filtrováno`.",
        "Podmínka OR ve Filtru podle formuláře: na první kartu `Hledat` zadáme do sloupce `Mesto` hodnotu `\"Praha\"`, dole přepneme na kartu `Nebo` a zadáme `\"Brno\"` se sloupcem `VIP = Ano`; tlačítko `Přepnout filtr` zobrazí všechny Pražany i VIP zákazníky z Brna."
      ]
    },
    {
      nadpis: "Návrh dotazu v mřížce QBE a překlad do SQL",
      minuty: 2.5,
      body: [
        "Založení dotazu v mřížce QBE: na kartě `Vytvoření` spustíme `Průvodce dotazem` (jednoduchý, křížový, duplicity, neshodné) nebo mnohem univerzálnější `Návrh dotazu`, kde do horní plochy přidáme potřebné tabulky či existující dotazy.",
        "Řádky návrhové mřížky QBE: spodní tabulka obsahuje řádky `Pole` (vybraný sloupec nebo výpočet, zástupná hvězdička `*` vybere všechna pole), `Tabulka` (zdroj), `Řadit` (`Vzestupně`/`Sestupně` – vyhodnocuje se zleva doprava!), `Zobrazit` (zaškrtnutí určuje viditelnost ve výsledku), `Kritéria` a `Nebo`.",
        "Skrytá pole pro řazení a podmínku: zrušením zaškrtnutí `Zobrazit` můžeme podle sloupce filtrovat nebo řadit, aniž by se tento pomocný sloupec sám objevil ve výsledné tabulce.",
        "Typy spojení tabulek (`JOIN`): existující relace se převezmou automaticky, případně lze spojení v dotazu vytvořit dočasně přetažením; dvojklik na spojovací čáru v `Vlastnostech spojení` přepíná `INNER JOIN` (volba 1 – jen shodné v obou tabulkách), `LEFT JOIN` (volba 2 – vše z levé) a `RIGHT JOIN` (volba 3 – vše z pravé).",
        "Přepnutí mezi QBE a SQL: každou změnu v mřížce `QBE` Access na pozadí okamžitě překládá do jazyka `SQL` a v `Zobrazení SQL` lze dotaz přímo číst nebo ručně upravovat; základní dotaz má kostru `SELECT sloupce FROM tabulka WHERE podminka ORDER BY razeni;`.",
        "Rozdíly mřížky QBE a čistého SQL: mřížka `QBE` usnadňuje vizuální spojování tabulek a automatické uvozování názvů, ale některé konstrukce – například `UNION` (sjednocení dvou tabulek pod sebe), poddotazy s `EXISTS` či `Pass-Through` dotazy – lze zapsat jedině přímo v `Zobrazení SQL`."
      ],
      priklady: [
        "Příklad vnitřního a levého spojení: s výchozím `INNER JOIN` vypíše dotaz `Zakaznici + Objednavky` pouze zákazníky, kteří již nakoupili; přepnutím na `LEFT JOIN` (volba 2) vypíše všechny zákazníky včetně těch, kteří mají 0 objednávek.",
        "Překlad QBE do Access SQL: výběr jmen a cen nad `500` seřazených sestupně zapíše Access v `Zobrazení SQL` jako `SELECT Nazev, Cena FROM Zbozi WHERE Cena > 500 ORDER BY Cena DESC;`."
      ]
    },
    {
      nadpis: "Kritéria, logika AND/OR a zástupné znaky Access vs. SQL",
      minuty: 2,
      body: [
        "Kombinace logických podmínek AND a OR: podmínky zapsané v mřížce `QBE` do stejného řádku (`Kritéria`) musí platit současně (logický součin `AND`), zatímco podmínky zapsané do různých řádků (`Kritéria` a řádek `Nebo`) stačí splnit alternativně (logický součet `OR`).",
        "Pozor na opakování podmínek u řádků Nebo: chceme-li vybrat knihy z roku `2025` od autora `Čapka` nebo `Viewegha`, musíme podmínku `2025` zapsat do obou řádků (`Kritéria` i `Nebo`), jinak by se rok `2025` uplatnil jen u prvního autora.",
        "Relační operátory a oddělovače typů: používají se operátory `=`, `<>` (nerovno), `<`, `>`, `<=`, `>=`, dále `Between ... And ...`, `In (\"Praha\"; \"Brno\")`, `Is Null` a `Is Not Null`; textové konstanty se píšou do uvozovek `\"text\"` a data do mřížek `#31.12.2026#` (v čistém `SQL` pak v americkém či ISO formátu `#12/31/2026#` nebo `#2026-12-31#`).",
        "Zástupné znaky klasického Accessu (režim ANSI-89): s operátorem `Like` nahrazuje `*` libovolný počet znaků (včetně nuly), `?` právě jeden znak, `#` právě jednu číslici (`0–9`), `[a-k]` znak ze seznamu či rozsahu a `[!0-9]` vyloučení znaku.",
        "Zástupné znaky ANSI SQL-92: standardní relační databáze (a Access při zapnuté kompatibilitě `ANSI-92` nebo v dotazech přes `ADO`) používají místo `*` znak procenta `%` a místo `?` podtržítko `_` (např. `LIKE 'Jan%'`, `LIKE 'Karel_'`), zatímco Access v `QBE` s nimi ve výchozím nastavení nepracuje.",
        "Oddělovač parametrů ve funkcích a výrazech: zatímco v `Zobrazení SQL` se seznamy argumentů oddělují čárkou `,`, v českém prostředí `QBE` mřížky, ověřovacích pravidel a formulářů se v rámci funkcí (např. `IIf(podminka; ano; ne)`) používá podle regionálního nastavení středník `;`."
      ],
      priklady: [
        "Správné použití zástupných znaků v Accessu: podmínka `Like \"Nov*\"` najde `Novák`, `Novotný` i `Nový`; podmínka `Like \"PSČ 1## ??\"` vyhledá pětimístný text začínající `PSČ 1`, dvě číslice, mezeru a dva libovolné znaky.",
        "Porovnání dotazu na rozsah dat: kritérium `Between #1.1.2026# And #31.12.2026#` (případně v SQL `>= #2026-01-01# AND <= #2026-12-31#`) vybere záznamy v celém roce 2026 včetně krajních dnů.",
        "Hledání chybějících hodnot: výraz `Is Null` v kritériu najde prázdná pole (např. nedoplněný e-mail), zatímco `= \"\"` kontroluje pouze prázdný textový řetězec a `Null` hodnoty nezachytí."
      ]
    },
    {
      nadpis: "Výběrový, výpočtový a souhrnný dotaz (SELECT)",
      minuty: 2.5,
      body: [
        "Výběrový dotaz (`Select Query`): nejzákladnější typ dotazu (`SELECT ... FROM ...`), který z propojených tabulek vrací požadované sloupce a filtrované řádky, umožňuje odstranit duplicity vlastností dotazu `Jedinečné hodnoty = Ano` (`SELECT DISTINCT`) nebo omezit výstup přes `Nejvyšší hodnoty` (`SELECT TOP 5`).",
        "Výpočtová pole v dotazu: do řádku `Pole` zapíšeme název nového sloupce, dvojtečku a výraz se jmény původních polí v hranatých závorkách (např. `CenaCelkem: [Mnozstvi]*[CenaZaKus]`), případně s funkcemi `IIf()`, `Round()`, `DateDiff()`, `Year()` či operátorem spojení textu `&`.",
        "Aktivace souhrnného (agregačního) dotazu: kliknutím na ikonu `Souhrny` (`Σ`) na kartě `Návrh dotazu` přibude v QBE mřížce řádek `Souhrny`, jehož výchozí hodnota `Seskupit podle` (`GROUP BY`) spojí řádky se shodnou hodnotou v daném sloupci.",
        "Agregační funkce v řádku Souhrny: nad numerickými či ostatními sloupci lze nastavit funkce `Součet` (`Sum`), `Průměr` (`Avg`), `Minimum` (`Min`), `Maximum` (`Max`), `Počet` (`Count` – `Count(*)` počítá všechny řádky včetně `Null`, `Count([Pole])` jen neprázdné), `První` nebo `Poslední`.",
        "Klíčový rozdíl mezi Kde (`WHERE`) a `HAVING`: v souhrnném dotazu vyhodnocuje `Kde` (`WHERE` v SQL) podmínku před seskupením jednotlivých řádků (pole s `Kde` nelze zobrazit!), kdežto kritérium zapsané ke sloupci s `Sum`/`Count` vytváří SQL klauzuli `HAVING` filtrující až hotové skupiny.",
        "Chyby s hranatými závorkami a pojmenováním: pokud v dotazu zmíníte sloupec s mezerou bez závorek nebo pojmenujete vypočítaný sloupec stejně jako zdrojové pole (např. `Cena: [Cena]*1.21`), Access nahlásí chybu cyklického odkazu."
      ],
      priklady: [
        "Výpočtové pole s podmínkou: `SlevaKategorie: IIf([Celkem] >= 5000; \"VIP\"; \"Standard\")` v QBE zařadí objednávku do kategorie a `CelkemSDPH: Round([Cena]*1.21; 2)` zaokrouhlí částku na haléře.",
        "Souhrnný dotaz s WHERE i HAVING: chceme-li součet tržeb podle měst za rok 2026 pouze pro města s obratem nad `100 000 Kč`, má sloupec `Mesto` v řádku Souhrny `Seskupit podle`, `Castka` má `Součet` s kritériem `> 100000` (`HAVING`) a `Rok` má volbu `Kde` s kritériem `2026` (`WHERE`).",
        "Výběr TOP 3 nejdražších produktů: v QBE nastavíme u `Cena` řazení `Sestupně` a na pásu karet `Vrátit: 3` (odpovídá `SELECT TOP 3 ... ORDER BY Cena DESC`)."
      ]
    },
    {
      nadpis: "Akční dotazy – vytvářecí, aktualizační, přidávací a odstraňovací",
      minuty: 2,
      body: [
        "Podstata a riziko akčních dotazů: na rozdíl od výběrových dotazů mění akční dotazy fyzická data v tabulkách nevratně – provedené změny nelze vzít zpět příkazem `Ctrl+Z`, proto se spouštějí červeným vykřičníkem `Spustit` (v navigačním podokně mají ikonu s vykřičníkem) až po předchozím otestování v `Datovém listu` a zálohování.",
        "Vytvářecí dotaz (Make-Table Query): vytvoří z výsledku dotazu úplně novou samostatnou tabulku (v SQL `SELECT sloupce INTO NovaTabulka FROM Zdroj WHERE ...`); hodí se pro historické snímky, archivaci uzavřeného roku nebo zrychlení složitých sestav nad statickými daty (nová tabulka však nemá primární klíč ani relace).",
        "Aktualizační dotaz (Update Query): hromadně mění existující hodnoty jednoho či více sloupců vybraných řádků (v SQL `UPDATE Tabulka SET Pole = NovyVyraz WHERE Podminka`); v QBE přibude řádek `Aktualizovat na`, kam se píše nový výraz nebo hodnota.",
        "Přidávací dotaz (Append Query): připojí řádky vybrané dotazem na konec jiné existující tabulky (`INSERT INTO CilovaTabulka (Sloupec1, ...) SELECT ... FROM Zdroj WHERE ...`); v QBE se objeví řádek `Přidat k`, přičemž datové typy zdrojových a cílových polí musí být kompatibilní.",
        "Odstraňovací dotaz (Delete Query): trvale smaže všechny řádky vyhovující podmínce (`DELETE FROM Tabulka WHERE Podminka`); při zapnuté referenční integritě buď mazání záznamů s podřízenými položkami zablokuje, nebo při zapnutém kaskádovém odstranění vymaže i je.",
        "Kontrola před spuštěním akce: nebezpečí hromadného přepsání celé tabulky vzniká zapomenutím klauzule `WHERE` (`Kritéria`); proto vždy nejdříve přepneme na `Zobrazení → Datový list` (ukáže pouze dotčené záznamy bez jejich změny) a teprve po ověření klikneme na `Spustit`.",
        "Bezpečnostní varování Trust Center: pokud databáze neleží v důvěryhodném umístění, Access při otevření zobrazí lištu `Zabezpečení` a akční dotazy v režimu zakázaného obsahu zablokuje."
      ],
      priklady: [
        "Hromadné zdražení o 10 % (UPDATE): `UPDATE Produkty SET Cena = [Cena]*1.1 WHERE Kategorie = \"Hardware\";` v `QBE` znamená vybrat pole `Cena` s `Aktualizovat na: [Cena]*1.1` a pole `Kategorie` s kritériem `\"Hardware\"`.",
        "Archivace starých objednávek (INSERT + DELETE): nejprve `Přidávací dotaz` zkopíruje objednávky starší než 5 let do tabulky `ArchivObjednavek` (`INSERT INTO ... SELECT ...`), a teprve po ověření počtu záznamů je `Odstraňovací dotaz` smaže z aktivní tabulky.",
        "Statický snímek měsíce (SELECT INTO): `Vytvářecí dotaz` uloží výsledky dotazu k 31. 12. do nové tabulky `Uzaverka_2026`, aby další změny cen v katalogu zpětně nezměnily historický report."
      ]
    },
    {
      nadpis: "Křížový, parametrický a speciální dotazy (TRANSFORM/PIVOT)",
      minuty: 2,
      body: [
        "Křížový dotaz (Crosstab Query): převádí dlouhý seznam záznamů do přehledné dvourozměrné matice obdobné kontingenční tabulce v Excelu, kde jsou řádky tvořeny jednou kategorií, sloupce druhou kategorií a průsečíky nesou vypočtené agregace.",
        "Struktura křížového dotazu v QBE a SQL: v `QBE` se zapínají řádky `Souhrny` a `Křížový tabulkový`, v němž musíte určit alespoň jedno `Záhlaví řádků` (`Seskupit podle`), přesně jedno `Záhlaví sloupců` (`Seskupit podle`) a přesně jednu `Hodnotu` (s funkcí `Sum`/`Count`/`Avg`); v SQL odpovídá konstrukce `TRANSFORM Sum(...) SELECT ... FROM ... GROUP BY ... PIVOT Sloupec;`.",
        "Parametrický dotaz (Parameter Query): místo pevně zapsaného kritéria v návrhu zobrazí uživateli při každém spuštění dialogové okno pro zadání hodnoty; v `QBE` se zapisuje text výzvy do hranatých závorek v řádku `Kritéria`, např. `[Zadejte město:]` nebo `Between [Od data:] And [Do data:]`.",
        "Pravidlo názvu parametru a typy: text výzvy v hranatých závorkách se nesmí shodovat s názvem žádného pole v tabulce (jinak se porovná sloupec sám se sebou); pro datumy a čísla lze v kartě `Návrh dotazu → Parametry` (`PARAMETERS` v SQL) určit datový typ parametru pro přesnou kontrolu vstupu.",
        "Speciální průvodcové dotazy: `Průvodce dotazem pro vyhledání duplicit` hledá opakované záznamy pomocí poddotazu či `GROUP BY ... HAVING Count(*) > 1`; `Průvodce dotazem pro vyhledání neshodných záznamů` odhalí záznamy bez vazby pomocí `LEFT JOIN` s podmínkou `Is Null` na cizím či primárním klíči druhé tabulky.",
        "Sjednocovací dotaz SQL (`UNION`): spojí řádky ze dvou a více dotazů se stejným počtem a pořadím sloupců pod sebe (`SELECT ... UNION SELECT ...` odstraňuje duplicity, `UNION ALL` ponechá všechny řádky); nelze ho zobrazit v mřížce `QBE`, zapisuje se čistě v `Zobrazení SQL`."
      ],
      priklady: [
        "Křížový dotaz prodejů po měsících: v SQL `TRANSFORM Sum([Castka]) SELECT [Prodejce] FROM [Prodeje] GROUP BY [Prodejce] PIVOT Month([Datum]);` zobrazí každého prodejce na jednom řádku a měsíce `1–12` jako sloupce s tržbou.",
        "Parametrické filtrování s částečnou shodou: kritérium `Like [Zadejte začátek příjmení:] & \"*\"` dovolí uživateli napsat jen `Nov` a Access zobrazí všechny záznamy začínající na `Nov`.",
        "Vyhledání zákazníků bez jediné objednávky: `SELECT Zakaznici.* FROM Zakaznici LEFT JOIN Objednavky ON Zakaznici.ID = Objednavky.ID_Zakaznika WHERE Objednavky.ID IS NULL;`."
      ]
    },
    {
      nadpis: "Závěr – bezpečná práce s dotazy a shrnutí SQL",
      minuty: 1,
      body: [
        "Přehled klíčových příkazů SQL: `SELECT` pro výběr a souhrny (`WHERE`, `GROUP BY`, `HAVING`, `ORDER BY`), `SELECT ... INTO` pro vytvářecí dotaz, `UPDATE ... SET` pro aktualizaci, `INSERT INTO` pro přidávání, `DELETE FROM` pro mazání a `TRANSFORM ... PIVOT` pro křížový dotaz.",
        "Hlavní syntaxe Accessu vs. standardu: Access v mřížce `QBE` vyžaduje uvozovky `\"...\"`, mřížky kolem dat `#...#`, středník `;` ve funkcích a zástupné znaky `*` a `?` (oproti `%` a `_` v `ANSI SQL-92`).",
        "Bezpečnost práce s daty: před spuštěním libovolného akčního dotazu vždy zkontrolujeme dotčené záznamy přepnutím do `Datového listu` a dbáme na existenci zálohy, protože změny nelze odvolat přes `Ctrl+Z`.",
        "Využití dotazů v aplikaci: dobře pojmenované parametrické a souhrnné dotazy (např. s předponou `q` nebo `qry`) tvoří čistou datovou vrstvu pro formuláře a sestavy, aniž by uživatelé přicházeli do styku s návrhem tabulek.",
        "Optimalizace výkonu dotazů: vázání formulářů a sestav na dotazy obsahující jen potřebné sloupce a filtrované řádky nad indexovanými poli výrazně zrychluje odezvu celé databáze."
      ],
      priklady: [
        "Typický maturitní úkol na dotazy: vytvořit výběrový dotaz spojující 3 tabulky s vypočítaným sloupcem `CenaCelkem`, parametrický dotaz podle období `Between [Od:] And [Do:]` a křížový dotaz tržeb po kategoriích a rocích.",
        "Nejčastější chyba a prevence: spuštění aktualizačního dotazu s překlepem v podmínce nebo zapomenutým kritériem – před kliknutím na `Spustit` (`!`) vždy ověřit počet řádků přes `Zobrazení → Datový list`."
      ]
    }
  ],
  doplnujici: [
    "Jaký je rozdíl mezi filtrováním přímo v tabulce (např. `Filtr podle formuláře`) a vytvořením samostatného `Výběrového dotazu`?",
    "Vysvětlete rozdíl mezi typy spojení `INNER JOIN`, `LEFT JOIN` a `RIGHT JOIN` na příkladu tabulek `Zakaznici` a `Objednavky`.",
    "Jak se liší zástupné znaky v klasickém MS Accessu (`*`, `?`, `#`) od standardu `ANSI SQL-92` a jaký je rozdíl mezi logikou `AND` a `OR` v mřížce `QBE`?",
    "Jaký je rozdíl mezi použitím volby `Kde` (`WHERE`) a podmínkou na agregačním sloupci (`HAVING`) v souhrnném dotazu?",
    "Proč jsou akční dotazy (`Aktualizační`, `Odstraňovací`, `Vytvářecí`, `Přidávací`) považovány za rizikové a jak je bezpečně otestujete před spuštěním?",
    "Jaká tři pole musíte povinně určit v návrhu `Křížového dotazu` a jak vypadá jeho ekvivalent v jazyce `Access SQL`?"
  ]
});

/* ============================ 16. MS Access – formuláře ============================ */
window.AS_QUESTIONS.push({
  id: 16,
  skupina: "Access",
  nazev: "MS Access – vytvoření formuláře s použitím průvodce a v návrhovém zobrazení",
  bloky: [
    {
      nadpis: "Úvod – význam formulářů a jejich datový zdroj",
      minuty: 1,
      body: [
        "Úloha formuláře v aplikaci: `Formulář` (Form) je hlavní grafické rozhraní mezi uživatelem a databází určené pro přehledné zobrazování, pohodlné zadávání, úpravu a mazání záznamů bez přímého otevírání surových tabulek.",
        "Ochrana a kontrola vstupu: formulář skrývá technické sloupce (např. umělá `ID` primárních klíčů), místo čísel cizích klíčů nabízí srozumitelné rozbalovací seznamy textů a chrání strukturu tabulek před nechtěným přejmenováním či smazáním sloupce uživatelem.",
        "Zdroj záznamů (`Record Source`): formulář může čerpat data přímo z `Tabulky` nebo lépe z `Dotazu`; použití dotazu dovoluje data předem seřadit, filtrovat, spojit údaje z více souvisejících tabulek i přidat vypočítané sloupce.",
        "Navigace a vyhledávání ve formuláři: ve spodní části okna formuláře se standardně zobrazuje navigační lišta s přechodem na první/předchozí/další/poslední/nový záznam, pořadím záznamu a vestavěným polem `Hledat`.",
        "Vstupní brána databáze: po nastavení úvodního formuláře (`Navigační formulář` nebo vlastní rozcestník) v `Soubor → Možnosti → Aktuální databáze → Zobrazit formulář` pracuje koncový uživatel výhradně v přehledném prostředí formulářů a sestav."
      ],
      priklady: [
        "Formulář nad tabulkou vs. nad dotazem: formulář pro zápis nového zákazníka může být vázán přímo na tabulku `Zakaznici`, kdežto formulář `Správa neuhrazených objednávek` se naváže na předem seřazený výběrový dotaz s podmínkou `Zaplaceno = False`.",
        "Zápis cizího klíče bez znalosti ID: obsluha v půjčovně nemusí pamatovat, že pan Novák má v tabulce `ID = 148`, protože ve formuláři vybere jeho jméno z `Pole se seznamem` a formulář automaticky uloží hodnotu `148` do cizího klíče."
      ]
    },
    {
      nadpis: "Rychlé nástroje a vytvoření formuláře pomocí průvodce",
      minuty: 2,
      body: [
        "Automatický formulář na jedno kliknutí: na kartě `Vytvoření → Formuláře` tlačítko `Formulář` vygeneruje kompletní sloupcový formulář ze zdrojové tabulky či dotazu označeného v navigačním podokně – a pokud má tabulka relaci `1:N`, rovnou vloží i vnořený datový podformulář.",
        "Další rychlé šablony karty Vytvoření: `Více položek` (Multiple Items) zobrazí více záznamů najednou v řádcích pod sebou s větším prostorem pro formátování než datový list; `Rozdělený formulář` (Split Form) spojí detail jednoho záznamu nahoře a synchronizovaný datový list dole pro rychlé přepínání.",
        "Speciální typy formulářů: `Navigace` vytváří moderní přepínací menu aplikace se záložkami vlevo či nahoře, `Prázdný formulář` a `Návrh formuláře` poskytují čisté plátno a `Modální dialog` slouží pro zadávání parametrů.",
        "Spuštění a kroky Průvodce formulářem: tlačítko `Průvodce formulářem` (Form Wizard) v prvním kroku umožní vybrat konkrétní pole dokonce z více propojených tabulek nebo dotazů najednou pomocí tlačítek `>` a `>>`.",
        "Hierarchie a rozložení v průvodci: při výběru polí z nadřízené i podřízené tabulky nabídne průvodce v druhém kroku volbu `Zobrazit data podle` a způsob propojení (`Formulář s podformulářem` nebo dvě `Propojená okna`); ve třetím kroku pak zvolíte rozložení (`Sloupcový`, `Tabulkový`, `Datový list` nebo `Zarovnaný`).",
        "Dokončení a následná úprava: v posledním kroku pojmenujete hlavní formulář (i případný podformulář, např. `fObjednavka` a `fPolozky_sub`) a přepnete buď rovnou do zadávání dat, nebo do `Návrhového zobrazení` k doladění detailů."
      ],
      priklady: [
        "Kdy použít Rozdělený formulář: pro evidenci zaměstnanců či produktů, kde potřebujete nahoře přehledně upravovat všechny položky vybraného člověka a dole v tabulce rychle filtrovat a klikat na další jména.",
        "Výhoda průvodce oproti čistému návrhu: průvodce během 20 sekund automaticky vytvoří vázaná pole, popisky i funkční podformulář se správným propojením klíčů, což v návrhu šetří zdlouhavé ruční vkládání."
      ]
    },
    {
      nadpis: "Režimy zobrazení a oddíly formuláře v návrhovém zobrazení",
      minuty: 2.5,
      body: [
        "Tři hlavní pohledy na formulář: `Formulářové zobrazení` slouží pro ostrý provoz a práci s daty; `Zobrazení rozložení` (Layout View) zobrazuje živá data současně s možností přesouvat pole, měnit šířky sloupců a ladit motivy barev; `Návrhové zobrazení` (Design View) skrývá data a nabízí mřížku s plnou kontrolou nad oddíly, souřadnicemi, událostmi a nevázanými prvky.",
        "Struktura oddílů v návrhovém zobrazení: každý formulář má povinný oddíl `Podrobnosti` a volitelné páry `Záhlaví / Zápatí formuláře` (v kontextovém menu pravého tlačítka) a `Záhlaví / Zápatí stránky` (pro případný tisk formuláře).",
        "Záhlaví formuláře (Form Header): zobrazuje se jednou v horní části okna nad záznamy a při prohlížení zůstává pevně nahoře (při tisku jen na první stránce); vkládáme sem název formuláře, logo firmy, vyhledávací pole a navigační či akční tlačítka.",
        "Podrobnosti (Detail): hlavní pracovní oddíl obsahující samotná datová pole záznamu; ve výchozím nastavení `Výchozí zobrazení: Jeden formulář` ukazuje jeden záznam na plochu, v režimu `Souvislé formuláře` se oddíl `Podrobnosti` zopakuje pod sebou pro každý záznam.",
        "Zápatí formuláře (Form Footer): zobrazuje se trvale u spodního okraje formuláře pod oddílem Podrobnosti; slouží pro souhrnné výpočty nad celým formulářem (např. `=Sum([Castka])`, `=Count(*)`) nebo potvrzovací tlačítka (`Uložit a zavřít`).",
        "Záhlaví a zápatí stránky (Page Header/Footer): na obrazovce ve `Formulářovém zobrazení` nejsou vidět, uplatní se výhradně při tisku formuláře či v náhledu tisku nahoře a dole na každé vytištěné straně."
      ],
      priklady: [
        "Úprava formuláře z průvodce v Návrhu: po vytvoření formuláře průvodcem přepneme na `Návrhové zobrazení`, zvětšíme `Záhlaví formuláře`, vložíme do něj logo a tlačítko pro přidání nového záznamu a do `Zápatí formuláře` doplníme počítadlo záznamů `=Count(*)`.",
        "Rozdíl mezi Jeden formulář a Souvislé formuláře: u `Jednoho formuláře` zabere záznam celou obrazovku se svisle rozloženými poli a obrázky; u `Souvislých formulářů` srovnáme pole do jednoho vodorovného řádku v `Podrobnostech`, takže pod sebou vidíme desítky záznamů jako v přehledném seznamu."
      ]
    },
    {
      nadpis: "Ovládací prvky – textové pole, pole se seznamem a tlačítka",
      minuty: 3,
      body: [
        "Rozdělení ovládacích prvků podle vazby: `Vázané prvky` (Bound) mají ve vlastnosti `Zdroj ovládacího prvku` název sloupce z tabulky/dotazu a data zobrazují i ukládají; `Nevázané prvky` (Unbound, např. popisky, čáry, vyhledávací box) nejsou napojeny na tabulku; `Vypočítané prvky` začínají rovnítkem `=` a zobrazují výsledek výrazu (nelze je přímo editovat).",
        "Popisek (`Label`) a Textové pole (`Text Box`): `Popisek` nese neměnný statický text (název políčka či nadpis), `Textové pole` je základní prvek pro zadávání a zobrazení textu, čísel, datumů i vzorců (např. `=[Cena]*[Mnozstvi]` nebo `=[Jmeno] & \" \" & [Prijmeni]`).",
        "Pole se seznamem a Seznam: slouží pro pohodlný výběr cizího klíče bez chybného přepisování `ID`; v průvodci prvkem (`Combo Box` / `List Box`) zvolíme zdrojovou tabulku nebo dotaz, přičemž `Pole se seznamem` se rozbaluje po kliknutí a umožňuje i vyhledávání psaním, kdežto `Seznam` zabírá pevnou výšku a zobrazuje více položek najednou.",
        "Triky nastavení Pole se seznamem: na kartě vlastností `Formát` a `Data` nastavíme např. `Zdroj řádku` z dotazu `SELECT ID, Nazev FROM Kategorie ORDER BY Nazev`, `Počet sloupců: 2`, `Šířky sloupců: 0cm;4cm` a `Vázaný sloupec: 1` – uživatel tak vidí čitelný název, ale do databáze se uloží číselné `ID`.",
        "Logické a skupinové prvky: pro hodnoty `Ano/Ne` vkládáme `Zaškrtávací políčko` (Check Box) nebo `Přepínač`; pro výběr jedné z několika pevných číselných možností (např. stav objednávky `1=Nová`, `2=Odeslána`, `3=Zrušena`) slouží `Skupina možností` (Option Group), a pro rozdělení desítek polí do přehledných záložek `Karta` (Tab Control).",
        "Příkazové tlačítko (`Button`): po vložení se spustí `Průvodce příkazovým tlačítkem`, který bez psaní kódu vytvoří vložené makro pro navigaci záznamy (`Další`, `Přidat nový`, `Odstranit`, `Uložit`), otevření jiného formuláře, tisk sestavy nebo zavření okna; pokročilou logiku řeší makra či události `VBA`.",
        "Podmíněné formátování a další prvky: na kartě `Formát → Podmíněné formátování` lze nastavit dynamické obarvení `Textového pole` podle hodnoty (např. červeně při stavu `Po splatnosti`); pro vkládání obrázků se dnes upřednostňuje moderní prvek `Obrázek` vázaný na cestu k souboru či přílohu před těžkopádným objektem `OLE`."
      ],
      priklady: [
        "Výpočet a formát na formuláři: vypočítané `Textové pole` v podrobnostech má `Zdroj ovládacího prvku` nastavený na `=[Mnozstvi]*[JednotkovaCena]` a `Formát` na `Měna`; uživatel hodnotu nemůže přepsat, ale po změně množství se sama přepočítá.",
        "Pole se seznamem pro rychlé hledání záznamu: nevázané `Pole se seznamem` v záhlaví formuláře vytvořené v průvodci volbou „Vyhledat záznam ve formuláři na základě vybrané hodnoty“ umožní okamžitě skočit na hledaného zákazníka.",
        "Zákaz změny primárního klíče: u `Textového pole` zobrazujícího `ID_Zakaznika` typu `Automatické číslo` nastavíme na kartě `Data` vlastnost `Uzamčeno: Ano` a `Povoleno: Ne` (nebo jej zeštíhlíme a zašedíme), aby nemátlo uživatele."
      ]
    },
    {
      nadpis: "Podformuláře pro vztahy 1:N a propojení polí",
      minuty: 3,
      body: [
        "Smysl podformuláře (`Subform`): v relační databázi potřebujeme často upravovat jeden nadřízený záznam a k němu současně patřící podřízené záznamy ze strany `N` relace `1:N` (např. hlavička objednávky a její jednotlivé položky, nebo čtenář a jeho výpůjčky).",
        "Princip kontejneru a vnořeného objektu: podformulář je samostatný objekt formuláře (často v zobrazení `Datový list` nebo `Souvislé formuláře`), který je do hlavního formuláře vložen pomocí ovládacího prvku `Podformulář/podsestava`.",
        "Automatické filtrování přes vazební vlastnosti: synchronizaci zajišťují na kartě `Data` ovládacího prvku podformuláře vlastnosti `Propojit hlavní pole` (Link Master Fields – `PK` nadřízeného formuláře) a `Propojit podřízená pole` (Link Child Fields – `FK` v podformuláři).",
        "Děje při změně záznamu v hlavním formuláři: když uživatel přelistuje na jinou objednávku, podformulář se automaticky přefiltruje jen na její položky; při přidání nového řádku v podformuláři se cizí klíč `FK` doplní zcela automaticky ze záznamu v hlavním formuláři.",
        "Tvorba a přenos součtů z podformuláře: chceme-li v hlavním formuláři ukázat celkovou cenu všech položek podformuláře, vložíme do zápatí podformuláře skryté či viditelné pole `txtSoucet` se vzorcem `=Sum([Cena]*[Mnozstvi])` a z hlavního formuláře na něj odkážeme výrazem `=[fPolozky_sub].[Form]![txtSoucet]`.",
        "Pozor na vícenásobné podformuláře: na jeden hlavní formulář lze vložit i více podformulářů (např. do karet prvku `Karta`), vždy je však nutné zachovat již existující hlavní záznam před zadáním podřízeného řádku."
      ],
      priklady: [
        "Faktura s položkami: hlavní formulář `fFaktury` v zobrazení `Jeden formulář` zobrazí číslo faktury, datum a zákazníka (`Pole se seznamem`); uprostřed leží podformulář `fPolozkyFaktury` jako `Datový list`, kde se přidávají řádky zboží přes `Propojit hlavní/podřízená pole: id_faktury`.",
        "Ošetření prázdného součtu funkcí `Nz`: pokud nová faktura nemá v podformuláři ještě žádnou položku, odkaz na součet vrací prázdnou hodnotu; zabalením do `=Nz([fPolozky_sub].[Form]![txtSoucet]; 0)` zobrazíme přehledně `0 Kč` místo chyby `#Chyba`."
      ]
    },
    {
      nadpis: "Seznam vlastností (F4), pořadí prvků a ergonomie rozhraní",
      minuty: 2.5,
      body: [
        "Práce se Seznamem vlastností (`F4`): panel `Seznam vlastností` zobrazuje atributy právě označeného objektu (celý formulář, konkrétní oddíl nebo vybraný ovládací prvek) rozdělené přehledně na karty `Formát`, `Data`, `Událost`, `Jiné` a `Vše`.",
        "Klíčové vlastnosti celého formuláře: kliknutím na černý čtvereček v levém horním rohu pravítek vybereme celý formulář; na kartě `Data` můžeme nastavit `Povolit úpravy`, `Povolit přidávání`, `Povolit odstraňování` nebo `Zadávání dat: Ano` (formulář pouze pro vkládání nových záznamů), na kartě `Formát` pak `Automatické vystředění` a `Překryvný` (Pop Up) / `Modální` okno.",
        "Rozložení a seskupení prvků: na kartě `Uspořádat` lze vybrané prvky zarovnat, sjednotit jejich rozměry a spojit je do pevné `Skládané` nebo `Tabulkové` mřížky rozložení, takže při posunu nebo roztažení drží čisté zarovnání.",
        "Ukotvení prvků (`Anchoring`): vlastnost `Vodorovné/Svislé ukotvení` řídí chování ovládacích prvků při změně velikosti okna aplikace – např. podformulář nebo poznámkové pole roztažené pomocí `Roztáhnout dolů a doprava` plynule využije celou šířku monitoru.",
        "Pořadí prvků (`Tab Order`): v kartě `Návrh formuláře → Pořadí prvků` (případně tlačítko `Automatické pořadí`) nastavíme sekvenci, v jaké skáče kurzor mezi políčky po stisku kláves `Tab` a `Enter`; u needitovatelných vypočítaných polí nastavíme `Zarážka tabulátoru: Ne`.",
        "Validace na formuláři a události: na kartě `Událost` lze na akce `Před aktualizací` (Before Update) nebo `Po kliknutí` (On Click) navázat kontrolní makro či `VBA` proceduru, která ověří soulad dvou polí (např. zda datum odjezdu následuje po datu příjezdu) ještě před zápisem do tabulky."
      ],
      priklady: [
        "Formulář pouze pro čtení (katalog): nastavením vlastností formuláře `Povolit úpravy: Ne`, `Povolit přidávání: Ne` a `Povolit odstraňování: Ne` změníme běžný formulář v bezpečný prohlížeč dat, kde uživatel nemůže nic omylem přepsat.",
        "Ergonomie rychlého přepisování z faktur: správné nastavení `Pořadí prvků` zleva doprava a shora dolů a vyřazení zámku či tlačítek z tabulátoru (`Zarážka tabulátoru: Ne`) dovolí účetní vyplnit celý doklad bez jediného sáhnutí na myš."
      ]
    },
    {
      nadpis: "Závěr – zásady tvorby uživatelsky přívětivého formuláře",
      minuty: 1,
      body: [
        "Kombinace průvodce a návrhového zobrazení: optimální pracovní postup začíná vygenerováním kostry formuláře pomocí `Průvodce formulářem` (včetně podformuláře) a pokračuje v `Zobrazení rozložení` či `Návrhovém zobrazení` doplněním logiky, zarovnání a designu.",
        "Správné využití oddílů a prvků: `Záhlaví formuláře` nese název a ovládací lištu, `Podrobnosti` obsahují vázané prvky a podformuláře, `Zápatí formuláře` součty a akční tlačítka, přičemž cizí klíče vždy schováváme za `Pole se seznamem`.",
        "Konzistence a ergonomie: logické `Pořadí prvků` pro klávesnici, přiměřené rozložení do tabulkových mřížek či záložek prvku `Karta`, čitelné popisky s diakritikou a vizuální oddělení vypočítaných (uzamčených) polí brání uživatelským chybám.",
        "Bezpečnost a integrita na vstupu: omezení nežádoucího mazání vlastnostmi formuláře (`Povolit odstraňování`), ochrana uzamčených polí `ID` a výpočtové kontroly pomocí událostí doplňují ověřovací pravidla z tabulek.",
        "Role v celém systému: promyšlený formulář sjednocuje dotazy a tabulky do intuitivní aplikace, kterou zvládne ovládat i uživatel bez jakékoli znalosti `SQL` či relačního modelu."
      ],
      priklady: [
        "Typický maturitní scénář: vytvořit hlavní formulář `Objednavka` s `Polem se seznamem` pro výběr zákazníka, vložit podformulář `PolozkyObjednavky`, doplnit tlačítka `Nový záznam` a `Tisk sestavy` a v zápatí spočítat celkovou částku.",
        "Nejčastější chyba v návrhu: zapomenuté nastavení `Šířky sloupců: 0cm;4cm` u `Pole se seznamem` (uživatel pak vidí jen číselná ID) nebo přetažení polí myší bez úpravy `Pořadí prvků`, takže kurzor při stisku `Tab` chaoticky přeskakuje."
      ]
    }
  ],
  doplnujici: [
    "Jaký je rozdíl mezi režimy `Formulářové zobrazení`, `Zobrazení rozložení` a `Návrhové zobrazení` a kdy který z nich použijete?",
    "Vysvětlete účel všech pěti oddílů formuláře (`Záhlaví/Zápatí formuláře`, `Záhlaví/Zápatí stránky`, `Podrobnosti`) a rozdíl mezi `Jedním formulářem` a `Souvislými formuláři`.",
    "Jak nakonfigurujete `Pole se seznamem` (`Combo Box`), aby uživateli zobrazovalo textový název položky, ale do tabulky ukládalo číselný cizí klíč?",
    "Jakým způsobem propojíte hlavní formulář s podformulářem u relace `1:N` a jak zobrazíte součet hodnot z podformuláře v hlavním formuláři?",
    "Co znamenají pojmy `vázaný`, `nevázaný` a `vypočítaný` ovládací prvek a uveďte konkrétní příklad každého z nich.",
    "K čemu slouží `Seznam vlastností` (`F4`) a dialog `Pořadí prvků` (`Tab Order`) při ladění ergonomie formuláře?"
  ]
});

/* ============================ 17. MS Access – sestavy ============================ */
window.AS_QUESTIONS.push({
  id: 17,
  skupina: "Access",
  nazev: "MS Access – vytvoření sestavy s použitím průvodce a v návrhovém zobrazení",
  bloky: [
    {
      nadpis: "Úvod – úloha sestav a porovnání s formuláři",
      minuty: 1,
      body: [
        "Účel sestavy (Report): databázový objekt určený k přehlednému formátování, seskupování, výpočtu mezisoučtů a profesionálnímu tisku nebo elektronickému exportu (např. do `PDF`) nad aktuálními daty z tabulek či dotazů.",
        "Srovnání sestavy a formuláře: formulář je interaktivní objekt pro práci na obrazovce (zadávání a úpravy jednotlivých záznamů), zatímco sestava je výstupní dokument pouze pro čtení optimalizovaný pro stránkovaný výstup desítek až tisíců řádků s hlavičkami, skupinami a součty.",
        "Datový zdroj sestavy: stejně jako formulář čerpá sestava data z `Tabulky` nebo výhodněji z `Dotazu` (často parametrického nebo výběrového se spojením tabulek, aby v sestavě místo cizích klíčů byly čitelné názvy a předpočítané řádky).",
        "Čtyři režimy zobrazení sestavy: `Zobrazení sestavy` (plynulé zobrazení na obrazovce bez konců stránek, podporuje klikací filtry), `Náhled tisku` (Print Preview – přesný obraz vytištěných stránek včetně okrajů a čísel stran), `Zobrazení rozložení` (úprava šířek nad živými daty) a `Návrhové zobrazení`.",
        "Praktické využití v organizacích: daňové doklady a faktury, skladové výdejky a inventury, ceníky zboží tříděné podle kategorií, vysvědčení, přehledy tržeb po měsících či adresní štítky na zásilky."
      ],
      priklady: [
        "Sestava nad parametrickým dotazem: fakturační sestava `rFaktura` navázaná na parametrický dotaz s otázkou `[Zadejte číslo faktury:]` před otevřením náhledu tisku vyžádá číslo a ihned připraví čisté `PDF` pro jediný doklad.",
        "Rozdíl Zobrazení sestavy vs. Náhled tisku: v `Zobrazení sestavy` uživatel vidí souvislý seznam a může kliknout pravým tlačítkem pro rychlý filtr, ale teprve `Náhled tisku` ukáže skutečné rozvržení na listy `A4` a správně vyhodnotí počet stran `[Pages]`."
      ]
    },
    {
      nadpis: "Tvorba sestavy pomocí průvodce a šablony štítků",
      minuty: 2,
      body: [
        "Rychlé vytvoření na kartě Vytvoření: tlačítko `Sestava` vygeneruje okamžitý tabulkový výpis z vybrané tabulky či dotazu včetně základního číslování stran a součtů; `Prázdná sestava` a `Návrh sestavy` otevírají čistý list bez předgenerovaných prvků.",
        "Krok 1 a 2 Průvodce sestavou (Report Wizard): nejprve vybereme jednu či více tabulek/dotazů a požadovaná pole (`>`, `>>`); v druhém kroku můžeme přidat jednu nebo více úrovní seskupení (`Grouping`, např. nejprve podle `Kategorie`, pod ní podle `Výrobce`, případně u datumu po letech či měsících přes `Možnosti seskupení`).",
        "Krok 3 – řazení a souhrny v průvodci: určíme pořadí řazení podřízených záznamů až podle 4 polí (`Vzestupně`/`Sestupně`) a kliknutím na tlačítko `Možnosti souhrnu` necháme Access automaticky vygenerovat výpočty `Součet` (`Sum`), `Průměr` (`Avg`), `Minimum` a `Maximum` i procentní podíl skupiny na celku.",
        "Krok 4 a 5 – rozložení a orientace: průvodce nabízí tři struktury rozložení (`Odsazené` / Stepped s odskokem podskupin, `Blokové` / Block a `Osnova` / Outline), orientaci papíru `Na výšku` (Portrait) nebo `Na šířku` (Landscape) pro široké tabulky a volbu názvu před zobrazením náhledu či návrhu.",
        "Průvodce štítky (`Labels`): specializovaný nástroj na kartě `Vytvoření → Sestavy → Štítky` pro tvorbu samolepicích adresních štítků, čárových kódů nebo jmenovek; obsahuje databázi standardních rozměrů archů (např. Avery Zweckform) a umožní naklikat více sloupců na jeden štítek včetně mezer a zalomení řádků.",
        "Úpravy po dokončení průvodce: výstup průvodce nebývá v češtině ideálně zalomený (často ořezává delší nadpisy nebo používá anglické popisky souhrnů `Sum`), proto téměř vždy navazuje ruční doladění šířek, popisků a zarovnání v `Zobrazení rozložení` nebo `Návrhovém zobrazení`."
      ],
      priklady: [
        "Seskupení ceníku v průvodci: při tvorbě sestavy `KatalogZbozi` přidáme úroveň seskupení `NazevKategorie`, řazení podle `Cena` a v `Možnostech souhrnu` zaškrtneme `Průměr` pro průměrnou cenu kategorie; zvolíme orientaci `Na šířku`, aby se vešly všechny sloupce.",
        "Adresní štítky z databáze zákazníků: v průvodci `Štítky` vybereme formát `Avery J8160` (21 štítků na A4), na první řádek vložíme `[Jmeno] [Prijmeni]`, na druhý `[Ulice]` a na třetí `[PSC] [Mesto]` – Access automaticky vytvoří vícesloupcovou sestavu."
      ]
    },
    {
      nadpis: "Sedm oddílů sestavy v návrhovém zobrazení",
      minuty: 3,
      body: [
        "Přehled hierarchie sedmi oddílů: oproti formuláři má sestava navíc oddíly pro skupiny; jednotlivé oddíly se zapínají a vypínají v kontextovém menu pravého tlačítka (`Záhlaví/Zápatí sestavy`, `Záhlaví/Zápatí stránky`) a v podokně `Seskupit, seřadit a souhrny`.",
        "Záhlaví sestavy (Report Header): tiskne se pouze jednou na začátku celé sestavy na první straně; obsahuje hlavní nadpis dokumentu, logo organizace, datum vygenerování nebo popis vybraného parametru.",
        "Záhlaví stránky (Page Header): opakuje se nahoře na každé stránce sestavy (výchozí vlastností `Záhlaví stránky` celého dokumentu lze nastavit výjimku `Ne u záhlaví sestavy`); slouží pro názvy sloupců tabulky nad daty.",
        "Záhlaví skupiny (Group Header): tiskne se vždy na začátku každé nové skupiny hodnot seskupovacího pole (např. `Záhlaví Kategorie` nebo `Záhlaví Oddělení`); zobrazuje název či identifikaci dané skupiny před výpisem jejích řádků.",
        "Podrobnosti (Detail): hlavní tělo opakované pro každý jednotlivý záznam spadající do aktuální skupiny; obsahuje textová pole navázaná na sloupce tabulky nebo dotazu zarovnaná do sloupců pod hlavičku stránky.",
        "Zápatí skupiny (Group Footer): tiskne se ihned po posledním záznamu každé skupiny; je hlavním místem pro mezisoučty a statistiky skupiny (`=Sum([Castka])`, `=Count(*)`) oddělené případnou vodorovnou čárou.",
        "Zápatí stránky a Zápatí sestavy: `Zápatí stránky` (Page Footer) leží dole na každé straně pro číslo stránky a datum tisku, zatímco `Zápatí sestavy` (Report Footer) se vytiskne pouze jednou až na úplném konci výpisu za poslední skupinou a nese celkový součet všech záznamů."
      ],
      priklady: [
        "Kam umístit jaký součet: v sestavě prodejů podle poboček patří `=Sum([Trzba])` v `Zápatí Pobocka` jako mezisoučet jedné pobočky, zatímco stejný vzorec `=Sum([Trzba])` v `Zápatí sestavy` vypočítá celkovou tržbu celé firmy za všechny pobočky.",
        "Číslování stran v Zápatí stránky: textové pole s výrazem `=\"Strana \" & [Page] & \" z \" & [Pages]` využívá vestavěné proměnné `[Page]` (aktuální strana) a `[Pages]` (celkový počet stran v náhledu tisku)."
      ]
    },
    {
      nadpis: "Seskupování, řazení a stránkování skupin",
      minuty: 2.5,
      body: [
        "Podokno Seskupit, seřadit a souhrny: na kartě `Návrh sestavy` tlačítko `Seskupit a seřadit` otevře spodní panel, kde lze kdykoli přidávat úrovně `Přidat seskupení` a `Přidat řazení`, měnit jejich pořadí šipkami nebo přidat výpočty bez nutnosti spouštět průvodce znovu.",
        "Rozšířené možnosti seskupení (`Více >>`): po rozbalení řádku seskupení lze zvolit vlastní intervaly – u textu seskupit např. podle prvního znaku (`A`, `B`, `C` pro telefonní seznam), u čísel po desítkách či stovkách a u datumu po rocích, čtvrtletích, měsících nebo týdnech.",
        "Zapnutí oddílů skupiny: v dolním podokně přepínač `se záhlavím oddílu / bez záhlaví oddílu` a `se zápatím oddílu / bez zápatí oddílu` řídí, zda se v návrhu sestavy zobrazí pás `Záhlaví skupiny` a `Zápatí skupiny`; řazení uvnitř skupiny určuje vnořený řádek `Přidat řazení`.",
        "Udržení skupiny pohromadě (`Keep Together`): v menu `Více >>` nebo ve vlastnostech oddílu lze nastavit `Udržet celou skupinu pohromadě na jedné stránce` (případně `Udržet záhlaví a první záznam pohromadě`), aby na konci stránky nezůstal osamocený nadpis kategorie bez dat (`vdova/sirotek`).",
        "Vynucení nové stránky (`Force New Page`): na kartě vlastností `Formát` u oddílu `Záhlaví skupiny` nebo `Zápatí skupiny` lze nastavit `Před oddílem` či `Po oddílu`, což zajistí vytištění každé faktury, třídy nebo oddělení na samostatný list papíru.",
        "Opakování záhlaví skupiny při přetečení: vlastnost `Opakovat oddíl` (`Ano`) u `Záhlaví skupiny` zařídí, že pokud se dlouhá skupina rozdělí na dvě stránky, název skupiny se automaticky zopakuje i nahoře na navazující stránce."
      ],
      priklady: [
        "Tisk vysvědčení nebo faktur v jedné dávce: sestava vypisuje žáky seřazené podle tříd a u `Zápatí skupiny Zákazník` (nebo `Žák`) nastavíme vlastnost `Vynutit novou stránku: Po oddílu`, takže každá osoba začne vždy čistě na nové stránce.",
        "Seskupení objednávek po měsících: v podokně `Seskupit a seřadit` přidáme seskupení podle pole `DatumObjednavky` a v `Více >>` zvolíme `po měsících`; Access automaticky vytvoří skupiny `Leden 2026`, `Únor 2026` atd."
      ]
    },
    {
      nadpis: "Výpočty, mezisoučty a průběžný součet v sestavě",
      minuty: 3,
      body: [
        "Vypočítaná pole v podrobnostech: v oddílu `Podrobnosti` vkládáme `Textová pole` se vzorcem začínajícím `=` nad hodnotami aktuálního řádku (např. `=[Cena]*[Mnozstvi]*(1-[Sleva])`); pro správné zobrazení částky nastavíme na kartě `Formát` vlastnost `Měna`.",
        "Zásadní pravidlo pro agregace v zápatí: funkce `=Sum(...)`, `=Avg(...)`, `=Count(...)`, `=Min(...)` a `=Max(...)` v `Zápatí skupiny` nebo `Zápatí sestavy` nesmí odkazovat na jméno jiného vypočítaného ovládacího prvku v podrobnostech, ale vždy přímo na jména polí datového zdroje!",
        "Proč odkaz na prvek selhává: pokud máte v podrobnostech textové pole `txtRadekCena` se vzorcem `=[Cena]*[Mnozstvi]` a do zápatí napíšete `=Sum([txtRadekCena])`, Access nezná prvek `txtRadekCena` jako sloupec datové sady a zeptá se na parametr; správný zápis je `=Sum([Cena]*[Mnozstvi])` nebo přesun výpočtu už do zdrojového dotazu.",
        "Procentní podíl skupiny na celku: pokud má celkový součet v `Zápatí sestavy` název `txtCelkem`, může textové pole v `Zápatí skupiny` spočítat podíl skupiny výrazem `=Sum([Castka])/[txtCelkem]` s formátem `Procento`.",
        "Průběžný součet (`Running Sum`): na kartě vlastností `Data` textového pole lze přepnout volbu `Průběžný součet` z výchozího `Ne` na `Přes skupinu` (sčítá postupně v rámci skupiny a pak se vynuluje) nebo `Přes vše` (kumuluje částku od začátku do konce celé sestavy).",
        "Číslování řádků pomocí Průběžného součtu: vložíme-li do oddílu `Podrobnosti` textové pole s výrazem `=1` a nastavíme mu `Průběžný součet: Přes skupinu` (nebo `Přes vše`), získáme elegantní automatické pořadové číslování položek `1, 2, 3…` bez jediného řádku kódu."
      ],
      priklady: [
        "Oprava špatného Sum v zápatí sestavy: když sestava při otevření vyhodí dialog `Zadejte hodnotu parametru txtSoucetRadku`, přepíšeme součet v zápatí z `=Sum([txtSoucetRadku])` na `=Sum([Pocet]*[Cena])` a chyba zmizí.",
        "Pořadové číslo položek na faktuře: v `Podrobnosti` vedle názvu zboží vložíme malé textové pole `Zdroj ovládacího prvku: =1`, `Průběžný součet: Přes skupinu` a formát `0\".\"`, což vytiskne čisté pořadí `1.`, `2.`, `3.` pro každou fakturu znovu od jedničky."
      ]
    },
    {
      nadpis: "Vzhled tisku, grafy, podsestavy a export do PDF",
      minuty: 2.5,
      body: [
        "Nastavení stránky a eliminace prázdných stran: na kartě `Vzhled stránky` určujeme velikost papíru (`A4`), orientaci a okraje; nejčastější příčinou každé druhé prázdné stránky je překročení dostupné šířky – součet šířky plátna návrhu plus levý a pravý okraj musí být menší nebo roven `21 cm` (na výšku) či `29,7 cm` (na šířku).",
        "Dynamická výška a skrývání duplicit: pro dlouhé textové poznámky zapínáme u textových polí i u oddílu `Podrobnosti` vlastnost `Lze zvětšit: Ano` (Can Grow) a `Lze zmenšit: Ano` (Can Shrink), aby se text neořezal; u opakujících se údajů můžeme zapnout `Skrýt duplicity: Ano` (Hide Duplicates).",
        "Čitelnost a vizuální úprava: vlastnost `Střídavá barva pozadí` (Alternate Back Color) v oddílu `Podrobnosti` vytvoří jemné pruhování tabulky („zebru“), a pro zvýraznění odchylek či záporných zůstatků slouží `Podmíněné formátování`.",
        "Vložení Podsestavy a Moderního grafu: pomocí prvku `Podformulář/podsestava` vložíme související detailní tabulku (např. seznam kontaktů pobočky přes `Propojit hlavní/podřízená pole`); prvek `Moderní graf` (Modern Chart) v záhlaví či zápatí sestavy pak přehledně vizualizuje sloupce nebo podíly.",
        "Řešení prázdných dat a ošetření nul: v události sestavy `Při prázdných datech` (On No Data) lze zobrazit přátelskou hlášku a tisk zrušit, zatímco funkce `Nz([Hodnota]; 0)` a `IIf([Count]=0; 0; ...)` chrání výrazy před dělením nulou (`#Děl/0!`).",
        "Export a distribuce sestavy: přímo z pásu karet `Náhled tisku` nebo `Externí data` lze sestavu vytisknout na tiskárnu, vyexportovat jedním kliknutím do formátu `PDF` nebo `XPS` (zachová písmo, barvy i ohraničení pro zaslání e-mailem), případně převést strukturu do `.rtf` (Word) nebo Excelu."
      ],
      priklady: [
        "Odstranění prázdných sudých stran před odevzdáním: na stránce A4 na výšku (`21 cm`) s levým i pravým okrajem `1,5 cm` zbývá pro plátno `18 cm`; zúžíme-li v `Návrhu` pravý okraj plátna z `18,5 cm` na `17,8 cm`, prázdné strany okamžitě zmizí.",
        "Automatická faktura do PDF: přes kartu `Náhled tisku → PDF nebo XPS` uložíme sestavu jako `Faktura_2026_042.pdf`, která má zamčené rozvržení a na libovolném počítači bez Accessu vypadá identicky."
      ]
    },
    {
      nadpis: "Závěr – kontrola sestavy před tiskem a odevzdáním",
      minuty: 1,
      body: [
        "Význam předběžné přípravy dat: čistá a rychlá sestava stojí na kvalitním zdrojovém dotazu, který spojí příslušné tabulky, přeloží cizí klíče na názvy a odstraní zbytečné řádky ještě před stránkováním.",
        "Přehledná architektura sedmi oddílů: jasné rozlišení mezi jednorázovým `Záhlavím/Zápatím sestavy`, opakovaným `Záhlavím/Zápatím stránky`, skupinovým `Záhlavím/Zápatím skupiny` a řádky `Podrobností` je základem správné prezentace před komisí.",
        "Kontrola výpočtů a mezisoučtů: dodržení pravidla odkazování agregací `Sum`/`Count` na zdrojové sloupce (nikoli na vypočítaná pole), správné použití `Průběžného součtu` a kontrola formátu měny či procent eliminují chybová hlášení `#Chyba` a `#Název?`.",
        "Kontrola stránkování v Náhledu tisku: před finálním exportem do `PDF` vždy projdeme sestavu v `Náhledu tisku`, abychom ověřili, že nevznikají prázdné listy, neořezávají se dlouhé texty (`Lze zvětšit`) a zápatí nepadá přes okraj.",
        "Připravenost pro reálné nasazení: kombinace parametrických sestav, jasných nadpisů, stránkování `Strana X z Y` a jednoklikového exportu do `PDF` promění databázi v profesionální informační systém."
      ],
      priklady: [
        "Typický maturitní úkol na sestavy: vytvořit sestavu produktů seskupenou podle kategorií s mezisoučty počtu i průměrné ceny v `Zápatí skupiny`, celkovým součtem v `Zápatí sestavy`, číslováním stran `Strana [Page] z [Pages]` a čistým výstupem do `PDF`.",
        "Rychlý kontrolní test chyb před odevzdáním: zobrazit `Náhled tisku` na poslední stranu, zkontrolovat viditelnost všech znaků čísel (místo `###` rozšířit pole), ověřit absenci prázdných sudých stran a souhlas celkového součtu se součtem mezisoučtů."
      ]
    }
  ],
  doplnujici: [
    "Jaký je hlavní rozdíl mezi účelem `Formuláře` a `Sestavy` v MS Accessu a proč v sestavě nelze upravovat hodnoty?",
    "Vyjmenujte všech sedm oddílů sestavy a vysvětlete rozdíl mezi `Záhlavím sestavy`, `Záhlavím stránky` a `Záhlavím skupiny`.",
    "Proč funkce `=Sum([NazevOvladacihoPrvku])` v zápatí sestavy vyvolá dotaz na parametr a jak tento mezisoučet zapíšete správně?",
    "Jak dosáhnete toho, aby se každá skupina (např. jednotlivá faktura nebo oddělení) vytiskla vždy na nové stránce a neroztrhla se na dvě strany?",
    "Co způsobuje vznik každé druhé prázdné stránky při tisku sestavy a jak tuto chybu opravíte?",
    "K čemu slouží vlastnost `Průběžný součet` (`Running Sum`) a jak s její pomocí vytvoříte automatické číslování řádků ve skupině?"
  ]
});

/* ============================ 18. MS Access – relace 1:1, 1:N, M:N a import/export ============================ */
window.AS_QUESTIONS.push({
  id: 18,
  skupina: "Access",
  nazev: "MS Access – relace 1:1, 1:N, M:N, import (export) tabulek z MS Excelu a MS Accessu",
  bloky: [
    {
      nadpis: "Úvod – přehled kardinalit relací a výměna dat",
      minuty: 1,
      body: [
        "Pojem relace a kardinalita: `Relace` (Relationship) je trvalé propojení dvou tabulek přes společné klíčové sloupce, které vyjadřuje souvislosti reálného světa a definuje jejich násobnost (`kardinalitu`), tedy kolik záznamů jedné tabulky odpovídá záznamům druhé.",
        "Tři typy kardinalit vztahů: v relačních databázích rozlišujeme vazbu `1:1` (jeden ku jednomu), nejčastější vazbu `1:N` (jeden ku mnoha) a složitější vazbu `M:N` (mnoho ku mnoha), kterou je nutné před implementací v Accessu rozložit.",
        "Co určuje typ relace v Accessu: typ nevyplyne z přání uživatele v okně `Relace`, ale automaticky z indexů propojovaných polí – propojení dvou unikátních indexů vytváří `1:1`, propojení unikátního indexu (`PK`) s polem povolujícím duplicity (`FK`) vytváří `1:N`.",
        "Význam propojení pro databázi: správně navržené relace v okně `Relace` vynucují `Referenční integritu`, předvyplňují spojení v dotazech `QBE` a automaticky propojují hlavní formuláře s podformuláři.",
        "Potřeba importu a exportu: databáze zřídka žije izolovaně – velmi často přebírá starší seznamy z `MS Excelu` (`.xlsx`) či textových souborů (`.csv`), přebírá objekty z jiných databází `MS Access` (`.accdb`) nebo naopak dodává vyčištěná data zpět do Excelu pro manažerské grafy."
      ],
      priklady: [
        "Rozlišení typů relací ve škole: `Student ↔ Studentský průkaz` je `1:1`, `Třída ↔ Studenti` je `1:N` a `Studenti ↔ Kroužky` (jeden student chodí do více kroužků, kroužek navštěvuje více studentů) je `M:N`.",
        "Migrace z Excelu do Accessu: firma začínala evidovat objednávky v jednom sešitu `.xlsx`, ten však přerostl do neudržitelné podoby – importem a rozdělením do normalizovaných tabulek s relacemi získá spolehlivou databázi."
      ]
    },
    {
      nadpis: "Relace 1:1 a 1:N – konstrukce, klíče a integrita",
      minuty: 2,
      body: [
        "Relace 1:N (jedna ku mnoha): základní a nejběžnější vztah, kde jednomu záznamu v nadřízené (rodičovské) tabulce odpovídá `0`, `1` nebo více záznamů v podřízené tabulce, ale každý podřízený řádek patří nejvýše jednomu rodiči (např. `Oddeleni (1) → Zamestnanci (N)`).",
        "Implementace vazby 1:N: do podřízené tabulky přidáme sloupec cizího klíče (`FK`) se shodným datovým typem a velikostí jako má `PK` nadřízené tabulky a ponecháme mu vlastnost `Indexováno: Ano (duplicity povoleny)`; v okně Relace se zobrazí na koncích čáry symboly `1` a `∞`.",
        "Relace 1:1 (jedna ku jedné): každému záznamu tabulky A odpovídá nejvýše jeden záznam tabulky B a obráceně; technicky vznikne tehdy, mají-li obě propojovaná pole jedinečný index (`PK → PK` nebo `PK → FK` s nastaveným `Indexováno: Ano (bez duplicit)`).",
        "Praktické důvody pro použití 1:1: oddělení citlivých údajů pro omezení oprávnění (např. `Zamestnanec` veřejně vs. `Zamestnanec_Mzdy` jen pro účetní), oddělení volitelných či rozsáhlých polí s mnoha hodnotami `NULL` (např. `Osoba` ↔ `DrzitelZbrojnihoPrukazu`), nebo překonání limitu `255` sloupců jedné tabulky.",
        "Rozlišení nadřízené a podřízené strany u 1:1: pokud propojujete `PK` jedné tabulky na `PK` druhé, určuje směr vazby pořadí přetažení myší (z primární do podřízené tabulky), přičemž bez záznamu v primární tabulce nelze vytvořit doplňkový záznam v druhé.",
        "Chování referenční integrity u obou vazeb: zapnutím `Zajistit referenční integritu` Access hlídá, aby každý cizí klíč skutečně existoval v hlavní tabulce; u `1:1` navíc jedinečný index zabrání přiřazení druhého záznamu ke stejnému ID."
      ],
      priklady: [
        "Nastavení vazby 1:N v praxi: tabulka `Kategorie` má `id_kategorie` (`Automatické číslo`, `PK`), tabulka `Produkty` má `id_kategorie` (`Číslo – Dlouhé celé číslo`, `Indexováno: Ano (duplicity povoleny)`); přetažením vznikne vztah `1:N` se symbolem `1` u kategorií a `∞` u produktů.",
        "Vazba 1:1 pro citlivá data zaměstnance: tabulka `Zamestnanci` (`id_zam` jako `Automatické číslo`) se propojí s tabulkou `ZdravotniUdaje` (`id_zam` jako `Číslo – Dlouhé celé číslo` a zároveň nastavené jako `PK`); každý zaměstnanec tak může mít nejvýše jednu zdravotní kartu."
      ]
    },
    {
      nadpis: "Relace M:N – spojovací tabulka a složený primární klíč",
      minuty: 3,
      body: [
        "Proč nejde přímá vazba M:N: v mnoha situacích souvisí více záznamů tabulky A s více záznamy tabulky B (např. `Objednávky ↔ Produkty`, `Knihy ↔ Autoři`, `Herci ↔ Filmy`); relační model však neumožňuje vložit do jedné buňky seznam více `ID`, protože by porušil `1. normální formu`.",
        "Princip spojovací (vazební) tabulky: vztah `M:N` se mezi tabulkami A a B vždy realizuje vložením třetí spojovací tabulky (Junction / Associative Table), která nese minimálně dva cizí klíče (`FK_A` odkazující na `PK` tabulky A a `FK_B` odkazující na `PK` tabulky B).",
        "Rozklad na dvě relace 1:N: vložením spojovací tabulky vzniknou dvě standardní vazby `1:N` směřující z vnějších tabulek dovnitř ke spojovací tabulce (`TabulkaA (1) → (∞) Spojovací (∞) ← (1) TabulkaB`), na obou lze bez potíží zapnout referenční integritu.",
        "Atributy vztahu ve spojovací tabulce: spojovací tabulka často nenese jen dvojici klíčů, ale i vlastní data popisující samotné propojení – např. v `PolozkyObjednavky` leží `Mnozstvi` a `JednotkovaCena`, v `ZapsanePredmety` leží `Semestr` a `Znamka`, v `KnihyAutori` pak `PoradiAutora`.",
        "Primární klíč spojovací tabulky: označíme-li oba cizí klíče `[FK_A, FK_B]` společně jako složený primární klíč, databáze zaručí, že stejný produkt nemůže být na jedné objednávce dvakrát na dvou řádcích; chceme-li však opakování v čase dovolit (např. čtenář si stejnou knihu půjčí za rok znovu), zvolíme samostatné `Automatické číslo` jako `PK` tabulky `Vypujcky`.",
        "Použití v dotazech a formulářích: dotaz nad `M:N` vždy obsahuje všechny tři tabulky (např. `Objednavky → PolozkyObjednavky → Produkty`) a ve formulářích se `M:N` řeší vložením podformuláře nad spojovací tabulkou, kde druhý cizí klíč vybíráme `Polem se seznamem`."
      ],
      priklady: [
        "E-shop – Objednávky a Produkty: tabulky `Objednavky` (`id_obj`) a `Produkty` (`id_prod`) propojíme spojovací tabulkou `PolozkyObjednavky` s poli `id_obj` (`FK`), `id_prod` (`FK`), `mnozstvi` a `prodejni_cena`, přičemž `[id_obj, id_prod]` tvoří složený primární klíč.",
        "Školní knihovna – Čtenáři a Knihy: stejný čtenář si může tutéž knihu vypůjčit letos i za rok, proto spojovací tabulka `Vypujcky` nemá složený klíč `[id_ctenare, id_knihy]`, ale vlastní `id_vypujcky` (`Automatické číslo`) doplněné o `datum_od` a `datum_do`."
      ]
    },
    {
      nadpis: "Správa relací v Accessu, vícenásobné vazby a řešení chyb",
      minuty: 2.5,
      body: [
        "Úprava rozložení okna Relace: na kartě `Databázové nástroje → Relace` můžeme tabulky přeskládat do logické struktury, skrýt neaktuální tabulku bez jejího smazání (`Skrýt tabulku`) a kliknutím na `Všechny relace` zobrazit kompletní schéma i se skrytými vazbami; rozložení lze uložit nebo vytisknout přes `Zpráva relací`.",
        "Vícenásobné relace na tutéž tabulku: pokud má jedna tabulka dva různé cizí klíče mířící do stejné číselníkové tabulky (např. v tabulce `Lety` pole `ID_LetisteOdletu` a `ID_LetistePriletu` míří do `Letiste`), musíme v okně Relace přidat tabulku `Letiste` podruhé – Access ji automaticky pojmenuje jako alias `Letiste_1` a každé propojení spojí zvlášť.",
        "Reflexivní (rekurzivní) relace: tabulka může být propojena i sama se sebou při přidání své druhé kopie v okně Relace – typicky tabulka `Zamestnanci`, kde cizí klíč `ID_Nadrizeneho` ukazuje na `ID_Zamestnance` v téže tabulce.",
        "Výchozí typ spojení v relacích: v okně `Upravit relace` tlačítko `Typ spojení` nastaví předvolbu (`INNER`, `LEFT` nebo `RIGHT JOIN`), kterou Access následně automaticky použije v každém nově navrhovaném dotazu nad těmito tabulkami.",
        "Chyba zamčené tabulky a neshody typů: Access odmítne vytvořit či upravit relaci, pokud je některá z tabulek otevřena v jiném okně; stejně tak selže zapnutí referenční integrity, liší-li se datové typy či velikosti klíčů (např. `Krátký text` vs. `Dlouhé celé číslo`).",
        "Řešení chyby existujících neplatných dat: pokud v podřízené tabulce už leží záznamy s hodnotou `FK`, která v nadřízené tabulce chybí (často po nedbalém importu z Excelu), Access integritu nezapne; nápravou je spuštění dotazu `Neshodné záznamy` (`LEFT JOIN ... WHERE PK Is Null`), oprava či doplnění chybějících rodičů a opětovné zapnutí integrity."
      ],
      priklady: [
        "Dvě cizí vazby na tabulku Osoby: v evidenci fotbalových zápasů má tabulka `Zapasy` sloupce `id_domaci` a `id_hoste`; do okna `Relace` vložíme tabulku `Tymy` dvakrát (`Tymy` a `Tymy_1`) a každou propojíme se správným sloupcem.",
        "Oprava po importu z Excelu před zapnutím relace: při zapnutí referenční integrity u importovaných dat hlásí Access porušení pravidel integrity – zjistíme, že v řádku 412 bylo u města překlepem jiné ID; po opravě přes dotaz pro neshodné záznamy integrita projde."
      ]
    },
    {
      nadpis: "Import a připojení tabulek z MS Excelu (.xlsx) a CSV",
      minuty: 3,
      body: [
        "Spuštění průvodce importem z Excelu: na kartě `Externí data → Nový zdroj dat → Ze souboru → Excel` vybereme zdrojový sešit (`.xlsx`, `.xlsm`, `.xls`) a zvolíme jeden ze tří režimů přenosu dat.",
        "Tři způsoby napojení na Excel: volba `Importovat zdrojová data do nové tabulky` zkopíruje data do samostatné tabulky Accessu (další změny v Excelu se neprojeví); `Připojit kopii záznamů k tabulce` přidá řádky na konec stávající tabulky se shodnou strukturou; `Propojit se zdrojem dat` vytvoří připojenou tabulku (Linked Table se zelenou ikonou šipky Excelu), která čte živý soubor `.xlsx`.",
        "Kroky a úskalí průvodce importem: vybereme konkrétní list nebo pojmenovanou oblast, zaškrtneme `První řádek obsahuje záhlaví sloupců`, zkontrolujeme a případně ručně opravíme odhadnuté datové typy u každého sloupce a v předposledním kroku určíme `Primární klíč` (vlastní unikátní sloupec, nové `Automatické číslo` od Accessu nebo bez klíče).",
        "Typické záludnosti dat z Excelu: Excel často ukládá smíšené hodnoty nebo čísla s nulou na začátku (`01200` u PSČ či IČO) jako obecný formát, který Access chybně naimportuje jako `Dvojitou přesnost` a ořízne nuly nebo vyhodí chyby konverze; proto musíme v průvodci sloupec explicitně přepnout na `Krátký text` a v Excelu odstranit sloučené buňky a prázdné mezisoučtové řádky.",
        "Import textových souborů `.csv` / `.txt`: na kartě `Externí data → Textový soubor` spouštíme průvodce pro strukturovaná data s oddělovači (`;`, `,` nebo tabulátor); v českém prostředí Excel ukládá `.csv` se středníkem `;` a v kódování `Windows-1250`, zatímco moderní systémy exportují v `UTF-8` s čárkou `,`.",
        "Správné kódování české diakritiky: pokud se po importu `.csv` objeví místo písmen `ěščřžýáíé` paznaky, klikneme v průvodci textovým souborem na tlačítko `Upřesnit` a nastavíme přesnou `Znakovou sadu` (`Unicode (UTF-8)` – kód `65001`, nebo `Středoevropské (Windows)` – `1250`), `Oddělovač polí` a `Kvalifikátor textu` (`\"`).",
        "Automatizace opakovaných importů: na závěrečné obrazovce průvodce lze zaškrtnout volbu `Uložit kroky importu`, čímž se definice uloží pro jednoklikové opakování na kartě `Externí data → Uložené importy` (např. při pravidelném měsíčním přebírání výpisů)."
      ],
      priklady: [
        "Rozdíl importu vs. připojené tabulky Excelu: importovaný ceník lze v Accessu plně upravovat, indexovat a zapnout mu referenční integritu; připojená tabulka Excelu se vždy automaticky aktualizuje při úpravě sešitu v Excelu, ale v Accessu na ní nelze měnit strukturu ani snadno upravovat záznamy.",
        "Častá chyba při importu CSV z webového e-shopu: e-shop vyexportoval objednávky v `UTF-8` s čárkou; bez přepnutí znakové sady na `UTF-8` pod tlačítkem `Upřesnit` Access zobrazí `DvoÅ™Ã¡k` místo `Dvořák`."
      ]
    },
    {
      nadpis: "Import z MS Accessu, dělení Frontend/Backend a export dat",
      minuty: 2.5,
      body: [
        "Import a připojení z jiného MS Accessu: volba `Externí data → Nový zdroj dat → Z databáze → Access` dovoluje vybrat cizí soubor `.accdb` či `.mdb` a hromadně z něj importovat nebo připojit objekty.",
        "Široké možnosti výběru objektů: na rozdíl od Excelu lze z jiného Accessu importovat nejen `Tabulky` (pod tlačítkem `Možnosti >>` dokonce s volbou `Definice a data` nebo `Pouze definice` pro zkopírování prázdné struktury), ale i `Dotazy`, `Formuláře`, `Sestavy`, `Makra`, `Moduly` a současně i `Relace`!",
        "Architektura Frontend / Backend: pro spolehlivou práci více uživatelů po síti se databáze rozděluje nástrojem `Databázové nástroje → Databáze Accessu` (Database Splitter) na sdílený `Backend` (soubor `data_be.accdb` na síťovém disku pouze s tabulkami a relacemi) a lokální `Frontend` (kopie `app_fe.accdb` u každého uživatele s připojenými tabulkami, dotazy, formuláři a sestavami).",
        "Správce připojených tabulek (Linked Table Manager): pokud se síťová cesta k backendové databázi změní (nebo se přesune zdrojový soubor `.xlsx`), přepojíme všechny připojené tabulky najednou přes `Externí data → Správce připojených tabulek` bez narušení dotazů a formulářů.",
        "Export dat do MS Excelu (`.xlsx`): v sekci `Externí data → Exportovat → Excel` vyexportujeme vybranou tabulku nebo dotaz; zaškrtnutí `Exportovat data s formátováním a rozvržením` zachová titulky, šířky sloupců i formáty měn a datumů a nabídne okamžité otevření v Excelu.",
        "Proč exportovat dotaz místo surové tabulky: export surové tabulky `Objednavky` přenese do Excelu jen nečitelné číselné cizí klíče (`id_zakaznika = 15`), kdežto export připraveného výběrového dotazu dodá úplné jméno zákazníka, město i vypočtené celkové ceny připravené pro kontingenční tabulku.",
        "Export do dalších formátů: stejným postupem lze tabulky či objekty vyexportovat do jiné databáze `.accdb`, do textového formátu `.csv` (s nastavením oddělovače a `UTF-8`), sestavy do `PDF`/`XPS` nebo formuláře a sestavy do formátu `.rtf` pro `MS Word`."
      ],
      priklady: [
        "Příklad rozdělení týmové databáze: 8 pracovníků skladu nemůže spolehlivě otevírat jediný sdílený `.accdb` soubor přes síť kvůli zpomalení a riziku poškození; po rozdělení uložíme `Sklad_be.accdb` na server a každý dostane vlastní rychlý `Sklad_fe.accdb` (či `.accde`).",
        "Přenos zkušebních šablon mezi projekty: při zakládání nové databáze naimportujeme z předchozího projektu přes `Možnosti >> → Pouze definice` prázdnou strukturu tabulky `CiselnikMest` a hotový úvodní formulář bez starých testovacích záznamů."
      ]
    },
    {
      nadpis: "Závěr – integrita propojených dat a best practices",
      minuty: 1,
      body: [
        "Syntéza všech tří typů relací: každý reálný informační systém v Accessu kombinuje `1:N` pro hlavní hierarchie, vzácnější `1:1` pro citlivé či oddělené doplňky a spojovací tabulky rozkládající `M:N` na dvojice vazeb `1:N`.",
        "Pravidla bezpečného importu dat: před importem z Excelu vyčistíme sloučené buňky a mezisoučty, v průvodci pohlídáme textové typy u PSČ/telefonů a u `.csv` vždy ověříme kódování `UTF-8` či `Windows-1250` a správný oddělovač.",
        "Postup po importu do tabulek: importovaná data ze surových tabulek rozdělíme do normalizovaných tabulek, doplníme primární a cizí klíče a až po kontrole sirotků zapneme `Referenční integritu`.",
        "Udržitelná týmová architektura: oddělení dat do `Backend` souboru a rozhraní do `Frontend` souboru spravovaného přes `Správce připojených tabulek` umožňuje bezpečný víceuživatelský provoz i snadnou aktualizaci formulářů.",
        "Efektivní výstup pro uživatele: propojení Accessu s Excelem a `PDF` přes export připravených dotazů a sestav dává organizaci to nejlepší z obou světů – bezpečnou relační evidenci v Accessu a pružnou analýzu či tiskové dokumenty v Excelu a PDF."
      ],
      priklady: [
        "Komplexní maturitní úloha na relace a import: naimportovat seznam studentů z `.xlsx` (správně nastavit rodné číslo/PSČ jako `Krátký text`), navrhnout vazbu `M:N` `Studenti ↔ Kroužky` přes spojovací tabulku `Clenstvi`, zapnout integritu a vyexportovat dotaz přihlášených do nového Excelu.",
        "Nejčastější chyba při importu a relacích: připojení Excelu jako připojené tabulky s očekáváním, že nad ní v Accessu půjde nastavit `Referenční integrita` (tu Access vynucuje pouze nad nativními lokálními či backendovými accessovskými tabulkami)."
      ]
    }
  ],
  doplnujici: [
    "Jak v MS Accessu poznáte, zda se mezi dvěma propojenými poli vytvoří relace `1:1`, nebo `1:N`?",
    "Proč v MS Accessu nelze vytvořit přímou relaci `M:N` mezi dvěma tabulkami a jak ji správně rozložíte pomocí spojovací tabulky?",
    "Kdy ve spojovací tabulce u `M:N` použijete složený primární klíč `[FK_A, FK_B]` a kdy je naopak nutné přidat samostatné `Automatické číslo`?",
    "Jak v okně `Relace` namodelujete situaci, kdy jedna tabulka odkazuje dvakrát na stejný číselník (např. město odletu a město příletu) nebo sama na sebe?",
    "Jaký je rozdíl mezi možnostmi `Importovat do nové tabulky`, `Připojit k tabulce` a `Propojit se zdrojem dat` při práci s `.xlsx` a jaké chyby hrozí u `.csv`?",
    "Co znamená rozdělení databáze na `Frontend` a `Backend` (`Database Splitter`) a jaké výhody přináší oproti sdílení jednoho souboru `.accdb`?"
  ]
});
