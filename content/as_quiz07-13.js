window.AS_QUIZ = window.AS_QUIZ || [];

/* ============================ 7. DTP, MS Publisher a Adobe InDesign ============================ */
window.AS_QUIZ.push({
  qid: 7,
  items: [
    {
      id: "7-01",
      typ: "abcd",
      otazka: "Jaký je hlavní konstrukční rozdíl mezi textovým editorem (`MS Word`) a DTP programem (`Adobe InDesign`, `MS Publisher`)?",
      moznosti: [
        "`MS Word` ukládá pouze do `.txt`, zatímco DTP programy ukládají výhradně do `.jpg`.",
        "`MS Word` pracuje primárně s proudovým textem shora dolů, kdežto DTP staví na přesných samostatných textových a grafických rámečcích na mřížce.",
        "DTP programy neumějí pracovat s písmy a umožňují vkládat pouze fotografie.",
        "`MS Word` podporuje tiskovou přípravu se spadávkou a `CMYK` lépe než `Adobe InDesign`."
      ],
      spravne: 1,
      vysvetleni: "Textový editor (`MS Word`) sází obsah jako plynulý proud textu shora dolů. DTP software využívá samostatné rámečky ukotvené na typografické mřížce a nabízí plnou předtiskovou kontrolu.",
      blok: 0
    },
    {
      id: "7-02",
      typ: "abcd",
      otazka: "Jaký barevný model a jaké minimální efektivní rozlišení fotografií vyžaduje profesionální ofsetový tisk?",
      moznosti: [
        "`CMYK` a efektivní rozlišení `300 DPI`",
        "`RGB` a efektivní rozlišení `72 PPI`",
        "`RGB` a efektivní rozlišení `300 DPI`",
        "`CMYK` a efektivní rozlišení `96 PPI`"
      ],
      spravne: 0,
      vysvetleni: "Tiskárny pracují se subtraktivním modelem tiskových barev `CMYK` (a případně přímými barvami `Pantone`) a pro ostrý tisk fotografií požadují `300 DPI` v cílové velikosti.",
      blok: 1
    },
    {
      id: "7-03",
      typ: "pn",
      otazka: "Spadávka (`bleed`, typicky `3 mm`) znamená přesah grafiky a pozadí za čistý okraj stránky, aby po ořezu v tiskárně nezůstaly u okrajů bílé proužky.",
      spravne: true,
      vysvetleni: "Gilotina při řezání papíru může mít drobnou mechanickou odchylku. Přesah `3 mm` (u velkoformátu `5 mm`) zaručí čistý tisk až do hrany papíru.",
      blok: 1
    },
    {
      id: "7-04",
      typ: "abcd",
      otazka: "Která trojice formátů představuje vektorovou grafiku vhodnou pro loga a ikony bez ztráty ostrosti při zvětšení?",
      moznosti: [
        "`.jpg`, `.png`, `.tiff`",
        "`.psd`, `.bmp`, `.gif`",
        "`.svg`, `.ai`, `.eps`",
        "`.pub`, `.indd`, `.docx`"
      ],
      spravne: 2,
      vysvetleni: "Vektorová grafika (`.svg`, `.ai`, `.eps`, vektorové `.pdf`) je popsána matematickými křivkami a lze ji libovolně zvětšovat. Formáty `.jpg`, `.png` či `.tiff` jsou rastrové (bitmapové).",
      blok: 1
    },
    {
      id: "7-05",
      typ: "abcd",
      otazka: "Jak se změnil životní cyklus programu `Microsoft Publisher` (`.pub`) a jeho alternativy `Affinity Publisher` do roku `2026`?",
      moznosti: [
        "`MS Publisher` nahradil `Adobe InDesign` jako hlavní nástroj tiskáren.",
        "`Affinity Publisher` je dostupný výhradně jako placená nadstavba uvnitř `MS Wordu`.",
        "Oba programy byly sloučeny do jediného bezplatného modulu v balíku `LibreOffice`.",
        "`MS Publisher` ukončil podporu v říjnu `2026` a byl odebrán z `Microsoft 365`, zatímco `Affinity` bylo koncem roku `2025` sjednoceno do bezplatné desktopové aplikace."
      ],
      spravne: 3,
      vysvetleni: "Microsoft ukončil podporu `Publisheru` v říjnu `2026` s doporučením přechodu na `Word`, `PowerPoint`, `Microsoft Designer` či třetí strany. `Affinity` od Serif/Canva se v roce `2025` sjednotilo do bezplatné aplikace (`.af`) se studii `Vector`, `Pixel` a `Layout`.",
      blok: 2
    },
    {
      id: "7-06",
      typ: "karta",
      otazka: "Jaké přípony souborů používají nativně `MS Publisher`, `Adobe InDesign` (včetně výměnného formátu) a `Scribus`?",
      odpoved: "`MS Publisher`: `.pub`; `Adobe InDesign`: `.indd` (šablona `.indt`, výměnný formát `.idml`); `Scribus`: `.sla`.",
      blok: 2
    },
    {
      id: "7-07",
      typ: "abcd",
      otazka: "Který nástroj v `Microsoft Publisheru` před exportem automaticky odhalí přetečený text, prázdné rámečky nebo obrázky s nízkým rozlišením?",
      moznosti: [
        "`Kontrola návrhu` (`Design Checker` na kartě `Soubor → Informace`)",
        "`Stavební bloky` na kartě `Vložení`",
        "`Stránka předlohy` na kartě `Zobrazení`",
        "`Korespondence` na horním pásu karet"
      ],
      spravne: 0,
      vysvetleni: "`Kontrola návrhu` (`Design Checker`) v Publisheru prověří běžné sazečské chyby podobně jako `Preflight` v InDesignu. Pro předání do tiskárny pak slouží `Uložit pro tiskárnu`.",
      blok: 3
    },
    {
      id: "7-08",
      typ: "pn",
      otazka: "V `Adobe InDesignu` slouží černá šipka `Nástroj pro výběr` (`V`) k přesunu a změně velikosti celého rámečku, zatímco bílá šipka `Přímý výběr` (`A`) upravuje kotevní body křivek nebo obsah uvnitř rámečku.",
      spravne: true,
      vysvetleni: "InDesign přísně rozlišuje mezi samotným rámečkem (ovládaným nástrojem `V`) a jeho vnitřním obsahem či uzlovými body cesty (ovládanými nástrojem `A`).",
      blok: 4
    },
    {
      id: "7-09",
      typ: "karta",
      otazka: "K čemu slouží `Rodičovské stránky` (`Parent Pages`, dříve `Vzorové stránky`) v `Adobe InDesignu`?",
      odpoved: "Uchovávají společné prvky opakující se na více stránkách publikace (záhlaví, zápatí, loga, mřížky a automatická čísla stránek vložená přes `Ctrl+Alt+Shift+N`).",
      blok: 4
    },
    {
      id: "7-10",
      typ: "abcd",
      otazka: "Co znamená červený symbol `+` na pravém dolním portu textového rámečku v `Adobe InDesignu` a jak se problém řeší?",
      moznosti: [
        "Obrázek uvnitř rámečku má příliš vysoké rozlišení nad `300 DPI`.",
        "Textový rámeček je zamčený na rodičovské stránce a nelze jej smazat.",
        "V rámečku je přetečený text, který se do něj nevešel; řešíme zvětšením rámečku, zmenšením písma nebo zřetězením do dalšího rámečku.",
        "Rámeček používá přímou barvu `Pantone` místo `CMYK`."
      ],
      spravne: 2,
      vysvetleni: "Červené `+` na výstupním portu indikuje přetečený text (`overset text`). Kliknutím na `+` nabereme pokračování textu a kliknutím do dalšího rámečku vytvoříme zřetězené textové rámečky.",
      blok: 5
    },
    {
      id: "7-11",
      typ: "abcd",
      otazka: "Proč se v `Adobe InDesignu` obrázky standardně vkládají příkazem `Soubor → Umístit` (`Ctrl+D`) jako propojené (`Linked`) místo kopírování přes `Ctrl+V`?",
      moznosti: [
        "Protože schránka `Ctrl+V` v systému Windows vůbec nepodporuje rastrovou grafiku.",
        "Propojené obrázky udržují soubor `.indd` malý, umožňují sledovat `efektivní PPI` v panelu `Vazby` a po úpravě originálu se jedním klikem aktualizují.",
        "Propojené obrázky se automaticky převedou na vektorové křivky bez ztráty kvality.",
        "Vložené obrázky přes `Ctrl+V` se v exportovaném `PDF` nikdy nevytisknou."
      ],
      spravne: 1,
      vysvetleni: "Příkaz `Umístit` (`Ctrl+D`) vytvoří čistou vazbu na originální soubor (`TIFF`/`PSD`/`AI`/`JPG`) v panelu `Vazby` (`Links`). Nevkládá data napřímo do `.indd`, takže zachovává správu barev i aktualizaci změn.",
      blok: 5
    },
    {
      id: "7-12",
      typ: "pn",
      otazka: "Zmenšíme-li v InDesignu fotografii vloženou na stránku na polovinu jejích původních rozměrů, její efektivní rozlišení (`Efektivní PPI` v panelu `Vazby`) klesne na polovinu.",
      spravne: false,
      vysvetleni: "Při zmenšení obrázku se stejný počet pixelů soustředí na poloviční šířku, takže `Efektivní PPI` se naopak zdvojnásobí. Rozlišení klesá při zvětšování obrázku nad `100 %`.",
      blok: 5
    },
    {
      id: "7-13",
      typ: "abcd",
      otazka: "Která funkce InDesignu shromáždí do jedné složky soubor `.indd`, použité fonty a všechny externě propojené obrázky pro předání jinému grafikovi či tiskárně?",
      moznosti: [
        "`Rychlý náhled` (klávesa `W`)",
        "`Obtékání textu` (`Text Wrap`)",
        "`Mřížka účaří` (`Baseline Grid`)",
        "`Sbalit` (`Soubor → Sbalit` / `Package`)"
      ],
      spravne: 3,
      vysvetleni: "Příkaz `Soubor → Sbalit` (`Package`) zkopíruje `.indd`, výměnné `.idml`, složku `Links` s propojenými obrázky, složku `Document fonts` i náhledové `PDF`, aby se vazby na jiném PC nerozpojily.",
      blok: 6
    },
    {
      id: "7-14",
      typ: "karta",
      otazka: "Do jakého tiskového standardu exportujeme propagační materiál v `InDesignu` pro ofsetovou tiskárnu a jaké dvě volby spadávky a značek musíme při exportu zapnout?",
      odpoved: "Exportujeme do tiskového standardu `PDF/X-1a` nebo `PDF/X-4` (v modelu `CMYK`), přičemž v dialogu exportu zapneme `Ořezové značky` a `Použít nastavení spadávky dokumentu` (`3 mm`).",
      blok: 6
    }
  ]
});

/* ============================ 8. MS Excel – prostředí, sešit, editace, adresace, formát, názvy ============================ */
window.AS_QUIZ.push({
  qid: 8,
  items: [
    {
      id: "8-01",
      typ: "abcd",
      otazka: "Který oddělovač argumentů funkcí a desetinný oddělovač používá standardní česká verze `MS Excel` oproti anglické verzi?",
      moznosti: [
        "Český Excel odděluje argumenty středníkem `;` a desetinná místa čárkou `,` (anglický používá čárku `,` a tečku `.`).",
        "Český Excel odděluje argumenty čárkou `,` a desetinná místa tečkou `.` stejně jako anglický.",
        "Český Excel odděluje argumenty dvojtečkou `:` a desetinná místa středníkem `;`.",
        "Český Excel vyžaduje psaní všech názvů funkcí výhradně anglicky."
      ],
      spravne: 0,
      vysvetleni: "V české lokalizaci Excelu oddělujeme argumenty funkcí středníkem `;` a desetinná čísla čárkou `,` (`=KDYŽ(A1>1,5; \"Ano\"; \"Ne\")`). V anglické verzi slouží k oddělení argumentů čárka `,` a k desetinným místům tečka `.`.",
      blok: 0
    },
    {
      id: "8-02",
      typ: "abcd",
      otazka: "Co způsobí přepnutí `Možností výpočtu` v `Soubor → Možnosti → Vzorce` z `Automatický` na `Ruční`?",
      moznosti: [
        "Excel zakáže používání jakýchkoli funkcí a povolí jen základní operátory `+ - * /`.",
        "Vzorce se přestanou po každé úpravě samy přepočítávat a nový výpočet se spustí až klávesou `F9` (nebo `Shift+F9` pro aktivní list).",
        "Excel vymaže všechny existující vzorce a převede je na pevné hodnoty.",
        "Sešit se automaticky uloží do binárního formátu `.xlsb`."
      ],
      spravne: 1,
      vysvetleni: "Režim `Ruční` je určen pro velmi rozsáhlé sešity, aby hromadné úpravy dat nebrzdil průběžný přepočet. Celkový přepočet pak uživatel vyvolá klávesou `F9`.",
      blok: 1
    },
    {
      id: "8-03",
      typ: "abcd",
      otazka: "Kolik sloupců a řádků má jeden pracovní list moderního sešitu `.xlsx`?",
      moznosti: [
        "`256` sloupců (`A–IV`) a `65 536` řádků",
        "`1 024` sloupců (`A–AMJ`) a `100 000` řádků",
        "`16 384` sloupců (`A–XFD`) a `1 048 576` řádků",
        "`32 768` sloupců (`A–XFD`) a `2 097 152` řádků"
      ],
      spravne: 2,
      vysvetleni: "Od formátu `.xlsx` (Excel 2007+) má každý list `16 384` sloupců (`A` až `XFD`) a `1 048 576` řádků. Starší binární formát `.xls` byl omezen na `256` sloupců a `65 536` řádků.",
      blok: 2
    },
    {
      id: "8-04",
      typ: "pn",
      otazka: "Standardní sešit Excelu s příponou `.xlsx` umožňuje bez varování ukládat a spouštět makra jazyka `VBA`.",
      spravne: false,
      vysvetleni: "Výchozí formát `.xlsx` z bezpečnostních důvodů makra nepodporuje a při uložení by je zahodil. Pro sešit s makry je nutné zvolit příponu `.xlsm` (nebo binární `.xlsb`).",
      blok: 2
    },
    {
      id: "8-05",
      typ: "karta",
      otazka: "K čemu slouží klávesové zkratky `F2`, `Alt+Enter` a `Ctrl+Enter` při editaci buněk v Excelu?",
      odpoved: "`F2` otevře existující obsah buňky k úpravě (`režim Upravit`), `Alt+Enter` vloží ruční zalomení řádku uvnitř jedné buňky a `Ctrl+Enter` zapíše zadanou hodnotu či vzorec najednou do celého označeného výběru.",
      blok: 3
    },
    {
      id: "8-06",
      typ: "abcd",
      otazka: "Co se stane s buňkou naformátovanou jako `Procenta`, když ji vymažete klávesou `Delete` a poté do ní zapíšete číslo `15`?",
      moznosti: [
        "Zobrazí se `15` v obecném formátu bez znaku `%`.",
        "Klávesa `Delete` smaže obsah i formát, takže buňka se resetuje.",
        "Buňka vyhodí chybu `#HODNOTA!`, protože po smazání očekává vzorec.",
        "Klávesa `Delete` smaže jen obsah a ponechá formát, takže se po zadání `15` zobrazí `1500 %` (pro čistý reset je nutno použít `Vymazat vše`)."
      ],
      spravne: 3,
      vysvetleni: "Klávesa `Delete` provádí pouze `Vymazat obsah`, nikoli smazání formátu. Zachovaný procentní formát vynásobí nově zapsané číslo stem, dokud nepoužijete `Domů → Vymazat → Vymazat vše`.",
      blok: 3
    },
    {
      id: "8-07",
      typ: "abcd",
      otazka: "Jaký vzorec musíte napsat do buňky `B2` v tabulce malé násobilky (`A2:A11` jsou řádkové činitele, `B1:K1` sloupcové činitele), aby šel jedním zkopírováním vyplnit do celé oblasti `B2:K11`?",
      moznosti: [
        "`=$A2*B$1`",
        "`=$A$2*$B$1`",
        "`=A$2*$B1`",
        "`=A2*B1`"
      ],
      spravne: 0,
      vysvetleni: "První činitel má zůstat vždy ve sloupci `A` a měnit řádek (`$A2`), druhý má zůstat v řádku `1` a měnit sloupec (`B$1`). Smíšenou adresaci přepínáme při psaní klávesou `F4`.",
      blok: 4
    },
    {
      id: "8-08",
      typ: "pn",
      otazka: "Při zápisu `3D odkazu` `=SUMA(Leden:Prosinec!C10)` Excel sečte buňku `C10` ze všech listů umístěných v sešitu souvisle mezi oušky `Leden` a `Prosinec` včetně.",
      spravne: true,
      vysvetleni: "Třírozměrný odkaz `PrvníList:PosledníList!Buňka` agreguje stejnou buňku či oblast napříč souvislým rozsahem sousedních listů v sešitu.",
      blok: 4
    },
    {
      id: "8-09",
      typ: "karta",
      otazka: "V jakém pořadí přepíná klávesa `F4` typy adresace při editaci buňky `A1` ve vzorci?",
      odpoved: "Opakovaný stisk klávesy `F4` cyklicky přepíná: `A1` (relativní) → `$A$1` (absolutní) → `A$1` (smíšená se zamčeným řádkem) → `$A1` (smíšená se zamčeným sloupcem) → `A1`.",
      blok: 4
    },
    {
      id: "8-10",
      typ: "abcd",
      otazka: "Jak se liší výchozí zarovnání v dialogu `Formát buněk` (`Ctrl+1`) a jak zapíšeme PSČ `01200`, aby Excel neodřízl úvodní nulu?",
      moznosti: [
        "Čísla se zarovnávají vlevo a text vpravo; pro `01200` stačí formát `Číslo`.",
        "Čísla se zarovnávají vpravo a text vlevo; pro zachování úvodní nuly nastavíme předem formát `Text` (`@`), zapíšeme apostrof `'01200`, nebo použijeme vlastní masku `00000`.",
        "Čísla i text se zarovnávají na střed; úvodní nulu uchovají jen uvozovky `\"01200\"`.",
        "Excel úvodní nulu nikdy neodřezává, pokud má buňka formát `Obecný`."
      ],
      spravne: 1,
      vysvetleni: "Ve výchozím `Obecném` formátu jdou čísla doprava a text doleva. Úvodní nulu zachová textový formát `@`, úvodní apostrof `'01200` (uloží text) nebo číselná maska `00000` (uchová číslo a jen ji zobrazí).",
      blok: 5
    },
    {
      id: "8-11",
      typ: "abcd",
      otazka: "Proč je v záhlaví tabulek vhodnější použít v `Ctrl+1 → Zarovnání` volbu `Na střed výběru` (`Center Across Selection`) než tlačítko `Sloučit a zarovnat na střed`?",
      moznosti: [
        "Protože sloučené buňky nelze barevně podbarvit ani ohraničit.",
        "Protože `Na střed výběru` automaticky zvětší písmo podle šířky celé stránky.",
        "Protože `Na střed výběru` opticky vycentruje nadpis přes více sloupců, aniž by fyzicky spojilo buňky a rozbilo třídění, filtrování nebo označování sloupců.",
        "Protože sloučené buňky nefungují při exportu do formátu `PDF`."
      ],
      spravne: 2,
      vysvetleni: "Fyzické sloučení buněk komplikuje označování celých sloupců, kopírování i práci s databázovými tabulkami. Volba `Na střed výběru` dosáhne totožného vzhledu bez zničení mřížky.",
      blok: 5
    },
    {
      id: "8-12",
      typ: "pn",
      otazka: "Nastavení vlastního číselného formátu `# ##0 \"ks\"` v dialogu `Ctrl+1` převede číslo v buňce na textový řetězec, takže jej funkce `SUMA` už nesečte.",
      spravne: false,
      vysvetleni: "Číselný formát mění výhradně vizuální zobrazení buňky, zatímco skutečná hodnota zůstává čistým číslem a lze ji bez omezení sčítat i násobit.",
      blok: 5
    },
    {
      id: "8-13",
      typ: "abcd",
      otazka: "Který název je v nástroji `Správce názvů` (`Ctrl+F3`) neplatný a Excel jej odmítne uložit?",
      moznosti: [
        "`Sazba_DPH_21`",
        "`_zaloha_2026`",
        "`CenikMaterial`",
        "`C4` nebo `Sazba DPH` (s mezerou)"
      ],
      spravne: 3,
      vysvetleni: "Definovaný název musí začínat písmenem nebo podtržítkem `_`, nesmí obsahovat mezery a nesmí být shodný s adresou existující buňky (jako např. `C4` či `DPH2`, protože sloupec `DPH` existuje!).",
      blok: 6
    },
    {
      id: "8-14",
      typ: "karta",
      otazka: "Jakou klávesovou zkratkou otevřete `Správce názvů` a jak se pojmenovaný odkaz chová při rozkopírování vzorce?",
      odpoved: "`Správce názvů` otevře zkratka `Ctrl+F3` (pro hromadné vytvoření ze záhlaví slouží `Ctrl+Shift+F3`). Definovaný název na buňku či oblast se ve vzorcích chová vždy jako **absolutní odkaz** (při kopírování se neposouvá).",
      blok: 6
    }
  ]
});

/* ============================ 9. MS Excel – řady, ochrana, podmíněné formátování, tisk ============================ */
window.AS_QUIZ.push({
  qid: 9,
  items: [
    {
      id: "9-01",
      typ: "abcd",
      otazka: "Jak se při tažení úchytem výplně (pravý dolní roh buňky) chová jedna buňka obsahující číslo `1` oproti jedné buňce s datem `1.1.2026`?",
      moznosti: [
        "Číslo `1` se při prostém tažení zkopíruje (`1, 1, 1...`, s `Ctrl` se zvyšuje o `+1`), zatímco datum `1.1.2026` se automaticky zvyšuje po dnech (`Ctrl` jej naopak zkopíruje).",
        "Číslo `1` i datum `1.1.2026` se při prostém tažení vždy zvyšují o `+1`.",
        "Číslo `1` i datum `1.1.2026` se při prostém tažení vždy jen zkopírují.",
        "Úchyt výplně funguje pouze pro text a pro čísla je nutné použít dialog `Řady`."
      ],
      spravne: 0,
      vysvetleni: "Jedna číselná buňka se při prostém tažení kopíruje a klávesa `Ctrl` vynutí inkrementaci (nebo vybereme dvě buňky pro určení kroku). U datumů, měsíců a textů s číslem (`Položka 1`) je tomu přesně naopak.",
      blok: 1
    },
    {
      id: "9-02",
      typ: "karta",
      otazka: "K čemu slouží funkce `Dynamické vyplňování` (`Flash Fill`) vyvolaná zkratkou `Ctrl+E`?",
      odpoved: "Podle jednoho či dvou ručně napsaných vzorů v sousedním sloupci automaticky rozpozná pravidlo transformace textu (např. spojení jména a příjmení, tvorba e-mailu, vytažení iniciál) a doplní celý sloupec bez jediného vzorce.",
      blok: 1
    },
    {
      id: "9-03",
      typ: "abcd",
      otazka: "Co vypíše dynamická funkce `=SEQUENCE(4; 1; 10; 5)` v Excelu 2021 / 365 a kdy může vrátit chybu `#PŘESAH!` (`#SPILL!`)?",
      moznosti: [
        "Vypíše `10, 11, 12, 13, 14` do jednoho řádku; chyba nastane při zadání kroku `5`.",
        "Vypíše sloupec `4` čísel `10; 15; 20; 25` pod sebe; chybu `#PŘESAH!` vrátí, pokud v některé z cílových buněk pod vzorcem překáží existující hodnota.",
        "Vypíše jedinou hodnotu `30` (součet řady); chyba nastane při prázdném listu.",
        "Vypíše náhodná čísla mezi `4` a `10` s krokem `5`."
      ],
      spravne: 1,
      vysvetleni: "Syntaxe zní `SEQUENCE(řádky; sloupce; začátek; krok)`, takže vytvoří `4` řádky v `1` sloupci od `10` s krokem `5`. Pokud jakákoli buňka v oblasti rozlití není prázdná, vznikne chyba `#PŘESAH!` (`#SPILL!`).",
      blok: 2
    },
    {
      id: "9-04",
      typ: "abcd",
      otazka: "Který typ řady zvolíte v dialogu `Domů → Vyplnit → Řady`, chcete-li vygenerovat posloupnost `2, 6, 18, 54...` (každý další člen je trojnásobkem předchozího)?",
      moznosti: [
        "`Lineární` s krokem `3`",
        "`Kalendářní` s jednotkou `Den`",
        "`Geometrický` s krokem `3`",
        "`Automatické vyplňování` s parametrem `Trend`"
      ],
      spravne: 2,
      vysvetleni: "`Lineární` řada krok přičítá (`+3`), kdežto `Geometrický` typ řady počáteční hodnotu krokem opakovaně násobí (`×3`).",
      blok: 2
    },
    {
      id: "9-05",
      typ: "abcd",
      otazka: "Proč po nastavení `Ctrl+1 → Zámek → Uzamčeno` na buňce se vzorcem lze tuto buňku stále bez problémů přepsat?",
      moznosti: [
        "Protože příznak `Uzamčeno` platí pouze pro textové buňky, nikoli pro vzorce.",
        "Protože před zamčením buňky je nutné nejprve zapnout šifrování celého sešitu.",
        "Protože zámek buněk platí až po exportu do `.pdf`.",
        "Protože ochrana je dvoukroková: nejprve odemkneme vstupní buňky a poté zapneme `Revize → Zamknout list` (bez zamčení listu příznak `Uzamčeno` nemá účinek)."
      ],
      spravne: 3,
      vysvetleni: "V novém sešitu mají příznak `Uzamčeno` všechny buňky ve výchozím stavu, ale aktivuje se teprve příkazem `Revize → Zamknout list`. Vstupním buňkám proto předtím musíme `Uzamčeno` odškrtnout.",
      blok: 3
    },
    {
      id: "9-06",
      typ: "pn",
      otazka: "Heslo nastavené v dialogu `Revize → Zamknout list` kryptograficky zašifruje soubor `.xlsx`, takže bez jeho znalosti nelze data z souboru nijak přečíst.",
      spravne: false,
      vysvetleni: "`Zamknout list` je pouze provozní ochrana proti nechtěnému přepsání vzorců a heslo je v XML struktuře `.xlsx` snadno odstranitelné. Skutečné kryptografické šifrování zajišťuje až `Soubor → Informace → Zamknout sešit → Zašifrovat pomocí hesla` (`AES`).",
      blok: 3
    },
    {
      id: "9-07",
      typ: "karta",
      otazka: "K čemu slouží volba `Skryto` (`Hidden`) na kartě `Ctrl+1 → Zámek` po aktivaci příkazu `Zamknout list`?",
      odpoved: "Po zamčení listu zůstává v buňce viditelný vypočtený výsledek, ale v řádku vzorců `fx` se uživateli nezobrazí zdrojový vzorec (chrání firemní logiku před zkopírováním).",
      blok: 3
    },
    {
      id: "9-08",
      typ: "abcd",
      otazka: "Máte označenou tabulku `A2:E100` (aktivní buňka `A2`) a chcete pomocí `Podmíněného formátování` podbarvit vždy celý řádek červeně, pokud je hodnota ve sloupci `E` menší než `0`. Jaký vzorec pravidla zadáte?",
      moznosti: [
        "`=$E2<0`",
        "`=E$2<0`",
        "`=$E$2<0`",
        "`=E2<0`"
      ],
      spravne: 0,
      vysvetleni: "Aby celý řádek sledoval tentýž kontrolní sloupec `E`, musíme zafixovat písmeno sloupce dolarem (`$E2`), zatímco číslo řádku zůstane relativní pro každý řádek `2..100`.",
      blok: 4
    },
    {
      id: "9-09",
      typ: "pn",
      otazka: "Ve `Správci pravidel` podmíněného formátování lze volbou `Zastavit, pokud platí` zajistit, aby se po splnění výše položeného pravidla již nevyhodnocovala následující pravidla pro tutéž oblast.",
      spravne: true,
      vysvetleni: "Pravidla se vyhodnocují shora dolů podle pořadí ve `Správci pravidel` a zaškrtnutí `Zastavit, pokud platí` ukončí aplikaci nižších kolidujících pravidel.",
      blok: 4
    },
    {
      id: "9-10",
      typ: "abcd",
      otazka: "Co znamenají přerušované modré čáry oproti plným modrým čarám v zobrazení `Náhled konců stránek` (`Page Break Preview`)?",
      moznosti: [
        "Přerušované čáry označují zamčené buňky a plné čáry odemknuté buňky.",
        "Přerušované čáry jsou automatické konce stránek vypočtené Excelem, plné čáry jsou ruční konce stránek vložené nebo posunuté uživatelem.",
        "Přerušované čáry se vytisknou jako ohraničení, plné čáry se netisknou.",
        "Plné čáry ohraničují kontingenční tabulku, přerušované `Oblast tisku`."
      ],
      spravne: 1,
      vysvetleni: "V `Náhledu konců stránek` Excel vykreslí automatické zlomy přerušovaně; jakmile uživatel modrou čáru přetáhne myší nebo vloží ruční konec stránky, změní se na plnou čáru.",
      blok: 5
    },
    {
      id: "9-11",
      typ: "abcd",
      otazka: "Které nastavení na kartě `Rozložení stránky` zajistí, že se hlavička tabulky v 1. řádku vytiskne automaticky na horním okraji každé stránky pětistránkové sestavy?",
      moznosti: [
        "`Zobrazení → Ukotvit horní řádek`",
        "`Rozložení stránky → Oblast tisku → Nastavit oblast tisku`",
        "`Rozložení stránky → Názvy tisku → Opakovat řádky nahoře: $1:$1`",
        "`Rozložení stránky → Konce → Vložit konec stránky`"
      ],
      spravne: 2,
      vysvetleni: "`Ukotvit příčky` funguje pouze na obrazovce při rolování. Pro tiskové opakování záhlaví na každém papíře či straně PDF slouží `Názvy tisku → Opakovat řádky nahoře` (`$1:$1`).",
      blok: 5
    },
    {
      id: "9-12",
      typ: "pn",
      otazka: "Nastavíme-li v `Rozložení stránky → Oblast tisku` pouze rozsah `A1:D50`, ostatní pomocné výpočty ve sloupcích `G:J` se při tisku a exportu do PDF na papír nedostanou.",
      spravne: true,
      vysvetleni: "Příkaz `Nastavit oblast tisku` omezí tiskový výstup listu výhradně na definovanou pojmenovanou oblast `Print_Area`.",
      blok: 5
    },
    {
      id: "9-13",
      typ: "abcd",
      otazka: "Jaké měřítko tisku je nejvhodnější zvolit pro širokou stostupňovou tabulku o 12 sloupcích a 300 řádcích, aby neutíkaly pravé sloupce na vedlejší listy papíru?",
      moznosti: [
        "`Šířka: 1 stránka`, `Výška: 1 stránka`",
        "`Šířka: Automaticky`, `Výška: 1 stránka`",
        "`Měřítko: 200 %`",
        "`Šířka: 1 stránka`, `Výška: Automaticky`"
      ],
      spravne: 3,
      vysvetleni: "Nastavení `Šířka: 1 stránka` a `Výška: Automaticky` zmenší tabulku přesně na šířku jednoho papíru, přičemž 300 řádků nechá čitelně pokračovat na dalších stranách směrem dolů.",
      blok: 6
    },
    {
      id: "9-14",
      typ: "karta",
      otazka: "Jaký kód zapíšete do zápatí stránky v Excelu, aby se automaticky zobrazilo např. `Strana 2 z 5`?",
      odpoved: "`Strana &[Stránka] z &[Počet stran]` (vkládá se pomocí tlačítek `Číslo stránky` a `Počet stran` na kontextové kartě `Záhlaví a zápatí`).",
      blok: 6
    }
  ]
});

/* ============================ 10. MS Excel – vzorce, funkce matematické, statistické, logické, ověření dat ============================ */
window.AS_QUIZ.push({
  qid: 10,
  items: [
    {
      id: "10-01",
      typ: "abcd",
      otazka: "Jakou prioritu má operátor umocňování `^` oproti násobení `*` a unárnímu mínusu `-` ve vzorcích MS Excelu?",
      moznosti: [
        "Nejprve se vyhodnotí unární mínus, poté umocňování `^` a nakonec násobení `*` (proto `=-3^2` vrátí `+9`).",
        "Nejprve násobení `*`, poté umocňování `^` a nakonec unární mínus `-`.",
        "Unární mínus má nejnižší prioritu ze všech operátorů, takže `=-3^2` vrátí `-9`.",
        "Všechny aritmetické operátory se bez závorek vyhodnocují striktně zleva doprava."
      ],
      spravne: 0,
      vysvetleni: "V Excelu má unární znaménko mínus výjimečně vyšší prioritu než mocnina `^`, která zase předchází násobení/dělení a sčítání/odčítání. Zápis `=-3^2` tedy znamená `(-3)^2 = 9`.",
      blok: 1
    },
    {
      id: "10-02",
      typ: "abcd",
      otazka: "Jakou chybu vypíše český Excel u vzorce `=KDYŽ(A1>10; Ano; Ne)`, pokud jste kolem slov `Ano` a `Ne` zapomněli napsat uvozovky?",
      moznosti: [
        "`#HODNOTA!`",
        "`#NÁZEV?`",
        "`#ODKAZ!`",
        "`#N/A`"
      ],
      spravne: 1,
      vysvetleni: "Neobalený text bez uvozovek považuje Excel za pojmenovanou oblast nebo název funkce; protože název `Ano` ve `Správci názvů` neexistuje, vrátí chybu `#NÁZEV?` (`#NAME?`).",
      blok: 2
    },
    {
      id: "10-03",
      typ: "karta",
      otazka: "Jak ladíte část složitého vzorce pomocí klávesy `F9` v řádku vzorců a na co nesmíte zapomenout před odchodem z buňky?",
      odpoved: "Označíte ucelenou podčást vzorce v řádku `fx` a stiskem `F9` uvidíte její okamžitý mezivýsledek; poté **musíte stisknout `Esc`** (nikoli `Enter`), jinak se výsledek do vzorce zapeče natvrdo jako konstanta.",
      blok: 2
    },
    {
      id: "10-04",
      typ: "pn",
      otazka: "Chyba `#ODKAZ!` (`#REF!`) vzniká tehdy, když vzorec odkazuje na buňku, jejíž řádek, sloupec nebo celý list byl následně odstraněn.",
      spravne: true,
      vysvetleni: "Po smazání odkazovaných buněk ztratí vzorec platný cíl a Excel odkaz v textu vzorce nahradí tokenem `#ODKAZ!` (`#REF!`).",
      blok: 2
    },
    {
      id: "10-05",
      typ: "abcd",
      otazka: "V čem se liší pořadí argumentů funkce `SUMIFS` oproti funkci `SUMIF`?",
      moznosti: [
        "`SUMIFS` používá místo středníků čárky a nepodporuje textové podmínky.",
        "Obě funkce mají totožné pořadí: nejprve oblast kritéria, pak kritérium a nakonec oblast součtu.",
        "U `SUMIF` je součtová oblast až posledním (3.) argumentem, zatímco u `SUMIFS` stojí součtová oblast hned jako **1. argument**, za nímž následují dvojice oblastí a kritérií.",
        "`SUMIFS` nevyžaduje zadání součtové oblasti a vždy sčítá první sloupec."
      ],
      spravne: 2,
      vysvetleni: "Aby funkce `SUMIFS` mohla přijímat proměnlivý počet párů podmínek (až 127), přesouvá sčítanou oblast hned na `1.` pozici argumentů (`=SUMIFS(co_sčítat; obl1; krit1; obl2; krit2)`).",
      blok: 3
    },
    {
      id: "10-06",
      typ: "abcd",
      otazka: "Co vrátí funkce `=CELÁ.ČÁST(-3,2)` (`=INT(-3.2)`) oproti `=USEKNOUT(-3,2)` (`=TRUNC(-3.2)`)?",
      moznosti: [
        "Obě vrátí `-3`.",
        "Obě vrátí `-4`.",
        "`CELÁ.ČÁST` vrátí `-3` a `USEKNOUT` vrátí `-4`.",
        "`CELÁ.ČÁST` vrátí `-4` (zaokrouhluje dolů k menšímu číslu), kdežto `USEKNOUT` vrátí `-3` (jen odřízne desetinnou část k nule)."
      ],
      spravne: 3,
      vysvetleni: "U kladných čísel dávají stejný výsledek, ale u záporných zaokrouhluje `CELÁ.ČÁST`/`INT` k menšímu celému číslu (`-4 < -3,2`), zatímco `USEKNOUT`/`TRUNC` prostým odříznutím míří k nule (`-3`).",
      blok: 3
    },
    {
      id: "10-07",
      typ: "abcd",
      otazka: "V buňkách `A1:A5` jsou postupně hodnoty `10`, `0`, text `\"neuvedeno\"`, prázdná buňka a `20`. Jaké výsledky dají `=POČET(A1:A5)`, `=POČET2(A1:A5)` a `=PRŮMĚR(A1:A5)`?",
      moznosti: [
        "`POČET = 3`, `POČET2 = 4`, `PRŮMĚR = 10`",
        "`POČET = 4`, `POČET2 = 5`, `PRŮMĚR = 15`",
        "`POČET = 2`, `POČET2 = 4`, `PRŮMĚR = 15`",
        "`POČET = 3`, `POČET2 = 5`, `PRŮMĚR = 7,5`"
      ],
      spravne: 0,
      vysvetleni: "`POČET` (`COUNT`) spočítá 3 čísla (`10, 0, 20`), `POČET2` (`COUNTA`) spočítá 4 neprázdné buňky včetně textu a `PRŮMĚR` (`AVERAGE`) ignoruje text i prázdno, ale započítá nulu: `(10 + 0 + 20) / 3 = 10`.",
      blok: 4
    },
    {
      id: "10-08",
      typ: "pn",
      otazka: "Zápis `=COUNTIF(B2:B50; \">=C1\")` správně porovná rozsah `B2:B50` s číselnou hranicí zapsanou v buňce `C1`.",
      spravne: false,
      vysvetleni: "Text v uvozovkách `\">=C1\"` hledá doslovný řetězec `C1`, nikoli odkaz na buňku. Správně musíme operátor spojit s odkazem pomocí `&`: `=COUNTIF(B2:B50; \">=\"&C1)`.",
      blok: 4
    },
    {
      id: "10-09",
      typ: "abcd",
      otazka: "Který z následujících zápisů správně vrátí `\"Postup\"`, pokud má student v `B2` alespoň `60` bodů a zároveň v `C2` zapsanou docházku `\"OK\"` nebo omluvenku v `D2` jako `\"Ano\"`?",
      moznosti: [
        "`=KDYŽ(B2>=60; A(C2=\"OK\"; D2=\"Ano\"); \"Postup\"; \"Opakuje\")`",
        "`=KDYŽ(A(B2>=60; NEBO(C2=\"OK\"; D2=\"Ano\")); \"Postup\"; \"Opakuje\")`",
        "`=KDYŽ(NEBO(B2>=60; C2=\"OK\"; D2=\"Ano\"); \"Postup\"; \"Opakuje\")`",
        "`=KDYŽ(A(B2>=60; C2=\"OK\"; D2=\"Ano\"); \"Postup\"; \"Opakuje\")`"
      ],
      spravne: 1,
      vysvetleni: "Podmínka vyžaduje splnění bodů (`B2>=60`) **a zároveň** (`A`) alespoň jedné z možností docházky či omluvenky (`NEBO(C2=\"OK\"; D2=\"Ano\")`), což přesně vyjadřuje vnoření `A(..., NEBO(...))`.",
      blok: 5
    },
    {
      id: "10-10",
      typ: "abcd",
      otazka: "Proč je u víceúrovňového vnořeného `KDYŽ` (např. přiřazení známky `1..5` z bodů `0..100`) klíčové správné pořadí podmínek?",
      moznosti: [
        "Protože Excel povoluje nejvýše `2` vnořené funkce `KDYŽ` v jednom vzorci.",
        "Protože funkce `KDYŽ` vyhodnocuje vždy nejdříve poslední podmínku na konci vzorce.",
        "Protože `KDYŽ` skončí u **první** splněné větve zleva – kdybychom začali testem `>=45`, zachytil by i studenty s `95` body do nejhorší úspěšné známky.",
        "Protože bez abecedního seřazení výsledků vrací `KDYŽ` chybu `#HODNOTA!`."
      ],
      spravne: 2,
      vysvetleni: "Kaskádu vnořeného `KDYŽ` musíme psát monotónně od nejpřísnější meze dolů (`>=90 → 1`, `>=75 → 2`...), jinak první mírná podmínka pohltí všechny vyšší hodnoty. V novějších Excelech lze použít přehlednější `IFS`.",
      blok: 5
    },
    {
      id: "10-11",
      typ: "karta",
      otazka: "Jaký je rozdíl mezi funkcemi `IFERROR` a `IFNA` při ošetření chyb ve vzorcích?",
      odpoved: "`IFERROR` zachytí a nahradí úplně každou chybu (včetně `#NÁZEV?` či `#DĚLENÍ_NULOU!`, takže může zakrýt i překlep), kdežto `IFNA` reaguje cíleně jen na chybu nenalezení `#N/A` u vyhledávacích funkcí.",
      blok: 5
    },
    {
      id: "10-12",
      typ: "abcd",
      otazka: "Jaký vlastní vzorec zapíšete do `Data → Ověření dat → Povolit: Vlastní` pro oblast `A2:A100` (aktivní buňka `A2`), chcete-li zakázat zadání duplicitních kódů do sloupce `A`?",
      moznosti: [
        "`=POČET($A$2:$A$100)=1`",
        "`=COUNTIFS(A2; $A$2:$A$100)=0`",
        "`=A2<>$A$2:$A$100`",
        "`=COUNTIF($A$2:$A$100; A2)=1`"
      ],
      spravne: 3,
      vysvetleni: "Vzorec `=COUNTIF($A$2:$A$100; A2)=1` povolí zápis jen tehdy, vyskytuje-li se hodnota právě zapsaná do `A2` v celé zamčené oblasti `$A$2:$A$100` právě jedenkrát.",
      blok: 6
    },
    {
      id: "10-13",
      typ: "pn",
      otazka: "I při nastaveném `Ověření dat` typu `Zastavit` lze pravidlo nechtěně obejít vložením neplatné hodnoty ze schránky přes `Ctrl+V`; dodatečně takové buňky odhalí volba `Zakroužkovat neplatná data`.",
      spravne: true,
      vysvetleni: "Vkládání přes `Ctrl+V` přepíše i samotné validační pravidlo buňky (na rozdíl od `Vložit jinak → Hodnoty`). Funkce `Zakroužkovat neplatná data` červenými ovály označí všechna porušení pravidel v listu.",
      blok: 6
    },
    {
      id: "10-14",
      typ: "karta",
      otazka: "Vyjmenujte tři styly reakce na záložce `Chybové hlášení` v nástroji `Ověření dat` a popište rozdíl mezi nimi.",
      odpoved: "`Zastavit` (zápis neplatné hodnoty přísně zablokuje), `Varování` (upozorní, ale nechá uživatele chybu vědomě potvrdit tlačítkem Ano) a `Informace` (jen zobrazí hlášku a hodnotu bez dalšího omezení uloží).",
      blok: 6
    }
  ]
});

/* ============================ 11. MS Excel – datum a čas, textové a vyhledávací funkce ============================ */
window.AS_QUIZ.push({
  qid: 11,
  items: [
    {
      id: "11-01",
      typ: "abcd",
      otazka: "Jakým způsobem ukládá `MS Excel` uvnitř buňky datum a čas (např. hodnotu `46023,5`)?",
      moznosti: [
        "Celá část je počet dnů od `1. 1. 1900` a desetinná část `0,5` značí zlomek 24hodinového dne (`12:00` poledne).",
        "Celá část představuje počet sekund od roku `1970` a desetinná část milisekundy.",
        "Datum i čas jsou interně uloženy vždy pouze jako formátovaný textový řetězec.",
        "Desetinná část `0,5` značí pátý měsíc v roce (květen) a celá část hodinu."
      ],
      spravne: 0,
      vysvetleni: "Excel počítá datum jako pořadové číslo dne od `1. 1. 1900` (den 1) a čas jako desetinný zlomek dne (`12:00 = 0,5`, `6:00 = 0,25`). Proto lze s daty a časy běžně sčítat a odčítat.",
      blok: 1
    },
    {
      id: "11-02",
      typ: "pn",
      otazka: "Funkce `DNES()` (`TODAY()`) zapíše do buňky statické dnešní datum, které se už při příštím otevření souboru za týden nikdy nezmění.",
      spravne: false,
      vysvetleni: "`DNES()` i `NYNÍ()` jsou volatilní funkce, které se při každém otevření a přepočtu sešitu aktualizují na aktuální systémové datum. Pro vložení pevného statického data slouží klávesová zkratka `Ctrl+;`.",
      blok: 1
    },
    {
      id: "11-03",
      typ: "abcd",
      otazka: "Který vlastní číselný formát musíte nastavit v `Ctrl+1`, aby součet odpracovaných hodin přesahující 24 hodin (např. `42 hodin 30 minut`) nezobrazil po přetečení dne jen `18:30`?",
      moznosti: [
        "`hh:mm:ss`",
        "`[h]:mm`",
        "`dd.mm.yyyy`",
        "`00:00`"
      ],
      spravne: 1,
      vysvetleni: "Standardní maska `hh:mm` zobrazuje pouze zbytek hodin v rámci jednoho dne (`0–23`). Hranaté závorky kolem hodiny `[h]:mm` přikážou Excelu zobrazit celkový kumulovaný počet hodin nad 24.",
      blok: 2
    },
    {
      id: "11-04",
      typ: "abcd",
      otazka: "Který 2. argument funkce `DENTÝDNE` (`WEEKDAY`) musíte v Evropě zadat, aby pondělí odpovídalo číslu `1` a neděle číslu `7`, a jaká funkce spočítá pracovní dny včetně odečtení svátků?",
      moznosti: [
        "Argument `1` u `DENTÝDNE`; pro pracovní dny funkce `WORKDAY`.",
        "Argument `0` u `DENTÝDNE`; pro pracovní dny funkce `EOMONTH`.",
        "Argument `2` u `DENTÝDNE` (`1 = po` .. `7 = ne`); pro počet pracovních dnů funkce `NETWORKDAYS`.",
        "Argument `7` u `DENTÝDNE`; pro pracovní dny funkce `DATEDIF`."
      ],
      spravne: 2,
      vysvetleni: "Výchozí `DENTÝDNE(datum; 1)` začíná americkou nedělí (`1 = ne`), proto v ČR používáme typ `2` (`1 = pondělí`). Počet pracovních dnů mezi dvěma daty včetně vynechání svátků vrací `NETWORKDAYS`.",
      blok: 2
    },
    {
      id: "11-05",
      typ: "karta",
      otazka: "Jaký vzorec vypočítá přesný věk osoby v dokončených celých letech k dnešnímu dni z data narození v buňce `B2`?",
      odpoved: "`=DATEDIF(B2; DNES(); \"Y\")` (v anglickém Excelu `=DATEDIF(B2, TODAY(), \"Y\")`).",
      blok: 2
    },
    {
      id: "11-06",
      typ: "abcd",
      otazka: "Jaký je hlavní rozdíl mezi textovými funkcemi `NAJÍT` (`FIND`) a `HLEDAT` (`SEARCH`)?",
      moznosti: [
        "`NAJÍT` umí hledat jen v číslech a `HLEDAT` jen v datech.",
        "`NAJÍT` vrací samotný nalezený text, kdežto `HLEDAT` vrací logickou hodnotu `PRAVDA`/`NEPRAVDA`.",
        "`HLEDAT` rozlišuje velikost písmen a zakazuje zástupné znaky, kdežto `NAJÍT` velikost ignoruje.",
        "`NAJÍT` rozlišuje velikost písmen a nepřijímá zástupné znaky, zatímco `HLEDAT` velikost ignoruje a podporuje `*` a `?`."
      ],
      spravne: 3,
      vysvetleni: "Obě funkce vrací pořadovou pozici podřetězce (nebo `#HODNOTA!` při nenalezení), ale `NAJÍT` (`FIND`) je citlivá na velká/malá písmena a `HLEDAT` (`SEARCH`) nikoli a podporuje žolíky `*` a `?`.",
      blok: 3
    },
    {
      id: "11-07",
      typ: "abcd",
      otazka: "Jakou funkci použijete k odstranění nadbytečných mezer na začátku, na konci i zdvojených mezer uvnitř textu, a jakou k odstranění netisknutelných řídicích znaků `ASCII`?",
      moznosti: [
        "`PROČISTIT` (`TRIM`) pro odstranění přebytečných mezer a `VYČISTIT` (`CLEAN`) pro netisknutelné řídicí znaky.",
        "`DOSADIT` (`SUBSTITUTE`) pro mezery a `NAHRADIT` (`REPLACE`) pro všechny znaky.",
        "`MALÁ` (`LOWER`) pro mezery a `HODNOTA` (`VALUE`) pro řídicí znaky.",
        "`DÉLKA` (`LEN`) pro mezery a `STEJNÉ` (`EXACT`) pro řídicí znaky."
      ],
      spravne: 0,
      vysvetleni: "`PROČISTIT`/`TRIM` ponechá mezi slovy vždy jen jednu mezeru a krajní mezery smaže. `VYČISTIT`/`CLEAN` odstraní prvních `32` netisknutelných znaků z importů.",
      blok: 3
    },
    {
      id: "11-08",
      typ: "pn",
      otazka: "Funkce `TEXTJOIN(\", \"; PRAVDA; A2:D2)` spojí buňky z oblasti `A2:D2` čárkou s mezerou a díky 2. argumentu `PRAVDA` automaticky vynechá prázdné buňky bez tvorby zbytečných čárek navíc.",
      spravne: true,
      vysvetleni: "Druhý argument funkce `TEXTJOIN` řídí ignorování prázdných buněk (`PRAVDA` = přeskočit prázdné), což ji výrazně zvýhodňuje před obyčejným spojováním přes `&`.",
      blok: 3
    },
    {
      id: "11-09",
      typ: "abcd",
      otazka: "Které moderní funkce Excelu `365` dokážou jedním zápisem vytáhnout část textu před/za oddělovačem a dynamicky rozlít rozdělený text do sousedních buněk?",
      moznosti: [
        "`ZLEVA`, `ZPRAVA` a `CONCATENATE`",
        "`TEXTPŘED` (`TEXTBEFORE`), `TEXTZA` (`TEXTAFTER`) a `ROZDĚLIT.TEXT` (`TEXTSPLIT`)",
        "`HODNOTA.NA.TEXT`, `VELKÁ2` a `STEJNÉ`",
        "`DÉLKA`, `ČÁST` a `OPAKOVAT`"
      ],
      spravne: 1,
      vysvetleni: "V `Microsoft 365` nahrazují zdlouhavé vnořování `ZLEVA`/`NAJÍT` přehledné funkce `TEXTPŘED` (`TEXTBEFORE`), `TEXTZA` (`TEXTAFTER`) a dynamická funkce `ROZDĚLIT.TEXT` (`TEXTSPLIT`).",
      blok: 4
    },
    {
      id: "11-10",
      typ: "karta",
      otazka: "Jaký je rozdíl mezi funkcí `HODNOTA` (`VALUE`) a funkcí `HODNOTA.NA.TEXT` (`TEXT`)?",
      odpoved: "`HODNOTA` převádí textový zápis čísla na skutečné výpočetní číslo, kdežto `HODNOTA.NA.TEXT(hodnota; \"formát\")` naopak převádí číslo či datum na zformátovaný textový řetězec (např. pro vložení do věty).",
      blok: 4
    },
    {
      id: "11-11",
      typ: "abcd",
      otazka: "Co se stane ve funkci `=SVYHLEDAT(A2; Cenik!$A$2:$D$100; 3; PRAVDA)`, pokud hledáte přesný kód produktu v neseřazené tabulce?",
      moznosti: [
        "Excel automaticky tabulku seřadí a vrátí vždy přesnou shodu.",
        "Funkce automaticky vyhledá hodnotu ve `3.` sloupci a vrátí údaj z `1.` sloupce.",
        "Kvůli argumentu `PRAVDA` (`1` = přibližná shoda) vyžaduje funkce vzestupně seřazený 1. sloupec – na neseřazené tabulce vrátí nesprávné výsledky nebo chybu `#N/A`.",
        "Čtvrtý argument `PRAVDA` způsobí vrácení všech shodných řádků najednou."
      ],
      spravne: 2,
      vysvetleni: "Pro přesné vyhledání kódu, ID či jména musíme u `SVYHLEDAT` (`VLOOKUP`) vždy zadat `NEPRAVDA` nebo `0`. Režim `PRAVDA` (`1`) je určen pouze pro intervaly se vzestupně seřazeným 1. sloupcem.",
      blok: 5
    },
    {
      id: "11-12",
      typ: "abcd",
      otazka: "Proč se v praxi místo `SVYHLEDAT` často používá kombinace `=INDEX(vrácená_oblast; POZVYHLEDAT(co; hledaná_oblast; 0))` (`INDEX`/`MATCH`)?",
      moznosti: [
        "Protože `SVYHLEDAT` umí pracovat pouze s čísly a neumí hledat text.",
        "Protože `INDEX + POZVYHLEDAT` umí hledat jen shora dolů v prvním sloupci.",
        "Protože `INDEX + POZVYHLEDAT` automaticky aktualizuje data z webového `.csv`.",
        "Protože dokáže vyhledávat i směrem doleva, odolá vložení nového sloupce do zdrojové tabulky a dovoluje dvourozměrné hledání."
      ],
      spravne: 3,
      vysvetleni: "`SVYHLEDAT` hledá výhradně v 1. sloupci zleva doprava a křehce závisí na pořadovém čísle sloupce. Dvojice `INDEX` + `POZVYHLEDAT` odkazuje přímo na cílové sloupce v libovolném směru.",
      blok: 5
    },
    {
      id: "11-13",
      typ: "pn",
      otazka: "Moderní funkce `XLOOKUP` v Excelu `2021`/`365` má jako výchozí nastavenou přesnou shodu (`0`), umí hledat doleva i doprava a pomocí režimu hledání `-1` najde poslední shodu od konce tabulky.",
      spravne: true,
      vysvetleni: "`XLOOKUP` sjednocuje a vylepšuje `SVYHLEDAT`, `VVYHLEDAT` i `INDEX/POZVYHLEDAT` – výchozí je přesná shoda, má vestavěný parametr pro chybějící hodnotu a režim `-1` prohledává odspodu.",
      blok: 6
    },
    {
      id: "11-14",
      typ: "karta",
      otazka: "Jakou funkci v Excelu `365` použijete, když potřebujete vrátit **všechny** řádky odpovídající podmínce (protože `SVYHLEDAT` i `XLOOKUP` vrací jen první shodu)?",
      odpoved: "Dynamickou maticovou funkci `FILTER(oblast; podmínka; [pokud_prázdné])` (často v kombinaci s funkcemi `SORT` a `UNIQUE`).",
      blok: 6
    }
  ]
});

/* ============================ 12. MS Excel – rozsáhlá tabulka, příčky, filtrování, třídění, kriteriální tabulka, DB funkce ============================ */
window.AS_QUIZ.push({
  qid: 12,
  items: [
    {
      id: "12-01",
      typ: "abcd",
      otazka: "Které pravidlo **porušuje** zásady návrhu čisté rozsáhlé databázové tabulky v MS Excelu?",
      moznosti: [
        "Prázdné oddělovací řádky uvnitř dat a sloučené buňky v tabulce.",
        "Jeden řádek jedinečných textových záhlaví nahoře.",
        "Samostatné atomické sloupce pro `Jméno`, `Příjmení`, `Město` a `PSČ`.",
        "Převedení rozsahu na strukturovanou `Tabulku` zkratkou `Ctrl+T`."
      ],
      spravne: 0,
      vysvetleni: "Čistá tabulka nesmí obsahovat prázdné dělicí řádky/sloupce ani sloučené buňky, které brání správnému označení oblasti při třídění, filtrování a tvorbě kontingenčních tabulek.",
      blok: 1
    },
    {
      id: "12-02",
      typ: "abcd",
      otazka: "Jaké výhody přináší převod rozsahu dat na formátovanou `Tabulku` klávesovou zkratkou `Ctrl+T`?",
      moznosti: [
        "Umožní uložit do sešitu `.xlsx` neomezený počet maker `VBA`.",
        "Automaticky rozšiřuje vzorce a formáty na nově připsané řádky, udrží názvy sloupců při posunu v záhlaví a podporuje `Průřezy` i strukturované odkazy.",
        "Automaticky zašifruje list heslem a vymaže duplicitní hodnoty.",
        "Přepne souřadnice listu na režim `R1C1`."
      ],
      spravne: 1,
      vysvetleni: "Objekt `Tabulka` (`Ctrl+T`) dynamicky roste s novými daty, automaticky rozkopíruje sloupcové vzorce a nabízí `Řádek souhrnů` s funkcí `SUBTOTAL` i přehledné strukturované odkazy.",
      blok: 1
    },
    {
      id: "12-03",
      typ: "karta",
      otazka: "Do které buňky musíte kliknout před použitím `Zobrazení → Ukotvit příčky → Ukotvit příčky`, chcete-li při posouvání udržet viditelné první `3` řádky a první `2` sloupce (`A` a `B`)?",
      odpoved: "Do buňky `C4` – příkaz zmrazí všechny řádky **nad** aktivní buňkou (`1–3`) a všechny sloupce **vlevo od** ní (`A–B`).",
      blok: 2
    },
    {
      id: "12-04",
      typ: "pn",
      otazka: "Příkaz `Zobrazení → Nové okno` vytvoří nezávislou záložní kopii souboru na disku, jejíž úpravy se neprojeví v původním okně sešitu.",
      spravne: false,
      vysvetleni: "`Nové okno` pouze otevře druhý zrcadlový pohled na týž otevřený sešit (např. pro zobrazení dvou různých listů vedle sebe); každá změna se ihned projeví v obou oknech.",
      blok: 2
    },
    {
      id: "12-05",
      typ: "abcd",
      otazka: "Co se stane, pokud v rozsáhlé tabulce ručně označíte pouze jeden sloupec `B2:B300`, kliknete na `Seřadit od A do Z` a v dialogu potvrdíte `Pokračovat s aktuálním výběrem`?",
      moznosti: [
        "Excel odmítne třídění provést a ohlásí chybu `#ODKAZ!`.",
        "Seřadí se automaticky celá tabulka včetně sousedních sloupců.",
        "Seřadí se pouze označený sloupec `B`, čímž se nenávratně zpřeházejí jeho hodnoty vůči ostatním sloupcům na týchž řádcích.",
        "Excel nejprve zkopíruje sloupec `B` na nový list a tam jej seřadí."
      ],
      spravne: 2,
      vysvetleni: "Při potvrzení `Pokračovat s aktuálním výběrem` se ostatní sloupce neposunou, takže se poruší integrita záznamů. Pro třídění stačí kliknout do jediné buňky uvnitř sloupce nebo zvolit `Rozšířit výběr`.",
      blok: 3
    },
    {
      id: "12-06",
      typ: "abcd",
      otazka: "Proč pod tabulkou zapnutou s `Automatickým filtrem` (`Ctrl+Shift+L`) nepoužíváme běžnou funkci `=SUMA(E2:E500)`, ale `=SUBTOTAL(109; E2:E500)`?",
      moznosti: [
        "Funkce `SUMA` nepodporuje desetinná čísla v měně.",
        "`SUBTOTAL` je rychlejší, protože sčítá pouze prvních 100 řádků tabulky.",
        "Funkce `SUMA` při zapnutém filtru vždy vyhodí chybu `#HODNOTA!`.",
        "Běžná `SUMA` sčítá i odfiltrované a skryté řádky, kdežto `SUBTOTAL` s kódem `109` sečte pouze viditelné řádky (ignoruje filtr i ručně skryté řádky)."
      ],
      spravne: 3,
      vysvetleni: "`SUBTOTAL` s kódem `9` ignoruje odfiltrované řádky a s kódem `109` ignoruje jak filtr, tak i ručně skryté řádky. Běžná `SUMA` vždy sečte celý rozsah bez ohledu na filtr.",
      blok: 4
    },
    {
      id: "12-07",
      typ: "pn",
      otazka: "V `kriteriální tabulce` pro `Rozšířený filtr` (`Data → Upřesnit`) a databázové funkce platí, že podmínky zapsané **na stejném řádku** znamenají logické `A` (`AND`), zatímco podmínky **na různých řádcích pod sebou** znamenají logické `NEBO` (`OR`).",
      spravne: true,
      vysvetleni: "Stejný řádek kriteriální tabulky vyžaduje splnění všech zadaných podmínek současně (`AND`). Každý další řádek představuje alternativní větev (`OR`).",
      blok: 5
    },
    {
      id: "12-08",
      typ: "abcd",
      otazka: "Jaké záhlaví musíte uvést v `kriteriální tabulce`, pokud do ní chcete napsat výpočtové kritérium porovnávající sloupec s průměrem, například `=D2>PRŮMĚR($D$2:$D$100)`?",
      moznosti: [
        "Záhlaví v kriteriální tabulce musí zůstat **prázdné** nebo nést jiný název, který se neshoduje se žádným názvem sloupce v hlavní tabulce.",
        "Záhlaví musí obsahovat přesný název porovnávaného sloupce v uvozovkách.",
        "Záhlaví musí obsahovat klíčové slovo `VZOREC`.",
        "Výpočtová kritéria lze v Excelu zadat pouze přes `Automatický filtr`, nikoli v `kriteriální tabulce`."
      ],
      spravne: 0,
      vysvetleni: "Pokud by záhlaví u výpočtového vzorce odpovídalo názvu existujícího sloupce, Excel by vzorec porovnával s textem v buňce místo vyhodnocení podmínky na `1.` datový řádek (`D2`). Proto záhlaví zůstává prázdné nebo nové.",
      blok: 5
    },
    {
      id: "12-09",
      typ: "abcd",
      otazka: "Co se stane, když v `Rozšířeném filtru` nebo v databázové funkci (`DSUMA`) omylem označíte do `Oblasti kritérií` jeden prázdný řádek navíc pod podmínkami?",
      moznosti: [
        "Excel prázdný řádek automaticky ignoruje bez vlivu na výsledek.",
        "Prázdný řádek v kritériích znamená „bez omezení“, takže vyhoví a propustí se **všechny** záznamy celé databáze.",
        "Funkce vrátí chybu `#NULL!` nebo `#NÁZEV?`.",
        "Excel vyfiltruje pouze záznamy s prázdnými buňkami."
      ],
      spravne: 1,
      vysvetleni: "Protože různé řádky jsou spojeny logickým `NEBO` (`OR`) a prázdný řádek nemá žádnou omezující podmínku, splní jej každý řádek tabulky. `Oblast kritérií` musí končit posledním vyplněným řádkem podmínek.",
      blok: 5
    },
    {
      id: "12-10",
      typ: "karta",
      otazka: "Jaké dvě jedinečné akce umí `Rozšířený filtr` (`Data → Upřesnit`) oproti běžnému `Automatickému filtru`?",
      odpoved: "Umí vyhodnocovat složité kombinace podmínek s logickým `NEBO` (`OR`) i výpočtové vzorce a umí výsledek zkopírovat rovnou na jiné místo (včetně volby `Pouze jedinečné záznamy`).",
      blok: 5
    },
    {
      id: "12-11",
      typ: "abcd",
      otazka: "Jaké tři argumenty v přesném pořadí vyžadují všechny databázové funkce (`DSUMA`/`DSUM`, `DPRŮMĚR`/`DAVERAGE`, `DPOČET`/`DCOUNT`, `DMAX`)?",
      moznosti: [
        "`(kritéria; databáze; pole)`",
        "`(pole; kritéria; databáze)`",
        "`(databáze; pole; kritéria)` – databáze včetně záhlaví, název či číslo sloupce a kriteriální oblast",
        "`(databáze; podmínka_1; podmínka_2)` bez kriteriální oblasti"
      ],
      spravne: 2,
      vysvetleni: "Celá rodina `DFUNKCE` sdílí jednotný zápis `=DFUNKCE(databáze; pole; kritéria)`. Argument `databáze` musí vždy obsahovat i hlavičku tabulky a `pole` může být název sloupce v uvozovkách či jeho pořadové číslo.",
      blok: 6
    },
    {
      id: "12-12",
      typ: "abcd",
      otazka: "Jakou hodnotu vrátí databázová funkce `DZÍSKAT` (`DGET`), když podmínkám v `kriteriální tabulce` vyhovuje `0` záznamů a co když vyhovují `2` nebo více záznamů?",
      moznosti: [
        "Při `0` vrátí `0`, při `>=2` vrátí jejich součet.",
        "Při `0` vrátí `#N/A`, při `>=2` vrátí první nalezenou shodu.",
        "Při `0` vrátí prázdný řetězec `\"\"`, při `>=2` vrátí jejich průměr.",
        "Při `0` shodách vrátí `#HODNOTA!` (`#VALUE!`) a při `2` a více shodách `#ČÍSLO!` (`#NUM!`)."
      ],
      spravne: 3,
      vysvetleni: "`DZÍSKAT` (`DGET`) očekává právě **jeden** unikátní záznam. Pokud nenajde žádný, hlásí `#HODNOTA!`; pokud najde více vyhovujících záznamů najednou, vrací chybu `#ČÍSLO!`.",
      blok: 6
    },
    {
      id: "12-13",
      typ: "pn",
      otazka: "Databázová funkce `DPOČET` (`DCOUNT`) započítá i textové záznamy ve vybraném sloupci, zatímco `DPOČET2` (`DCOUNTA`) počítá výhradně čísla.",
      spravne: false,
      vysvetleni: "Je to přesně naopak, stejně jako u `POČET` a `POČET2`: `DPOČET` (`DCOUNT`) počítá pouze čísla v zadaném poli a `DPOČET2` (`DCOUNTA`) počítá všechny neprázdné buňky včetně textu.",
      blok: 6
    },
    {
      id: "12-14",
      typ: "karta",
      otazka: "Kdy dáte v praxi přednost funkci `SUMIFS` před databázovou funkcí `DSUMA` (`DSUM`)?",
      odpoved: "Když potřebujete vzorec snadno rozkopírovat dolů pro desítky kategorií v přehledové tabulce (u `SUMIFS` stačí měnit odkaz na řádek podmínky, kdežto `DSUMA` by vyžadovala pro každý řádek samostatnou `kriteriální tabulku`).",
      blok: 6
    }
  ]
});

/* ============================ 13. MS Excel – grafy, kontingenční tabulka a graf, import/export, souhrny ============================ */
window.AS_QUIZ.push({
  qid: 13,
  items: [
    {
      id: "13-01",
      typ: "abcd",
      otazka: "Které klávesové zkratky vytvoří graf z vybraných dat přímo na aktuální list a na nový samostatný list grafu?",
      moznosti: [
        "`Alt+F1` vloží graf do aktuálního listu a `F11` na samostatný `list grafu`.",
        "`F11` vloží graf do aktuálního listu a `Ctrl+G` na nový list grafu.",
        "`Ctrl+T` vytvoří kontingenční graf a `Alt+F5` sloupcový graf.",
        "`Shift+F11` vloží výsečový graf na aktuální list."
      ],
      spravne: 0,
      vysvetleni: "`Alt+F1` okamžitě vloží výchozí graf jako plovoucí objekt na aktuální pracovní list, zatímco `F11` založí vyhrazený list grafu (`Chart Sheet`).",
      blok: 1
    },
    {
      id: "13-02",
      typ: "abcd",
      otazka: "Který typ grafu zvolíte pro zobrazení závislosti dvou číselných veličin nebo měření v nerovnoměrných časových odstupech (`8:00`, `8:15`, `14:00`) a proč?",
      moznosti: [
        "`Spojnicový graf`, protože rovnoměrně spojí všechny textové kategorie.",
        "`Bodový (XY) graf`, protože ukládá číselné souřadnice na osy `X` i `Y` a zachová skutečné odstupy hodnot.",
        "`Výsečový graf`, protože ukazuje celkový podíl měření.",
        "`Pruhový graf`, protože otáčí osu `X` vodorovně."
      ],
      spravne: 1,
      vysvetleni: "`Spojnicový graf` chápe osu `X` jen jako textové štítky v rovnoměrných krocích. Jedině `Bodový (XY)` graf vykresluje na vodorovnou osu skutečnou číselnou či časovou stupnici.",
      blok: 1
    },
    {
      id: "13-03",
      typ: "pn",
      otazka: "`Výsečový graf` (`Pie Chart`) je vhodný i pro současné porovnání tří různých datových řad se zápornými hodnotami a dvaceti kategoriemi.",
      spravne: false,
      vysvetleni: "`Výsečový graf` umí zobrazit vždy jen **jedinou** datovou řadu složenou ze samých kladných hodnot (podíl na 100 %) a pro zachování čitelnosti by neměl přesáhnout zhruba `5–7` výsečí.",
      blok: 1
    },
    {
      id: "13-04",
      typ: "abcd",
      otazka: "Jak v Excelu zařídíte, aby graf zobrazoval v jednom obrázku jak vysoké tržby v milionech korun (sloupce), tak procentuální marži v jednotkách procent (čára)?",
      moznosti: [
        "Převedete všechny tržby v tabulce na procenta.",
        "Vložíte do jednoho listu dva samostatné `Výsečové grafy` přes sebe.",
        "Vytvoříte `Kombinovaný graf` a datové řadě s marží zapnete `Vedlejší osu` (`Secondary Axis`).",
        "Nastavíte na jediné ose `Maximum: 100` a hodnoty tržeb skryjete."
      ],
      spravne: 2,
      vysvetleni: "V `Kombinovaném grafu` přiřadíme řadě s výrazně menším řádem (marže v `%`) samostatnou `Vedlejší osu` vpravo, takže obě křivky zůstávají čitelné.",
      blok: 1
    },
    {
      id: "13-05",
      typ: "karta",
      otazka: "Jak navážete `Nadpis grafu` dynamicky na obsah buňky `A1` na `Listu 1` a k čemu slouží `Zaměnit řádek/sloupec`?",
      odpoved: "Kliknete na nadpis grafu, do řádku vzorců napíšete `=` a vyberete buňku (`=List1!$A$1`) + `Enter`. Tlačítko `Zaměnit řádek/sloupec` prohodí datové řady v legendě s kategoriemi na ose `X`.",
      blok: 2
    },
    {
      id: "13-06",
      typ: "abcd",
      otazka: "Jaké čtyři zóny tvoří podokno `Pole kontingenční tabulky` a proč se po změně čísel ve zdrojové tabulce KT sama ihned nepřepočítá?",
      moznosti: [
        "Zóny `Zdroj`, `Cíl`, `Formát`, `Součet`; KT se přepočítává až po uložení souboru.",
        "Zóny `Data`, `Kritéria`, `Osnova`, `Graf`; KT neumí číst změněná čísla.",
        "Zóny `Vstup`, `Výstup`, `Osy`, `Legenda`; KT se aktualizuje pouze klávesou `F9`.",
        "Zóny `Filtry`, `Sloupce`, `Řádky` a `Hodnoty`; pro promítnutí změn ze zdroje je nutné vyvolat `Aktualizovat` (`Alt+F5`)."
      ],
      spravne: 3,
      vysvetleni: "Kontingenční tabulka pracuje se svou interní mezipamětí (`Pivot Cache`), takže se po úpravě zdroje sama nepřepočítá – musíme spustit `Aktualizovat` (`Alt+F5`). Zóny KT jsou `Filtry`, `Sloupce`, `Řádky` a `Hodnoty`.",
      blok: 3
    },
    {
      id: "13-07",
      typ: "abcd",
      otazka: "Proč po přetažení číselného sloupce `Tržba` do oblasti `Hodnoty` kontingenční tabulky Excel někdy automaticky nastaví agregaci `Počet` (`Count`) místo `Součtu` (`Sum`)?",
      moznosti: [
        "Protože ve zdrojovém sloupci `Tržba` je alespoň jedna prázdná buňka nebo textová hodnota.",
        "Protože v zóně `Hodnoty` je výchozí funkcí vždy `Počet`, pokud není zdroj seřazen.",
        "Protože zdroj nebyl předem převeden na kontingenční graf.",
        "Protože tabulka přesáhla `1 000` řádků."
      ],
      spravne: 0,
      vysvetleni: "Pokud v číselném sloupci zdroje existuje prázdná buňka nebo text, Excel sloupec vyhodnotí jako neúplně číselný a v KT přednastaví `Počet`. Přepneme jej v `Nastavení polí hodnot → Součet`.",
      blok: 3
    },
    {
      id: "13-08",
      typ: "karta",
      otazka: "K čemu slouží funkce `ZÍSKATKONTDATA` (`GETPIVOTDATA`), kterou Excel vloží při odkazu na buňku uvnitř kontingenční tabulky?",
      odpoved: "Načítá hodnotu ze souhrnů kontingenční tabulky podle názvů polí a položek (nikoli podle pevné souřadnice `C5`), takže vzorec vrátí správné číslo i po přidání řádků či přeuspořádání KT.",
      blok: 3
    },
    {
      id: "13-09",
      typ: "abcd",
      otazka: "Jaký rozdíl je mezi `Průřezem` (`Slicer`) a `Časovou osou` (`Timeline`) v kontingenční tabulce?",
      moznosti: [
        "`Průřez` filtruje jen čísla a `Časová osa` pouze texty.",
        "`Průřez` zobrazuje tlačítka pro libovolná textová/kategoriální pole, kdežto `Časová osa` je speciální posuvný kalendářní filtr výhradně pro pole obsahující datum.",
        "`Časová osa` funguje jen v `MS Access`, nikoli v Excelu.",
        "Oba nástroje slouží k úpravě barevného stylu grafu."
      ],
      spravne: 1,
      vysvetleni: "`Průřez` nabízí klikací tlačítka kategorií (pobočka, prodejce), zatímco `Časová osa` dovoluje tažením posuvníku vybírat roky, čtvrtletí, měsíce či dny na datovém poli – oba lze přes `Připojení sestav` napojit na více KT současně.",
      blok: 4
    },
    {
      id: "13-10",
      typ: "pn",
      otazka: "`Kontingenční graf` (`PivotChart`) podporuje úplně všechny typy běžných grafů Excelu včetně `Bodového (XY)` a `Bublinového` grafu.",
      spravne: false,
      vysvetleni: "`Kontingenční graf` je svázán se strukturou kategorií kontingenční tabulky a některé speciální souřadnicové typy grafů (`Bodový XY`, `Bublinový`, `Burzovní`) nepodporuje.",
      blok: 4
    },
    {
      id: "13-11",
      typ: "abcd",
      otazka: "Jaký zásadní přípravný krok musíte bezpodmínečně udělat **před** použitím nástroje `Data → Souhrn` (`Mezisoučty`), aby výsledná osnova dávala smysl?",
      moznosti: [
        "Převést oblast na formátovanou `Tabulku` (`Ctrl+T`).",
        "Všechny buňky se záhlavím sloučit přes `Sloučit a zarovnat na střed`.",
        "Seřadit zdrojovou tabulku podle sloupce, podle kterého chcete skupiny sčítat (jinak Excel vloží souhrn při každém přechodu hodnoty).",
        "Smazat z tabulky všechna záhlaví sloupců."
      ],
      spravne: 2,
      vysvetleni: "Nástroj `Data → Souhrn` vkládá řádek se `SUBTOTAL` vždy při změně hodnoty v sousedních řádcích, proto musí být tabulka předem seřazená (a nesmí být formátována jako `Tabulka Ctrl+T`, která souhrny nepodporuje).",
      blok: 5
    },
    {
      id: "13-12",
      typ: "pn",
      otazka: "Vytvořené souhrny z `Data → Souhrn` můžeme přehledně sbalit na úroveň celkových součtů pomocí tlačítek `1–2–3` vlevo nahoře a později je čistě odstranit tlačítkem `Odebrat vše` v dialogu `Souhrn`.",
      spravne: true,
      vysvetleni: "Úroveň `1` zobrazí pouze celkový součet, `2` mezisoučty skupin a `3` všechny řádky. Tlačítko `Odebrat vše` čistě smaže vložené sumární řádky i osnovu.",
      blok: 5
    },
    {
      id: "13-13",
      typ: "abcd",
      otazka: "Proč se při přímém otevření staženého `.csv` souboru dvojklikem v českém Excelu často zkomolí písmena s diakritikou a rozbijí sloupce, a jak to vyřešíte?",
      moznosti: [
        "Soubor `.csv` je vždy zašifrovaný a musí se nejprve převést do `.pdf`.",
        "Stačí změnit příponu souboru `.csv` na `.xlsx` v Průzkumníku Windows.",
        "Český Excel vůbec nepodporuje soubory `.csv`, pouze tabulky `.ods`.",
        "Dvojklik neumí přelouskat `UTF-8` bez `BOM` (otevře jej jako `Windows-1250`) ani čárky jako oddělovač; řešením je import přes `Data → Získat data → Z textu/CSV` (`Power Query`) s volbou kódování `65001: UTF-8`."
      ],
      spravne: 3,
      vysvetleni: "Import přes `Data → Z textu/CSV` (`Power Query`) umožní nastavit přesné kódování `65001: Unicode (UTF-8)`, oddělovač (`,` / `;`) i datové typy sloupců (např. PSČ jako `Text`), takže se nic nezkomolí ani neořeže.",
      blok: 6
    },
    {
      id: "13-14",
      typ: "karta",
      otazka: "Který typ exportu `.csv` zvolíte v Excelu v dialogu `Uložit jako`, aby jiná aplikace i český `Notepad`/`Excel` přečetly soubor s diakritikou bez zkomolení?",
      odpoved: "Formát `CSV UTF-8 (s oddělovači čárkou) (*.csv)`, který do souboru vloží správnou značku `UTF-8 BOM` a zachová veškerou českou diakritiku.",
      blok: 6
    }
  ]
});
