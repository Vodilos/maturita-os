window.AS_QUESTIONS = window.AS_QUESTIONS || [];

/* ============================ 7. DTP, MS Publisher a Adobe InDesign ============================ */
window.AS_QUESTIONS.push({
  id: 7,
  skupina: "Word & DTP",
  nazev: "Software pro tvorbu propagačních materiálů, program Microsoft Publisher a program Adobe InDesign, prostředí, nastavení, nástroje, vkládání obrázků, tvorba jednoduchého propagačního materiálu",
  bloky: [
    {
      nadpis: "Úvod – podstata DTP a propagačních materiálů",
      minuty: 1,
      body: [
        "Definice DTP (Desktop Publishing): počítačová sazba a zlom dokumentů určených pro profesionální tisk nebo elektronickou publikaci, kde má tvůrce plnou kontrolu nad přesnou polohou každého prvku na stránce.",
        "Rozdíl DTP oproti textovému editoru: zatímco `MS Word` pracuje primárně s proudovým textem tekoucím od shora dolů, DTP programy stavějí na samostatných textových a grafických rámečcích ukotvených na typografické mřížce.",
        "Typické propagační materiály: jednostránkové a skládané letáky (`DL`, `A5`, `A4`), plakáty (`A3–A0`), vizitky (`90 × 50 mm` či `85 × 54 mm`), brožury, pozvánky, jídelní lístky a vícestránkové produktové katalogy.",
        "Význam předtiskové přípravy (prepress): propagační tiskovina vyžaduje správný barevný model, dostatečné rozlišení obrázků, přesahy až do ořezu a standardizovaný výstupní formát `PDF` bez posunu písem.",
        "Osnova maturitní odpovědi: nejprve rozeberu klíčové předtiskové pojmy, porovnám dostupný software včetně `MS Publisheru` a `Adobe InDesignu`, projdu prostředí, práci s obrázky a celý postup od návrhu po tisk."
      ],
      priklady: [
        "Volba nástroje podle zadání: pro desetistránkovou školní ročenku či katalog do ofsetové tiskárny použijeme `Adobe InDesign` nebo `Affinity`, zatímco pro rychlou pozvánku na nástěnku vystačí `Canva` či `MS Publisher`.",
        "Důsledek chybného nástroje: leták vysázený v `MS Wordu` mívá jen prostor `RGB`, chybí mu spadávka i ořezové značky a v tiskárně vyjdou u krajů bílé nechtěné proužky."
      ]
    },
    {
      nadpis: "Základy předtiskové přípravy – barvy, DPI, spadávka a grafika",
      minuty: 2.5,
      body: [
        "Barevný model RGB vs CMYK: `RGB` (Red, Green, Blue) je aditivní míchání světla pro monitory a web s větším barevným rozsahem (`gamut`), kdežto `CMYK` (Cyan, Magenta, Yellow, Key/Black) je subtraktivní model tiskových barev na papír.",
        "Přímé barvy Pantone: kromě soutiskového `CMYK` se pro přesné firemní logotypy, metalické či reflexní odstíny používají předmíchané přímé barvy ze vzorníku `Pantone`, které se tisknou samostatnou tiskovou deskou.",
        "Rozlišení obrazu (DPI a PPI): pro kvalitní ofsetový a digitální tisk fotografií je nutné efektivní rozlišení `300 DPI` (obrazových bodů na palec) v cílové velikosti na stránce, zatímco pro web a obrazovku stačí `72–96 PPI` (pro perokresbu `600–1200 DPI`).",
        "Spadávka (bleed) a bezpečná zóna: objekty sahající až ke kraji papíru musejí přesahovat čistý formát dokumentu o spadávku (`3 mm`, u velkoformátu `5 mm`), aby po ořezu gilotinou nevznikl bílý okraj; texty a loga naopak držíme v bezpečné zóně `3–5 mm` uvnitř od hrany.",
        "Ořezové značky a přetisk (overprint): tiskové `PDF` obsahuje ořezové značky (`crop marks`) v rozích čistého formátu a kontrolu přetisku černého drobného textu (`100 % K` bez soutisku `C+M+Y`), aby při drobném posunu papíru nevznikaly barevné lemy.",
        "Rastrová vs vektorová grafika: rastrová (bitmapová) grafika složená z pixelů (`.jpg`, `.png`, `.tiff`, `.psd`) se při velkém zvětšení rozkostičkuje a hodí se na fotografie; vektorová grafika popsaná matematickými křivkami (`.svg`, `.ai`, `.eps`, `.pdf`) je libovolně škálovatelná bez ztráty ostrosti pro loga, ikony a písma.",
        "Práce s písmy a převod na křivky: aby se v cizí tiskárně nerozhodil font, vkládají se písma jako podmnožina přímo do tiskového `PDF` (`embed`), případně se krátké nadpisy převádějí na vektorové křivky (`Create Outlines` / `Ctrl+Shift+O`)."
      ],
      priklady: [
        "Výpočet potřebných pixelů pro tisk: fotografie tištěná na šířku jednoho sloupce `10 cm` (přibližně `3,94 palce`) v rozlišení `300 DPI` potřebuje šířku alespoň `3,94 × 300 ≈ 1 181 px`; obrázek stažený z webu o šířce `400 px` by měl jen `101 DPI` a v tisku by byl rozmazaný.",
        "Spadávka u vizitky `90 × 50 mm`: čistá velikost plátna činí `90 × 50 mm`, ale barevné pozadí roztáhneme na `96 × 56 mm` (po `3 mm` spadávky na každou stranu), přičemž text držíme minimálně `4 mm` od okraje."
      ]
    },
    {
      nadpis: "Přehled DTP softwaru – Publisher, InDesign, Affinity a Canva",
      minuty: 2,
      body: [
        "Microsoft Publisher a jeho životní cyklus: tradiční součást vyšších sad MS Office se soubory `.pub`, určená pro méně náročné uživatele ve firmách a školách; Microsoft však oznámil ukončení jeho podpory v říjnu `2026` (odstranění z `Microsoft 365` a přechod na `Word`, `PowerPoint`, `Microsoft Designer` či třetí strany).",
        "Adobe InDesign jako průmyslový standard: vlajková DTP aplikace sady `Adobe Creative Cloud` pracující s nativním formátem `.indd`, šablonami `.indt` a výměnným XML formátem `.idml` pro otevírání ve starších verzích nebo jiných programech.",
        "Affinity Publisher a sjednocené Affinity: původní konkurent od firmy Serif (`Affinity Publisher V2`) byl po akvizici společností Canva sjednocen koncem roku `2025` do bezplatné desktopové aplikace `Affinity` (formát `.af`), která v jednom okně propojuje studia `Vector`, `Pixel` a `Layout` a podporuje i přímý import `.indd`/`.idml` či `.pub` konverze.",
        "Cloudová platforma Canva: online webový i mobilní nástroj s tisíci hotových šablon pro plakáty, prezentace a příspěvky na sociální sítě; vyniká týmovou spoluprací a jednoduchostí, ale pro složitou vícesloupcovou sazbu knih a pokročilou správu barev `CMYK` za InDesignem zaostává.",
        "Open-source alternativa Scribus: bezplatný multiplatformní DTP program dostupný i pro `Linux`, ukládající do `.sla`, který podporuje `CMYK`, profily `ICC`, spadávky i export tiskových `PDF/X`, byť s méně moderním uživatelským rozhraním.",
        "Srovnání MS Publisher vs Adobe InDesign: Publisher sází na rychlé vestavěné šablony a rozhraní známé z Office pro nenáročné tiskoviny, kdežto InDesign zvládá stostránkové knihy, přesné styly, profesionální správu barev `CMYK`/`Pantone`, `Preflight` a automatizaci datovým sloučením."
      ],
      priklady: [
        "Volba v praxi podle rozpočtu a týmu: grafické studio odevzdávající tiskoviny do ofsetu vyžaduje `Adobe InDesign` (předplatné `Creative Cloud`), samostatný tvůrce či škola bez rozpočtu sáhne po bezplatném `Affinity` nebo `Scribusu`, a správce sociálních sítí po `Canvě`.",
        "Migrace starých souborů `.pub`: po vyřazení `MS Publisheru` v říjnu `2026` se doporučuje důležité dokumenty včas vyexportovat do tiskového `PDF` nebo upravitelného `.docx`, případně převést do `Affinity`."
      ]
    },
    {
      nadpis: "Microsoft Publisher – prostředí, nastavení a nástroje",
      minuty: 2.5,
      body: [
        "Pracovní prostředí Publisheru: navazuje na známý `Pás karet` (`Ribbon`) s kartami `Domů`, `Vložení`, `Návrh stránky`, `Korespondence`, `Revize` a `Zobrazení`, doplněný o levý panel miniatur stránek a pracovní plochu kolem stránky (odkládací zóna mimo papír).",
        "Založení a nastavení publikace: po spuštění lze vybrat z kategorizovaných šablon (letáky, brožury, vizitky, kalendáře) nebo založit prázdnou stránku, nastavit rozměry, okraje a vodítka rozvržení na kartě `Návrh stránky → Okraje / Velikost / Vodítka`.",
        "Práce s předlohou (Master Page): pod `Zobrazení → Stránka předlohy` definujeme opakující se prvky pro celý dokument – záhlaví, zápatí, vodoznak či automatické číslování stránek (`Vložení → Číslo stránky`).",
        "Hlavní nástroje a stavební bloky: veškerý obsah se vkládá do samostatných rámců (`Nakreslit textové pole`, `Obrázky`, `Obrazce`, `Tabulka`), přičemž karta `Vložení` nabízí rychlé `Stavební bloky` (rámečky, kalendáře, předpřipravené zvýrazněné prvky a firemní údaje).",
        "Zřetězení a obtékání v Publisheru: při přetečení textu se zobrazí tlačítko se třemi tečkami a pomocí `Nástroje textového pole → Vytvořit propojení` lze text plynule přelít do navazujícího pole na jiné stránce; obrázky podporují ořez i obtékání textu.",
        "Kontrola návrhu a balení pro tisk: vestavěný nástroj `Soubor → Informace → Spustit kontrolu návrhu` (`Design Checker`) odhalí přetékající text, prázdné rámečky či obrázky s nízkým rozlišením a `Soubor → Exportovat → Uložit pro tiskárnu` sbalí publikaci do tiskového `PDF` nebo archivu pro profesionální tisk."
      ],
      priklady: [
        "Rychlá tvorba skládací brožury `A4`: v `MS Publisheru` zvolíme šablonu `Brožura (3 panely)`, upravíme společné barevné schéma a písma na kartě `Návrh stránky` a `Kontrola návrhu` před tiskem ověří, že žádný sloupec nepřečnívá.",
        "Oprava chybějícího textu v poli: červený rámeček s ikonou `A...` v rohu textového pole v Publisheru hlásí skrytý přetečený text; řešením je zvětšit pole, zmenšit písmo nebo použít `Vytvořit propojení` do prázdného pole na další straně."
      ]
    },
    {
      nadpis: "Adobe InDesign – prostředí, nastavení dokumentu a rodičovské stránky",
      minuty: 2,
      body: [
        "Rozhraní Adobe InDesignu: horní `Ovládací panel` (nebo pravý panel `Vlastnosti`) dynamicky mění volby podle vybraného nástroje, vlevo leží lišta `Nástroje`, uprostřed plátno s montážní plochou a vpravo dokovatelné panely `Stránky`, `Vrstvy`, `Vazby` (`Links`) a `Vzorníky` (`Swatches`).",
        "Nastavení nového dokumentu (Ctrl+N): v dialogu `Soubor → Nový → Dokument` zvolíme profil `Tisk` (`Print` – automaticky nastaví `CMYK` a jednotky `mm`), rozměr, orientaci, volbu `Protilehlé stránky` (`Facing Pages` pro brožury), počet sloupců s mezerou (`Gutter`), okraje a `Spadávku a popisky` (`Bleed and Slug`, např. `3 mm`).",
        "Základní nástroje panelu Nástroje: černá šipka `Nástroj pro výběr` (`V`) manipuluje s celým rámečkem, bílá šipka `Přímý výběr` (`A`) upravuje body křivek nebo obsah uvnitř ořezového rámečku, `Text` (`T`) tvoří a edituje text, `Rámeček` (`F`) chystá zástupné boxy s křížem pro fotky a `Pero` (`P`) kreslí vektory.",
        "Rodičovské stránky (Parent Pages): dříve zvané `Vzorové stránky` (`Master Pages`) v horní části panelu `Stránky` uchovávají společnou grafiku, mřížky, patičky a čísla stránek (`Text → Vložit speciální znak → Značky → Číslo aktuální stránky` / `Ctrl+Alt+Shift+N`), které se automaticky propisují na přiřazené stránky.",
        "Vrstvy a přesná typografická mřížka: oddělené `Vrstvy` (např. Pozadí, Grafika, Text, Vodoznak) usnadňují zamykání objektů při sazbě; pro vícestránkové tisky se navíc zapíná `Mřížka účaří` (`Baseline Grid`), aby řádky v sousedních sloupcích seděly přesně na jedné lince.",
        "Odstavcové a znakové styly: pojmenované `Odstavcové styly` (`Paragraph Styles`) a `Znakové styly` (`Character Styles`) zaručují jednotný vzhled všech nadpisů, perexů a popisků a umožňují hromadnou změnu písma v celém katalogu jedním kliknutím."
      ],
      priklady: [
        "Překreslení objektu z rodičovské stránky: pokud na titulní straně nechceme číslo stránky zděděné z rodičovské stránky `A-Rodičovská`, přetáhneme na ni prázdnou šablonu `[Žádný]` nebo objekt odemkneme zkratkou `Ctrl+Shift+klik`.",
        "Rychlý náhled finálního vzhledu: klávesa `W` v `InDesignu` přepíná mezi pracovním pohledem se všemi vodítky, rámečky a skrytými znaky a čistým náhledem tisku bez pomocných linek."
      ]
    },
    {
      nadpis: "Vkládání obrázků, vazby a zřetězené textové rámečky",
      minuty: 2,
      body: [
        "Vkládání obrázků přes Umístit (Ctrl+D): v `InDesignu` se obrázky zásadně nevkládají přes schránku `Ctrl+V`, ale příkazem `Soubor → Umístit` (`Place`, `Ctrl+D`), kdy si program uloží čistou cestu k originálu v `TIFF`/`PSD`/`AI`/`JPG` (v `Publisheru` slouží `Vložení → Obrázky`).",
        "Propojené (Linked) vs vložené (Embedded) obrázky: výchozí propojení drží velikost souboru `.indd` malou a při úpravě fotky v `Photoshopu` stačí jedním kliknutím aktualizovat vazbu v panelu `Vazby` (`Links`), kdežto vložení soubor zbytečně zvětší a odpojí od externích změn (pozor při přesunu projektu na jiný počítač – bez balíku se vazby rozpojí!).",
        "Manipulace v grafickém rámečku: každý obrázek sedí uvnitř ohraničujícího rámečku (`Viewport`); změnou okrajů rámečku obrázek nedestruktivně ořízneme, kliknutím na středový kruh (`Content Grabber`) posouváme fotku uvnitř a příkazem `Objekt → Přizpůsobit → Vyplnit rámeček proporcionálně` ji přesně napasujeme.",
        "Zřetězené textové rámečky (Text Threading): je-li textu více než místa v rámečku, objeví se na jeho pravém dolním výstupním portu červený symbol `+` (přetečený text); kliknutím na `+` se kurzor nabije pokračováním textu a kliknutím na další rámeček či do prázdného sloupce se text plynule zřetězí.",
        "Obtékání textu kolem objektů (Text Wrap): panel `Okno → Obtékání textu` nabízí obdélníkové obtékání kolem rámečku, obtékání kolem ohraničeného tvaru objektu (např. kruh nebo průhledné pozadí `PNG`/`PSD` s ořezovou cestou), přeskočení objektu nebo odsunutí na další sloupec.",
        "Kontrola efektivního rozlišení: v panelu `Vazby` sledujeme vedle skutečného `PPI` hlavně `Efektivní PPI` – zmenšíme-li fotku na polovinu, efektivní rozlišení vzroste dvojnásobně, při zvětšení nad `100 %` naopak klesá pod limit `300 DPI`."
      ],
      priklady: [
        "Automatické přelití dlouhého článku v InDesignu: po vložení souboru `.docx` příkazem `Ctrl+D` podržíme při kliknutí do prvního sloupce klávesu `Shift` – InDesign automaticky vytvoří potřebný počet stránek a zřetězené textové rámečky.",
        "Odhalení nebezpečné schránky Ctrl+V: obrázek zkopírovaný do InDesignu přes `Ctrl+C`/`Ctrl+V` se nevytvoří jako externí vazba v panelu `Links`, nelze jej snadno upravit v editoru a nelze mu zkontrolovat barevný profil ani správné rozlišení."
      ]
    },
    {
      nadpis: "Tvorba jednoduchého propagačního materiálu a export pro tisk",
      minuty: 2,
      body: [
        "Plánování a kompozice propagačního letáku: definujeme účel a cílovou skupinu, zvolíme vhodný formát (`A5` do ruky, `DL` skládačka, `A3` plakát), navrhneme vizuální hierarchii (`1.` poutavý titulek a hlavní obraz, `2.` stručný popis výhod, `3.` jasná výzva k akci `CTA` s kontaktem či `QR` kódem) a dbáme na vzdušnost (bílé místo).",
        "Typografie a barevná paleta: omezíme se nejvýše na `2–3` harmonické rodiny písma (např. výrazný bezpatkový titulek a dobře čitelný text s dostatečným řádkováním `120–140 %`), nastavíme barevné vzorky (`Swatches`) přímo v `CMYK` a dodržíme česká typografická pravidla (jednopísmenné předložky s pevnou mezerou `Ctrl+Alt+X` v InDesignu).",
        "Příprava grafiky k okrajům: barevné plochy a fotografie na pozadí přetáhneme přes okraj stránky až k červené lince spadávky (`3 mm`), zatímco důležité texty necháme uvnitř fialových/růžových linek okrajů.",
        "Kontrola před výstupem (Preflight): živý panel `Okno → Výstup → Kontrola před výstupem` (zelené/červené světýlko ve stavovém řádku) automaticky hlídá přetečený text, chybějící písma, odpojené vazby, obrázky pod `300 PPI` či nevhodný model `RGB`.",
        "Sbalení otevřeného projektu (Package): příkaz `Soubor → Sbalit` (`Package`) v `InDesignu` shromáždí do jedné složky soubor `.indd`, výměnné `.idml`, všechny použité fonty (podložka `Document fonts`), složku `Links` se všemi obrázky i kontrolní tiskové `PDF`.",
        "Export finálního PDF pro tisk vs web: přes `Soubor → Exportovat` (`Ctrl+E`) volíme pro tiskárnu `Adobe PDF (Tisk)` se standardem `PDF/X-1a` nebo `PDF/X-4`, zaškrtneme `Ořezové značky` a `Použít nastavení spadávky dokumentu`; pro e-mail a web pak `Adobe PDF (Interaktivní)` v `RGB` a s nižším rozlišením `96–150 PPI`."
      ],
      priklady: [
        "Rozdíl velikosti tiskového a webového PDF: stejný čtyřstránkový leták má v tiskovém `PDF/X-4` (`CMYK`, `300 DPI`, spadávka `3 mm`) velikost `28 MB`, zatímco optimalizované `PDF` pro stažení z webu (`RGB`, `120 PPI`, komprese `JPEG`) jen `1,4 MB`.",
        "Vlastní kontrolní profil Preflight: pro školní časopis zapneme vlastní profil zakazující barevný prostor `RGB` a jakékoli rastry pod `250 DPI`, takže červená tečka ve spodní liště okamžitě ukáže problémovou fotku."
      ]
    },
    {
      nadpis: "Závěr – shrnutí a moderní DTP praxe",
      minuty: 1,
      body: [
        "Jasné rozdělení nástrojů: pro seriózní tiskovou sazbu a katalogovou produkci vládne `Adobe InDesign` (`.indd`), pro bezplatnou profesionální práci na desktopu silně nastupuje sjednocené `Affinity`, pro rychlou online grafiku `Canva` a historickou roli jednoduchého firemního DTP plnil `MS Publisher` (`.pub`, konec podpory `10/2026`).",
        "Klíčové předtiskové pojmy: úspěšná komunikace s tiskárnou stojí na čtyřech pilířích – barevný model `CMYK`, rozlišení bitmap `300 DPI`, spadávka `3 mm` s ořezovými značkami a správně vyexportované `PDF/X` s vloženými písmy.",
        "Práce s rámečky a vzory: společným jmenovatelem všech DTP programů jsou `vzorové/rodičovské stránky` pro jednotnou strukturu, `odstavcové styly` a `zřetězené textové rámečky` spolu s nedestruktivním ořezem propojených obrázků.",
        "Význam typografie a čistoty návrhu: ani nejdražší DTP program nezachrání přeplácaný leták s pěti druhy písma – čitelnost, kontrast, mřížka a respekt k bílému místu tvoří základ dobrého propagačního materiálu.",
        "Závěrečná rada k maturitě: při praktické ukázce i ústní obhajobě vždy zdůvodněte, proč jste zvolili daný program, jak jste nastavili spadávku a jakým způsobem zkontrolujete chyby ještě před odesláním tiskového `PDF`."
      ],
      priklady: [
        "Checklist před odesláním do tiskárny: ověřit `0` chyb v panelu `Preflight`, zkontrolovat barvy `CMYK` a efektivní rozlišení `300 DPI`, zapnout `spadávku 3 mm` + `ořezové značky` v exportu `PDF/X-4` a prohlédnout výsledné `PDF` v programu `Adobe Acrobat`.",
        "Záchranný balíček při předání kolegovi: pokud předáváte rozpracovaný leták jinému grafikovi, nestačí poslat samotný `.indd` či `.pub` – vždy použijte funkci `Sbalit` (`Package`), aby nechyběly propojené fotky a fonty."
      ]
    }
  ],
  doplnujici: [
    "Jaký je technický rozdíl mezi barevnými modely `RGB` a `CMYK` a co se stane, když do ofsetové tiskárny pošlete leták připravený pouze v `RGB`?",
    "Vysvětlete pojem `spadávka` (`bleed`), proč se nastavuje typicky na `3 mm` a jak souvisí s ořezovými značkami a bezpečnou zónou?",
    "Jaké jsou hlavní rozdíly mezi `rastrovou` a `vektorovou` grafikou, jaké formáty do obou skupin patří a jaké `DPI` vyžaduje kvalitní tisk fotografií?",
    "Porovnejte `Microsoft Publisher` a `Adobe InDesign` z hlediska možností sazby, práce s barvami a aktuálního postavení na trhu (`2026`, role `Affinity` a `Canvy`).",
    "Co jsou `rodičovské` (vzorové) stránky, k čemu slouží `zřetězené textové rámečky` a jaký je rozdíl mezi `propojeným` a `vloženým` obrázkem v InDesignu?",
    "Popište funkci `Kontrola před výstupem` (`Preflight`) a `Sbalit` (`Package`) v `Adobe InDesignu` při přípravě podkladů pro tiskárnu."
  ]
});

/* ============================ 8. MS Excel – prostředí, sešit, editace, adresace, formát, názvy ============================ */
window.AS_QUESTIONS.push({
  id: 8,
  skupina: "Excel",
  nazev: "MS Excel – nastavení, prostředí, popis sešitu, editace buňky, adresace buňky, formát buňky, správce názvů",
  bloky: [
    {
      nadpis: "Úvod – podstata tabulkového procesoru MS Excel",
      minuty: 1,
      body: [
        "Role aplikace MS Excel: nejrozšířenější tabulkový procesor ze sady `Microsoft Office` / `Microsoft 365`, sloužící ke strukturovanému ukládání dat, dynamickým výpočtům, finančnímu modelování, analýze dat a tvorbě grafů.",
        "Základní princip dynamických výpočtů: místo statických čísel vkládáme do buněk vzorce odkazující na jiné buňky; po změně vstupního údaje se všechny závislé výsledky automaticky a okamžitě přepočítají.",
        "Rozdíl mezi hodnotou a formátem: v Excelu přísně oddělujeme skutečnou uloženou hodnotu (v řádku vzorců `fx`) od jejího vizuálního zobrazení v buňce (např. měna, procenta, počet desetinných míst či formát data).",
        "Lokalizační odlišnosti české verze: český `MS Excel` používá české názvy funkcí (`SUMA`, `KDYŽ`, `SVYHLEDAT`), desetinnou čárku `,` a oddělovač argumentů středník `;`, kdežto anglický Excel používá anglické názvy (`SUM`, `IF`, `VLOOKUP`), desetinnou tečku `.` a čárku `,`.",
        "Struktura výkladu: projdu nastavení možností Excelu, popis prostředí a strukturu sešitu, techniky editace buněk, typy adresování, pokročilé formátování buňky a definované názvy ve `Správci názvů`."
      ],
      priklady: [
        "Oddělení hodnoty a zobrazení v praxi: do buňky zapíšeme `0,21`, nastavíme formát `Procenta` (`21 %`), ale ve vzorcích Excel stále počítá se skutečným číslem `0,21`.",
        "Chyba při přepisování anglického návodu: zkopírujeme-li do českého Excelu vzorec `=IF(A1>10, \"OK\", \"Ne\")` s čárkami a anglickou funkcí `IF`, vzorec selže; správný český zápis zní `=KDYŽ(A1>10; \"OK\"; \"Ne\")`."
      ]
    },
    {
      nadpis: "Nastavení aplikace MS Excel (Soubor → Možnosti)",
      minuty: 2,
      body: [
        "Přizpůsobení ovládacího rozhraní: horní `Panel nástrojů Rychlý přístup` (`Quick Access Toolbar`) umožňuje připnout nejčastější příkazy nad či pod pás karet, v `Soubor → Možnosti → Přizpůsobit pás karet` lze zapnout skrytou kartu `Vývojář` (`Developer`) či vytvořit vlastní karty.",
        "Karta Obecné a Jazyk: v `Soubor → Možnosti → Obecné` nastavujeme výchozí písmo a velikost pro nové sešity, počet listů při založení sešitu, barevný motiv Office a zobrazení živých náhledů; v sekci `Jazyk` pak jazyk uživatelského rozhraní.",
        "Karta Vzorce a režim přepočtu: volba `Možnosti výpočtu` přepíná mezi `Automatický` (výchozí okamžitý přepočet) a `Ruční` (pro obří tabulky – přepočet vyvoláme klávesou `F9` nebo `Shift+F9` pro aktivní list); dále lze přepnout styl odkazů na `R1C1` a zapnout/vypnout `Použít názvy tabulek ve vzorcích`.",
        "Karta Ukládání a zálohování: určujeme výchozí formát ukládání (`.xlsx`), interval `Ukládat informace pro automatické obnovení` (např. každých 5 minut) a umístění lokálních souborů i šablon.",
        "Karta Upřesnit (Advanced): ovládá směr pohybu výběru po klávese `Enter` (dolů, vpravo nebo bez posunu), používání systémových oddělovačů desetinných míst a tisíců, zobrazení `nul v buňkách s nulovou hodnotou`, vodorovných/svislých posuvníků i vlastní seznamy pro řazení a posloupnosti."
      ],
      priklady: [
        "Práce s americkými daty v CSV: dočasné odškrtnutí volby `Použít systémové oddělovače` v `Soubor → Možnosti → Upřesnit` a přepnutí desetinného oddělovače na `.` umožní rychle zpracovat tabulku s desetinnými tečkami bez poškození čísel.",
        "Zrychlení obřího sešitu: při vkládání desetitisíců řádků do sešitu se složitými vzorci dočasně přepneme `Vzorce → Možnosti výpočtu → Ruční`, provedeme úpravy a nakonec vyvoláme celkový přepočet klávesou `F9`."
      ]
    },
    {
      nadpis: "Prostředí Excelu a popis sešitu",
      minuty: 2,
      body: [
        "Prvky okna aplikace: nahoře `Panel nástrojů Rychlý přístup` a `Pás karet` (`Domů`, `Vložení`, `Rozložení stránky`, `Vzorce`, `Data`, `Revize`, `Zobrazení`), pod ním `Pole názvů` (`Name Box` ukazující aktivní adresu či pojmenovanou oblast) a `Řádek vzorců` (`fx`) zobrazující skutečný obsah buňky.",
        "Pracovní mřížka listu: moderní list formátu `.xlsx` tvoří `16 384` sloupců označených písmeny `A` až `XFD` a `1 048 576` řádků číslovaných `1` až `1 048 576`; průsečík sloupce a řádku tvoří buňku (např. `C5`), souvislý blok buněk pak oblast (např. `B2:D10`).",
        "Stavový řádek a režimy zobrazení: spodní lišta okamžitě bez psaní vzorce ukazuje `Průměr`, `Počet` a `Součet` označených buněk, stav `Makro` a vpravo přepínače zobrazení (`Normální`, `Rozložení stránky`, `Náhled konců stránek`) s posuvníkem měřítka.",
        "Souborové formáty sešitu: standardní komprimovaný XML sešit `.xlsx` (nepodporuje makra!), `.xlsm` (sešit s povolenými makry `VBA`), `.xlsb` (rychlý binární formát pro velmi rozsáhlé tabulky), `.xltx`/`.xltm` (šablona) a zastaralý binární `.xls` (Excel 97–2003 s limitem `65 536` řádků a `256` sloupců).",
        "Struktura sešitu a správa listů: sešit (`Workbook`) je soubor sdružující jeden nebo více listů (`Worksheets`), případně listy grafů; ouška listů vlevo dole lze přidávat (`Shift+F11`), přejmenovat, obarvit, přesunout či zkopírovat (`Ctrl+tažení` ouška), skrýt nebo zcela uzamknout proti zobrazení ve vlastnostech `VBA` (`xlSheetVeryHidden`).",
        "Seskupení listů (Group Mode): označením více oušek s `Ctrl` nebo `Shift` se v titulku okna objeví `[Skupina]` – jakékoli formátování, záhlaví či vzorec napsaný na jednom listu se v tu chvíli propíše do všech vybraných listů současně (nezapomenout pak skupinu zrušit přes `Oddělit listy`!)."
      ],
      priklady: [
        "Rychlá navigace k okrajům: stisk `Ctrl+Šipka dolů` skočí na poslední zaplněnou buňku souvislé oblasti (nebo až na řádek `1 048 576`, je-li sloupec prázdný), `Ctrl+Home` vrátí kurzor na `A1`.",
        "Nebezpečí zapomenuté skupiny listů: pokud si student při seskupení listů `Leden–Prosinec` zapomene oddělit ouška, při následné editaci údajů za `Leden` nevědomky přepíše data i ve všech ostatních jedenácti měsících."
      ]
    },
    {
      nadpis: "Editace buňky a práce s obsahem",
      minuty: 2,
      body: [
        "Vstup do editace a ukončení: prostým psaním na označené buňce původní obsah přepíšeme (`režim Zadat`), kdežto klávesa `F2` nebo dvojklik otevře stávající obsah k úpravě (`režim Upravit`); změnu potvrdíme `Enter` (dolů), `Tab` (vpravo) nebo `Ctrl+Enter` (zapíše stejný údaj do celého předem označeného výběru) a zrušíme klávesou `Esc`.",
        "Víceřádkový text a rychlé zkratky: nucený konec řádku uvnitř jedné buňky vložíme zkratkou `Alt+Enter`, aktuální datum vloží `Ctrl+;` (na CZ klávesnici často `Ctrl+ú` podle rozložení či `Vzorce`) a aktuální čas `Ctrl+Shift+;`, kopii buňky nad sebou pak `Ctrl+D` (`Fill Down`).",
        "Rozdíl mezi Vymazat obsah a Vymazat vše: klávesa `Delete` smaže pouze hodnotu či vzorec (`Domů → Vymazat → Vymazat obsah`), ale ponechá formátování (např. procenta, barvu a ohraničení), takže po dopsání nového čísla se formát zachová; čistý reset vyžaduje `Vymazat vše`.",
        "Schránka a Vložit jinak (Ctrl+Alt+V): při kopírování `Ctrl+C` a vkládání lze přes `Vložit jinak` přenést pouze `Hodnoty` (odpojí se od vzorců), pouze `Vzorce`, pouze `Formáty`, `Transponovat` (prohodí řádky za sloupce) nebo provést matematickou operaci (např. celý ceník hromadně vynásobit koeficientem `1,1`).",
        "Najít a nahradit (Ctrl+F / Ctrl+H): umí vyhledávat nejen v hodnotách, ale i uvnitř vzorců (`Hledat v: Vzorce`) nebo poznámek, napříč konkrétním listem či celým sešitem, a nahrazovat i formát buněk.",
        "Číslo vs text v buňce: při výchozím `Obecném` formátu Excel automaticky zarovnává čísla a data **vpravo**, text **vlevo** a logické hodnoty `PRAVDA`/`NEPRAVDA` či chyby **na střed**; číslo omylem uložené jako text (s mezerou před číslem nebo apostrofem `'123`) poznáme podle zarovnání vlevo a zeleného trojúhelníčku chyby, přičemž funkce `SUMA` je ignoruje!"
      ],
      priklady: [
        "Hromadné převedení vzorců na pevné hodnoty: označíme sloupec s výsledky `=KDYŽ(...)`, stiskneme `Ctrl+C`, poté `Ctrl+Alt+V` → `Hodnoty` (`V`) → `Enter`; vzorce zmizí a zůstanou čistá čísla.",
        "Oprava PSČ či rodného čísla s nulou na začátku: zápis `01200` do obecné buňky Excel ořeže na `1200`; buď buňce předem nastavíme formát `Text` (`@`), nebo zápis začneme apostrofem `'01200`."
      ]
    },
    {
      nadpis: "Adresace buněk – relativní, absolutní, smíšená a 3D odkazy",
      minuty: 2.5,
      body: [
        "Relativní adresace (A1): výchozí typ odkazu, který si Excel pamatuje jako relativní posun od buňky se vzorcem (např. „dvě buňky vlevo“); při kopírování vzorce o řádek níže se `=A2*B2` automaticky změní na `=A3*B3`.",
        "Absolutní adresace ($A$1): znak dolaru `$` před písmenem sloupce i číslem řádku natvrdo uzamkne odkazovanou buňku – ideální pro společné konstanty (sazba `DPH`, kurz `EUR`, prémie) uložené na jednom místě mimo tabulku, takže při rozkopírování zůstává `$E$1` beze změny.",
        "Smíšená adresace ($A1 a A$1): zafixuje pouze jednu souřadnici a druhá zůstává volná – `$A2` zafixuje sloupec `A` při kopírování do šířky, kdežto `B$1` zafixuje řádek `1` při kopírování dolů; neocenitelné pro dvourozměrné výpočetní matice (malá násobilka, slevové mřížky).",
        "Klávesa F4 pro rychlé přepínání: během psaní nebo úpravy vzorce na adrese buňky opakovaný stisk `F4` cyklicky přepíná všechny čtyři stavy: `A1 → $A$1 → A$1 → $A1 → A1`.",
        "Mezilistové a 3D odkazy: odkaz na jiný list má tvar `'Můj list'!$B$4` (apostrofy jsou povinné, obsahuje-li název listu mezeru nebo speciální znak); `3D odkaz` dokáže sečíst stejnou buňku napříč souvislou řadou listů, např. `=SUMA(Leden:Prosinec!C10)`.",
        "Odkazy mezi sešity a strukturované odkazy: externí odkaz na jiný soubor zapisuje Excel jako `=[Cenik.xlsx]Produkty!$D$2` (při zavřeném zdrojovém sešitu doplní celou diskovou cestu); moderní formátovaná `Tabulka` (`Ctrl+T`) navíc používá čitelné strukturované odkazy typu `=[@Množství]*[@Cena]` či `=SUMA(Objednavky[Castka])`.",
        "Styl odkazů R1C1: alternativní zápis zapínaný v `Možnostech`, kdy jsou sloupce i řádky číslovány (`R2C3` = `C2`) a relativní posuny zapisovány v hranatých závorkách (`RC[-1]`), což hojně využívají makra `VBA`."
      ],
      priklady: [
        "Výpočetní tabulka násobilky jedním vzorcem: v buňce `B2` (s hlavičkami činitelů v `A2:A11` a `B1:K1`) napíšeme jediný vzorec `=$A2*B$1` a rozkopírujeme do celé oblasti `B2:K11`.",
        "Přepočet ceníku kurzem EUR: ceny v eurech leží v `B2:B50` a kurz v buňce `F1`; do `C2` zapíšeme `=B2*$F$1` (při zapomenutí `$` by v `C3` vzorec odkazoval na prázdnou buňku `F2` a vrátil nulu)."
      ]
    },
    {
      nadpis: "Formát buňky (Ctrl+1) – číselné formáty a vzhled",
      minuty: 2.5,
      body: [
        "Dialog Formát buněk (Ctrl+1): centrální okno se šesti kartami (`Číslo`, `Zarovnání`, `Písmo`, `Ohraničení`, `Výplň`, `Zámek`), které řídí vizuální prezentaci i ochranu buňky bez změny podkladové hodnoty.",
        "Standardní číselné kategorie: `Obecný` (bez zvláštního formátu), `Číslo` (desetinná místa a oddělovač tisíců), `Měna` (symbol těsně u čísla) vs `Účetnický` (symbol měny zarovnaný vlevo, nula jako pomlčka `-`), `Datum` a `Čas`, `Procenta` (vynásobí hodnotu ×100 a přidá `%`), `Zlomek`, `Vědecký` (`1,25E+06`) a `Text` (`@`).",
        "Tvorba vlastního číselného formátu: zápis se skládá až ze 4 sekcí oddělených středníkem `kladné; záporné; nula; text`; zástupce `0` vynutí zobrazení nevýznamných nul (`005` při masce `000`), `#` zobrazí jen platné číslice, `?` přidá mezery pro zarovnání desetinných čárek a uvozovky `\"...\"` vloží jednotku (`#,##0 \"ks\"`).",
        "Barvy a zkracování ve vlastním formátu: pomocí hranatých závorek lze měnit barvu (`[Červená]-#,##0 Kč`) nebo podmínku (`[>=1000000]0,0,,\" mil.\"`), přičemž každá mezera na konci číselné masky (v EN čárka) vydělí zobrazení tisícem pro přehledné grafy a manažerské reporty!",
        "Zarovnání a orientace textu: karta `Zarovnání` řídí vodorovné i svislé umístění, `Zalomit text` (automatické lámání řádků podle šířky sloupce), `Přizpůsobit` (zmenší písmo do šířky buňky) a natočení textu pod úhlem.",
        "Úskalí slučování buněk: tlačítko `Sloučit a zarovnat na střed` často komplikuje třídění, filtrování a výběr sloupců – v záhlaví tabulek je čistší použít volbu `Vodorovně: Na střed výběru` (`Center Across Selection`) v dialogu `Ctrl+1`, která dosáhne téhož vzhledu bez zničení struktury buněk.",
        "Vizuální oddělení a styly buněk: ohraničení, výplň a předdefinované `Styly buněk` (např. `Vstup`, `Výpočet`, `Celkem`, `Kontrola`) sjednocují vzhled sešitu tak, aby uživatel na první pohled poznal, kam smí psát a kde jsou chráněné vzorce."
      ],
      priklady: [
        "Zobrazení jednotek s možností dalšího sčítání: pokud uživatel ručně napíše do buňky `15 kg`, stane se z ní text a `SUMA` ji nesečte; zadáme-li jen číslo `15` s vlastním formátem `# ##0 \"kg\"`, buňka zobrazí `15 kg`, ale zůstává plně sčitatelným číslem.",
        "Čtyřsekční vlastní formát pro sklad: maska `#,##0 \"ks\";[Červená]-#,##0 \"ks\";\"Vyprodáno\";\"Kód: \"@` zobrazí kladné stavy v kusech, záporné červeně, nulu slovem `Vyprodáno` a text s předponou."
      ]
    },
    {
      nadpis: "Správce názvů (Name Manager) a definované názvy",
      minuty: 2,
      body: [
        "Smysl definovaných názvů: místo kryptických adres typu `=$G$4*B12` pojmenujeme klíčové buňky, konstanty nebo oblasti srozumitelnými jmény (např. `Sazba_DPH`, `Cenik_Material`, `Trzby_2026`), což dramaticky zvyšuje čitelnost i spolehlivost vzorců.",
        "Tvorba a úprava názvů: nejrychlejší cestou je napsat jméno přímo do `Pole názvů` vlevo od řádku vzorců a potvrdit `Enter`, podrobná správa včetně úpravy odkazu a komentáře probíhá v okně `Vzorce → Správce názvů` (`Ctrl+F3`).",
        "Pravidla pro pojmenování v Excelu: název musí začínat písmenem nebo podtržítkem `_`, nesmí obsahovat mezery (používáme `_` nebo `CamelCase`), nesmí být shodný s platnou adresou buňky (např. `DPH2026` je v pořádku, ale `DPH2` nebo `C1` je zakázáno, protože buňky takové adresy existují) a maximální délka činí `255` znaků.",
        "Obor platnosti názvu (Scope): každý název má rozsah buď pro celý `Sešit` (globální – jméno musí být unikátní v celém souboru), nebo pouze pro konkrétní `List` (umožňuje mít např. lokální název `Rozpocet` na každém měsíčním listu zvlášť).",
        "Chování názvů ve vzorcích: pojmenovaný odkaz na buňku či oblast je z podstaty **absolutní** (nezmění se při kopírování vzorce), při zápisu vzorce jej našeptávač nabídne hned po napsání prvních písmen a lze jej vyvolat i klávesou `F3` (`Vložit název`).",
        "Vytvořit z výběru a dynamické názvy: příkaz `Vzorce → Vytvořit z výběru` (`Ctrl+Shift+F3`) hromadně pojmenuje desítky sloupců či řádků podle jejich popisků v záhlaví; v pojmenovaných oblastech lze uložit i samotný vzorec (např. dynamický rozsah přes `POSUN`/`OFFSET` nebo pojmenovanou konstantu bez buňky na listu)."
      ],
      priklady: [
        "Pojmenovaná konstanta bez buňky na listu: ve `Správci názvů` vytvoříme název `Zakladni_DPH` s polem `Odkaz na: =0,21`; následný vzorec `=C2*(1+Zakladni_DPH)` funguje v celém sešitu, aniž by někdo mohl konstantu na listu omylem smazat.",
        "Rychlá navigace pomocí Pole názvů: rozbalením šipky v `Poli názvů` vlevo nahoře nebo klávesou `F5` (`Přejít na`) se jedním kliknutím přesuneme na pojmenovanou oblast `Tisk_Vykaz` i ze vzdáleného listu."
      ]
    },
    {
      nadpis: "Závěr a osvědčené návyky návrhu sešitu",
      minuty: 1,
      body: [
        "Souhra prostředí, editace a formátování: čistý sešit staví na správné volbě souborového formátu (`.xlsx` vs `.xlsm`), oddělení dat od jejich vizuální masky (`Ctrl+1`) a striktním rozlišení číselných a textových hodnot.",
        "Disciplína v adresaci: důsledné používání relativních, absolutních (`$A$1`) a smíšených (`$A1`/`A$1`) odkazů s pomocí klávesy `F4` odlišuje spolehlivý tabulkový model od náchylných ručních přepisů.",
        "Přehlednost pomocí Správce názvů: definované názvy v `Ctrl+F3` a strukturované tabulky `Ctrl+T` dělají vzorce samodokumentujícími i pro kolegu, který sešit otevře za rok.",
        "Prevence typických chyb: vyhýbat se slučování buněk v datech (`Na střed výběru`), nepsat jednotky ručně do čísel (použít vlastní formát) a před distribucí vždy zkontrolovat oddělovače a odkazy na externí soubory.",
        "Význam pro praxi a další témata: pevné základy prostředí, adresování a formátování jsou nutným odrazovým můstkem pro pokročilé funkce, podmínky, vyhledávání i kontingenční tabulky."
      ],
      priklady: [
        "Kontrola čistoty modelu před předáním: projít vstupní buňky a nastavit jim jednotný styl výplně, ověřit `Ctrl+F3` na neplatné odkazy `#ODKAZ!` ve `Správci názvů` a ujistit se, že všechna PSČ a kódy mají textový formát.",
        "Audit cizího sešitu během minuty: stisk `Ctrl+'` (`Zobrazit vzorce`) společně s `Ctrl+End` okamžitě odhalí, kde končí reálná data, kde jsou natvrdo zapsaná čísla uvnitř vzorců a zda autor správně zamykal konstanty dolary `$`."
      ]
    }
  ],
  doplnujici: [
    "Jaký je rozdíl mezi formátem `Měna` a `Účetnický` v dialogu `Formát buněk` (`Ctrl+1`) a proč vlastní formát `# ##0 \"ks\"` nezmění datový typ buňky na text?",
    "Vysvětlete rozdíl mezi relativní (`A1`), absolutní (`$A$1`) a smíšenou (`$A1`, `A$1`) adresací a uveďte konkrétní příklad, kdy je smíšená adresace nezbytná.",
    "Jaký je rozdíl mezi stisknutím klávesy `Delete`, příkazem `Vymazat vše` a skrytím obsahu vlastním formátem `;;;`?",
    "Proč se v záhlaví tabulek nedoporučuje používat tlačítko `Sloučit a zarovnat na střed` a jaká volba v `Ctrl+1` jej bezpečně nahrazuje?",
    "Jaké jsou zásadní rozdíly mezi formáty sešitu `.xlsx`, `.xlsm`, `.xlsb` a `.xltx`?",
    "Jaká pravidla platí pro tvorbu názvů ve `Správci názvů` (`Ctrl+F3`), co určuje `obor platnosti` a jak se chová pojmenovaný odkaz při kopírování vzorce?"
  ]
});

/* ============================ 9. MS Excel – řady, ochrana, podmíněné formátování, tisk ============================ */
window.AS_QUESTIONS.push({
  id: 9,
  skupina: "Excel",
  nazev: "MS Excel – posloupnosti, řady, ochrana dat, podmíněné formátování, tisk, oblast tisku",
  bloky: [
    {
      nadpis: "Úvod – automatizace řad, ochrana, zvýraznění a tisk",
      minuty: 1,
      body: [
        "Téma čtvrtého okruhu Excelu: propojuje čtyři klíčové provozní oblasti práce s tabulkou – rychlé generování posloupností a řad, ochranu vzorců a sešitu před nechtěným zásahem, vizuální zvýraznění dat podmíněným formátováním a profesionální přípravu k tisku.",
        "Přínos pro produktivitu: místo zdlouhavého ručního vypisování kalendářních měsíců či kódů produktů využijeme automatický úchyt výplně, vlastní seznamy nebo dynamickou funkci `SEQUENCE`.",
        "Integrita a bezpečnost šablony: dobře navržený firemní výkaz zamyká výpočetní buňky proti přepsání, odemyká pouze vstupní pole pro uživatele a v případě citlivých údajů šifruje soubor heslem.",
        "Čitelnost pro oko i papír: podmíněné formátování okamžitě upozorní na odchylky na obrazovce, zatímco precizní nastavení oblasti tisku a opakovaného záhlaví zaručí reprezentativní papírový nebo `PDF` výstup.",
        "Osnova výkladu: nejprve rozeberu posloupnosti, `Dynamické vyplňování` a dialog `Řady`, poté dvoukrokový zámek a šifrování, pravidla podmíněného formátování a nakonec kompletní přípravu tisku."
      ],
      priklady: [
        "Komplexní docházkový list: dny v měsíci vygenerujeme řadou, víkendy podbarvíme podmíněným formátováním, buňky se součty uzamkneme proti smazání a celou tabulku nastavíme přesně na jednu stránku A4 na šířku.",
        "Častá školní chyba před tiskem: uživatel odešle tabulku na tiskárnu bez náhledu konců stránek a poslední dva sloupce s celkovou cenou vyjedou osamoceně na druhý list papíru."
      ]
    },
    {
      nadpis: "Posloupnosti a automatické vyplňování",
      minuty: 2,
      body: [
        "Úchyt výplně (Fill Handle): malý zelený čtvereček v pravém dolním rohu aktivní buňky či výběru (`kurzor tenkého černého křížku`); tažením vyplní řadu a dvojklikem na úchyt automaticky doplní sloupec až ke konci souvislých dat v sousedním sloupci.",
        "Chování číselných posloupností: táhneme-li za jedinou buňku s číslem `1`, Excel ji ve výchozím stavu zkopíruje, kdežto podržením klávesy `Ctrl` při tažení číslo plynule inkrementuje (`1, 2, 3...`); vybereme-li předem dvě buňky (např. `5` a `10`), Excel rozpozná aritmetický krok a pokračuje (`15, 20, 25`).",
        "Kalendářní a textové posloupnosti: data, dny v týdnu (`pondělí`), měsíce (`leden`) a texty zakončené či obsahující číslo (`Faktura 001`, `1. čtvrtletí`) se při prostém tažení automaticky zvyšují o jeden krok (`Ctrl+tažení` zde naopak vynutí prosté kopírování).",
        "Nabídka Možnosti automatického vyplňování: ikona zobrazující se ihned po uvolnění myši dovoluje přepnout mezi `Kopírovat buňky`, `Vyplnit řadu`, `Vyplnit jen formátování`, `Vyplnit bez formátování` a u dat také `Vyplnit pracovní dny` (přeskakuje soboty a neděle) či `Vyplnit měsíce` / `Vyplnit roky`.",
        "Vlastní seznamy (Custom Lists): v `Soubor → Možnosti → Upřesnit → Obecné → Upravit vlastní seznamy` můžeme definovat vlastní pevné posloupnosti (např. jména poboček, týmy nebo velikosti `XS, S, M, L, XL`), které pak úchyt výplně doplňuje a nástroj `Seřadit` podle nich umí třídit.",
        "Dynamické vyplňování (Flash Fill / Ctrl+E): inteligentní funkce `Data → Dynamické vyplňování` (`Ctrl+E`) rozpozná podle jednoho či dvou ručně zapsaných vzorů v sousedním sloupci požadovanou transformaci textu (spojení jména a příjmení, vytažení iniciál, vložení pomlček do rodného čísla) a vyplní celý sloupec bez jediného vzorce."
      ],
      priklady: [
        "Rozkopírování sudých čísel: napíšeme `2` do `A1` a `4` do `A2`, označíme oblast `A1:A2` a táhneme úchytem dolů – Excel automaticky doplní `6, 8, 10...` až k požadovanému řádku.",
        "Vytvoření e-mailů přes Ctrl+E: máme sloupec `A` (`Jan Novák`) a do `B2` napíšeme `jan.novak@firma.cz`; po přesunu do `B3` a stisku `Ctrl+E` Excel okamžitě doplní e-maily pro stovky dalších jmen stejným vzorem."
      ]
    },
    {
      nadpis: "Dialog Řady a dynamická maticová funkce SEQUENCE",
      minuty: 2,
      body: [
        "Nástroj Řady (Domů → Vyplnit → Řady): přesný dialog pro generování dlouhých posloupností (např. do `10 000` řádků bez zdlouhavého tažení myší); nejprve zadáme počáteční hodnotu do buňky a určíme směr (`Řádky` nebo `Sloupce`).",
        "Lineární a geometrická řada: typ `Lineární` přičítá zadanou hodnotu `Krok` (kladnou i zápornou), kdežto typ `Geometrický` počáteční hodnotu krokem opakovaně násobí (např. složené úročení nebo mocniny dvojky `1, 2, 4, 8, 16...`).",
        "Kalendářní řada a mezní hodnota: typ `Kalendářní` nabízí volbu jednotky `Den`, `Pracovní den`, `Měsíc` nebo `Rok`; zadáním `Konečné hodnoty` (např. `31.12.2026`) a nevybráním oblasti předem se řada sama zastaví na přesném limitu.",
        "Automatické vyplňování a Trend v dialogu Řady: volba `Trend` proloží mezi označenými hodnotami na začátku a konci výběru lineární či exponenciální regresi (přesně rozdělí mezilehlé buňky rovnoměrným krokem).",
        "Dynamická funkce SEQUENCE (Excel 2021 / 365): generuje celou matici čísel jediným vzorcem se syntaxí `=SEQUENCE(řádky; [sloupce]; [začátek]; [krok])` (v českém i anglickém Excelu se jmenuje `SEQUENCE`) a výsledek se automaticky rozlije (`spill`) do potřebného počtu buněk.",
        "Výhody a chyba #PŘESAH! u SEQUENCE: na rozdíl od statických řad se `SEQUENCE` okamžitě zkrátí či prodlouží při změně vstupního počtu řádků; pokud však v cílové oblasti překáží jakákoli textová či číselná hodnota, vrátí chybu `#PŘESAH!` (`#SPILL!`)."
      ],
      priklady: [
        "Generování `5 000` pořadových čísel dialogem Řady: do `A1` napíšeme `1`, otevřeme `Domů → Vyplnit → Řady`, zvolíme `Řada do: Sloupce`, `Typ: Lineární`, `Krok: 1`, `Konečná hodnota: 5000` a potvrdíme `OK`.",
        "Dynamický seznam pondělků v roce přes SEQUENCE: vzorec `=SEQUENCE(52; 1; DATUM(2026; 1; 5); 7)` v Excelu 365 jedním zápisem vypíše všech `52` pondělků celého roku s týdenním krokem `7` dnů."
      ]
    },
    {
      nadpis: "Ochrana dat – zámek buněk, listu a šifrování sešitu",
      minuty: 3,
      body: [
        "Dvoukrokový princip zamykání buněk: každá buňka v novém sešitu má v `Ctrl+1 → Zámek` přednastaveno `Uzamčeno`, tento příznak však **nemá žádný účinek**, dokud v druhém kroku nezapneme ochranu celého listu!",
        "Správný postup zamknutí výpočtů a uvolnění vstupů: nejdříve označíme pouze buňky určené pro zápis uživatelem, v `Ctrl+1 → Zámek` u nich **odškrtneme** `Uzamčeno`, a teprve pak spustíme `Revize → Zamknout list` (`Protect Sheet`).",
        "Skrytí citlivých vzorců v řádku fx: zaškrtneme-li vybraným výpočetním buňkám v `Ctrl+1 → Zámek` také volbu `Skryto` (`Hidden`), po zamknutí listu uživatel uvidí výsledek v buňce, ale v řádku vzorců `fx` neuvidí použitý vzorec.",
        "Granulární oprávnění při zamykání listu: v dialogu `Zamknout list` zadáme volitelné heslo a zaškrtneme, co smějí uživatelé nadále provádět – například vybrat jen odemknuté buňky, formátovat sloupce, použít `Řazení` nebo `Automatický filtr`.",
        "Povolit úpravy oblastí a Zamknout sešit: příkaz `Revize → Povolit úpravy oblastí` umožní nastavit rozdílná hesla či účty Windows pro různé úseky téhož zamknutého listu; `Revize → Zamknout sešit` (`Protect Workbook`) pak brání přidávání, mazání, přejmenování, přesouvání nebo zobrazování skrytých listů.",
        "Kryptografické šifrování souboru heslem: chceme-li skutečně ochránit důvěrná data (mzdy, smlouvy) před otevřením cizí osobou, použijeme `Soubor → Informace → Zamknout sešit → Zašifrovat pomocí hesla`, které zašifruje celý `.xlsx` algoritmem `AES` (pozor: ztráta hesla znamená nevratnou ztrátu dat!).",
        "Rozdíl mezi provozní ochranou a bezpečností: zámek listu či sešitu slouží jen proti náhodnému přepsání vzorce – v souboru `.xlsx` (XML archivu) lze heslo listu snadno odstranit úpravou XML, kdežto zašifrovaný sešit bez hesla otevřít nelze."
      ],
      priklady: [
        "Ochrana fakturační šablony: buňky pro jméno klienta, položky a množství odemkneme (`Ctrl+1 → Zámek → odškrtnout Uzamčeno`), buňky s `=SVYHLEDAT(...)` a `=SUMA(...)` necháme uzamčené i skryté a list zamkneme bez práva vybírat uzamčené buňky – klávesa `Tab` pak uživatele posouvá přímo jen po polích formuláře.",
        "Zabránění zničení mezisoučtů a odkazů mezi listy: zapnutím `Revize → Zamknout sešit` znemožníme brigádníkovi přejmenovat list `Ceník`, což by mohlo zmást makra nebo odkazy v šabloně."
      ]
    },
    {
      nadpis: "Podmíněné formátování (Conditional Formatting)",
      minuty: 2.5,
      body: [
        "Princip podmíněného formátování: automaticky a dynamicky mění vzhled buněk (barvu výplně, písma, ohraničení, datové pruhy či ikony) podle aktuální hodnoty buňky nebo výsledku logického vzorce, aniž by měnilo samotná data.",
        "Předdefinovaná pravidla pro buňky a pořadí: v `Domů → Podmíněné formátování` najdeme rychlé volby `Zvýraznit pravidla buněk` (`Větší než`, `Mezi`, `Text obsahuje`, `Datum`, `Duplicitní hodnoty` pro okamžité odhalení duplicit) a `Pravidla pro první a poslední položky` (`10 prvních`, `Nad průměrem`, `Pod průměrem`).",
        "Datové pruhy, barevné škály a sady ikon: vizualizační pravidla přímo uvnitř buněk – `Datové pruhy` vykreslí srovnávací sloupeček jako mini graf, `Barevné škály` vytvoří teplotní mapu (`heatmap` od zelené po červenou) a `Sady ikon` doplní semafory, šipky trendu či hodnocení hvězdičkami.",
        "Vlastní pravidlo pomocí vzorce: v `Nové pravidlo → Určit buňky k formátování pomocí vzorce` zapíšeme logický výraz vracející `PRAVDA` nebo `NEPRAVDA`; vzorec píšeme **vždy z pohledu aktivní (první levé horní) buňky** označeného výběru.",
        "Zvýraznění celého řádku smíšeným odkazem: chceme-li podbarvit celý řádek `A2:F50`, když stav ve sloupci `D` splňuje podmínku, označíme celou oblast `A2:F50` (aktivní buňka `A2`) a zadáme vzorec se zamčeným sloupcem `=$D2=\"Po splatnosti\"`.",
        "Správa pravidel a priorita vyhodnocení: v okně `Správa pravidel` kontrolujeme rozsah `Platí pro` a pořadí pravidel shora dolů; pokud se pravidla překrývají a mají kolidující formát, uplatní se výše položené pravidlo a volba `Zastavit, pokud platí` ukončí vyhodnocování dalších pravidel."
      ],
      priklady: [
        "Odhalení blížící se splatnosti: na sloupec s daty splatnosti `E2:E100` aplikujeme vzorec `=A(E2<>\"\"; E2<=DNES()+7)` s červeným podbarvením – zvýrazní jen neprázdné termíny splatné do 7 dnů či po termínu.",
        "Zebra efekt vlastním vzorcem: pravidlo `=MOD(ŘÁDEK(); 2)=0` (v EN `=MOD(ROW(); 2)=0`) se světle šedou výplní obarví každý sudý řádek tabulky nezávisle na filtrování."
      ]
    },
    {
      nadpis: "Oblast tisku a Názvy tisku",
      minuty: 1.5,
      body: [
        "Nastavení oblasti tisku (Print Area): pokud list obsahuje i pomocné výpočtové tabulky a chceme tisknout jen hlavní sestavu, označíme ji a zvolíme `Rozložení stránky → Oblast tisku → Nastavit oblast tisku` (vytvoří interní pojmenovanou oblast `Print_Area` platnou pro daný list).",
        "Více oblastí tisku a vymazání: s podrženým `Ctrl` lze označit více nesouvislých oblastí nebo přidat další přes `Přidat do oblasti tisku` (každá se tiskne na samostatnou stránku); zrušení provedeme volbou `Vymazat oblast tisku`.",
        "Náhled konců stránek (Page Break Preview): režim zobrazení v pravém dolním rohu stavového řádku (nebo `Zobrazení → Náhled konců stránek`) ukazuje modré ohraničení tisku a čísla stránek `Stránka 1`, `Stránka 2`; přerušované čáry jsou automatické zlomy, plné čáry ruční zlomy vložené uživatelem.",
        "Ruční vložení a posun konců stránek: tažením modrých čar myší snadno upravíme rozdělení tabulky tak, aby se nadpisy nedělily od svých dat, případně přes `Rozložení stránky → Konce → Vložit konec stránky` vynutíme novou stránku nad vybraným řádkem.",
        "Názvy tisku (Opakování záhlaví na každé straně): u vícestránkových tabulek na kartě `Rozložení stránky → Názvy tisku` nastavíme `Opakovat řádky nahoře` (např. `$1:$2`) nebo `Opakovat sloupce vlevo` (`$A:$A`), takže na každém vytištěném listu čtenář vidí hlavičky sloupců (pozor: tlačítko je neaktivní, pokud jsme v režimu editace buňky nebo v náhledu `Soubor → Tisk`!)."
      ],
      priklady: [
        "Tisk dvousetřádkového ceníku na více listů: nastavíme `Opakovat řádky nahoře: $1:$1` a `Oblast tisku: $A$1:$F$200`, aby každá ze 4 stran obsahovala záhlaví `Kód | Název | Jednotka | Cena bez DPH | DPH | S DPH`.",
        "Vynechání pomocného sloupce při tisku: sloupce `A:E` nastavíme jako `Oblast tisku` a pomocné mezivýpočty necháme ve sloupcích `H:J`, takže se na papír ani do `PDF` nikdy nedostanou."
      ]
    },
    {
      nadpis: "Rozvržení stránky, záhlaví, zápatí a export do PDF",
      minuty: 2,
      body: [
        "Základní parametry stránky: na kartě `Rozložení stránky → Vzhled stránky` určujeme `Orientaci` (`Na výšku` pro úzké seznamy, `Na šířku` pro široké tabulky), `Velikost` papíru (`A4`, `A3`), `Okraje` a volbu zarovnání tabulky na střed papíru vodorovně/svisle.",
        "Přizpůsobení měřítka tisku: ve skupině `Přizpůsobit měřítko` (`Scale to Fit`) u širokých tabulek typicky volíme `Šířka: 1 stránka` a `Výška: Automaticky`, čímž Excel zmenší tabulku jen natolik, aby neujížděly pravé sloupce, ale zachovala se čitelnost delších řad směrem dolů.",
        "Možnosti listu (Mřížka a Záhlaví): v `Rozložení stránky → Možnosti listu` lze nezávisle pro `Zobrazit` a `Tisknout` zapnout jemnou `Mřížku` (pokud jsme neudělali vlastní ohraničení) a `Záhlaví` (tisk písmen sloupců `A, B, C` a čísel řádků `1, 2, 3`, užitečné spolu s `Ctrl+'` pro odevzdání kontroly vzorců).",
        "Záhlaví a zápatí (Header & Footer): nejpohodlněji se upravuje v zobrazení `Rozložení stránky` nebo v okně `Vzhled stránky → Záhlaví a zápatí` s levým, středním a pravým oddílem; vkládáme dynamická pole `&[Stránka]`, `&[Počet stran]`, `&[Datum]`, `&[Čas]`, `&[Název souboru]` a `&[List]`, s možností `Jiné na první stránce` či `Jiné na lichých a sudých`.",
        "Kontrola v náhledu před tiskem (Ctrl+P): v dialogu `Soubor → Tisk` (`Ctrl+P`) ověříme rozsah stran, oboustranný tisk a přepínáme tisk `Aktivní listy`, `Celý sešit` (tiskne všechny listy najednou, pozor na rozdílná měřítka!) nebo `Tisknout výběr`.",
        "Export do formátu PDF a XPS: příkazem `Soubor → Exportovat → Vytvořit dokument PDF/XPS` (nebo `Uložit jako → PDF`) převedeme sešit do přenosného dokumentu se zachovaným rozvržením, písmy a záložkami bez nutnosti mít na cílovém počítači nainstalovaný Excel."
      ],
      priklady: [
        "Číslování stran v zápatí výkazu: do pravé části zápatí vložíme text `Strana &[Stránka] z &[Počet stran]` a do levé `&[Soubor] · &[Datum]` – na třech stránkách se automaticky vytiskne `Strana 1 z 3` až `Strana 3 z 3`.",
        "Odevzdání maturitní úlohy s kontrolou vzorců: stiskneme `Ctrl+'` (`Vzorce → Zobrazit vzorce`), zapneme `Tisknout záhlaví` (písmena sloupců a čísla řádků), nastavíme `Šířka: 1 stránka` na šířku a vyexportujeme jako `ukol_vzorce.pdf`."
      ]
    },
    {
      nadpis: "Závěr – ucelené workflow od řad po bezchybný tisk",
      minuty: 1,
      body: [
        "Automatizace generování dat: ovládnutí úchytu výplně, klávesy `Ctrl+E` (`Flash Fill`), vlastních seznamů, dialogu `Řady` a dynamické funkce `SEQUENCE` šetří desítky minut rutinní práce.",
        "Ochrana před lidskou chybou i únikem: správná kombinace odemknutí vstupních polí a zamčení listu (`Revize → Zamknout list`) brání nechtěnému přepsání vzorců, kdežto heslo souboru (`AES`) chrání důvěrný obsah.",
        "Chytré zvýraznění podmíněným formátováním: vlastní pravidla postavená na smíšených odkazech (`=$D2`) promění nepřehlednou tabulku v okamžitý manažerský přehled rizik a trendů.",
        "Precizní tisková prezentace: využití `Náhledu konců stránek`, `Oblasti tisku`, `Názvů tisku` (`$1:$1`), měřítka `Šířka: 1 stránka` a dynamického zápatí odlišuje profesionální výstup od amatérsky roztrhané tabulky.",
        "Praktický význam u zkoušky: u praktické maturity z Excelu se ochrana listu, podmíněné formátování i nastavení tisku do `PDF` objevují téměř v každém zadání jako závěrečná kontrolní kritéria."
      ],
      priklady: [
        "Rychlý předtiskový audit: stisknout `Ctrl+P`, zkontrolovat spodní ukazatel počtu stran (aby nevznikla stránka navíc s jediným prázdným sloupcem), ověřit čitelnost záhlaví na 2. stránce a případně v `Názvech tisku` doplnit `$1:$1`.",
        "Bezpečné testování zamknuté šablony: po zamčení listu zkusit kliknout do výpočtové buňky a napsat číslo i vyplnit vstupní buňky a ověřit, že podmíněné formátování i po zamčení stále reaguje."
      ]
    }
  ],
  doplnujici: [
    "Jaký je rozdíl při tažení úchytem výplně u jedné buňky s číslem `1` oproti dvěma buňkám `1` a `3` a jak chování mění klávesa `Ctrl`?",
    "Vysvětlete dvoukrokový mechanismus zamykání buněk v Excelu a uveďte rozdíl mezi příkazem `Zamknout list`, `Zamknout sešit` a `Zašifrovat pomocí hesla`.",
    "Jak zapíšete vlastní pravidlo `Podmíněného formátování`, aby obarvilo celý řádek tabulky `A2:G50`, pokud je částka ve sloupci `F` záporná?",
    "K čemu slouží funkce `SEQUENCE` a proč může při jejím použití vzniknout chyba `#PŘESAH!` (`#SPILL!`)?",
    "Co dělá volba `Názvy tisku` (`Opakovat řádky nahoře`), jaký je rozdíl mezi přerušovanou a plnou modrou čarou v `Náhledu konců stránek` a proč se někdy nedá `Názvy tisku` otevřít?",
    "Jak funguje `Dynamické vyplňování` (`Flash Fill` / `Ctrl+E`) a v čem se liší od klasických textových vzorců při pozdější změně zdrojových dat?"
  ]
});

/* ============================ 10. MS Excel – vzorce, funkce matematické, statistické, logické, ověření dat ============================ */
window.AS_QUESTIONS.push({
  id: 10,
  skupina: "Excel",
  nazev: "MS Excel – tvorba vzorce, vyhodnocení vzorce, funkce matematické, statistické, logické, vnořování funkcí, ověření dat",
  bloky: [
    {
      nadpis: "Úvod – výpočetní jádro MS Excelu",
      minuty: 1,
      body: [
        "Podstata vzorce v Excelu: vzorec je dynamický matematický, logický nebo textový výraz zapsaný do buňky, který po změně vstupních odkazů automaticky přepočítá výsledek.",
        "Přehled probíraných kategorií: v tomto okruhu probereme skladbu a prioritu operátorů ve vzorcích, nástroje pro jejich krokování a odhalování chyb, klíčové matematické, statistické a logické funkce, jejich vnořování a validaci vstupů pomocí `Ověření dat`.",
        "Dvojjazyčná praxe funkcí: v českém Excelu píšeme lokalizované názvy funkcí (`SUMA`, `PRŮMĚR`, `KDYŽ`, `A`, `NEBO`) a argumenty oddělujeme středníkem `;`, zatímco v mezinárodním prostředí a `VBA` se používají anglické názvy (`SUM`, `AVERAGE`, `IF`, `AND`, `OR`) s čárkou `,` – na pozadí souboru `.xlsx` se ale vždy ukládá anglický název, takže sešit se automaticky přeloží při otevření v jiné jazykové verzi!",
        "Zásada dynamických odkazů: kvalitní vzorec nikdy „natvrdo“ neobsahuje měnící se vstupní parametry (např. sazbu daně či slevový limit) uvnitř kódu, ale odkazuje na buňku či definovaný název.",
        "Cíl maturitního výkladu: ukázat nejen syntaxi jednotlivých funkcí, ale hlavně typické nástrahy (rozdíl `POČET` vs `POČET2`, pořadí argumentů `SUMIF` vs `SUMIFS`, obcházení `Ověření dat` přes `Ctrl+V`)."
      ],
      priklady: [
        "Přenositelnost jazykových verzí Excelu: napíšete-li na českých Windows vzorec `=KDYŽ(A1>=50; \"Splnil\"; \"Nesplnil\")` a soubor otevře kolega v anglickém Excelu v Londýně, automaticky uvidí `=IF(A1>=50, \"Splnil\", \"Nesplnil\")`.",
        "Častý omyl začátečníka: zápis `=SUMA(A1+B1)` je zbytečně zdvojený – pro sčítání dvou buněk stačí prosté `=A1+B1`, funkce `SUMA` je určena pro součet celých oblastí `=SUMA(A1:B20)`."
      ]
    },
    {
      nadpis: "Tvorba vzorce, operátory a priorita výpočtu",
      minuty: 2,
      body: [
        "Pravidla zápisu vzorce: každý vzorec musí začínat rovnítkem `=` (případně `+` či `-`, které Excel sám doplní o `=`), obsahuje operandy (čísla, text v uvozovkách `\"...\"`, logické konstanty `PRAVDA`/`NEPRAVDA`, adresy buněk, definované názvy či funkce) a operátory.",
        "Aritmetické a textové operátory: základní počty řeší `+` (sčítání), `-` (odčítání a unární mínus), `*` (násobení), `/` (dělení), `^` (umocňování, např. `=2^10` dá `1024`) a `%` (procento dělené sty, např. `20%` = `0,2`); textové řetězce spojuje operátor ampersand `&` (např. `=A2&\" \"&B2`).",
        "Porovnávací a odkazové operátory: porovnání `=`, `<>` (nerovná se), `<`, `>`, `<=`, `>=` vrací logickou hodnotu `PRAVDA`/`NEPRAVDA`; odkazové operátory jsou dvojtečka `:` (souvislá oblast `A1:C5`), středník `;` (sjednocení oblastí `A1:A5;C1:C5`) a mezera (průnik dvou oblastí `A1:C5 B2:D4` dá `B2:C4`).",
        "Priorita vyhodnocování operátorů: Excel vyhodnocuje výrazy zleva doprava v pořadí: `1.` odkazové (`:`, mezera, `;`), `2.` unární mínus (`-5`), `3.` procento (`%`), `4.` mocnina (`^`), `5.` násobení a dělení (`*`, `/`), `6.` sčítání a odčítání (`+`, `-`), `7.` textový `&`, `8.` porovnávací (`=`, `<>`, `<`, `>`).",
        "Práce se závorkami a vkládání funkcí: kulaté závorky `(...)` mění prioritu výpočtu a Excel je při psaní barevně páruje; pro vložení neznámé funkce lze použít tlačítko `fx` (`Vložit funkci`) s průvodcem argumentů, automatické našeptávání po napsání `=` a klávesu `Tab` pro doplnění názvu funkce."
      ],
      priklady: [
        "Vliv priority operátorů na výsledek: zápis `=10+20*2` dá `50` (násobení má přednost), zatímco `=(10+20)*2` dá `60`; obdobně `=-3^2` vrátí `+9`, protože unární mínus má v Excelu výjimečně vyšší prioritu než mocnina `^`!",
        "Průnik pojmenovaných oblastí mezerou: máme-li řádkový název `Leden` (`B2:E2`) a sloupcový `Praha` (`C2:C10`), vzorec `=Leden Praha` s mezerou vrátí přímo buňku `C2` v jejich průsečíku."
      ]
    },
    {
      nadpis: "Vyhodnocení vzorce, ladění a chybové hodnoty",
      minuty: 2,
      body: [
        "Závislosti vzorců (Předchůdci a Následníci): na kartě `Vzorce → Závislosti vzorců` vykreslí tlačítko `Předchůdci` (`Trace Precedents`) modré šipky od buněk vstupujících do aktivního vzorce (červená šipka značí chybu), zatímco `Následníci` (`Trace Dependents`) ukážou, na které buňky má aktivní buňka vliv.",
        "Krokování přes Vyhodnocení vzorce: příkaz `Vzorce → Vyhodnocení vzorce` otevře ladicí okno, kde podtrženou část složitého vnořeného vzorce vyhodnocujeme krok po kroku tlačítkem `Vyhodnotit` (`Evaluate`) až ke konečnému výsledku či přesnému místu chyby.",
        "Rychlé ladění klávesou F9 a Zobrazit vzorce: označíme-li v řádku vzorců libovolnou ucelenou podčást (např. `POZVYHLEDAT(...)`) a stiskneme `F9`, Excel okamžitě zobrazí její mezivýsledek (nutno pak stisknout `Esc`, aby se výsledek nenahradil natvrdo!); všechny vzorce v listu najednou přepne `Vzorce → Zobrazit vzorce` (`Ctrl+'`).",
        "Okno Kukátko (Watch Window): plovoucí panel (`Vzorce → Okno Kukátko`) umožňuje trvale sledovat hodnoty a vzorce důležitých součtových buněk ze vzdálených listů, i když právě upravujeme vstupy na jiném listu.",
        "Přehled chybových hodnot Excelu: `###` (sloupec je příliš úzký pro číslo nebo obsahuje záporné datum/čas), `#DĚLENÍ_NULOU!` / `#DIV/0!` (dělení nulou či prázdnou buňkou), `#HODNOTA!` / `#VALUE!` (nesprávný datový typ, např. sčítání čísla s textem operátorem `+`), `#ODKAZ!` / `#REF!` (smazání odkazovaného řádku/sloupce/listu).",
        "Další časté chyby funkcí: `#NÁZEV?` / `#NAME?` (překlep v názvu funkce, chybějící uvozovky kolem textu nebo anglický název v CZ Excelu), `#ČÍSLO!` / `#NUM!` (matematický nesmysl, např. odmocnina ze záporného čísla), `#N/A` / `#NENÍ_K_DISPOZICI` (vyhledávací funkce nenašla shodu), `#NULL!` (prázdný průnik oblastí) a `#PŘESAH!` / `#SPILL!` (zablokované rozlití dynamického pole)."
      ],
      priklady: [
        "Chyba `#HODNOTA!` vs `SUMA`: vzorec `=A1+A2`, kde `A2` obsahuje text `\"neuvedeno\"`, vyhodí `#HODNOTA!`, kdežto funkce `=SUMA(A1:A2)` text uvnitř oblasti tiše přeskočí.",
        "Oprava chyby `#NÁZEV?`: napsal-li student `=KDYŽ(A1>10; Ano; Ne)` bez uvozovek kolem textů `\"Ano\"` a `\"Ne\"`, Excel hledá neexistující definované názvy `Ano` a `Ne` a vypíše `#NÁZEV?`."
      ]
    },
    {
      nadpis: "Matematické funkce – od součtů po SUMIFS",
      minuty: 2.5,
      body: [
        "Základní součty a funkce zaokrouhlování: `SUMA`/`SUM` (zkratka `Alt+=` vloží `Automatickou sumu`), `SOUČIN`/`PRODUCT`, `ABS`/`ABS` (absolutní hodnota), `ODMOCNINA`/`SQRT`, `MOD`/`MOD(číslo; dělitel)` (zbytek po dělení – test sudosti či dělitelnosti), `CELÁ.ČÁST`/`INT` (zaokrouhlení dolů k menšímu celému číslu, např. `-3,2 → -4`) vs `USEKNOUT`/`TRUNC` (prosté odříznutí desetinné části k nule, `-3,2 → -3`).",
        "Přesné zaokrouhlování pro účetnictví: `ZAOKROUHLIT`/`ROUND(číslo; počet_číslic)` zaokrouhluje matematicky (`.5` od nuly; záporný 2. argument např. `-2` zaokrouhlí na stovky), `ROUNDUP`/`ROUNDUP` vždy nahoru od nuly, `ROUNDDOWN`/`ROUNDDOWN` vždy dolů k nule, zatímco `ZAOKR.NAHORU`/`CEILING` a `ZAOKR.DOLŮ`/`FLOOR` zaokrouhlují na zadaný násobek (např. na `0,50 Kč` nebo celé desítky).",
        "Náhodná čísla: `NÁHČÍSLO`/`RAND()` generuje desetinné číslo v intervalu `<0; 1)` a `RANDBETWEEN(dolní; horní)` vrací náhodné celé číslo v zadaném rozmezí (obě jsou volatilní – mění se při každém přepočtu listu!).",
        "Podmíněný součet SUMIF: syntaxe `=SUMIF(oblast_kritéria; kritérium; [součtová_oblast])` (v CZ i EN stejný název `SUMIF`) sečte pouze buňky splňující jednu podmínku (např. `\">1000\"` nebo `\"Praha\"`).",
        "Vícepodmínkový součet SUMIFS: syntaxe `=SUMIFS(součtová_oblast; oblast_krit1; krit1; oblast_krit2; krit2; ...)` (stejný název v CZ i EN); **zásadní rozdíl oproti `SUMIF`**: oblast, kterou sčítáme, stojí hned jako **1. argument**, aby šlo přidávat libovolný počet dvojic podmínek (až 127), a všechny podmínky musejí platit současně (`AND`, oblasti musejí mít stejnou velikost!).",
        "Maticové součty a součty filtru: `SOUČIN.SKALÁRNÍ`/`SUMPRODUCT(pole1; pole2)` vynásobí odpovídající položky dvou oblastí a výsledky sečte (ideální pro vážený průměr nebo výpočet tržby `kusy × cena` bez pomocného sloupce); funkce `SUBTOTAL(9; oblast)` nebo `109` pak sčítá jen viditelné řádky po vyfiltrování."
      ],
      priklady: [
        "Rozdíl mezi formátem a funkcí ZAOKROUHLIT: pokud v buňkách `A1` a `A2` je `10,4` zobrazené bez desetinných míst jako `10`, jejich prostý součet `=A1+A2` ukáže `21` (`20,8`), což vypadá jako `10 + 10 = 21`! Skutečné hodnoty v účetnictví upravujeme funkcí `=ZAOKROUHLIT(A1; 0)`.",
        "Podmíněný součet se dvěma podmínkami přes SUMIFS: součet tržeb ve sloupci `D2:D100` pro pobočku `\"Brno\"` ve sloupci `B2:B100` a měsíc `\"Leden\"` v `C2:C100` zapíšeme `=SUMIFS(D2:D100; B2:B100; \"Brno\"; C2:C100; \"Leden\")`."
      ]
    },
    {
      nadpis: "Statistické funkce a podmíněné počty",
      minuty: 2,
      body: [
        "Míry polohy a rozptýlení: `PRŮMĚR`/`AVERAGE` (aritmetický průměr – pozor: ignoruje prázdné buňky a text, ale započítává nuly!), `MEDIAN`/`MEDIAN` (prostřední hodnota nezkreslená extrémně vysokým či nízkým odlehlým číslem), `MODE.SNGL`/`MODE` (nejčastější hodnota) a `SMODCH.VÝBĚR.S`/`STDEV.S` (směrodatná odchylka).",
        "Extrémy a pořadí: `MIN`/`MIN`, `MAX`/`MAX`, pro k-té pořadí `LARGE(oblast; k)` (např. `2.` nejvyšší výdělek) a `SMALL(oblast; k)`, a pro určení umístění hodnoty v žebříčku `RANK.EQ(číslo; odkaz; [pořadí])` (`0` sestupně od nejlepšího, `1` vzestupně např. běh na čas).",
        "Tři funkce pro počítání buněk: `POČET`/`COUNT` spočítá **pouze buňky s číslem nebo datem**; `POČET2`/`COUNTA` spočítá **všechny neprázdné buňky** (včetně textu, chyb i vzorce vracejícího prázdný řetězec `\"\"`); `COUNTBLANK`/`COUNTBLANK` spočítá prázdné buňky (včetně výsledku `\"\"`).",
        "Podmíněné počty COUNTIF a COUNTIFS: `=COUNTIF(oblast; kritérium)` (CZ i EN název stejný) spočítá výskyty podle jedné podmínky a `=COUNTIFS(oblast1; krit1; oblast2; krit2; ...)` podle více podmínek současně.",
        "Zástupné znaky a dynamická kritéria: v `COUNTIF`, `COUNTIFS`, `SUMIF` i `AVERAGEIF` můžeme používat zástupné znaky `*` (libovolný počet znaků) a `?` (jeden znak); porovnáváme-li vůči buňce, musíme operátor spojit s adresou přes `&`, např. `=COUNTIF(C2:C50; \">=\"&F1)`.",
        "Další podmíněné statistiky: funkce `AVERAGEIF`/`AVERAGEIFS` počítají podmíněný průměr a modernější `MAXIFS`/`MINIFS` (od Excelu 2019 / 365) vrací maximum či minimum pouze ze záznamů splňujících dané podmínky."
      ],
      priklady: [
        "Kritický rozdíl `POČET` vs `POČET2`: máme-li v tabulce `50` řádků s příjmeními v `A2:A51` a z toho `40` má zapsané body v `B2:B51`, pak `=POČET2(A2:A51)` vrátí `50` (počet osob), zatímco `=POČET(A2:A51)` vrátí `0` (text nepočítá) a `=POČET(B2:B51)` vrátí `40`.",
        "Počet studentů nad prahovým limitem v buňce `H1`: správný zápis je `=COUNTIF(D2:D30; \">=\"&H1)` – častá chyba `\">=H1\"` by hledala doslovný text `H1` a vrátila `0`."
      ]
    },
    {
      nadpis: "Logické funkce a vnořování funkcí",
      minuty: 2,
      body: [
        "Logické hodnoty a funkce KDYŽ: základem větvení je funkce `KDYŽ`/`IF(logický_test; hodnota_pokud_pravda; hodnota_pokud_nepravda)`, jejíž první argument se vyhodnotí na `PRAVDA`/`TRUE` nebo `NEPRAVDA`/`FALSE`.",
        "Booleovské spojky A, NEBO, NE, XOR: funkce `A`/`AND(p1; p2; ...)` vrátí `PRAVDA`, pouze pokud platí **všechny** podmínky; `NEBO`/`OR(p1; p2; ...)` stačí splnění **alespoň jedné**; `NE`/`NOT(p)` logickou hodnotu obrátí a `XOR` platí pro lichý počet splněných podmínek.",
        "Ošetření chyb pomocí IFERROR a IFNA: `=IFERROR(vzorec; náhrada)` zachytí jakoukoli chybu (`#DĚLENÍ_NULOU!`, `#N/A`, `#HODNOTA!`) a nahradí ji např. `0` nebo `\"\"` (pozor: může skrýt i nechtěný překlep v názvu či rozsahu!), kdežto `=IFNA(vzorec; náhrada)` zachytí cíleně jen chybu nenalezení `#N/A`.",
        "Princip vnořování funkcí (Nesting): výsledek jedné funkce vložíme bez úvodního `=` přímo jako argument jiné funkce – typicky logické spojky do prvního argumentu `KDYŽ` (např. `=KDYŽ(A(B2>=50; C2=\"Ano\"); \"Přijat\"; \"Nepřijat\")`) nebo matematické funkce do podmínky.",
        "Víceúrovňové větvení a pořadí podmínek: při klasifikaci do více pásem (např. známky `1..5` nebo slevy podle obratu) musíme vnořená `KDYŽ` seřadit striktně **od nejvyšší (nejpřísnější) hranice k nejnižší** nebo obráceně, aby první splněná podmínka nepohltila vyšší pásmo.",
        "Moderní náhrada IFS a SWITCH (Excel 2019 / 365): místo nepřehledných kaskád šesti vnořených `KDYŽ(...)` píšeme čistou funkci `=IFS(podmínka1; výsledek1; podmínka2; výsledek2; PRAVDA; výchozí)` nebo `=SWITCH(výraz; hodnota1; výsled1; ...; výchozí)` (limit vnoření v `.xlsx` činí až `64` úrovní)."
      ],
      priklady: [
        "Vnořené KDYŽ pro výpočet známky z bodů v `B2`: `=KDYŽ(B2>=90; 1; KDYŽ(B2>=75; 2; KDYŽ(B2>=60; 3; KDYŽ(B2>=45; 4; 5))))` – kdyby první test byl `>=45`, všichni s 95 body by dostali čtyřku!",
        "Bezpečné dělení bez chyby `#DĚLENÍ_NULOU!`: místo pouhého `=B2/C2` použijeme `=KDYŽ(C2=0; 0; B2/C2)` nebo `=IFERROR(B2/C2; \"Nelze dělit nulou\")`."
      ]
    },
    {
      nadpis: "Ověření dat (Data Validation)",
      minuty: 2.5,
      body: [
        "Smysl nástroje Ověření dat: příkaz `Data → Ověření dat` (`Data Validation`) omezuje hodnoty, které uživatel smí zapsat do buňky, a tím chrání správnost výpočtů a kontingenčních tabulek ještě při zadávání.",
        "Karta Nastavení a standardní kritéria: v poli `Povolit` volíme `Celé číslo` (např. věk `18–99`), `Desetinné číslo`, `Datum`, `Čas`, `Délka textu` (přesně `8` znaků pro IČO) nebo nejčastější `Seznam` (rozevírací seznam přímo v buňce).",
        "Zdroj pro rozevírací Seznam: lze zapsat krátký výčet přímo s oddělovačem `;` (`Ano;Ne;Nevím`), nebo mnohem lépe odkázat na oblast buněk `=$H$2:$H$10` či dynamický přesah `=$H$2#` (v Excelu 365 se rozbalovací seznam automaticky rozšiřuje s daty!).",
        "Vlastní validační vzorec: volba `Povolit: Vlastní` umožňuje zadat libovolný logický vzorec – například zákaz duplicitních kódů ve sloupci `A2:A100` pravidlem `=COUNTIF($A$2:$A$100; A2)=1` nebo kontrolu, aby zadané datum spadalo do pracovního dne (`=DENTÝDNE(A2; 2)<=5`).",
        "Zpráva při zadávání a Chybové hlášení: záložka `Zpráva při zadávání` zobrazí po kliknutí na buňku žlutou nápovědu o očekávaném formátu; záložka `Chybové hlášení` nabízí 3 úrovně reakce: `Zastavit` (červený křížek zápis přísně zablokuje), `Varování` (umožní uživateli chybu vědomě potvrdit) a `Informace` (jen informuje).",
        "Obcházení validace a dodatečná kontrola: kritická slabina `Ověření dat` spočívá v tom, že při vložení hodnot přes `Ctrl+V` ze schránky se pravidla nekontrolují a neplatná data projdou – odhalíme je dodatečně tlačítkem `Data → Ověření dat → Zakroužkovat neplatná data` (kroužky se netisknou)."
      ],
      priklady: [
        "Závislý rozbalovací seznam (Kraj → Město): v buňce `A2` uživatel vybere ze seznamu `Kraj` (`Jihomoravský`, `Středočeský`), v `B2` pak nastavíme `Ověření dat → Seznam` se zdrojem `=NEPŘÍMÝ.ODKAZ(A2)` (EN `=INDIRECT(A2)`), který natáhne pojmenovanou oblast měst příslušného kraje.",
        "Zákaz překlepu při vkládání známek `1–5`: nastavíme `Povolit: Celé číslo`, `mezi`, `Minimum: 1`, `Maximum: 5` a styl `Chybové hlášení: Zastavit` s textem „Zadejte pouze platnou známku 1 až 5“."
      ]
    },
    {
      nadpis: "Závěr – čistota výpočtů a spolehlivost tabulky",
      minuty: 1,
      body: [
        "Stavební kameny spolehlivého modelu: dobrá znalost priority operátorů, disciplinované zamykání odkazů a systematické ověřování chyb pomocí `Vyhodnocení vzorce` (`F9` / `Předchůdci`) tvoří základ bezchybné tabulky.",
        "Výběr správné funkce pro problém: pro sčítání s podmínkami `SUMIFS`, pro přesné počty `POČET`/`POČET2`/`COUNTIFS`, pro logické větvení `KDYŽ` s `A`/`NEBO` nebo přehlednější `IFS` a pro ošetření chyb `IFNA`/`IFERROR`.",
        "Prevence chyb již u vstupu: nasazení `Ověření dat` (rozevírací seznamy, limity, `Vlastní` vzorce) eliminuje překlepy dříve, než zkreslí statistiky a grafy.",
        "Překlenutí českého a anglického Excelu: znalost obou sad názvů (např. `KDYŽ`/`IF`, `ZAOKROUHLIT`/`ROUND`, `PRŮMĚR`/`AVERAGE`, `POČET`/`COUNT`) je nezbytná pro práci s dokumentací, `AI` asistenty i zahraničními šablonami.",
        "Celkový přínos pro praxi: zvládnutí těchto technik umožňuje vytvořit z Excelu automatizovaný výpočetní nástroj místo pouhé elektronické kalkulačky."
      ],
      priklady: [
        "Kompletní schéma studentské prospěchové tabulky: vstupy známek hlídá `Ověření dat` (`1–5`), průměr počítá `PRŮMĚR` s `ZAOKROUHLIT(...; 2)`, vyznamenání hlídá `=KDYŽ(A(H2<=1,5; MAX(B2:G2)<=2); \"Vyznamenání\"; \"Prospěl\")` a případná prázdná řádka ošetří `IFERROR`.",
        "Rychlá diagnostika rozbité tabulky: při objevení `#HODNOTA!` nebo `#ODKAZ!` klikneme na `Vzorce → Předchůdci` a `Vyhodnocení vzorce`, čímž během pár kroků najdeme buňku s textem místo čísla či smazaný odkaz."
      ]
    }
  ],
  doplnujici: [
    "Vysvětlete rozdíl mezi funkcemi `POČET` (`COUNT`), `POČET2` (`COUNTA`) a `COUNTBLANK`, a jak se funkce `PRŮMĚR` (`AVERAGE`) chová k prázdné buňce oproti buňce s nulou.",
    "Proč se u funkce `SUMIFS` píše součtová oblast jako první argument, na rozdíl od funkce `SUMIF`, a jak do kritéria správně zapojíte porovnání s hodnotou v jiné buňce?",
    "Vyjmenujte alespoň pět chybových hodnot Excelu (`#HODNOTA!`, `#ODKAZ!`, `#NÁZEV?`, `#DĚLENÍ_NULOU!`, `#PŘESAH!`, `#N/A`), uveďte jejich anglické ekvivalenty a vysvětlete příčinu každé z nich.",
    "Jak v praxi zkombinujete funkce `KDYŽ` (`IF`), `A` (`AND`) a `NEBO` (`OR`) a proč musíme při vícestupňovém vnořeném `KDYŽ` pečlivě hlídat pořadí porovnávaných hranic (případně kdy sáhnout po `IFS`)?",
    "K čemu slouží nástroj `Vyhodnocení vzorce`, šipky `Předchůdci`/`Následníci` a klávesa `F9` v řádku vzorců (na co musíme po stisku `F9` bezpodmínečně pamatovat)?",
    "Jakým způsobem lze v nástroji `Ověření dat` zabránit duplicitním záznamům ve sloupci a proč se i přes nastavené `Ověření dat` občas v tabulce objeví neplatné hodnoty?"
  ]
});

/* ============================ 11. MS Excel – datum a čas, textové a vyhledávací funkce ============================ */
window.AS_QUESTIONS.push({
  id: 11,
  skupina: "Excel",
  nazev: "MS Excel – funkce pro zpracování data a času, funkce textové, funkce vyhledávací",
  bloky: [
    {
      nadpis: "Úvod – časová, textová a relační data v Excelu",
      minuty: 1,
      body: [
        "Tři pilíře praktické práce s daty: v běžných firemních sešitech nestačí jen sčítat čísla – potřebujeme počítat splatnosti faktur a věk, čistit nejednotné texty z importů a propojovat data mezi tabulkami pomocí vyhledávacích funkcí.",
        "Proč Excel chápe datum jako číslo: interní číselná reprezentace dovoluje s daty a časy běžně sčítat, odčítat a porovnávat je v grafech i kontingenčních tabulkách.",
        "Časté problémy textů z jiných systémů: exporty z e-shopů či databází často obsahují mezery navíc, spojená jména v jedné buňce nebo čísla uložená jako text, což opravují textové funkce.",
        "Relační propojování tabulek: místo ručního přepisování cen z ceníku či oddělení ze seznamu zaměstnanců použijeme vyhledávací funkce od klasického `SVYHLEDAT` po moderní `XLOOKUP`.",
        "Struktura maturitní odpovědi: nejprve objasním vnitřní ukládání a funkce data/času, poté přehled klasických i `365` textových funkcí a nakonec srovnání všech vyhledávacích funkcí."
      ],
      priklady: [
        "Propojení tří oblastí na jedné faktuře: datum splatnosti vypočte `EOMONTH` / `WORKDAY`, kód produktu z názvu vyčte `ZLEVA` či `TEXTPŘED` a jednotkovou cenu z ceníku automaticky dotáhne `SVYHLEDAT` nebo `XLOOKUP`.",
        "Co se stane při chybném datu napsaném jako text: zapíše-li uživatel `31.2.2026` (neexistující únorový den), Excel hodnotu uloží jen jako obyčejný text zarovnaný vlevo a jakékoli datumové funkce na něm selžou chybou `#HODNOTA!`."
      ]
    },
    {
      nadpis: "Vnitřní reprezentace a základní funkce data a času",
      minuty: 2.5,
      body: [
        "Sériový systém data v Excelu: Excel ukládá každé datum od `1. 1. 1900` jako pořadové celé číslo dnů, kde `1` znamená `1. 1. 1900` (a např. `46023` odpovídá `1. 1. 2026`); kvůli zpětné kompatibilitě s historickým programem `Lotus 1-2-3` však Excel považuje rok `1900` mylně za přestupný (`29. 2. 1900` neexistovalo, proto jsou čísla od března 1900 posunuta o 1 den).",
        "Čas jako desetinný zlomek dne: jediný den má hodnotu `1`, takže čas je uložen jako desetinná část za čárkou – `0,5` představuje `12:00` (poledne), `0,25` je `6:00` ráno a `1 hodina` odpovídá hodnotě `1/24` (`0,04166...`); proto datum s časem vypadá interně například jako `46023,75`.",
        "Aktuální datum a čas (DNES a NYNÍ): funkce `DNES`/`TODAY()` vrací aktuální systémové datum bez času a `NYNÍ`/`NOW()` datum včetně přesného času; obě jsou **volatilní** (aktualizují se při každém otevření a přepočtu sešitu, pro pevné časové razítko tedy použijeme zkratku `Ctrl+;`).",
        "Skládání a rozkládání data: `DATUM`/`DATE(rok; měsíc; den)` bezpečně sestaví platné datum ze tří oddělených buněk (přetečení měsíců či dnů automaticky přepočte do dalšího měsíce!), zpětně jednotlivé složky vyčteme funkcemi `ROK`/`YEAR`, `MĚSÍC`/`MONTH` a `DEN`/`DAY`.",
        "Skládání a rozkládání času: funkce `ČAS`/`TIME(hodina; minuta; sekunda)` vytvoří desetinné číslo času a funkce `HODINA`/`HOUR`, `MINUTA`/`MINUTE` a `SEKUNDA`/`SECOND` z něj extrahují jednotlivé složky.",
        "Převod textu na datum a čas: pokud systém importoval datum jako text (např. `\"15.05.2026\"`), převedeme jej na pravé datumové číslo funkcí `DATUMHODN`/`DATEVALUE` (pro čas `ČASHODN`/`TIMEVALUE`) nebo funkcí `HODNOTA`/`VALUE`."
      ],
      priklady: [
        "Odhalení sériového čísla data: napíšeme-li do buňky `1. 1. 2026` a v `Domů → Číslo` přepneme formát z `Datum` na `Obecný`, zobrazí se skutečná hodnota `46023`; přidáním `=A1+14` získáme datum o dva týdny později.",
        "Přepočet odpracovaného času na peníze: rozdíl odchodu `16:30` a příchodu `8:00` vrátí v Excelu hodnotu `0,35417` (zlomek dne = `8,5 / 24`); pro vynásobení hodinovou mzdou `300 Kč/h` musíme časový rozdíl nejprve vynásobit `24`, tedy `=(B2-A2)*24*300`."
      ]
    },
    {
      nadpis: "Pokročilé kalendářní výpočty a formátování času",
      minuty: 2,
      body: [
        "Rozdíl dvou dat a funkce DATEDIF: počet kalendářních dnů mezi dvěma daty získáme prostým odečtením `=konec - začátek` (nebo funkcí `DNY`/`DAYS`), kdežto přesný věk nebo délku praxe v dokončených letech či měsících počítá skrytá funkce `DATEDIF(začátek; konec; \"jednotka\")` s kódy `\"Y\"` (celé roky), `\"M\"` (celé měsíce), `\"D\"` (dny), `\"YM\"` (zbývající měsíce po odečtení let) a `\"MD\"`.",
        "Den v týdnu a číslo týdne: `DENTÝDNE`/`WEEKDAY(datum; [typ])` vrací číslo dne v týdnu – v Evropě vždy zadáváme 2. argument `2`, aby `1 = pondělí` až `7 = neděle` (výchozí `1` počítá od americké neděle!); pro evropský ISO týden slouží `ISOWEEKNUM(datum)`.",
        "Posuny o měsíce (EDATE a EOMONTH): funkce `EDATE(datum; měsíce)` posune datum přesně o zadaný počet měsíců dopředu či dozadu (ideální pro konec zkušební doby či záruky), zatímco `EOMONTH(datum; měsíce)` vrátí **poslední den měsíce** (`EOMONTH(A1; 0)` konec aktuálního měsíce, `EOMONTH(A1; 1)` konec příštího).",
        "Výpočty pracovních dnů a svátků: `NETWORKDAYS(od; do; [svátky])` spočítá pracovní dny (`Po–Pá`) mezi dvěma daty s odečtením tabulky státních svátků; `WORKDAY(od; dny; [svátky])` najde datum termínu za `N` pracovních dnů (varianty `.INTL` navíc dovolují nastavit vlastní víkendové dny).",
        "Součty hodin přesahujících 24 hodin: sečteme-li v týdnu `42 hodin`, výchozí formát času `hh:mm` zobrazí matoucích `18:00` (zobrazuje jen zbytek po celých dnech!); pro zobrazení celkových hodin musíme v `Ctrl+1 → Vlastní` nastavit masku s hranatou závorkou `[h]:mm`.",
        "Záporný čas v Excelu: ve výchozím `datovém systému 1900` neumí Excel zobrazit záporný čas a vyhodí nekonečné křížky `####`; při rozdílu odpracovaných hodin je tedy nutné buď ošetřit znaménko textem pomocí `KDYŽ`, nebo počítat rozdíly v desetinných hodinách `=(skutecnost-plan)*24`."
      ],
      priklady: [
        "Výpočet přesného věku zaměstnance: k datu narození v `B2` spočítáme věk v celých letech vzorcem `=DATEDIF(B2; DNES(); \"Y\")`.",
        "Termín doručení do 5 pracovních dnů: při objednávce v `A2` a seznamu českých státních svátků v `Svátky!$A$2:$A$14` určí garantované doručení vzorec `=WORKDAY(A2; 5; Svátky!$A$2:$A$14)`."
      ]
    },
    {
      nadpis: "Textové funkce – extrakce, hledání, čištění a spojování",
      minuty: 2.5,
      body: [
        "Délka a výřezy textu: `DÉLKA`/`LEN(text)` vrátí počet znaků včetně mezer; `ZLEVA`/`LEFT(text; počet)` vezme znaky od začátku, `ZPRAVA`/`RIGHT(text; počet)` od konce a `ČÁST`/`MID(text; start; počet)` vyřízne podřetězec zprostředka řetězce.",
        "Vyhledání pozice podřetězce (NAJÍT vs HLEDAT): funkce `NAJÍT`/`FIND(co; kde; [od])` hledá pozici textu a **rozlišuje** velká a malá písmena (nepřijímá zástupné znaky), kdežto `HLEDAT`/`SEARCH(co; kde; [od])` velikost písmen **ignoruje** a umožňuje zástupné znaky `*` a `?` (nenalezení vrací `#HODNOTA!`).",
        "Spojování řetězců (CONCAT a TEXTJOIN): kromě operátoru `&` slouží moderní `CONCAT`/`CONCAT` (umí spojit rovnou celou oblast `A2:D2`, nahradila starší `CONCATENATE`) a mimořádně praktická `TEXTJOIN(oddělovač; ignorovat_prázdné; oblast)`, která mezi položky automaticky vloží oddělovač (např. `\", \"`) a přeskočí prázdné buňky.",
        "Odstraňování mezer a netisknutelných znaků: `PROČISTIT`/`TRIM` odstraní všechny úvodní a koncové mezery i několikanásobné mezery uvnitř textu (ponechá jen jedinou mezeru mezi slovy); `VYČISTIT`/`CLEAN` smaže prvních `32` netisknutelných řídicích znaků `ASCII` z webových a PDF importů.",
        "Nahrazování části textu (DOSADIT vs NAHRADIT): `DOSADIT`/`SUBSTITUTE(text; starý; nový; [výskyt])` nahradí konkrétní textový řetězec (např. pomlčky nebo nadbytečné mezery v telefonním čísle), kdežto `NAHRADIT`/`REPLACE(text; start; počet; nový)` přepíše znaky na přesně dané číselné pozici.",
        "Častý problém pevných mezer z webu: zkopírovaný text z internetových stránek někdy obsahuje nezalomitelnou mezeru `NBSP` (`ZNAK(160)`), kterou samotné `PROČISTIT` neodstraní; spolehlivě ji smažeme vnořením `=PROČISTIT(DOSADIT(A2; ZNAK(160); \" \"))`."
      ],
      priklady: [
        "Oddělení křestního jména ve starších Excelech: ze zápisu `\"Jana Nováková\"` v `A2` vytáhneme křestní jméno kombinací `=ZLEVA(A2; NAJÍT(\" \"; A2)-1)` a příjmení přes `=ZPRAVA(A2; DÉLKA(A2)-NAJÍT(\" \"; A2))`.",
        "Spojení adresy jedním vzorcem: `=TEXTJOIN(\", \"; PRAVDA; A2:D2)` spojí ulici, město i PSČ čárkou a automaticky vynechá prázdnou buňku, pokud číslo orientační chybí.",
        "Sjednocení telefonního čísla přes DOSADIT: zápis `\"+420 777-123 456\"` vyčistíme od všech mezer a pomlček zanořením `=DOSADIT(DOSADIT(A2; \" \"; \"\"); \"-\"; \"\")` na čistý řetězec `\"+420777123456\"`."
      ]
    },
    {
      nadpis: "Změna velikosti písmen, konverze a moderní 365 textové funkce",
      minuty: 2,
      body: [
        "Úprava velikosti písmen: funkce `VELKÁ`/`UPPER` převede celý text na VELKÁ PÍSMENA, `MALÁ`/`LOWER` na malá písmena a `VELKÁ2`/`PROPER` převede první písmeno každého slova na velké (oprava jmen napsaných kompletně velkými či malými písmeny).",
        "Konverze mezi textem a číslem: `HODNOTA`/`VALUE` převede číslo zapsané jako text (např. po rozdělení `ZLEVA` z kódu) zpět na skutečné číslo použitelné pro výpočty; opačným směrem převádí `HODNOTA.NA.TEXT`/`TEXT(hodnota; \"formát\")` číslo či datum do textové podoby v libovolné masce.",
        "Přesné porovnání a opakování znaků: funkce `STEJNÉ`/`EXACT(text1; text2)` porovná dva řetězce **s rozlišením velikosti písmen** (na rozdíl od běžného `=`, které velikost ignoruje!); `OPAKOVAT`/`REPT(text; počet)` zopakuje znak či řetězec (lze použít i pro jednoduché textové grafy hvězdiček) a `ZNAK`/`CHAR` / `KÓD`/`CODE` převádějí znaky a jejich kódy.",
        "Moderní textové funkce v Excelu 365: funkce `TEXTPŘED`/`TEXTBEFORE(text; oddělovač)` a `TEXTZA`/`TEXTAFTER(text; oddělovač)` elegantně nahradily složité vnořování `ZLEVA`/`ZPRAVA`/`NAJÍT`/`DÉLKA` při vytahování částí textu před či za oddělovačem (např. uživatelské jméno a doména z e-mailu).",
        "Dynamické rozdělení přes ROZDĚLIT.TEXT: funkce `ROZDĚLIT.TEXT`/`TEXTSPLIT(text; oddělovač_sloupců; [oddělovač_řádků])` představuje vzorcovou dynamickou obdobu nástroje `Text do sloupců` a přesnou inverzní funkci k `TEXTJOIN` – rozlije rozdělená slova automaticky do sousedních buněk.",
        "Převod arabských a římských čísel a diakritiky: Excel navíc nabízí pomocné funkce `ROMAN` (převod čísla na římské číslice), `ARABIC` (zpětný převod) a moderní funkce `NUMBERVALUE`, které převedou text s cizím oddělovačem (např. tečkou `1234.56`) na české číslo nezávisle na nastavení OS."
      ],
      priklady: [
        "Vložení zformátovaného data a ceny do věty: vzorec `=\"Faktura splatná dne \"&HODNOTA.NA.TEXT(B2; \"dd. mm. yyyy\")&\" na částku \"&HODNOTA.NA.TEXT(C2; \"# ##0 Kč\")` vytvoří čistou českou větu místo syrového sériového čísla.",
        "Rozparsování e-mailu v Excelu 365: z buňky `A2` (`petr.svoboda@skola.cz`) získá doménu jednoduchý zápis `=TEXTZA(A2; \"@\")` a v starším Excelu bez 365 funkce `=ZPRAVA(A2; DÉLKA(A2)-NAJÍT(\"@\"; A2))`.",
        "Rozsekání štítků jedním vzorcem: z buňky `A2` obsahující `\"notebook;kancelář;skladem\"` rozlije funkce `=ROZDĚLIT.TEXT(A2; \";\")` všechny tři štítky do tří sousedních buněk vpravo."
      ]
    },
    {
      nadpis: "Vyhledávací funkce – SVYHLEDAT, VVYHLEDAT a INDEX + POZVYHLEDAT",
      minuty: 2.5,
      body: [
        "Funkce SVYHLEDAT (VLOOKUP): nejznámější vyhledávací funkce se syntaxí `=SVYHLEDAT(co; tabulka; číslo_sloupce; [typ])`; hledá zadanou hodnotu shora dolů v **úplně prvním (nejlevějším) sloupci** `tabulka` a vrací hodnotu ze stejného řádku zadaného pořadového sloupce.",
        "Kritický 4. argument SVYHLEDAT: pro hledání podle ID, kódu či jména musíme **vždy** zadat `NEPRAVDA` nebo `0` (přesná shoda, při nenalezení vrátí `#N/A`); výchozí hodnota `PRAVDA` (`1`) hledá přibližnou shodu (nejbližší menší hodnotu pro slevová pásma a známky) a **vyžaduje vzestupně seřazený první sloupec**, jinak vrací chybné výsledky!",
        "Omezení SVYHLEDAT a vodorovná VVYHLEDAT: `SVYHLEDAT` neumí hledat zprava doleva, křehce závisí na pevném `čísle sloupce` (vložení nového sloupce do ceníku vzorec rozbije) a vrací jen první výskyt; pokud jsou hlavičky tabulky v prvním řádku a data jdou vodorovně doprava, slouží analogická funkce `VVYHLEDAT`/`HLOOKUP`.",
        "Dvojice INDEX a POZVYHLEDAT (INDEX / MATCH): profesionální klasické spojení překonávající všechna omezení `SVYHLEDAT` – `POZVYHLEDAT`/`MATCH(co; oblast; 0)` najde pořadové číslo řádku (případně sloupce) v jednorozměrném rozsahu a `INDEX(vrácená_oblast; řádek)` z něj přečte hodnotu.",
        "Výhody kombinace INDEX + POZVYHLEDAT: umí vyhledávat libovolným směrem (doleva i doprava), odkazuje přímo na cílový sloupec (vložení mezisloupce ji nerozbije), umožňuje dvourozměrné maticové hledání podle řádku i sloupce (`INDEX(matice; POZVYHLEDAT(...); POZVYHLEDAT(...))`) a funguje v každé verzi Excelu.",
        "Doplňkové odkazovací funkce POSUN a NEPŘÍMÝ.ODKAZ: funkce `POSUN`/`OFFSET(odkaz; řádky; sloupce; [výška]; [šířka])` vrací oblast posunutou od výchozí buňky (užitečné pro klouzavé průměry a dynamické rozsahy) a `NEPŘÍMÝ.ODKAZ`/`INDIRECT(text)` převede textový název buňky či listu na skutečný odkaz (obě jsou volatilní!)."
      ],
      priklady: [
        "Vyhledání ceny v ceníku přes SVYHLEDAT: `=SVYHLEDAT(A2; Cenik!$A$2:$D$200; 3; NEPRAVDA)` najde kód z `A2` v prvním sloupci `Cenik!A:A` a vrátí přesně odpovídající cenu ze `3.` sloupce (`C`); pro ošetření nenalezeného kódu obalíme funkcí `IFNA(...; \"Nenalezeno\")`.",
        "Vyhledání směrem doleva přes INDEX + POZVYHLEDAT: známe-li název produktu v sloupci `C` a chceme zjistit jeho ID ze sloupce `A` (nalevo!), zapíšeme `=INDEX(Cenik!$A$2:$A$200; POZVYHLEDAT(E2; Cenik!$C$2:$C$200; 0))`.",
        "Přibližná shoda pro určení slevového pásma: máme-li v tabulce hranice `0; 1000; 5000; 10000` (seřazené vzestupně!) a slevy `0 %; 5 %; 10 %; 15 %`, pak `=SVYHLEDAT(6500; $A$2:$B$5; 2; PRAVDA)` správně najde nejbližší nižší mez `5000` a vrátí `10 %`."
      ]
    },
    {
      nadpis: "Moderní vyhledávání – XLOOKUP, XMATCH, FILTER, SORT a UNIQUE",
      minuty: 1.5,
      body: [
        "Moderní nástupce XLOOKUP (Excel 2021 / 365): v českém i anglickém Excelu se nazývá `XLOOKUP` a má čistou syntaxi `=XLOOKUP(co; vyhledat_pole; vrátit_pole; [když_není_nalezeno]; [režim_shody]; [režim_hledání])`.",
        "Proč XLOOKUP nahrazuje starší funkce: hledá svisle i vodorovně jakýmkoli směrem (stačí uvést dva samostatné sloupce či řádky), výchozí režim shody je konečně **přesná shoda (`0`)**, má vestavěný 4. argument pro chybějící položku (bez nutnosti `IFNA`), umí vrátit více sousedních sloupců najednou a `režim_hledání = -1` hledá od posledního záznamu.",
        "XMATCH a dynamický FILTER pro více shod: `XMATCH` rozšiřuje `POZVYHLEDAT` o hledání od konce a zástupné znaky; zatímco `SVYHLEDAT` i `XLOOKUP` vracejí vždy jen **první** shodu, funkce `FILTER(oblast; podmínka; [pokud_prázdné])` vyfiltruje dynamicky **všechny** odpovídající řádky!",
        "Doprovodné dynamické maticové funkce SORT a UNIQUE: v Excelu 365 můžeme výsledky okamžitě dynamicky seřadit funkcí `SORT`/`SORTBY` a odstranit duplicity funkcí `UNIQUE` (v českém Excelu nesou stejné anglické názvy).",
        "Upozornění na zpětnou kompatibilitu: otevřete-li sešit s `XLOOKUP` či `FILTER` ve starším `Excelu 2016/2019`, vzorce nebudou fungovat a po úpravě zobrazí chybu `#NÁZEV?` (`_xlfn.XLOOKUP`)."
      ],
      priklady: [
        "Nejnovější cena z historie ceníku přes XLOOKUP: vzorec `=XLOOKUP(A2; Historie!$A$2:$A$500; Historie!$C$2:$C$500; \"Neexistuje\"; 0; -1)` prohledá tabulku odspodu (`-1`) a okamžitě vrátí poslední zapsanou cenu produktu `A2`.",
        "Objednávky vybraného zákazníka přes FILTER: `=SORT(FILTER(Objednavky!A2:D500; Objednavky!B2:B500=G1; \"Žádná objednávka\"); 1; -1)` vypíše všechny jeho objednávky seřazené podle data sestupně."
      ]
    },
    {
      nadpis: "Závěr – volba správných funkcí podle verze a úlohy",
      minuty: 1,
      body: [
        "Práce s časem bez pastí: pochopení sériových dnů od `1. 1. 1900`, zlomků dne pro čas, parametru `2` u `DENTÝDNE` a masky `[h]:mm` odstraní většinu chyb ve výkazech a mzdách.",
        "Čištění a transformace textu: kombinace `PROČISTIT`, `DOSADIT`, `ZLEVA`/`ČÁST`/`NAJÍT` nebo moderního trojlístku `TEXTPŘED`/`TEXTZA`/`ROZDĚLIT.TEXT` připraví špinavá data z cizích exportů během sekund.",
        "Vývoj vyhledávacích funkcí: pro nové sešity v `Microsoft 365` a `Excelu 2021/2024` je jednoznačnou jedničkou `XLOOKUP` (pro více výsledků `FILTER`), pro maximální kompatibilitu se staršími kancelářskými balíky zůstává nejspolehlivější `INDEX` + `POZVYHLEDAT` a znalost `SVYHLEDAT(..., 0)`.",
        "Prevence chyb ve vyhledávání: přesná shoda (`0` / `NEPRAVDA`), absolutní zamčení tabulky `$A$2:$D$100`, sjednocení datových typů klíče (číslo vs text!) a ošetření `#N/A` přes `IFNA` nebo parametr `XLOOKUP`.",
        "Shrnutí praktického přínosu: spojení datumových, textových a vyhledávacích funkcí umožňuje automatizovat propojené firemní katalogy, faktury i docházkové systémy."
      ],
      priklady: [
        "Řešení chyby `#N/A` u zdánlivě stejných kódů: nejčastější příčinou je, že klíč v jedné tabulce je `číslo` a ve druhé `text` (či má na konci neviditelnou mezeru); opraví to `PROČISTIT` a `HODNOTA`.",
        "Rozhodovací tahák u maturity: hledám 1 hodnotu v Excelu 365 → `XLOOKUP`; potřebuji zpětnou kompatibilitu doleva → `INDEX + POZVYHLEDAT`; chci všechny odpovídající řádky → `FILTER`; chci seřadit bez mezer seznam → `SORT + UNIQUE`."
      ]
    }
  ],
  doplnujici: [
    "Jakým způsobem Excel interně ukládá `datum` a `čas`, co znamená číslo `0,5` a proč součet odpracovaných hodin nad 24 vyžaduje vlastní formát `[h]:mm`?",
    "Jaký je rozdíl mezi funkcemi `NAJÍT` (`FIND`) a `HLEDAT` (`SEARCH`), a mezi `PROČISTIT` (`TRIM`) a `VYČISTIT` (`CLEAN`)?",
    "Vysvětlete rozdíl mezi 4. argumentem `PRAVDA` (`1`) a `NEPRAVDA` (`0`) u funkce `SVYHLEDAT` (`VLOOKUP`) a jaká jsou tři hlavní omezení této funkce.",
    "Proč profesionálové preferují kombinaci `INDEX` + `POZVYHLEDAT` (`MATCH`) před `SVYHLEDAT` a co navíc přináší moderní funkce `XLOOKUP`?",
    "Jak v Excelu spočítáte přesný věk v letech pomocí `DATEDIF` a počet pracovních dnů mezi dvěma daty se zohledněním státních svátků?",
    "Co dělat v situaci, kdy funkce `SVYHLEDAT` nebo `XLOOKUP` vrací chybu `#N/A`, přestože hledaný kód v tabulce vizuálně vidíte?"
  ]
});

/* ============================ 12. MS Excel – rozsáhlá tabulka, příčky, filtrování, třídění, kriteriální tabulka, DB funkce ============================ */
window.AS_QUESTIONS.push({
  id: 12,
  skupina: "Excel",
  nazev: "MS Excel – rozsáhlá tabulka, ukotvení příček, filtrování, třídění, kriteriální tabulka, databázové funkce",
  bloky: [
    {
      nadpis: "Úvod – efektivní práce s rozsáhlými datovými seznamy",
      minuty: 1,
      body: [
        "Co tvoří rozsáhlou tabulku v Excelu: datové soubory o stovkách až statisících řádků (skladové pohyby, faktury, záznamy senzorů, seznamy studentů), kde ruční hledání či opravy selhávají a rozhoduje disciplína v datové struktuře.",
        "Základní filozofie práce se seznamem: Excel v takovém případě nefunguje jako volná kreslicí čtvrtka, ale jako jednoduchá plochá databáze, kde každý řádek představuje jeden `záznam` a každý sloupec jeden `atribut` (pole).",
        "Hlavní úskalí rozsáhlých dat: ztráta orientace při rolování mimo první obrazovku, náhodné zpřeházení řádků při chybném třídění a potřeba rychle vybrat či agregovat podmnožinu záznamů podle složitých podmínek.",
        "Přehled nástrojů okruhu: probereme návrh čisté tabulky a formát `Tabulka` (`Ctrl+T`), `Ukotvení příček` a rozdělení oken, jedno- i víceúrovňové třídění, `Automatický filtr` s funkcí `SUBTOTAL`, `Kriteriální tabulku` s rozšířeným filtrem a skupinu `databázových funkcí` (`DFUNKCE`).",
        "Propojení na praxi: správně připravená rozsáhlá tabulka je přímým vstupem jak pro `databázové funkce`, tak pro `kontingenční tabulky` a nástroj `Souhrn`."
      ],
      priklady: [
        "Typická firemní tabulka objednávek: obsahuje `15 000` řádků se sloupci `ID`, `Datum`, `Zákazník`, `Region`, `Kategorie`, `Množství`, `Cena` – bez ukotvení příček a filtrů se v ní nelze vůbec orientovat.",
        "Důsledek špinavé tabulky: jediný prázdný řádek vložený jako vizuální mezera uprostřed seznamu přeruší výběr při třídění i filtrování a polovina dat zůstane nezpracovaná."
      ]
    },
    {
      nadpis: "Zásady návrhu rozsáhlé tabulky a formát Tabulka (Ctrl+T)",
      minuty: 2,
      body: [
        "Pravidla čistého datového seznamu: tabulka musí mít právě **jeden řádek** jedinečných textových záhlaví, nesmí obsahovat žádné zcela prázdné řádky ani sloupce uvnitř dat, žádné sloučené buňky (`Sloučit a zarovnat`) a celkové součty se nikdy nedávají přímo na konec téhož souvislého bloku bez mezery (lépe nad tabulku nebo do `Řádku souhrnů`).",
        "Atomizace dat a konzistence typů: každý sloupec uchovává jen jeden datový typ (všechna data jako datum, částky jako čísla) a složené údaje rozdělujeme do samostatných sloupců (zvlášť `Jméno`, `Příjmení`, `Město`, `PSČ`), aby se podle nich dalo přesně třídit a filtrovat.",
        "Rychlá navigace v rozsáhlých listech: zkratky `Ctrl+Šipka` skočí na okraj souvislé oblasti, `Ctrl+Shift+Šipka` označí celý sloupec dat až na konec, `Ctrl+A` uvnitř dat označí celou souvislou oblast, `Ctrl+Home` skočí na `A1` a `Ctrl+End` na poslední použitou buňku listu.",
        "Převod na strukturovanou Tabulku (Ctrl+T): příkaz `Vložení → Tabulka` (`Ctrl+T` nebo `Domů → Formátovat jako tabulku`) povýší obyčejný rozsah na inteligentní objekt `Tabulka Excelu` (`ListObject`) s vlastním názvem na kartě `Návrh tabulky`.",
        "Klíčové výhody Tabulky Ctrl+T: automaticky rozšiřuje formátování i vzorce na nově dopsaný řádek, při posunu dolů automaticky nahradí písmena sloupců `A, B, C` přímo názvy záhlaví, umí zapnout `Řádek souhrnů` používající `SUBTOTAL` a umožňuje přehledné strukturované odkazy typu `=SUMA(Faktury[Částka])`."
      ],
      priklady: [
        "Proč dávat mezisoučet nad tabulku: vložíme-li vzorec `=SUBTOTAL(9; C5:C10000)` do horního řádku `C2` nad záhlavím `C4`, máme součet vždy na očích a při připisování nových řádků dolů součet nepřekáží.",
        "Automatické doplnění vzorce v Tabulce Ctrl+T: napíšeme-li do prvního volného sloupce `Tabulky` vzorec `=[@Kusy]*[@Cena_ks]`, Excel jej okamžitě zkopíruje do všech `5 000` řádků a při přidání `5 001.` řádku jej doplní sám."
      ]
    },
    {
      nadpis: "Ukotvení příček, rozdělení okna a více pohledů",
      minuty: 1.5,
      body: [
        "Ukotvení horního řádku a prvního sloupce: na kartě `Zobrazení → Ukotvit příčky` nabízí Excel dvě jednoklikové volby – `Ukotvit horní řádek` (udrží při svislém rolování viditelný řádek `1`) a `Ukotvit první sloupec` (udrží sloupec `A` při posunu doprava).",
        "Vlastní Ukotvit příčky (řádky i sloupce současně): chceme-li ukotvit například nadpisy v řádcích `1–3` a identifikační sloupce `A–B`, klikneme do **průsečíkové buňky pod a vpravo od ukotvované oblasti** (`C4`) a zvolíme `Zobrazení → Ukotvit příčky → Ukotvit příčky` (zmrazí vše **nad** a **vlevo od** aktivní buňky).",
        "Uvolnění a kolize při tisku: ukotvení zmrazí pohled pouze na obrazovce (pro tisk slouží `Názvy tisku`!), zrušíme jej kdykoli volbou `Uvolnit příčky`.",
        "Rozdělit okno (Split): tlačítko `Zobrazení → Rozdělit` rozdělí pracovní plochu šedými posuvníky na `2` nebo `4` nezávisle posuvné části, což dovoluje současně vidět a porovnávat horní řádky (řádek 5) a spodní součty (řádek 2 400) na jednom monitoru.",
        "Nové okno a zobrazení vedle sebe: příkaz `Zobrazení → Nové okno` otevře druhé zrcadlové okno téhož sešitu (změny se ihned promítají do obou) a spolu se `Zobrazit vedle sebe` (`Synchronní posouvání`) dovolí pohodlně porovnávat dva různé listy nebo pracovat se dvěma monitory."
      ],
      priklady: [
        "Ukotvení tabulky s hlavičkou na 3. řádku: klikneme do buňky `B4` (vpravo od `A` a pod řádkem `3`) a aktivujeme `Ukotvit příčky` – řádky `1–3` a sloupec `A` zůstanou při jakémkoli posunu pevně přikotvené.",
        "Porovnání listů `Plán_2026` a `Skutečnost_2026`: použijeme `Zobrazení → Nové okno`, pak `Zobrazit vedle sebe`, v jednom okně otevřeme `Plán_2026`, ve druhém `Skutečnost_2026` a posouváme oba listy synchronně."
      ]
    },
    {
      nadpis: "Třídění (řazení) dat",
      minuty: 2,
      body: [
        "Rychlé jednoúrovňové třídění: klikneme na libovolnou jedinou buňku uvnitř sloupce (nikdy neoznačovat celý jediný sloupec samostatně!) a na kartě `Data` zvolíme `Seřadit od A do Z` (vzestupně) nebo `Od Z do A` (sestupně); Excel automaticky rozpozná a seřadí kompletní propojené řádky tabulky.",
        "Víceúrovňové třídění (Data → Seřadit): v dialogu `Seřadit` přidáváme postupně více úrovní (`Přidat úroveň`), například nejdříve podle `Kraje` (A–Z), v rámci kraje podle `Města` (A–Z) a nakonec podle `Tržby` (Od největšího k nejmenšímu) – Excel podporuje až `64` úrovní řazení.",
        "Třídění podle barvy, ikony a vlastního seznamu: v rozbalovacím poli `Seřadit podle` lze místo `Hodnoty buněk` vybrat `Barva buňky`, `Barva písma` nebo `Ikona podmíněného formátování` (přesun důležitých červených položek nahoru); v poli `Pořadí → Vlastní seznam` pak řadíme podle dnů, měsíců či priorit `Vysoká, Střední, Nízká`.",
        "Třídění podle řádků (Zleva doprava): tlačítko `Možnosti` v dialogu `Seřadit` dovoluje přepnout orientaci ze svislých sloupců na vodorovné řádky (`Seřadit zleva doprava`) a také zapnout rozlišování malých a velkých písmen.",
        "Kritická chyba roztržení integrity tabulky: pokud uživatel ručně označí pouze jeden sloupec `B2:B500` a v varovném dialogu zvolí `Pokračovat s aktuálním výběrem` místo `Rozšířit výběr`, seřadí se jen sloupec `B` a jména se nenávratně promíchají s cizími platy či známkami!",
        "Pravidla českého abecedního řazení: český Excel respektuje národní abecedu včetně diakritiky a spřežky `Ch` řazené až za písmeno `H`; čísla uložená omylem jako text se však řadí lexikograficky (`\"1\", \"10\", \"2\"` místo `1, 2, 10`)!"
      ],
      priklady: [
        "Nejčastější past při třídění tabulek: pokud je v tabulce sloupec čísel faktur smíchaný jako čísla a text (`\"100\"` vs `20`), Excel v dialogu nabídne volbu `Seřadit vše, co vypadá jako číslo, jako číslo`, čímž zabrání chybnému pořadí.",
        "Seřazení tabulky výsledků soutěže: v `Data → Seřadit` nastavíme 1. úroveň `Kategorie (A–Z)`, 2. úroveň `Body (Od největšího k nejmenšímu)` a 3. úroveň `Čas (Od nejmenšího k největšímu)` pro rozlišení shody bodů."
      ]
    },
    {
      nadpis: "Filtrování dat, Průřezy a funkce SUBTOTAL",
      minuty: 2.5,
      body: [
        "Zapnutí Automatického filtru (Ctrl+Shift+L): klikneme do tabulky a stiskneme `Ctrl+Shift+L` (`Data → Filtr`); u každého sloupce záhlaví se objeví rozbalovací šipka umožňující skrýt řádky nesplňující podmínku (data se nemažou, jen dočasně skrývají a ikona šipky se změní na trychtýř).",
        "Inteligentní filtry podle datového typu: Excel přizpůsobuje nabídku filtru obsahu sloupce – `Textové filtry` (`Začíná na`, `Obsahuje`, `Nerovná se`), `Číselné filtry` (`Větší než`, `Prvních 10`, `Nad průměrem`), `Kalendářní filtry` (`Tento měsíc`, `Minulý rok`, seskupování podle let a měsíců) a také `Filtrovat podle barvy`.",
        "Rychlé vyhledávání a vícenásobné podmínky: v rozbaleném filtru funguje textové vyhledávací políčko (s volbou `Přidat aktuální výběr k filtru`) a při filtrování více sloupců současně platí mezi sloupci logický vztah `A` (`AND`).",
        "Vizuální Průřezy (Slicers): u strukturované tabulky `Ctrl+T` lze přes `Vložení → Průřez` (`Návrh tabulky → Vložit průřez`) vytvořit velká interaktivní tlačítka pro pohodlné dotykové a prezentační filtrování bez otevírání malých šipek filtru.",
        "Selhání SUMA u filtru a funkce SUBTOTAL: běžná `=SUMA(D2:D1000)` sečte i skryté odfiltrované řádky! Správným řešením je funkce `=SUBTOTAL(kód_funkce; oblast)` – kód `9` (součet), `1` (průměr), `2` (počet čísel) ignoruje **odfiltrované** řádky, zatímco kódy `109`, `101`, `102` navíc ignorují i řádky **ručně skryté** uživatelem.",
        "Dynamická alternativa FILTER: funkce `FILTER` v Excelu 365 nefiltruje tabulku na místě, ale vytáhne vyhovující záznamy jako živou dynamickou kopii na jiný list či vedle tabulky."
      ],
      priklady: [
        "Zrušení všech aktivních filtrů najednou: namísto hledání tří trychtýřů v třiceti sloupcích stačí kliknout na `Data → Vymazat` (ikona přeškrtnutého filtru) a všechna skrytá data se ihned znovu zobrazí.",
        "Součet a počet jen nad viditelnými daty: `=SUBTOTAL(109; F2:F500)` spočte obrat a `=SUBTOTAL(103; A2:A500)` počet vyfiltrovaných položek (kód `103` odpovídá `POČET2`/`COUNTA`)."
      ]
    },
    {
      nadpis: "Kriteriální tabulka a rozšířený filtr (Upřesnit)",
      minuty: 2.5,
      body: [
        "Kdy nestačí Automatický filtr: pokud potřebujeme kombinovat podmínky z různých sloupců pomocí logického `NEBO` (`OR` – např. „kraj Praha **nebo** cena nad `50 000 Kč`“), potřebujeme vytáhnout jen unikátní hodnoty nebo zkopírovat výsledek na jiné místo, použijeme `Rozšířený filtr` (`Data → Upřesnit`) s `kriteriální tabulkou`.",
        "Stavba kriteriální tabulky: jde o malou pomocnou oblast mimo hlavní seznam (např. nad tabulkou nebo vedle ní); **1. řádek** obsahuje **přesné názvy sloupců** z tabulky (např. `Oddělení`, `Plat`, `Plat` zapsaný dvakrát pro interval `od–do`!) a řádky pod nimi konkrétní podmínky.",
        "Logika AND vs OR v kriteriální tabulce: podmínky zapsané **na stejném řádku** v různých sloupcích znamenají logické `A` (`AND` – musejí platit všechny současně), kdežto podmínky zapsané **na různých řádcích pod sebou** znamenají logické `NEBO` (`OR` – stačí splnit alespoň jeden řádek!).",
        "Zápis operátorů a zástupných znaků v kritériích: text bez operátoru hledá **začátek** slova (`\"Jan\"` najde i `\"Jana\"`, pro přesnou shodu píšeme `\"=Jan\"`!), zástupné znaky `?` (1 znak) a `*` (libovolně znaků, např. `\"*Nov*\"`) a relační operátory (`\">20000\"`, `\"<=31.12.2026\"`, `\"<>Brno\"`).",
        "Výpočtové kritérium (vzorec v kriteriální tabulce): chceme-li porovnávat proti vypočtené hodnotě (např. nadprůměrný plat nebo porovnání dvou sloupců), musí být záhlaví sloupce v kriteriální tabulce **prázdné** nebo mít nový název, jenž není v tabulce, a pod ním logický vzorec odkazující na **první datový řádek** (např. `=D2>PRŮMĚR($D$2:$D$100)`).",
        "Spuštění Rozšířeného filtru (Data → Upřesnit): v dialogu zadáme `Akce` (`Filtrovat seznam na místě` nebo `Kopírovat jinam`), `Oblast seznamu` (včetně záhlaví), `Oblast kritérií` (bez prázdných řádků dole – prázdný řádek by propustil vše!), případně cíl `Kopírovat do` a volbu `Pouze jedinečné záznamy`."
      ],
      priklady: [
        "Kriteriální tabulka pro interval a OR současně: záhlaví `Oddělení | Plat | Plat`; na 2. řádek napíšeme `IT | >=40000 | <=70000` (IT s platem 40–70 tis.) a na 3. řádek `Obchod | | >80000` (nebo z obchodu s platem nad 80 tis.).",
        "Extrakce unikátů přes Rozšířený filtr: označíme sloupec `Město`, v `Data → Upřesnit` necháme `Oblast kritérií` prázdnou, vybereme `Kopírovat jinam` do `H1` a zaškrtneme `Pouze jedinečné záznamy`."
      ]
    },
    {
      nadpis: "Databázové funkce (DFUNKCE)",
      minuty: 2.5,
      body: [
        "Přehled databázových funkcí (CZ / EN): rodina klasických analytických funkcí pracujících přímo s `kriteriální tabulkou`: `DSUMA`/`DSUM` (součet), `DPRŮMĚR`/`DAVERAGE` (průměr), `DPOČET`/`DCOUNT` (počet číselných buněk), `DPOČET2`/`DCOUNTA` (počet neprázdných buněk), `DMIN`/`DMIN`, `DMAX`/`DMAX`, `DSOUČIN`/`DPRODUCT`, `DSMODCH.VÝBĚR`/`DSTDEV` a `DZÍSKAT`/`DGET`.",
        "Jednotná tříargumentová syntaxe: všechny databázové funkce mají identický předpis `=DFUNKCE(databáze; pole; kritéria)`, kde `databáze` je celá zdrojová tabulka **včetně řádku záhlaví**, `pole` je název cílového sloupce v uvozovkách (např. `\"Tržba\"`) nebo jeho pořadové číslo (`5`) a `kritéria` je odkaz na `kriteriální tabulku`.",
        "Speciální chování funkce DZÍSKAT (DGET): vrací jedinou hodnotu jediného záznamu odpovídajícího kritériím – najde-li přesně `1` záznam, vrátí jej; nenajde-li žádný (`0`), vrátí `#HODNOTA!` (`#VALUE!`), a vyhovuje-li podmínkám `2` a více záznamů, hlásí chybu nejednoznačnosti `#ČÍSLO!` (`#NUM!`).",
        "Pravidlo prázdných řádků a polí: u `DPOČET`/`DPOČET2` je možné argument `pole` i vynechat (`=DPOČET2(A1:E100; ; G1:H2)`), funkce pak spočte všechny vyhovující řádky; stejně jako u rozšířeného filtru však nikdy nesmíme zahrnout do `kritérií` prázdný řádek navíc!",
        "Srovnání DFUNKCE vs SUMIFS / COUNTIFS a FILTER: `SUMIFS` a `COUNTIFS` jsou výrazně praktičtější pro souhrnné tabulky kopírované dolů přes desítky kategorií (nepotřebují pro každý řádek samostatnou `kriteriální tabulku`), kdežto `DFUNKCE` excelují při jednorázovém analytickém výpočtu se složitými podmínkami `AND` + `OR` i výpočtovými vzorci."
      ],
      priklady: [
        "Výpočet součtu a průměru přes DSUMA a DPRŮMĚR: pro tabulku v `A1:E500` a kriteriální oblast v `G1:H3` (např. dvě různá oddělení pod sebou) spočítá celkové mzdy `=DSUMA(A1:E500; \"Mzda\"; G1:H3)` a průměrnou mzdu `=DPRŮMĚR(A1:E500; \"Mzda\"; G1:H3)`.",
        "Kontrola unikátnosti přes DZÍSKAT: zápis `=DZÍSKAT(Zamestnanci!A1:D100; \"Telefon\"; Kriterium!A1:B2)` vytáhne telefon zaměstnance podle jména a příjmení a zároveň okamžitě upozorní chybou `#ČÍSLO!`, pokud existují dva jmenovci."
      ]
    },
    {
      nadpis: "Závěr – správná volba nástroje pro datovou analýzu",
      minuty: 1,
      body: [
        "Základní pravidlo úspěchu: čistá tabulka s jedním záhlavím, bez prázdných dělicích řádků a bez sloučených buněk (`Ctrl+T`) je předpokladem fungování všech pokročilých funkcí Excelu.",
        "Komfort a bezpečnost při práci s daty: správné `Ukotvení příček` (`Zobrazení → Ukotvit příčky`) a rozumné víceúrovňové `Seřazení` vždy na celé tabulce zabraňují ztrátě orientace a rozhození záznamů.",
        "Přehled filtračních technik: pro rychlé interaktivní zkoumání `Automatický filtr` (`Ctrl+Shift+L`) nebo `Průřezy` se součty přes `SUBTOTAL(109; ...)`, pro složitou `AND/OR` logiku a extrakci unikátů `Rozšířený filtr` s `kriteriální tabulkou` nebo funkce `FILTER`.",
        "Role databázových funkcí v maturitních úlohách: funkce `DSUMA`, `DPRŮMĚR`, `DPOČET`, `DMIN`, `DMAX` a `DZÍSKAT` zůstávají pevnou součástí učiva pro elegantní vyhodnocení dat podle jedné kriteriální oblasti.",
        "Přechod k dalším analýzám: zvládnutí rozsáhlých seznamů tvoří přirozený můstek k vizuálním grafům, automatickým souhrnům a kontingenčním tabulkám."
      ],
      priklady: [
        "Srovnání tří řešení téže otázky: spočítat tržby Prahy a Brna za leden lze přes `=SUMIFS(...)+SUMIFS(...)`, pomocí `=DSUMA(Data; \"Tržba\"; Kriteria)` s dvěma řádky `OR`, anebo vložením `Kontingenční tabulky`.",
        "Záchrana po rozhození tabulky tříděním: pokud při třídění omylem zapomenete rozšířit výběr a všimnete si toho pozdě po zavření souboru, v cloudu `OneDrive`/`SharePoint` lze využít `Historii verzí` pro vrácení předchozí neporušené podoby."
      ]
    }
  ],
  doplnujici: [
    "Kterou buňku musíte označit před spuštěním příkazu `Zobrazení → Ukotvit příčky → Ukotvit příčky`, chcete-li ukotvit první dva řádky i první dva sloupce současně?",
    "Vysvětlete rozdíl mezi funkcemi `SUMA` (`SUM`) a `SUBTOTAL(9; ...)` / `SUBTOTAL(109; ...)` při použití `Automatického filtru` (`Ctrl+Shift+L`).",
    "Jak funguje logika `A` (`AND`) a `NEBO` (`OR`) v `kriteriální tabulce` a jak musíte upravit záhlaví při použití vypočteného kritéria (vzorce)?",
    "Popište argumenty databázových funkcí `DSUMA`/`DSUM` a `DPOČET`/`DCOUNT` a vysvětlete, kdy funkce `DZÍSKAT` (`DGET`) vrací `#HODNOTA!` a kdy `#ČÍSLO!`.",
    "Jakých pět zásad musí splňovat čistá rozsáhlá tabulka a jaké výhody přináší její převod na strukturovanou `Tabulku` zkratkou `Ctrl+T`?",
    "Co se stane, pokud v dialogu `Kriteriální tabulky` omylem zahrnete do oblasti kritérií jeden prázdný řádek navíc?"
  ]
});

/* ============================ 13. MS Excel – grafy, kontingenční tabulka a graf, import/export, souhrny ============================ */
window.AS_QUESTIONS.push({
  id: 13,
  skupina: "Excel",
  nazev: "MS Excel – tvorba a editace grafu, kontingenční tabulka a graf, import a export dat, souhrny",
  bloky: [
    {
      nadpis: "Úvod – vizualizace, agregace a výměna dat v Excelu",
      minuty: 1,
      body: [
        "Smysl posledního excelovského okruhu: surová tabulka o tisících řádků sama o sobě čtenáři nic neřekne – potřebujeme ji převést do srozumitelných grafů, dynamicky shrnout v kontingenční tabulce nebo pomocí mezisoučtů a bez chyb propojit s okolním světem.",
        "Čtyři klíčové nástroje manažerského reportingu: vizuální `grafy` pro odhalení trendů a porovnání, `kontingenční tabulka` a `kontingenční graf` pro okamžité křížové analýzy bez psaní vzorců, automatické `souhrny` pro členěné sestavy a `import/export dat` včetně `Power Query`.",
        "Propojenost celého řetězce: špinavý import `.csv` v chybném kódování zničí čísla i diakritiku, následná neukázněná tabulka se sloučenými buňkami nepůjde převést na kontingenční tabulku a špatně zvolený typ grafu zkreslí výsledky.",
        "Moderní posun v Excelu: ruční kopírování dat z textových souborů nahradila automatizovaná cesta přes `Power Query` a křížové reportování v `Kontingenčních tabulkách` s `Průřezy` a `Časovou osou`.",
        "Osnova výkladu: nejdříve proberu tvorbu a editaci grafů, poté princip a pokročilé funkce kontingenčních tabulek a grafů, dále vkládání a rušení souhrnů a nakonec bezpečný import a export dat."
      ],
      priklady: [
        "Denní praxe analytika: z účetního systému vyexportuje měsíční pohyby jako `CSV (UTF-8)`, načte je přes `Power Query`, jedním kliknutím vytvoří `Kontingenční tabulku` s `Kontingenčním grafem` podle poboček a `Časovou osou`.",
        "Důsledek špatné vizualizace: použití 3D výsečového grafu pro patnáct regionů udělá z dat nečitelný barevný koláč, kde nelze porovnat rozdíly velikostí."
      ]
    },
    {
      nadpis: "Tvorba grafu a volba vhodného typu",
      minuty: 2.5,
      body: [
        "Postup vytvoření grafu: označíme čistou zdrojovou tabulku (nebo jen jednu buňku uvnitř souvislé oblasti) včetně záhlaví a na kartě `Vložení → Grafy` vybereme konkrétní typ nebo `Doporučené grafy`; klávesová zkratka `Alt+F1` vloží graf přímo jako objekt na aktuální list a klávesa `F11` jej vytvoří na samostatný `list grafu`.",
        "Sloupcový a pruhový graf: `Sloupcový` (svislý) je ideální pro porovnání hodnot mezi kategoriemi nebo v diskrétním čase (`Leden–Prosinec`), kdežto `Pruhový` (vodorovný) volíme při delších textových názvech kategorií, aby se popisky neotáčely šikmo a dobře se četly.",
        "Spojnicový a plošný graf: `Spojnicový graf` (`Line Chart`) zvýrazňuje plynulý vývoj a trendy v čase (např. denní teploty či vývoj kurzu); na rozdíl od bodového grafu ale považuje osu X za rovnoměrně rozmístěné textové kategorie!",
        "Výsečový a prstencový graf: `Výsečový graf` (`Pie Chart`) zobrazuje **podíl částí na celku (`100 %`)**, smí mít pouze **jedinou datovou řadu**, jen kladné hodnoty a z hlediska čitelnosti nejvýše `5–7` kategorií (drobné položky sloučit do `Ostatní`).",
        "Bodový (XY) a bublinový graf: `Bodový (XY)` graf vykresluje na obě osy `X` i `Y` číselné souřadnice – slouží ve fyzice, technice a statistice pro zobrazení závislosti (korelace) dvou veličin, matematických funkcí nebo nerovnoměrně měřených časových bodů.",
        "Kombinovaný graf a minigrafy Sparklines: `Kombinovaný graf` spojí např. `Skupinový sloupcový` (tržby v milionech) se `Spojnicovým` (marže v `%`) přeneseným na **vedlejší svislou osu**; vedle velkých grafů lze do jednotlivých buněk tabulky vložit miniaturní grafy `Vložení → Minigrafy` (`Sparklines` – spojnicový, sloupcový, zisk/ztráta)."
      ],
      priklady: [
        "Měření teploty pomocí XY bodového grafu: `Spojnicový graf` by vykreslil všechny tři časy stejně daleko od sebe, kdežto `Bodový (XY)` graf zachová skutečný časový rozestup 15 minut vs 6 hodin.",
        "Přehledná marže vedle tržeb: tržby `5 000 000 Kč` by na společné ose zcela zamáčkly marži `12 %` (`0,12`) k nule – v `Změnit typ grafu → Kombinovaný` zaškrtneme u řady marže `Vedlejší osa`."
      ]
    },
    {
      nadpis: "Anatomie a editace grafu",
      minuty: 2,
      body: [
        "Hlavní prvky grafu: `Oblast grafu` (celý rámec), `Zobrazovaná oblast` (vnitřní plocha s osami), `Datové řady` a jednotlivé body, `Osy` (hlavní a vedlejší vodorovná/svislá), `Mřížky`, `Nadpis grafu`, `Legenda` a `Popisky dat` (`Data Labels`).",
        "Přidávání prvků a dynamický nadpis: po označení grafu se objeví kontextové karty `Návrh grafu` a `Formát` spolu s rychlým tlačítkem `+` (`Prvky grafu`) vpravo nahoře; `Nadpis grafu` můžeme dynamicky navázat na buňku listu tak, že klikneme na nadpis, do řádku vzorců napíšeme `=` a klikneme na buňku (např. `=List1!$A$1`).",
        "Úprava zdroje dat a Zaměnit řádek/sloupec: přes `Návrh grafu → Vybrat data` ručně přidáváme či přejmenováváme datové řady a definujeme popisky osy `X`; tlačítko `Zaměnit řádek/sloupec` jedním kliknutím prohodí, zda se v legendě zobrazí měsíce nebo pobočky.",
        "Formátování os a šířky sloupců: dvojklikem na jakoukoli část otevřeme pravý podokno `Formát` – na svislé ose lze nastavit vlastní `Minimum`/`Maximum` (pozor: oříznutí osy Y u sloupcového grafu nad nulou vizuálně manipuluje s poměry výšek!), logaritmické měřítko nebo jednotky; u sloupců upravujeme `Šířku mezery` (`Gap Width`).",
        "Spojnice trendu a chybějící buňky: prvek `Spojnice trendu` (`Trendline`) proloží body lineární či exponenciální regresí včetně zobrazení rovnice a koeficientu spolehlivosti `R²`; v `Vybrat data → Skryté a prázdné buňky` pak volíme, zda prázdné buňky či `#N/A` graf přeruší mezerou, klesne na nulu nebo je plynule spojí čárou."
      ],
      priklady: [
        "Ochrana čitelnosti hodnot pomocí Popisků dat: při zapnutí `Popisků dat` u sloupcového grafu můžeme následně skrýt svislou osu Y a mřížky, čímž získáme moderní čistý vzhled bez duplicitních čísel.",
        "Jak skrýt řadu v tabulce bez rozbití grafu: ve výchozím nastavení Excel skryté řádky či sloupce v grafu **nevykreslí** – chceme-li je přesto zobrazit, zaškrtneme v `Vybrat data → Skryté a prázdné buňky` volbu `Zobrazit data ve skrytých řádcích a sloupcích`."
      ]
    },
    {
      nadpis: "Kontingenční tabulka (PivotTable) – princip a stavba",
      minuty: 2.5,
      body: [
        "Podstata kontingenční tabulky: nejmocnější interaktivní analytický nástroj Excelu, který dokáže během sekund přeskupit, seskupit a agregovat desítky tisíc řádků ploché tabulky podle libovolných kombinací kategorií – a to bez napsání jediného vzorce.",
        "Požadavky na zdrojová data: zdroj musí tvořit souvislou čistou tabulku s jediným řádkem neprázdných unikátních záhlaví, bez prázdných dělicích řádků, bez sloučených buněk a bez předem vložených mezisoučtů; nejlepším základem je převod zdroje na `Tabulku` (`Ctrl+T`), aby nově přidané řádky po aktualizaci nezmizely mimo rozsah!",
        "Vytvoření a 4 oblasti podokna Pole: příkaz `Vložení → Kontingenční tabulka` vytvoří na novém (nebo stávajícím) listu kostru a vpravo otevře podokno `Pole kontingenční tabulky` se čtyřmi zónami: `Filtry` (globální filtr celé sestavy nahoře), `Řádky` (kategorie svisle), `Sloupce` (kategorie vodorovně pro křížovou matici) a `Hodnoty` (agregovaná čísla uprostřed).",
        "Agregační funkce v oblasti Hodnoty: kliknutím na pole v zóně `Hodnoty → Nastavení polí hodnot` volíme funkci (`Součet`, `Počet`, `Průměr`, `Max`, `Min`) i čistý číselný formát pro celou tabulku najednou; pozor – pokud zdrojový sloupec obsahuje jedinou prázdnou buňku nebo text, Excel automaticky zvolí `Počet` místo `Součtu`!",
        "Analytická zobrazení (Zobrazit hodnoty jako): druhá záložka v `Nastavení polí hodnot` dovoluje bez vzorců přepnout hodnoty na `% z celkového součtu`, `% z součtu sloupce/řádku`, `Rozdíl od předchozího období`, `Průběžný součet` nebo `Pořadí`.",
        "Aktualizace dat a funkce ZÍSKATKONTDATA: kontingenční tabulka se **nepřepočítává automaticky** po úpravě zdrojových buněk – nutné vyvolat `Analyzovat kontingenční tabulku → Aktualizovat` (`Alt+F5` nebo `Aktualizovat vše`); odkaz na buňku uvnitř KT zvenku automaticky vygeneruje bezpečnou funkci `ZÍSKATKONTDATA`/`GETPIVOTDATA`, jež zůstane platná i po přeskládání polí."
      ],
      priklady: [
        "Křížová analýza prodejů za 10 sekund: do `Řádky` přetáhneme `Prodejce`, do `Sloupce` pole `Kvartál`, do `Hodnoty` pole `Tržba (Součet)` a do `Filtry` pole `Kategorie` – ihned vidíme matici tržeb včetně mezisoučtů a celkových součtů.",
        "Chybějící nové řádky v KT po doplnění dat: pokud byl zdrojem pevný rozsah `A1:F500`, nové řádky `501–550` se do něj nedostanou; řešením je zdroj převést předem na `Ctrl+T` nebo ručně upravit `Změnit zdroj dat`."
      ]
    },
    {
      nadpis: "Pokročilé funkce kontingenční tabulky a kontingenční graf",
      minuty: 2,
      body: [
        "Automatické seskupování (Group): klikneme-li pravým tlačítkem na datum v zóně `Řádky` či `Sloupce` a zvolíme `Seskupit`, Excel rozčlení jednotlivé dny na `Roky`, `Čtvrtletí` a `Měsíce` (obdobně umí čísla seskupit do pásem po `10` či `1 000`, např. věkové skupiny `20–29`, `30–39`).",
        "Vizuální Průřezy (Slicers) a Časová osa (Timeline): na kartě `Analyzovat kontingenční tabulku` vložíme `Průřez` (tlačítková okna pro textové kategorie) a `Časovou osu` (posuvný kalendářní filtr pro datové pole); pomocí `Připojení sestav` lze jediný průřez napojit na více KT na jednom listu a vybudovat interaktivní dashboard!",
        "Rozložení sestavy a vypočítaná pole: na kartě `Návrh` přepínáme `Rozložení sestavy` (`Stručná`, `Osnovová` a `Tabulková forma` se samostatným sloupcem pro každé pole a opakováním popisků) i mezisoučty; na kartě `Analyzovat → Pole, položky a sady → Vypočítané pole` lze přidat vlastní odvozené vzorce (např. `=Zisk/Tržba` pro správný vážený průměr marže!).",
        "Kontingenční graf (PivotChart): vytvoříme jej přes `Analyzovat kontingenční tabulku → Kontingenční graf` (nebo `Vložení → Kontingenční graf`); na rozdíl od běžného grafu je pevně svázán s KT – jakákoli změna polí, filtru nebo kliknutí na `Průřez` graf okamžitě překreslí a graf sám nese interaktivní tlačítka polí.",
        "Omezení kontingenčního grafu: nepodporuje některé speciální typy grafů závislé na spojitých souřadnicích, jako je `Bodový (XY)`, `Bublinový` či `Burzovní` graf (v případě potřeby je nutné data zkopírovat či vytáhnout vzorcem `ZÍSKATKONTDATA` mimo KT)."
      ],
      priklady: [
        "Interaktivní dashboard jedním průřezem: na listu máme vedle sebe dvě kontingenční tabulky (tržby po prodejcích a podíl kategorií) plus dva `Kontingenční grafy`; přes `Průřez → Připojení sestav` zaškrtneme obě KT, takže jediným kliknutím na `\"Praha\"` se přepočítá celý report.",
        "Chyba průměru procent v KT: máte-li ve zdroji sloupec `% marže` a v KT dáte `Průměr`, vyjde nevážený průměr řádků; správný výpočet marže dá jedině `Vypočítané pole` se vzorcem `=Zisk/Obrat`."
      ]
    },
    {
      nadpis: "Automatické souhrny (Mezisoučty / Subtotal)",
      minuty: 2,
      body: [
        "Princip nástroje Souhrn (Data → Souhrn): automaticky vkládá do klasické seřazené tabulky sumární řádky se funkcí `SUBTOTAL` a vytváří vlevo od čísel řádků sbalitelnou hierarchickou `osnovu` (`Outline`) s tlačítky `+` / `-`.",
        "Zlatá podmínka před spuštěním (Seřazení!): před kliknutím na `Data → Souhrn` (ve skupině `Osnova`) **musíme tabulku bezpodmínečně seřadit** podle sloupce, pro který chceme mezisoučty tvořit! Pokud tabulka není seřazená, Excel vloží souhrn po každém sousedním přerušení hodnoty a vznikne zmatek.",
        "Nastavení dialogu Souhrn: v poli `Při každé změně v` vybereme seskupovací sloupec (např. `Oddělení`), v `Použít funkci` zvolíme `Součet` / `Průměr` / `Počet`, a v seznamu `Přidat souhrn k` zaškrtneme sloupce, které se mají sčítat.",
        "Vnořené souhrny a přehledová tlačítka 1–2–3: spuštěním `Souhrnu` podruhé pro podřízený sloupec (např. `Měsíc` uvnitř `Oddělení`) s **odškrtnutou** volbou `Nahradit aktuální souhrny` získáme víceúrovňovou osnovu; malá čísla `1`, `2`, `3` vlevo nahoře jedním klikem sbalí tabulku jen na `Celkový součet` (`1`), `Mezisoučty` (`2`) nebo rozbalí vše (`3`).",
        "Kopírování jen viditelných souhrnů a odstranění: po sbalení na úroveň `2` běžné `Ctrl+C` zkopíruje i skryté detaily – musíme nejdříve stisknout `Alt+;` (`Najít a vybrat → Přejít na jinak → Pouze viditelné buňky`); před převodem na `Ctrl+T` či KT souhrny čistě smažeme v `Data → Souhrn → Odebrat vše` (poznámka: nástroj `Souhrn` není u formátované `Tabulky Ctrl+T` k dispozici!)."
      ],
      priklady: [
        "Rychlý přehled nákladů po odděleních: `1.` seřadíme tabulku podle sloupce `Oddělení` (`A–Z`), `2.` v `Data → Souhrn` nastavíme `Při každé změně v: Oddělení`, `Použít funkci: Součet`, `Přidat souhrn k: Částka`, `3.` klikneme na úroveň `2` pro zobrazení čistých mezisoučtů a celkového součtu.",
        "Chyba bez předchozího seřazení: má-li tabulka záznamy v pořadí `Praha, Brno, Praha, Brno`, vytvoří `Souhrn` čtyři samostatné mezisoučty místo dvou souhrnů za město."
      ]
    },
    {
      nadpis: "Import a export dat – CSV, kódování a Power Query",
      minuty: 2,
      body: [
        "Přenosové formáty dat: `CSV` (Comma-Separated Values – prostý text oddělený středníkem `;` nebo čárkou `,`), `TXT`/`TSV` (oddělovač tabulátor nebo pevná šířka sloupců), `XML`, `JSON`, starší `DBF`, databáze `MS Access` / `SQL` a otevřený tabulkový formát `ODS` (`LibreOffice Calc`).",
        "Nástrahy přímého otevření CSV v českém Excelu: pouhý dvojklik na soubor `.csv` z webu či zahraničního systému často způsobí `3` fatální chyby: `1.` rozhozenou českou diakritiku (`ÄŚ` místo `Č`), protože Excel otevře `UTF-8` bez `BOM` jako `Windows-1250`; `2.` všechna data v jediném sloupci `A`, má-li soubor oddělovač `,` místo českého `;`; `3.` oříznutí úvodních nul u PSČ a převod kódů `3-10` na datum `3. říjen`.",
        "Bezpečný import přes Power Query: bezpečný postup vede přes `Data → Získat data → Ze souboru → Z textu/CSV` (otevře moderní `Power Query` konektor), kde v náhledu přesně zvolíme `Původ souboru: 65001: Unicode (UTF-8)`, správný `Oddělovač` a tlačítkem `Transformovat data` vstoupíme do editoru `Power Query`, kde sloupci PSČ nastavíme typ `Text` ještě před načtením do listu!",
        "Opakovatelné čištění (ETL) a Text do sloupců: každý krok v `Power Query` (odstranění sloupců, rozdělení textu, záměna teček za čárky v lokalizaci, filtrace řádků) se uloží jako automatický scénář – při dodání nového měsíčního `.csv` stačí kliknout na `Aktualizovat vše`; pro rychlé jednorázové rozsekání textu již vloženého v listu pak slouží starší průvodce `Data → Text do sloupců`.",
        "Bezpečný export dat z Excelu: přes `Soubor → Uložit jako` či `Exportovat` volíme podle příjemce nativní `.xlsx`, neměnný dokument `.pdf`, tabulku `.ods` pro open-source kanceláře, nebo pro bezproblémové předání do jiných databází a skriptů formát `CSV UTF-8 (s oddělovači čárkou) (*.csv)` (obsahuje `UTF-8 BOM`, takže jej bez rozbití diakritiky otevře i `Notepad` i český Excel!)."
      ],
      priklady: [
        "Import amerického CSV s tečkou a UTF-8: v `Data → Z textu/CSV → Transformovat data` nastavíme kódování `65001 (UTF-8)`, oddělovač čárku `,`, a v `Power Query` u sloupce `Cena` zvolíme `Změnit typ → Pomocí národního prostředí → Desetinné číslo (Angličtina – USA)`, čímž se tečky čistě převedou na české desetinné čárky.",
        "Rozdělení jména a příjmení v jednom sloupci: označíme sloupec `A`, spustíme `Data → Text do sloupců → Oddělovač: Mezera` a data se rozdělí do sloupců `A` a `B`."
      ]
    },
    {
      nadpis: "Závěr – ucelené analytické workflow v MS Excelu",
      minuty: 1,
      body: [
        "Od surových dat k reportu: moderní práce s daty v Excelu tvoří plynulý řetězec: čistý import přes `Power Query` (`UTF-8` a typy sloupců) → strukturovaná tabulka `Ctrl+T` → dynamická agregace v `Kontingenční tabulce` → vizuální `Kontingenční graf` či kombinovaný graf.",
        "Volba mezi Kontingenční tabulkou a Souhrny: `Data → Souhrn` volíme tehdy, chceme-li mít přímo v původní tabulce vložené mezisoučty s rozbalovací osnovou `1–2–3` pro rychlý tisk; pro vícedimenzionální křížové analýzy a interaktivní filtrování je nesrovnatelně pružnější `Kontingenční tabulka`.",
        "Estetika a pravdivost grafů: každý graf má mít srozumitelný název, jasně označené jednotky, nezmanipulovanou nulu na hodnotové ose sloupců a správný typ (`XY bodový` pro matematickou korelaci, `Výsečový` jen pro pár podílů do `100 %`).",
        "Pozor na aktualizaci a kódování: u kontingenčních tabulek i dotazů `Power Query` nikdy nezapomínáme před tiskem na `Aktualizovat vše` (`Alt+F5`), při exportu pro jiné systémy upřednostníme `CSV UTF-8`.",
        "Závěrečný význam pro praxi: zvládnutí grafů, kontingenčních tabulek a `Power Query` mění uživatele z prostého zapisovatele tabulek v samostatného datového analytika."
      ],
      priklady: [
        "Kdy použít klasický graf vs Kontingenční graf: pro pevně zadanou malou souhrnnou tabulku `Leden–Prosinec` s vlastními barvami či bodovou regresí zvolíme klasický graf (`Alt+F1`); pro interaktivní report z `10 000` faktur s přepínáním regionů přes `Průřez` volíme `Kontingenční graf`.",
        "Předodevzdávkový checklist reportu: spustit `Aktualizovat vše`, zkontrolovat, že KT počítá `Součet` a ne `Počet`, ověřit čitelnost popisků grafu a u exportovaného `.csv` zkontrolovat otevřením v Poznámkovém bloku diakritiku `UTF-8`."
      ]
    }
  ],
  doplnujici: [
    "Jaký je rozdíl mezi `Spojnicovým` a `Bodovým (XY)` grafem a kdy v kombinovaném grafu nasadíte `vedlejší svislou osu`?",
    "Vysvětlete funkci čtyř oblastí v podokně `Pole kontingenční tabulky` (`Filtry`, `Sloupce`, `Řádky`, `Hodnoty`), proč někdy KT v `Hodnotách` nabídne `Počet` místo `Součtu` a jak KT aktualizujete?",
    "K čemu slouží `Průřezy` (`Slicers`), `Časová osa` (`Timeline`) a `Seskupování` dat v kontingenční tabulce?",
    "Jaký zásadní krok musíte bezpodmínečně udělat **před** použitím nástroje `Data → Souhrn` (`Mezisoučty`), jak fungují úrovně `1–2–3` a jak souhrny čistě odstraníte?",
    "Proč pouhý dvojklik na soubor `.csv` v českém Excelu často rozbije diakritiku i sloupce a jaký je správný postup importu přes `Power Query` (`Data → Z textu/CSV`)?",
    "Jaký je rozdíl mezi funkcí `ZÍSKATKONTDATA` (`GETPIVOTDATA`) a běžným odkazem na buňku a jak vytvoříte v kontingenční tabulce procentní podíl z celkového součtu bez psaní vzorce?"
  ]
});
