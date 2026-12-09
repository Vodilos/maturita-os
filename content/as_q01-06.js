window.AS_QUESTIONS = window.AS_QUESTIONS || [];

/* ============================ 1. Druhy softwaru, licence, autorská práva, nápověda, ochrana dat ============================ */
window.AS_QUESTIONS.push({
  id: 1,
  skupina: "Obecné",
  nazev: "Druhy softwaru, licence, autorská práva, nápověda a odborná pomoc, ochrana dat",
  bloky: [
    {
      nadpis: "Úvod – pojem softwaru a základní dělení",
      minuty: 1,
      body: [
        "Definice softwaru: souhrn veškerých programů, datových struktur a doprovodné dokumentace, které řídí činnost hardwaru počítače a přeměňují fyzické obvody v užitečný pracovní nástroj.",
        "Systémový software: základní vrstva tvořící provozní prostředí počítače – zahrnuje operační systémy (`Windows 11`, `Linux`, `macOS`), firmware (`UEFI`/`BIOS`), ovladače zařízení (`*.sys`, `*.ko`) a systémové utility pro správu disků či registrů.",
        "Vývojový software: nástroje určené k tvorbě, ladění a testování dalších programů, typicky integrovaná vývojová prostředí `IDE` (`Visual Studio Code`, `IntelliJ IDEA`), překladače (`GCC`), interprety (`Python`), debuggery a verzovací systémy (`Git`).",
        "Aplikační software: programy řešící konkrétní úlohy koncového uživatele, od psaní dokumentů a výpočtů přes grafiku a databáze až po komunikaci na webu a účetnictví.",
        "Dělení podle způsobu běhu: klasické desktopové aplikace instalované lokálně, přenosné aplikace (`portable`) spouštěné bez zápisu do systému z USB, webové/cloudové aplikace (`SaaS`) běžící v prohlížeči a mobilní aplikace."
      ],
      priklady: [
        "Třívrstvé rozdělení v praxi: hardware počítače řídí operační systém `Windows 11` (systémový SW), v němž běží `Microsoft Word` pro psaní diplomové práce (aplikační SW), naprogramovaný původně v jazyce C++ v prostředí `Visual Studio` (vývojový SW).",
        "Lokální vs. webová aplikace: klasický desktopový `MS Excel` ukládá sešit `.xlsx` přímo na disk a využívá výkon lokálního CPU, kdežto `Excel pro web` či `Google Tabulky` běží v prohlížeči na vzdáleném serveru."
      ]
    },
    {
      nadpis: "Druhy aplikačního softwaru a obchodní modely",
      minuty: 2.5,
      body: [
        "Kancelářské balíky: sady vzájemně provázaných programů pro každodenní administrativu (`Microsoft 365`, `Office LTSC 2024`, svobodný `LibreOffice`, cloudový `Google Workspace`) obsahující textový procesor, tabulkový procesor, prezentace, databáze a e-mail.",
        "Grafický, DTP a multimediální software: rastrové editory (`Adobe Photoshop`, `GIMP`), vektorové editory (`Illustrator`, `Inkscape`, `CorelDRAW`), DTP sazba (`InDesign`, `Publisher`, `Affinity Publisher`) a střih zvuku či videa (`Audacity`, `DaVinci Resolve`).",
        "Podnikový a technický software: systémy pro plánování zdrojů `ERP` a vztahů se zákazníky `CRM`, ekonomické a účetní programy (`Pohoda`, `Money S3`), technické kreslení `CAD` (`AutoCAD`), antiviry a síťové klienty.",
        "Komerční licence OEM, Retail a multilicence: předinstalovaná licence `OEM` (vázaná na konkrétní počítač/desku, nepřenosná), krabicová či elektronická přenosná licence `Retail`/`FPP`, hromadné firemní multilicence (`Volume Licensing`, `KMS`/`MAK`) a zvýhodněné školní edice `EDU`.",
        "Shareware, Trial a Demoverze: komerční programy poskytované zdarma k vyzkoušení – `Trial` bývá plně funkční jen po omezenou dobu (např. `30 dní`), `Demoverze` má zablokované klíčové funkce (např. ukládání nebo vkládá vodoznak) a `Shareware` po zkušební lhůtě vyžaduje zaplacení (případně obtěžuje hláškami jako `Nagware`).",
        "Freeware, Adware a Public Domain: `Freeware` lze používat bezplatně bez časového omezení, autor si však ponechává uzavřený zdrojový kód a zakazuje prodej (`IrfanView`, `Adobe Acrobat Reader`); `Adware` se financuje reklamou, kdežto `Public Domain` je dílo zcela bez autorských omezení."
      ],
      priklady: [
        "Přechod k předplatnému SaaS: u modelu `Microsoft 365` platí uživatel roční či měsíční předplatné a získává stále aktuální Office, cloud `OneDrive` a možnost instalace na více zařízení; naproti tomu `Office 2024` má jednorázovou trvalou licenci bez nových funkcí do budoucna.",
        "Rozlišení freeware a open source: prohlížeč obrázků `IrfanView` je pro nekomerční užití zdarma (`freeware`), ale jeho zdrojový kód není veřejný a firmy si musí koupit licenci; archivační nástroj `7-Zip` je naopak bezplatný i pro firmy a má otevřený kód (`LGPL`).",
        "Omezení zkušební verze: v grafickém editoru v režimu `Trial` připravíte leták během sedmidenní lhůty bez omezení, po jejím vypršení se program přepne do režimu pouhého prohlížení bez možnosti exportu do tiskového `.pdf`."
      ]
    },
    {
      nadpis: "Softwarové licence – EULA, Open Source a Creative Commons",
      minuty: 2.5,
      body: [
        "Licenční smlouva EULA: `EULA` (End-User License Agreement) je právní ujednání mezi držitelem majetkových práv a koncovým uživatelem, kterým se nekupuje samotný program do vlastnictví, ale pouze omezené právo (`licence`) jej za stanovených podmínek užívat.",
        "Parametry rozsahu licence: smlouva vymezuje územní a časovou platnost, povolený účel (domácí/nekomerční vs. komerční nasazení), počet instalací (`per-device` na jeden počítač, `per-user` pro jednu osobu na více zařízeních, `floating` plovoucí síťová licence) a zákaz zpětného překladu či dalšího šíření.",
        "Svobodný software a Open Source: hnutí `Free Software Foundation` (`FSF`) definuje 4 základní svobody (program spouštět za jakýmkoli účelem, studovat a upravovat zdrojový kód, šířit kopie a šířit upravené verze); iniciativa `OSI` zdůrazňuje praktický model otevřeného vývoje `Open Source`.",
        "Copyleft licence (GNU GPL, LGPL, AGPL): silná licence `GNU GPL` (`v2`/`v3`) zajišťuje tzv. copyleft – kdokoli kód upraví a šíří dál, musí své odvozené dílo uvolnit rovněž pod licencí `GPL` včetně zdrojového kódu (`AGPL` toto rozšiřuje i na síťové webové služby); slabší `LGPL` dovoluje dynamické propojení s proprietární aplikací.",
        "Permisivní licence (MIT, BSD, Apache 2.0): umožňují open-source kód volně upravovat a začlenit i do komerčního uzavřeného produktu bez povinnosti zveřejnit vlastní změny, za podmínky zachování původního oznámení o copyrightu a vyloučení záruky (`Apache 2.0` navíc výslovně ošetřuje patenty).",
        "Licence Creative Commons (CC): standardizované veřejné licence pro texty, fotografie, grafiku, hudbu a výukové materiály skládané ze čtyř modulů – `BY` (povinnost uvést autora), `NC` (pouze nekomerční užití), `ND` (zákaz úprav a odvozených děl) a `SA` (sdílet za stejných podmínek), plus `CC0` pro vzdání se práv.",
        "Správa softwarového majetku (SAM): organizace vedou evidenci licencí (`SAM` – Software Asset Management), uchovávají faktury, licenční certifikáty a `COA` štítky, aby při auditu (`BSA`, výrobci SW) prokázaly legálnost každé instalace."
      ],
      priklady: [
        "Rozdíl GPL vs. MIT v praxi: pokud firma převezme knihovnu pod licencí `MIT` do svého placeného účetního programu, nemusí zveřejňovat vlastní zdrojový kód; pokud by však do něj přímo zkopírovala kód pod `GNU GPL`, musela by celý výsledný program nabídnout pod `GPL`.",
        "Správné čtení značky CC BY-NC-SA: fotografii z Wikipedie označenou `CC BY-SA` smíte použít i v komerční prezentaci, pokud uvedete autora a upravenou grafiku uvolníte pod stejnou licencí; označení `CC BY-NC-ND` naopak zakazuje jakýkoli výdělek i ořez či montáž.",
        "Plovoucí licence ve škole: škola vlastní `15` plovoucích síťových licencí (`floating`) grafického CAD programu – nainstalovat jej může na `30` počítačů v učebně, ale licenční server dovolí současný běh nejvýše patnácti uživatelům."
      ]
    },
    {
      nadpis: "Autorská práva a český autorský zákon",
      minuty: 2,
      body: [
        "Právní ochrana v ČR: hlavní normou je `zákon č. 121/2000 Sb., autorský zákon` (`AZ`), který chrání počítačové programy stejně jako díla literární (`§ 2 odst. 2 AZ`), jsou-li původním výtvorem autora – ochrana vzniká automaticky okamžikem vytvoření bez jakékoli registrace.",
        "Osobnostní a majetková práva: `osobnostní práva` (právo rozhodnout o zveřejnění, na uvedení jména a nedotknutelnost díla) jsou nepřevoditelná a smrtí zanikají; `majetková práva` (právo dílo užít a udělovat licence) trvají po celý život autora a ještě `70 let` po jeho smrti.",
        "Zaměstnanecké dílo (§ 58 AZ): vytvoří-li programátor či grafik dílo při plnění pracovních povinností v zaměstnání, vykonává majetková práva k tomuto dílu ze zákona zaměstnavatel vlastním jménem a na svůj účet (pokud smlouva neurčí jinak).",
        "Specifická výjimka pro software (§ 66 AZ): oprávněný uživatel licence smí bez souhlasu autora pořídit `jednu záložní kopii` nutnou k provozu, opravit chyby bránící řádnému užívání a studovat fungování programu (výjimečně i dekompilovat rozhraní jen pro dosažení interoperability s jiným programem).",
        "Zásadní rozdíl oproti filmům a hudbě (§ 30 AZ): zatímco stažení či pořízení kopie hudby, filmu nebo fotografie výhradně pro vlastní osobní potřebu fyzické osoby je dle `§ 30 AZ` volným užitím (pokud je zdroj legální či bez obcházení ochrany), u počítačových programů a elektronických databází tato výjimka VŮBEC NEPLATÍ!",
        "Postihy softwarového pirátství: instalace nelegálního softwaru (`warez`, `crack`, nelegální aktivátory, sdílení licencí) znamená občanskoprávní náhradu škody a bezdůvodného obohacení (zpravidla dvojnásobek obvyklé ceny licence), přestupek nebo trestný čin dle `§ 270 trestního zákoníku` (zák. č. 40/2009 Sb.) včetně propadnutí počítače."
      ],
      priklady: [
        "Nelegální argumentace osobní potřebou: student si z torrentu stáhne nelegální kopii `Adobe Photoshopu` s crackem s tím, že jej má „jen domů na učení“ – dopouští se porušení autorského zákona, protože výjimka pro osobní potřebu se na software nevztahuje (legální cestou je školní či studentská licence nebo svobodný `GIMP`).",
        "Bezpečnostní riziko cracků: kromě právního postihu obsahují stažené aktivátory (`KMSpico`) a patchované soubory `.exe` velmi často skryté trojské koně, `infostealery` kradoucí hesla z prohlížeče nebo `ransomware`."
      ]
    },
    {
      nadpis: "Nápověda v aplikacích a odborná pomoc",
      minuty: 2,
      body: [
        "Kontextová nápověda v programu: klávesa `F1` otevře nápovědu přímo k aktuálnímu tématu, tlačítko `?` v rohu dialogových oken vysvětlí parametry okna, najetí myší zobrazí stručnou bublinovou nápovědu (`ScreenTip`) včetně klávesové zkratky a v Microsoft 365 slouží horní vyhledávací pole `Řekněte mi` / `Hledání` (`Alt+Q`).",
        "Oficiální dokumentace a báze znalostí: nejspolehlivějším zdrojem přesných postupů a syntaxe funkcí jsou portály výrobců (`support.microsoft.com`, `Microsoft Learn`, `Adobe HelpX`, dokumentace `LibreOffice`), poznámky k vydání (`Release Notes`) a v unixových systémech manuálové stránky (`man`).",
        "Odborná a komunitní fóra: při řešení konkrétních chybových hlášení (`#HODNOTA!`, kódy výjimek, nekompatibilita ovladačů) pomáhají prověřené komunity (`Microsoft Q&A`, `Stack Overflow`, `Super User`), kde je však nutné sledovat datum příspěvku, verzi softwaru a ověřovat doporučení před spuštěním neznámých skriptů.",
        "Firemní podpora a systém Helpdesk: ve firmách a školách řeší potíže podpora rozdělená do úrovní `L1` (první kontakt, hesla, základní obsluha), `L2` (konfigurace systému a diagnostika) a `L3` (vývojáři a specialisté); požadavky se evidují jako tikety s garantovanou dobou reakce a vyřešení podle smlouvy `SLA`.",
        "Nástroje vzdálené pomoci a hlášení chyb: při nemožnosti vyřešit problém po telefonu umožňuje technikovi bezpečné převzetí obrazovky integrovaný `Rychlý pomocník` (`Quick Assist` ve Windows přes `Win+Ctrl+Q`), `TeamViewer`, `AnyDesk` či `Microsoft Teams` (vždy na základě jednorázového kódu a souhlasu uživatele).",
        "Správný popis problému a AI asistenti: kvalitní žádost o pomoc obsahuje přesný název a verzi aplikace, přesné znění chybového kódu, kroky k vyvolání chyby a výstřižek obrazovky (`Win+Shift+S`); moderní AI asistenti pomohou vysvětlit vzorec nebo makro, avšak nelze do nich vkládat citlivá firemní či osobní data a výstup je nutné vždy ověřit."
      ],
      priklady: [
        "Rychlé vyhledání příkazu v Office: zapomenete-li, na které kartě je nástroj `Křížový odkaz` nebo `Vymazat pravidla`, stisknete `Alt+Q`, napíšete název funkce a spustíte ji jedním kliknutím bez zdlouhavého hledání v pásu karet.",
        "Efektivní tiket na helpdesk: místo zprávy „Nejde mi Excel“ napíše uživatel „MS Excel 365 (Windows 11): při exportu sestavy `rozpocet.xlsx` do PDF padá s chybou `Dokument nebyl uložen`; viz přiložený snímek z `Win+Shift+S`“ – technik z `L1`/`L2` vyřeší potíž okamžitě.",
        "Bezpečná vzdálená pomoc: zaměstnanec nadiktuje IT podpoře šestimístný kód z aplikace `Rychlý pomocník`, sleduje na obrazovce každý krok technika a po vyřešení spojení tlačítkem ihned ukončí."
      ]
    },
    {
      nadpis: "Ochrana dat – legislativa a GDPR",
      minuty: 2,
      body: [
        "Nařízení GDPR a česká legislativa: ochrana osobních údajů se řídí nařízením EU `2016/679` (`GDPR`) a navazujícím `zákonem č. 110/2019 Sb., o zpracování osobních údajů`; dodržování v ČR kontroluje `Úřad pro ochranu osobních údajů` (`ÚOOÚ`).",
        "Definice osobního a citlivého údaje: `osobním údajem` je jakákoli informace o identifikované či identifikovatelné fyzické osobě (jméno, rodné číslo, telefon, e-mail, fotografie, IP adresa); zvláštní kategorie citlivých údajů (zdravotní stav, biometrie, politické názory) podléhají přísnějšímu režimu.",
        "Klíčové role a právní tituly: `správce` určuje účel a prostředky zpracování (např. škola nebo e-shop), `zpracovatel` údaje zpracovává jménem správce (cloudový hosting, mzdová firma) a větší instituce jmenují pověřence `DPO`; zpracování vyžaduje právní titul (smlouva, zákonná povinnost, oprávněný zájem, veřejný zájem, životní zájem nebo informovaný `souhlas`).",
        "Hlavní zásady a práva subjektu: zásada účelového omezení, minimalizace údajů (sbírat jen nezbytné), přesnosti, omezení uložení a důvěrnosti; občan má právo na přístup ke svým datům, opravu, výmaz („právo být zapomenut“), omezení zpracování a přenositelnost, přičemž závažný únik dat musí správce hlásit ÚOOÚ do `72 hodin`.",
        "Skrytá metadata v kancelářských dokumentech: soubory `.docx`, `.xlsx` a `.pptx` automaticky ukládají jméno autora, název firmy, skryté komentáře, historii revizí a oříznuté části obrázků; před odesláním mimo firmu je nutné spustit nástroj `Soubor → Informace → Zkontrolovat dokument → Kontrola dokumentu` a metadata odstranit.",
        "Organizační opatření a mlčenlivost: dodržování dohod o mlčenlivosti (`NDA`), zamykání obrazovky při odchodu (`Win+L`), `anonymizace` (nevratné odstranění identifikátorů) vs. `pseudonymizace` (nahrazení kódem s klíčem), a ochrana před únikem dat (`DLP`)."
      ],
      priklady: [
        "Odstranění citlivých revizí před odesláním: před posláním nabídky zákazníkovi spustí obchodník v MS Wordu `Kontrolu dokumentu` (`Document Inspector`), aby se s dokumentem neodeslaly interní komentáře o marži a předchozí nižší ceny ze sledovaných změn.",
        "Minimalizace dat ve formuláři: při registraci do školního semináře stačí jméno, třída a školní e-mail – požadovat rodné číslo či fotografii občanského průkazu by porušilo zásadu minimalizace údajů podle `GDPR`."
      ]
    },
    {
      nadpis: "Technická ochrana dat v praxi",
      minuty: 2,
      body: [
        "Pravidlo zálohování 3-2-1-1-0: mít alespoň `3` kopie dat na `2` různých typech médií, z toho `1` mimo budovu (`offsite`), `1` kopii odpojenou od sítě (`offline` / `air-gapped`) nebo neměnnou (`immutable`) proti `ransomwaru` a `0` chyb při pravidelně testované obnově (kombinace úplné, rozdílové a přírůstkové zálohy).",
        "Ochrana souborů šifrováním a heslem: na úrovni systému chrání ztracený notebook celodiskové šifrování (`BitLocker` s `TPM 2.0`, `FileVault`, `LUKS`); konkrétní citlivý dokument lze zabezpečit heslem (`Soubor → Informace → Zamknout dokument → Zašifrovat heslem` využívá šifru `AES`) nebo zabalit do archivu `7-Zip` s volbou `AES-256` a zašifrováním názvů souborů.",
        "Bezpečná autentizace a správa hesel: používat unikátní dlouhá hesla či heslové fráze (`15+` znaků dle `NIST SP 800-63B-4`) uložené ve správci hesel (`Bitwarden`, `KeePassXC`) a všude aktivovat vícefaktorové ověření (`MFA`/`2FA` přes `TOTP` aplikaci nebo hardwarový klíč `FIDO2`).",
        "Ochrana před škodlivým kódem a makry: aktivní aktualizovaný antivir (`Microsoft Defender`, `ESET`), zapnutý firewall a blokování nebezpečných maker `VBA` v dokumentech stažených z internetu (označení `Mark of the Web` u `.docm` a `.xlsm`).",
        "Bezpečné sdílení v cloudu: při sdílení přes `OneDrive` či `SharePoint` nevolit bezmyšlenkovitě „Kdokoli s odkazem může upravovat“, nýbrž omezit přístup na konkrétní osoby, nastavit pouze čtení, dobu platnosti odkazu či zákaz stahování.",
        "Bezpečná likvidace dat: běžné smazání (`Shift+Del`) nebo rychlé formátování pouze odstraní odkazy v tabulkách souborového systému – citlivá data na vyřazovaném médiu je nutné zničit kryptografickým vymazáním (`Crypto Erase`), vícenásobným přepisem nebo fyzickou skartací disku."
      ],
      priklady: [
        "Zabezpečení výplatních pásek či smluv: účetní zašifruje `.pdf` nebo zabalí přílohu do šifrovaného archivu `7-Zip` (`AES-256`), heslo však NIKDY nepošle v téže e-mailové zprávě, nýbrž odděleným kanálem (např. SMS nebo telefonicky).",
        "Zrada živé cloudové synchronizace: pokud uživatel spoléhá pouze na synchronizaci `OneDrive` a chytí ransomware, zašifrované soubory se přepíšou i do cloudu – záchranou je pak historie verzí v cloudu nebo oddělená offline záloha."
      ]
    },
    {
      nadpis: "Závěr – soulad práva, techniky a praxe",
      minuty: 1,
      body: [
        "Celostní pohled na software: úspěšná práce s aplikacemi nestojí jen na ovládání funkcí, ale vyžaduje správnou volbu druhu softwaru, pochopení jeho licenčních podmínek a respektování autorského práva.",
        "Schopnost řešit potíže: kombinace klávesy `F1`, hledání `Alt+Q`, oficiální dokumentace a srozumitelně formulovaného požadavku pro `helpdesk` šetří hodiny bezradného tápání.",
        "Kultura ochrany dat: dodržování zásad `GDPR`, odstraňování skrytých metadat před odesláním, šifrování citlivých dokumentů a zálohování `3-2-1-1-0` tvoří základní hygienu každého IT pracovníka.",
        "Kritické zhodnocení zdrojů: vyhýbat se nelegálnímu softwaru (`crack`/`warez`) nejen kvůli zákonným postihům, ale i kvůli obrovskému bezpečnostnímu riziku infikovaných instalátorů.",
        "Přehled k maturitní zkoušce: student dokáže porovnat hlavní licenční modely (`EULA`, `GPL`, `MIT`, `CC`, `freeware`/`shareware`), vysvětlit výjimky `§ 66` vs. `§ 30 AZ` a předvést ochranu dokumentu heslem a kontrolou metadat."
      ],
      priklady: [
        "Licenční audit malé grafické firmy: pro komerční studio vybereme placené předplatné nebo svobodnou alternativu (`Inkscape` pod `GPL`, `GIMP` pod `GPLv3`) a rozhodně odmítneme „studentskou“ či „freeware pro nekomerční účely“ verzi bez dokoupení komerční licence.",
        "Kontrolní seznam před odevzdáním dokumentu: zkontrolovat práva k použitým fotografiím (`CC BY` s uvedením autora), spustit `Kontrolu dokumentu` na odstranění osobních metadat a finální soubor uložit jako zabezpečené `PDF` se zálohou podle `3-2-1`."
      ]
    }
  ],
  doplnujici: [
    "Jaký je rozdíl mezi licencemi `Freeware`, `Shareware`, `Adware` a `Open Source`? Proč nelze říct, že každý bezplatný program je Open Source?",
    "Porovnejte copyleftovou licenci `GNU GPL` s permisivními licencemi `MIT`/`BSD` z hlediska dalšího šíření a tvorby komerčního softwaru.",
    "Vysvětlete rozdíl mezi `§ 30` (volné užití pro osobní potřebu) a `§ 66` `autorského zákona č. 121/2000 Sb.` – proč je nelegální stáhnout si software s crackem i pouze pro domácí použití?",
    "Co znamenají jednotlivé prvky licencí `Creative Commons` (`BY`, `NC`, `ND`, `SA`) a jak správně použít fotografii s licencí `CC BY-NC-SA`?",
    "Jak postupujete při hledání řešení neznámé chyby v aplikaci od vestavěné nápovědy až po firemní `helpdesk` (včetně rozlišení úrovní `L1–L3` a parametrů dobrého hlášení)?",
    "Jaké konkrétní kroky vyžaduje `GDPR` při nakládání s osobními údaji v kancelářských dokumentech (minimalizace dat, skrytá metadata, šifrování a zálohování `3-2-1-1-0`)?"
  ]
});

/* ============================ 2. MS Word – nastavení, typografie, písmo, odstavce, sloupce, styly, rozvržení, záhlaví/zápatí ============================ */
window.AS_QUESTIONS.push({
  id: 2,
  skupina: "Word & DTP",
  nazev: "MS Word – nastavení, typografická pravidla, formát písma, odstavce, sloupce, styl odstavce, rozvržení stránky, záhlaví a zápatí",
  bloky: [
    {
      nadpis: "Úvod – pracovní prostředí MS Word a jeho nastavení",
      minuty: 1,
      body: [
        "Prvky pracovního okna: pás karet (`Ribbon` – karty `Domů`, `Vložení`, `Návrh`, `Rozložení`, `Reference`, `Korespondence`, `Revize`, `Zobrazení`), přizpůsobitelný panel `Rychlý přístup` (`QAT`), vodorovné a svislé `Pravítko`, posuvníky a stavový řádek s přepínačem režimů zobrazení a lupou.",
        "Režimy zobrazení (`Zobrazení`): `Rozvržení při tisku` (standardní WYSIWYG pohled zobrazující stránky, okraje, záhlaví a obrázky přesně pro tisk), `Režim čtení`, `Rozvržení webu`, `Osnova` (práce se strukturou kapitol) a `Koncept` (rychlá editace prostého toku textu).",
        "Netisknutelné znaky (`¶`): tlačítko `Zobrazit vše` (`Domů`, `Ctrl+Shift+8` / `Ctrl+*`) odhalí mezery `·`, pevné mezery `°`, tabulátory `→`, konce odstavců `¶` a měkké zlomy řádku `↵` – zapnutí `¶` je nezbytné při jakémkoli profesionálním formátování.",
        "Globální nastavení programu (`Soubor → Možnosti`): karta `Obecné` (uživatelské jméno a iniciály pro komentáře a revize, motiv Office), `Ukládání` (interval automatického obnovení např. po `5 minutách`, výchozí formát `.docx`, výchozí složka dokumentů) a `Upřesnit` (jednotky měření v `cm`, zobrazení ohraničení textu, chování vkládání ze schránky).",
        "Automatické opravy: v `Možnosti → Kontrola pravopisu → Možnosti automatických oprav` Word automaticky mění rovné uvozovky na české typografické `„“` a dva spojovníky na pomlčku, opravuje překlepy a první velké písmeno věty; na kartě `Automatický formát při psaní` lze řídit převod odstavců s `*` nebo `1.` na seznamy."
      ],
      priklady: [
        "Odhalení nepořádku zapnutím `¶`: po zapnutí `Zobrazit vše` (`¶`) v cizím dokumentu okamžitě uvidíte, zda autor odsadil odstavec poctivě v nastavení odstavce, nebo naklikal šest mezer či dva tabulátory a prázdné odstavce `¶` místo mezer za odstavcem.",
        "Záchrana po pádu programu: díky nastavenému `Automatickému obnovení` každých `5 minut` v `Soubor → Možnosti → Ukládání` (a funkci `AutoSave` na `OneDrive`) obnoví Word při nečekaném pádu téměř veškerou rozdělanou práci."
      ]
    },
    {
      nadpis: "Typografická pravidla podle české normy ČSN 01 6910",
      minuty: 2,
      body: [
        "Interpunkce a závorky: tečka, čárka, středník, dvojtečka, otazník a vykřičník se píší bezprostředně za slovem bez mezery a za nimi následuje jedna mezera; závorky a uvozovky přiléhají k textu uvnitř bez mezer (`(poznámka)`, `„citát“`).",
        "Pevná mezera (`Ctrl+Shift+Mezerník`): brání nevhodnému zalomení řádku mezi neslabičnými předložkami (`k`, `s`, `v`, `z`) či jednopísmennými předložkami (`o`, `u`) a následujícím slovem (v knižní sazbě i spojek `i`, `a`), dále mezi číslem a jednotkou (`25 kg`, `50 %`, `100 Kč`), v datech (`9. 12. 2026`), u titulů (`Ing. Novák`) a před číselným odkazem (`str. 14`, `obr. 3`).",
        "Spojovník vs. pomlčka: krátký `spojovník` `-` se píše bez mezer u složených slov a dělení slov na konci řádku (`česko-anglický`, `Wi-Fi`); delší `pomlčka` `–` (`en dash`, `Ctrl+-` na numerické klávesnici nebo `Alt+0150`) se píše s mezerami ve větě jako oddělená vsuvka a bez mezer u rozsahů či tras (`str. 10–15`, `2020–2026`, `Praha–Brno`).",
        "České uvozovky a apostrof: české uvozovky mají dole tvar devítek a nahoře šestek (`„hlavní“`, vnořené jednoduché `‚vnitřní‘`), nikdy ne rovné programátorské `\"...\"`; pravý český apostrof je ohnutý (`’`, např. `o’clock`), zatímco znak `″` patří pouze palcům a úhlovým vteřinám.",
        "Zápis čísel, procent a stupňů: řády tisíců oddělujeme pevnou mezerou (`1 250 000`), desetinná místa čárkou (`3,14`); výraz `50 %` (s mezerou) znamená padesát procent, kdežto `50%` (bez mezery) je přídavné jméno padesátiprocentní; podobně `20 °C` (s mezerou) vs. úhel `45°` (bez mezery); pro násobení či rozměry používáme znak `×` (`210 × 297 mm`), nikoli písmeno `x`.",
        "Hygiena sazby bez ručních berliček: nikdy nevkládat dvě mezery za sebou, nikdy neodsazovat první řádek tabulátorem či mezerami a nikdy nevytvářet svislé rozestupy prázdnými odstavci (`Enter` dvakrát); rozlišovat nový odstavec (`Enter`) od měkkého zalomení řádku (`Shift+Enter`).",
        "Optická vyváženost a čitelnost: používat maximálně `2–3` harmonické řezy písma v jednom dokumentu, udržovat přiměřenou šířku řádku (cca `50–75` znaků) a hlídat osamocené řádky na přelomu stránek."
      ],
      priklady: [
        "Typografická oprava jediné věty: chybný zápis `Dne 9.12.2026 se v Praze-Brně zúčastnilo 1500 lidí na 100 % konferenci ( více viz \"Program\" str.10-12 ) .` zní správně `Dne 9.°12.°2026 se na trase Praha–Brno zúčastnilo 1°500 lidí na 100% konferenci (více viz „Program“, str.°10–12).`",
        "Rozdíl mezery u procent a stupňů: věta „Baterie má `85 %` kapacity při teplotě `22 °C`“ vyžaduje pevnou mezeru, kdežto „Získal `100%` podporu v `90°` zatáčce“ se píše dohromady bez mezery.",
        "Nezlomitelný spojovník u zkratek: aby se kód `IČO-4521` nebo slovo `TCP/IP` neroztrhlo na konci řádku za spojovníkem, vložíme místo běžného spojovníku nezlomitelný spojovník zkratkou `Ctrl+Shift+-`."
      ]
    },
    {
      nadpis: "Formát písma (znakového formátování)",
      minuty: 2.5,
      body: [
        "Klasifikace písem: patková písma (`Serif` – `Times New Roman`, `Georgia`, `Cambria`) mají drobné patky vedoucí oko po řádku v dlouhém tištěném textu; bezpatková (`Sans-serif` – `Aptos`, `Calibri`, `Arial`, `Segoe UI`) jsou čistá pro nadpisy, tabulky a monitor; neproporcionální (`Monospace` – `Consolas`, `Courier New`) mají všechny znaky stejně široké pro kód a zarovnané výpisy.",
        "Velikost a základní řezy písma: velikost se měří v typografických bodech (`1 pt ≈ 0,353 mm`, základní hladký text `10–12 pt`); řezy zapínají zkratky `Ctrl+B` (`Tučné`), `Ctrl+I` (`Kurzíva`), `Ctrl+U` (`Podtržené` – v moderní sazbě omezujeme, aby se nepletlo s odkazy) a volba `Přeškrtnuté`; změnu velikosti písmen cyklicky přepíná `Shift+F3`.",
        "Indexy a kapitálky: `Horní index` (`Ctrl+Shift+=`, např. `m²`, `10⁶`) a `Dolní index` (`Ctrl+=`, např. `H₂O`, `xᵢ`) mění velikost i svislou polohu znaku; `Kapitálky` (`Small Caps`) zobrazují malá písmena jako zmenšená velká písmena stejného řezu a působí v nadpisech či zkratkách výrazně elegantněji než prostá `Všechna velká`.",
        "Pokročilé možnosti v dialogu `Písmo` (`Ctrl+D`): karta `Upřesnit` umožňuje upravit `Měřítko` šířky znaků, `Mezery` mezi znaky (`Rozšířené` či `Zúžené` pro `prostrkání`), automatické vyrovnání párů znaků (`Kerning pro písma od...`), `Umístění` (zvýšené/snížené) a funkce `OpenType` (ligatury, stylové číslice).",
        "Barva písma, zvýraznění a stínování: `Barva písma` mění samotné tahy znaků (včetně přechodů či obrysů), `Barva zvýraznění textu` napodobuje barevný popisovač a `Stínování` obarvuje pozadí znaků či odstavce bez omezené palety zvýrazňovače.",
        "Kopírování a mazání formátu: nástroj `Kopírovat formát` (`Ctrl+Shift+C` pro načtení a `Ctrl+Shift+V` pro použití, nebo dvojklik na ikonu štětce pro opakovanou aplikaci) přenese vzhled na další místa; `Vymazat veškeré formátování` (`Ctrl+Mezerník`) odstraní veškeré ruční znakové úpravy."
      ],
      priklady: [
        "Správné zapsání chemického vzorce a jednotky: zápis `H₂SO₄` a plochy `120 m²` provedeme zkratkami `Ctrl+=` a `Ctrl+Shift+=` (nikoli ručním zmenšením velikosti písma na 7 pt, které rozhází řádkování).",
        "Záchrana křiklavého textu z internetu: po vložení kopie článku z webu s cizím fontem a podbarvením označíme text a použijeme `Ctrl+Mezerník` (vymaže znakové formátování), nebo vkládáme rovnou jako `Ponechat pouze text`.",
        "Rychlá oprava omylem zapnutého Caps Locku: slovo `úVODNÍ kAPITOLA` opravíme označením a dvojím stiskem `Shift+F3` (přepne mezi `VELKÁ`, `malá` a `První Velké`)."
      ]
    },
    {
      nadpis: "Formát odstavce a řízení toku textu",
      minuty: 2,
      body: [
        "Podstata odstavce ve Wordu: odstavec je logický celek textu ukončený skrytou značkou `¶` (`Enter`), v níž jsou uloženy všechny jeho parametry; stisk `Shift+Enter` vloží jen měkké zalomení řádku `↵` uvnitř téhož odstavce.",
        "Čtyři typy zarovnání: `Zarovnat vlevo` (`Ctrl+L` – přirozený pravý praporek s rovnoměrnými mezerami), `Na střed` (`Ctrl+E` – nadpisy a pozvánky), `Zarovnat vpravo` (`Ctrl+R` – data a podpisy) a `Do bloku` (`Ctrl+J` – zarovnání k oběma okrajům, které vyžaduje dělení slov a pevné mezery, jinak tvoří mezislovní mezery nevzhledné světlé `řeky`).",
        "Odsazení odstavce: v dialogu `Odstavec` nebo jezdci na pravítku nastavujeme odsazení `Zleva`, `Zprava` a speciální odsazení – `První řádek` (odsazuje jen první řádek o `0,5–1,25 cm` v souvislém textu) a `Předsazení` (`Ctrl+T` – první řádek zůstane vlevo a ostatní jsou odsazeny doprava, ideální pro seznamy literatury).",
        "Mezery a řádkování: namísto prázdných odstavců nastavujeme `Mezeru před` a `Mezeru za` v bodech (`pt`, např. `6–8 pt` za odstavcem); `Řádkování` určuje výšku řádku (`Jednoduché`, `1,15`, `1,5` pro závěrečné práce, `Dvojité`, `Přesně` v `pt` nebo `Násobky`).",
        "Tok textu a ochrana sirotků a vdov: na kartě `Tok textu a stránky` volba `Kontrola osamocených řádků` brání osamělému řádku (`vdova`/`sirotek`) na přelomu stran; `Svázat s následujícím` přilepí nadpis k textu pod ním; `Svázat řádky` udrží odstavec v celku a `Vložit konec stránky před` začne kapitolu na nové straně.",
        "Odrážky, číslování a čištění formátu: tvorba odrážkových a číselných seznamů s přesným nastavením odsazení textu od symbolu (`Upravit odsazení seznamu`), ohraničení a stínování odstavce a rychlé vymazání veškerého ručního formátování odstavce zkratkou `Ctrl+Q`."
      ],
      priklady: [
        "Oprava nadpisu visícího na konci strany: pokud se nadpis kapitoly ocitne jako úplně poslední řádek dole na stránce a jeho odstavec začíná až na další straně, nevkládáme před něj `Enter`, ale ve stylu nadpisu zapneme volbu `Svázat s následujícím`.",
        "Odsazení celého bloku citace: dlouhou přímou citaci odlišíme v dialogu `Odstavec` nastavením `Odsazení zleva: 1,5 cm` a `Zprava: 1,5 cm` spolu s menší velikostí písma, a nikoli ručním vkládáním `Shift+Enter` na konci každého řádku.",
        "Předsazení v seznamu literatury: bibliografické záznamy podle ČSN ISO 690 naformátujeme zkratkou `Ctrl+T` (`Předsazení 1,25 cm`), aby jméno autora v prvním řádku čnělo vlevo a usnadnilo abecední orientaci."
      ]
    },
    {
      nadpis: "Vícesloupcová sazba textu",
      minuty: 2,
      body: [
        "Aktivace sloupcové sazby (`Rozložení → Sloupce`): umožňuje rozdělit textovou plochu na `Jeden`, `Dva`, `Tři` či nesymetrické sloupce (`Vlevo` užší a vpravo širší, nebo `Vpravo` užší), přičemž souvislý text přirozeně přetéká ze spodku levého sloupce na vrchol pravého.",
        "Detailní konfigurace (`Další sloupce...`): dialog dovoluje nastavit přesný počet sloupců, odškrtnout `Stejná šířka sloupců` pro zadání vlastní šířky a mezery každého sloupce, případně zapnout volbu `Čára mezi sloupci` pro svislou oddělovací linku.",
        "Aplikace na vybraný text a automatické oddíly: označíme-li před nastavením sloupců jen část dokumentu a zvolíme `Použít na: Vybraný text`, Word sám před výběr a za výběr vloží `Nepřetržitý konec oddílu`, takže nadpisy či úvod před sloupci zůstanou v plné šířce stránky.",
        "Nucené zalomení sloupce a vyvážení výšky: přesun kurzoru do dalšího sloupce ještě před zaplněním stránky provede příkaz `Rozložení → Konce → Sloupec` (`Ctrl+Shift+Enter`); pro rovnoměrné zarovnání spodního okraje vícesloupcového článku na poslední stránce vložíme ihned za konec textu `Nepřetržitý konec oddílu`.",
        "Sloupce vs. tabulka v praxi: novinové sloupce jsou určeny pro souvislý text čtený shora dolů v jednom proudu, zatímco pro dvousloupcový životopis, srovnání parametrů nebo překlad větu vedle věty používáme bezokrajovou tabulku."
      ],
      priklady: [
        "Školní časopis se širokým titulkem: napíšeme název článku a pod něj odstavce textu, označíme POUZE odstavce textu a nastavíme `Rozložení → Sloupce → Dva` – nadpis zůstane vycentrovaný přes celou stránku a text pod ním se rozdělí do dvou sloupců se svislou čarou.",
        "Vyvážení krátkého dvousloupcového článku: končí-li dvoustránkový článek jen v levém sloupci a pravý je prázdný, postavíme kurzor na úplný konec textu a vložíme `Rozložení → Konce → Nepřetržitý` – Word ihned rozdělí text rovnoměrně do obou sloupců."
      ]
    },
    {
      nadpis: "Styly odstavce a znakové styly",
      minuty: 2,
      body: [
        "Smysl a přínos stylů: styl je pojmenovaný předpis formátování (např. `Normální`, `Nadpis 1`, `Nadpis 2`, `Citace`), který zaručuje jednotný vzhled napříč desítkami stran, umožňuje hromadnou změnu jediným kliknutím, napájí postranní `Navigační podokno` (`Ctrl+F`) a je podmínkou pro automatický obsah i PDF záložky.",
        "Pět typů stylů (`Alt+Ctrl+Shift+S`): v podokně `Styly` rozlišujeme `odstavcový` (`¶` – celý odstavec), `znakový` (`a` – jen vybraná slova), `propojený` (`¶a` – podle výběru), `tabulkový` a `seznamový`.",
        "Úprava existujícího a tvorba nového stylu: pravý klik na styl v galerii → `Změnit...` (nebo upravit odstavec v textu a zvolit `Aktualizovat styl podle výběru`); při tvorbě `Nového stylu` nastavujeme název, rodičovský styl `Založeno na` (dědičnost změn!) a `Styl následujícího odstavce` (po `Nadpis 1` stisk `Enter` automaticky přepne na `Normální`).",
        "Hierarchie nadpisů a víceúrovňové číslování: styly `Nadpis 1` až `Nadpis 9` nesou vlastnost `Úroveň osnovy`; pro automatické číslování kapitol `1.`, `1.1`, `1.1.1` musíme přes `Víceúrovňový seznam → Definovat nový víceúrovňový seznam → Více >>` každou úroveň `Propojit se stylem` (`Úroveň 1 → Nadpis 1`, `Úroveň 2 → Nadpis 2`).",
        "Motivy a sady stylů (`Návrh`): změna `Motivu` či `Sady stylů` na kartě `Návrh` dokáže v sekundě barevně i typograficky přeladit celý dokument používající systémové styly a barvy motivu.",
        "Zákaz přímého formátování v kostře textu: pokud uživatel ručně přebarví nebo změní velikost odstavce s aplikovaným stylem, ruční formát přebije styl – čistotu dokumentu obnovíme kontrolou v podokně `Inspektor stylů` a zkratkami `Ctrl+Q` / `Ctrl+Mezerník`."
      ],
      priklady: [
        "Hromadná změna barvy a písma všech 18 nadpisů: namísto postupného označování všech hlavních nadpisů klikneme pravým tlačítkem na styl `Nadpis 1 → Změnit...`, změníme písmo na `Aptos Display` a zapneme `Vložit konec stránky před` – všechny hlavní kapitoly v dokumentu se okamžitě sjednotí.",
        "Dědičnost od stylu Normální: mají-li všechny textové styly vlastnost `Založeno na: Normální`, stačí změnit písmo z `Calibri 11 pt` na `Georgia 11 pt` u samotného stylu `Normální` a automaticky se změní i běžné odstavce, citace i seznamy."
      ]
    },
    {
      nadpis: "Rozvržení stránky, oddíly, záhlaví a zápatí",
      minuty: 2.5,
      body: [
        "Vzhled stránky (`Rozložení → Vzhled stránky`): nastavení formátu papíru (`A4 = 210 × 297 mm`, `A5`, `Letter`), `Orientace` (`Na výšku` / `Na šířku`) a `Okrajů` (horní, dolní, levý, pravý, přídavek `Hřbet` pro kroužkovou či knižní vazbu a volba `Více stránek: Zrcadlové okraje` měnící levý/pravý okraj na vnitřní/vnější pro oboustranný tisk).",
        "Konec stránky vs. konec oddílu: v `Rozložení → Konce` `Konec stránky` (`Ctrl+Enter`) jen posune text na další stranu se stejným vzhledem, zatímco `Konec oddílu` (`Další stránka`, `Nepřetržitý`, `Sudá`/`Lichá`) vytváří nezávislé oddíly s vlastní orientací, okraji, sloupci i záhlavím.",
        "Záhlaví a zápatí (`Vložení`): otevírá se z karty `Vložení` nebo dvojklikem u okraje strany; opakuje název práce, kapitolu (pole `StyleRef`), datum či číslo strany na každém listu oddílu s nastavitelnou vzdáleností od okraje (`1,25 cm`).",
        "Speciální volby záhlaví a zápatí: zaškrtnutí `Jiné na první stránce` umožní mít titulní list oddílu zcela prázdný bez záhlaví a čísla stránky; volba `Jiné na lichých a sudých stránkách` dovolí nastavit zrcadlovou sazbu s názvem díla vlevo a číslem stránky vždy na vnějším okraji listu.",
        "Klíčové přepínání tlačítka `Propojit s předchozím`: každý nově založený oddíl má ve výchozím stavu aktivní vazbu na záhlaví a zápatí předchozího oddílu – pokud chceme v 2. oddílu jiné záhlaví či zrušit číslování na úvodních stranách, musíme tlačítko `Propojit s předchozím` VYPNOUT zvlášť v záhlaví i v zápatí!",
        "Pozadí stránky a vodoznak (`Návrh`): nástroj `Vodoznak` vkládá poloprůhledný text (`NÁVRH`, `DŮVĚRNÉ`) nebo logo přímo do záhlaví (proto se zobrazí za textem na všech stranách oddílu), dále lze nastavit `Barvu stránky` a `Ohraničení stránky`.",
        "Dělení slov a kontrola tisku: zapnutí `Rozložení → Dělení slov` v češtině výrazně vyrovná mezery u sazby `Do bloku` a v úzkých sloupcích; finální podobu zkontrolujeme v náhledu `Ctrl+P`."
      ],
      priklady: [
        "Jediná stránka na šířku v práci na výšku: před širokou tabulku vložíme `Konec oddílu (Další stránka)` a za tabulku druhý `Konec oddílu (Další stránka)`; u prostředního oddílu přepneme `Orientace → Na šířku` a vypneme `Propojit s předchozím` pro úpravu pozice zápatí.",
        "Dynamické záhlaví s názvem aktuální kapitoly: vložíme-li do záhlaví `Rychlé části → Pole → StyleRef → Nadpis 1`, Word na každé stránce automaticky vypíše název kapitoly, do níž daná stránka patří, aniž bychom museli pro každou kapitolu zakládat nový oddíl.",
        "Skrytí záhlaví v úvodu dokumentu: po rozdělení na oddíl 1 (titulní strana + obsah) a oddíl 2 (text od kapitoly 1) přejdeme do zápatí oddílu 2, VYPNEME `Propojit s předchozím` a teprve poté smažeme číslo stránky v oddílu 1 – jinak bychom jej omylem smazali v celém dokumentu."
      ]
    },
    {
      nadpis: "Závěr – čistá sazba a maturitní minimum",
      minuty: 1,
      body: [
        "Správný pracovní postup: nejprve nastavit vzhled stránky a čistý text, pracovat vždy se zapnutými značkami `¶`, veškeré nadpisy a odstavce formátovat výhradně přes `Styly` a teprve na závěr doladit zlomy a typografii.",
        "Typografická kultura podle ČSN 01 6910: pamatovat na pevné mezery za jednopísmennými předložkami a u jednotek, rozlišovat spojovník a pomlčku, používat české uvozovky `„“` a nenahrazovat mezery odstavců prázdnými řádky.",
        "Pochopení oddílů a stylů: znalost `Konců oddílů` s odpojením `Propojit s předchozím` a propojení `Víceúrovňového seznamu` se styly `Nadpis 1–3` odlišuje pokročilého uživatele od začátečníka.",
        "Vizuální kontrola dokumentu: prohlédnout náhled tisku více stran vedle sebe (`Ctrl+P` nebo zmenšení lupy), ověřit absenci sirotků/vdov i osamocených nadpisů na spodku stránky.",
        "Praktická zkouška v kostce: umět vytvořit nový styl s dědičností, nastavit zrcadlové okraje, zalomit dvousloupcový text s vyrovnáním a vložit jinou orientaci stránky uvnitř dokumentu."
      ],
      priklady: [
        "Rychlá diagnóza rozbitého cizího souboru: zapnout `¶`, vybrat celý text (`Ctrl+A`), odstranit ruční formát odstavců mimo styly (`Ctrl+Q`), přiřadit styly `Normální` a `Nadpis 1–2` a opravit dvojité mezery a prázdné odstavce.",
        "Nastavení firemního dopisního papíru: v záhlaví `Jiné na první stránce` uvést logo a kontakty společnosti, na 2. a dalších stranách jen stručné zápatí s číslem stránky a větším spodním okrajem."
      ]
    }
  ],
  doplnujici: [
    "Vyjmenujte alespoň pět typografických pravidel normy `ČSN 01 6910` (pevná mezera, rozdíl spojovník vs. pomlčka, české uvozovky, zápis procent a stupňů) a uveďte klávesové zkratky pro jejich vložení.",
    "Proč je v delším dokumentu chybou formátovat nadpisy a text ručně místo použití stylů odstavce, a jak funguje dědičnost stylů (`Založeno na`)?",
    "Jaký je technický rozdíl mezi `Koncem stránky` (`Ctrl+Enter`), `Ručním zalomením řádku` (`Shift+Enter`) a `Koncem oddílu` (`Další stránka` / `Nepřetržitý`)?",
    "Popište přesný postup, jak uprostřed dokumentu orientovaného `Na výšku` vytvořit jednu stránku `Na šířku` a jak nastavit rozdílné zápatí od třetí stránky bez smazání zápatí v dalším textu (`Propojit s předchozím`).",
    "Co znamenají typografické pojmy `sirotek` a `vdova` a jakými volbami v kartě `Tok textu a stránky` zabráníte osamoceným řádkům i odtrženému nadpisu na konci stránky?",
    "Jakým způsobem v MS Wordu nastavíte vícesloupcovou sazbu jen pro určitou pasáž pod širokým nadpisem a jak vyrovnáte výšku obou sloupců na konci článku?"
  ]
});

/* ============================ 3. MS Word – šablony, export/import dat, tabulátory, tabulky ============================ */
window.AS_QUESTIONS.push({
  id: 3,
  skupina: "Word & DTP",
  nazev: "MS Word – tvorba a využití šablon, export a import dat, tabulátory, tvorba a editace tabulky",
  bloky: [
    {
      nadpis: "Úvod – standardizace dokumentů a strukturování údajů",
      minuty: 1,
      body: [
        "Smysl šablon a datové výměny: v praxi se jen málokdy tvoří každý dopis, smlouva či ceník od nuly – jednotný firemní design zajišťují `šablony`, přenositelnost mezi systémy řeší `export a import dat` a přesné srovnání položek zajišťují `tabulátory` a `tabulky`.",
        "Rozdíl mezi dokumentem a šablonou: běžný dokument (`.docx`) uchovává konkrétní hotový text, kdežto šablona (`.dotx`/`.dotm`) slouží jako chráněná předloha stylů, rozvržení, maker a předvyplněných prvků, z níž každé spuštění založí novou čistou kopii.",
        "Přenositelnost dat mezi aplikacemi: správná volba výstupního formátu (`.docx`, `.pdf`, `.rtf`, `.odt`, `.txt`) rozhoduje o tom, zda si příjemce dokument jen bezpečně prohlédne a vytiskne, nebo jej dál upraví.",
        "Kdy použít tabulátor a kdy tabulku: `tabulátor` je vhodný pro jednoduché jednořádkové údaje (formulářová linka, datum a podpis, cena s tečkami), kdežto `tabulka` zvládne víceřádkový obsah v buňkách, ohraničení, třídění, vzorce i opakovanou hlavičku na dalších stranách.",
        "Osnova výkladu: formáty a tvorba šablon včetně `Normal.dotm`, možnosti exportu a importu dat, všechny druhy tabulátorových zarážek s vodícími znaky a kompletní tvorba, editace i výpočty v tabulkách."
      ],
      priklady: [
        "Práce na recepci či úřadě: místo otevírání staré faktury a přepisování údajů (s rizikem zapomenutí starého čísla účtu) otevře pracovník šablonu `Faktura.dotx`, vyplní novou kopii a původní vzor zůstane nedotčen.",
        "Špatná volba nástroje při sázení ceníku: pokus zarovnat ceník se třířádkovými popisy produktů pomocí tabulátorů se při každé úpravě rozsype, kdežto v tabulce drží řádky i desetinné ceny pevně pod sebou."
      ]
    },
    {
      nadpis: "Tvorba a využití šablon (.dotx, .dotm, Normal.dotm)",
      minuty: 2.5,
      body: [
        "Formáty šablon MS Word: `.dotx` (výchozí XML šablona bez maker od Office 2007), `.dotm` (šablona podporující uložená makra `VBA`) a starší binární `.dot` (Word 97–2003); základní globální šablonou každého nového prázdného dokumentu (`Ctrl+N`) je `Normal.dotm`.",
        "Klíčový rozdíl Nový vs. Otevřít: dvojklik na soubor `.dotx` v Průzkumníku spustí výchozí akci `Nový` – vytvoří nový nepojmenovaný `Dokument1.docx` podle vzoru šablony a samotnou šablonu chrání před přepsáním; pro úpravu šablony je nutné kliknout pravým tlačítkem → `Otevřít` nebo použít `Soubor → Otevřít` uvnitř Wordu.",
        "Tvorba vlastní šablony krok za krokem: připravíme nový dokument se styly, okraji, logem v záhlaví, zástupnými poli či ovládacími prvky obsahu a uložíme jej přes `F12` (`Uložit jako → Šablona Wordu (*.dotx)`) do složky `Vlastní šablony sady Office` (pak se objeví v `Soubor → Nový → Osobní`).",
        "Sdílené a online šablony: v nabídce `Soubor → Nový` lze stahovat předdefinované šablony Microsoftu (životopisy, pozvánky, brožury), ve firmách pak IT nastaví společnou síťovou či `SharePoint` cestu `Šablony pracovních skupin` (`Možnosti → Upřesnit → Umístění souborů`).",
        "Připojení šablony a Organizátor stylů: na kartě `Vývojář → Šablona dokumentu` lze existujícímu dokumentu zpětně připojit jinou šablonu se zaškrtnutím `Automaticky aktualizovat styly dokumentu`, a pomocí tlačítka `Organizátor` přenášet jednotlivé styly mezi dokumenty a `Normal.dotm`.",
        "Údržba a reset globální šablony Normal.dotm: pokud se do každého nového dokumentu vkrade nechtěný text, font nebo poškozené nastavení, stačí při zavřeném Wordu přejmenovat soubor `Normal.dotm` ve složce `%AppData%\\Microsoft\\Templates\\` na `Normal.old` a Word při příštím spuštění vygeneruje čistou výchozí šablonu."
      ],
      priklady: [
        "Firemní dopisní hlavička: grafik vytvoří šablonu `Dopis.dotx` se zapnutým `Jiné na první stránce`, logem v záhlaví, firemními styly a kontaktní patičkou; každý zaměstnanec z ní jedním kliknutím zakládá čisté dopisy bez možnosti rozbít hlavičku.",
        "Oprava nechtěného textu v prázdném dokumentu: pokud uživatel omylem uložil rozepsaný text přímo do `Normal.dotm`, objevuje se tento text v každém novém `Ctrl+N` dokumentu – náprava spočívá v otevření `Normal.dotm` (přes `Soubor → Otevřít`) a smazání textu nebo v přejmenování souboru."
      ]
    },
    {
      nadpis: "Export a import dat a přenositelnost formátů",
      minuty: 2.5,
      body: [
        "Architektura formátu OOXML (`.docx`): od Office 2007 není soubor jediný binární blok jako starý `.doc`, nýbrž `ZIP` archiv obsahující složky a XML soubory (`word/document.xml`, `styles.xml`, `media/`), což přináší menší velikost, vyšší odolnost proti poškození a kompatibilitu s dalšími kancelářskými balíky.",
        "Export do PDF a archivačního PDF/A: příkaz `Soubor → Exportovat → Vytvořit dokument PDF/XPS` vytvoří neměnný dokument se zachovaným vzhledem na každém počítači; v tlačítku `Možnosti...` lze zapnout tvorbu `záložek` z nadpisů, `zašifrovat dokument heslem` nebo zvolit normu `PDF/A` (povinně vkládá všechna písma pro dlouhodobou archivaci na úřadech).",
        "Další exportní formáty a kódování textu: `.rtf` (Rich Text Format pro přenos základního formátování napříč editory bez maker), `.odt` (otevřený standard OpenDocument pro `LibreOffice Writer`), `.html` (webová stránka) a čistý prostý text `.txt` (zahodí veškeré formátování a obrázky – při ukládání nutné vybrat kódování `UTF-8` pro bezchybné uložení české diakritiky).",
        "Import textu a spojování dokumentů: příkaz `Vložení → Objekt → Text ze souboru` vloží do místa kurzoru celý obsah jiného `.docx`, `.rtf` či `.txt` souboru bez zdlouhavého kopírování; Word umí také přímo otevřít a převést soubor `.pdf` na upravitelný text (`PDF Reflow`).",
        "Propojení a vkládání objektů z Excelu (OLE): tabulku nebo graf z Excelu lze vložit přes `Vložit jinak` buď jako statickou tabulku Wordu, jako vložený objekt Excelu (úpravy uvnitř `.docx` neovlivní původní `.xlsx`), nebo jako dynamicky `propojený objekt` (`Propojit a použít cílové styly`), jenž se při změně zdrojového sešitu aktualizuje.",
        "Režim kompatibility a převod starých souborů: při otevření starého `.doc` omezí Word moderní efekty a zobrazí v titulku `[Režim kompatibility]`; aktualizaci na plný formát novější verze provede `Soubor → Informace → Převést`."
      ],
      priklady: [
        "Bezpečné odevzdání bakalářské práce: odevzdáváme formát `PDF` (`PDF/A`) s vloženými písmy a vygenerovanými záložkami ze stylů nadpisů, aby se na školní tiskárně neposunul jediný řádek ani nerozházela diakritika.",
        "Problém s češtinou v CSV/TXT exportu: při exportu dat do prostého textu `.txt` zvolíme v dialogu převodu kódování `Unicode (UTF-8)` místo starého `MS-DOS` či `ANSI`, aby se české znaky `č, ř, ž, ů` nezměnily v otazníky.",
        "Sloučení tří kapitol z týmové práce: do hlavního dokumentu vložíme postupně kapitoly kolegů pomocí `Vložení → Objekt → Text ze souboru`, přičemž všechny převezmou styly cílového dokumentu."
      ]
    },
    {
      nadpis: "Tabulátory a jejich pokročilé použití",
      minuty: 2,
      body: [
        "Princip fungování tabulátorů: stisk klávesy `Tab` zapíše znak `→`, který přesune následující text k nejbližší pravé `zarážce tabulátoru` (`tab stop`); výchozí zarážky jsou rozmístěny po `1,25 cm`, ale jakmile na řádku definujeme vlastní zarážku, všechny výchozí zarážky před ní zanikají.",
        "Pět typů tabulátorových zarážek: na levém konci vodorovného pravítka přepínáme ikonu zarážky – `Levý` (`∟`, text roste doprava), `Na střed` (`┴`, text se vycentruje pod zarážku), `Pravý` (`┘`, text se zarovnává zprava doleva, ideální pro data a čísla), `Desetinný` (`┴·`, zarovnává čísla přesně pod desetinnou čárku) a `Svislá čára` (`|`, nakreslí v dané pozici tenkou svislou čáru přes řádky i bez stisku `Tab`).",
        "Nastavení přes pravítko vs. dialog `Tabulátory`: rychlé přidání kliknutím na bílou plochu pravítka, přesun tažením a zrušení stažením zarážky myší dolů pod pravítko; pro milimetrovou přesnost otevíráme `Odstavec → Tabulátory...` (nebo dvojklik na již umístěnou zarážku).",
        "Vodící znaky (Leaders): v dialogu `Tabulátory...` lze ke každé zarážce zapnout výplň mezery před textem: `1 Žádný`, `2 Tečky (....)`, `3 Přerušovaná čára (----)` nebo `4 Plná linka (____)` – nezbytné pro jídelní lístky, formulářové řádky k vyplnění propiskou či ruční obsahy.",
        "Tabulátor uvnitř buňky tabulky: protože klávesa `Tab` v tabulce přesouvá kurzor do následující buňky, pro vložení skutečného tabulátoru uvnitř buňky (např. při použití desetinné zarážky v buňce) musíme stisknout zkratku `Ctrl+Tab`!",
        "Prevence častých chyb s tabulátory: nikdy nepoužívat více stisků `Tab` za sebou k dosažení pravého okraje (jakmile je jedno jméno delší, sloupec odskočí o `1,25 cm` dál) – pro každý sloupec má existovat přesně jedna zarážka a jeden znak `→`."
      ],
      priklady: [
        "Ceník s vodícími tečkami a desetinnou zarážkou: na pozici `15 cm` vložíme `Desetinný tabulátor` s `vodícím znakem 2 (tečky)`; pak stačí napsat `Káva espresso`, stisknout jednou `Tab` a napsat `69,50 Kč` – tečky se automaticky doplní a všechny ceny budou srovnané pod čárkou.",
        "Podpisová řádka na konci smlouvy: pro zarovnání dvou podpisů vedle sebe nastavíme zarážku `Na střed` na `3,5 cm` a druhou `Na střed` na `12,5 cm` s vodícím znakem `4 (____)`, čímž vytvoříme čisté rovnoměrně centrované linky."
      ]
    },
    {
      nadpis: "Tvorba tabulky a úprava její struktury",
      minuty: 2.5,
      body: [
        "Čtyři způsoby vložení tabulky: na kartě `Vložení → Tabulka` volíme rychlou mřížku (do `10 × 8`), dialog `Vložit tabulku` (libovolný rozměr a chování šířky `Pevná`, `Přizpůsobit obsahu`/`oknu`), `Nakreslit tabulku` (tužka a guma) nebo `Rychlé tabulky`.",
        "Převod textu na tabulku a zpět: označený text oddělený středníky `;`, tabulátory či čárkami převede příkaz `Vložení → Tabulka → Převést text na tabulku` okamžitě na mřížku buněk (ideální pro import `.csv` dat!); opačně funguje `Rozložení → Převést na text`.",
        "Pohyb, výběr a rychlé přidávání řádků: `Tab` posouvá vpřed (stisk `Tab` v úplně poslední pravé spodní buňce automaticky přidá nový řádek!), `Shift+Tab` zpět; najetím před levý okraj vybereme řádek, nad horní okraj sloupce (černá šipka) celý sloupec, a křížkem v levém horním rohu celou tabulku.",
        "Úpravy buněk na kontextové kartě `Rozložení`: `Vložit nad / pod / vlevo / vpravo`, `Sloučit buňky` (např. pro sdružený hlavní nadpis nad dvěma podsloupci), `Rozdělit buňky`, `Rozdělit tabulku` (`Ctrl+Shift+Enter` rozřízne tabulku na dvě samostatné) a `Odstranit` (pozor: klávesa `Delete` vymaže pouze text uvnitř buněk, kdežto celé řádky či sloupce maže `Backspace` nebo menu `Odstranit`).",
        "Řízení rozměrů a přechod přes více stran: vyrovnání nestejných velikostí provedou tlačítka `Rozložit výšku řádků / šířku sloupců rovnoměrně`; v okně `Vlastnosti tabulky → Řádek` zakážeme roztržení buňky napůl (`Nepovolit rozdělení řádku na více stránek`) a na dlouhých tabulkách zapneme `Opakovat řádky záhlaví` (první řádek či vybrané horní řádky se zopakují na začátku každé další strany).",
        "Umístění a obtékání tabulky: na kartě `Vlastnosti tabulky → Tabulka` nastavujeme zarovnání celé tabulky (`Doleva`, `Na střed`, `Doprava`), režim obtékání (`Žádné` vs. `Okolo`) a v tlačítku `Možnosti...` globální vnitřní okraje všech buněk či mezery mezi buňkami."
      ],
      priklady: [
        "Rychlý import CSV seznamu studentů: text zkopírovaný z `.csv` souboru tvaru `Novák;Jan;IT4` označíme, vybereme `Vložení → Tabulka → Převést text na tabulku`, jako oddělovač zvolíme `Jiný: ;` a Word okamžitě sestaví čistou třísloupcovou tabulku.",
        "Více stránkový inventární seznam: u tabulky se 150 položkami označíme její hlavičkový řádek a na kontextové kartě `Rozložení` zapneme `Opakovat řádky záhlaví`, aby čtenář na 2. a 3. stránce věděl, co jednotlivé sloupce znamenají."
      ]
    },
    {
      nadpis: "Formátování tabulky, řazení dat a vzorce",
      minuty: 2,
      body: [
        "Styly tabulky a jejich volby (`Návrh tabulky`): galerie stylů dovoluje jediným kliknutím nastavit barvy i linky, přičemž šest zaškrtávátek `Možnosti stylu tabulky` ovládá zvýraznění klíčových částí (`Řádek záhlaví`, `Souhrnný řádek`, `Pruhované řádky`, `První sloupec`, `Poslední sloupec`, `Pruhované sloupce`).",
        "Vlastní ohraničení, stínování a mřížka: detailní úpravu zajistí nástroj `Ohraničení a stínování` a `Kopírování ohraničení` (výběr tloušťky čáry např. `1,5 pt` pro vnější rámeček a `0,5 pt` pro vnitřní linky); při skrytí všech linek (u neviditelné rozvrhové tabulky) je nutné zapnout pomocné zobrazení `Rozložení → Zobrazit mřížku`.",
        "Zarovnání a orientace textu v buňce: na kartě `Rozložení → Zarovnání` je devět pozic kombinujících svislé i vodorovné zarovnání (čísla zarovnáváme doprava a svisle na střed, texty vlevo na střed), tlačítko `Směr textu` otáčí popisky v úzkých záhlavích svisle o `90°` a `Okraje buňky` upravují dýchající mezeru kolem obsahu.",
        "Řazení údajů v tabulce (`Rozložení → Seřadit`): umožňuje seřadit řádky tabulky abecedně (`Text`), číselně (`Číslo`) i chronologicky (`Datum`) vzestupně nebo sestupně až podle tří kritérií najednou – vždy je nutné správně označit přepínač `Řádek záhlaví`, aby se první řádek nezařadil mezi data.",
        "Výpočty a vzorce v tabulce: příkaz `Rozložení → Vzorec` vkládá funkce `=SUM(ABOVE)`, `=SUM(LEFT)`, `=AVERAGE(ABOVE)`, `=COUNT(ABOVE)` či `=PRODUCT(LEFT)` s formátem čísel; na rozdíl od Excelu se po změně čísla nepřepočítají samy, ale až po aktualizaci klávesou `F9`!",
        "Vložení živé excelovské tabulky: potřebuje-li dokument desítky vzorců, podmíněné formátování nebo automatický přepočet, použijeme `Vložení → Tabulka → Tabulka aplikace Excel`, která do dokumentu vloží funkční OLE sešit Excelu."
      ],
      priklady: [
        "Součet objednávky přímo ve Wordu: do poslední buňky pod sloupcem cen vložíme `Rozložení → Vzorec` s textem `=SUM(ABOVE)` a formátem `# ##0,00 Kč`; po změně některé ceny v tabulce výsledek označíme a stiskneme `F9` pro přepočet.",
        "Svislé popisky docházky v úzkých sloupcích: v docházkové tabulce s třiceti dny měsíce označíme hlavičková políčka s názvy měsíců nebo dnů a tlačítkem `Směr textu` je otočíme svisle, čímž se tabulka pohodlně vejde na šířku stránky `A4`."
      ]
    },
    {
      nadpis: "Praktická integrace šablon, tabulátorů a tabulek",
      minuty: 1.5,
      body: [
        "Návrh profesionálního formuláře: v šabloně `.dotx` spojíme bezokrajovou tabulku pro kontakty dodavatele a odběratele, datovou tabulku položek s opakováním záhlaví a vzorcem `=SUM(ABOVE)`, a tabulátorovou linku s vodícím znakem pro podpis.",
        "Neviditelná rozvrhová tabulka vs. tabulátory: tam, kde potřebujeme vedle sebe dva víceřádkové bloky (např. vlevo adresa firmy o pěti řádcích a vpravo QR kód či logo), je bezokrajová dvousloupcová tabulka nesrovnatelně stabilnější než tabulátory.",
        "Práce s širokými tabulkami z Excelu: po vložení rozsáhlé tabulky ze schránky může tabulka přetékat mimo pravý okraj papíru – okamžitou nápravou je kontextový příkaz `Rozložení → Přizpůsobit → Přizpůsobit oknu`, případně přesun tabulky do samostatného oddílu orientovaného `Na šířku`.",
        "Kontrola a aktualizace před exportem: před převodem dokumentu do PDF vždy vypneme zbytečnou pomocnou mřížku jen pro ujištění vzhledu, vybereme celý dokument (`Ctrl+A`) a stiskneme `F9` pro přepočet všech vzorců v tabulkách.",
        "Časté pasti při tisku tabulek: tabulka těsně vyplňující šířku stránky občas vygeneruje zdánlivě nevymazatelnou prázdnou stránku za sebou (protože za každou tabulkou musí existovat alespoň jeden odstavec `¶` – zmenšením jeho velikosti písma na `1 pt` prázdná strana zmizí)."
      ],
      priklady: [
        "Odstranění prázdné strany za tabulkou: zapneme `¶`, najdeme osamělý znak `¶` na prázdné další straně za tabulkou a zmenšíme mu velikost písma na `1 pt` (nebo zmenšíme spodní okraj tabulky o `2 mm`), čímž se odstavec vtáhne zpět na předchozí stranu.",
        "Tabulka v cizím jazyce při převodu: při vložení tabulky s anglickými čísly s tečkou místo desetinné čárky můžeme pomocí `Ctrl+H` nejprve převést tečky na čárky, aby funkce `=SUM(ABOVE)` i řazení čísel fungovaly správně."
      ]
    },
    {
      nadpis: "Závěr – shrnutí efektivity a přesného rozvržení",
      minuty: 1,
      body: [
        "Síla šablon `.dotx`: vytváření opakovaných dokumentů ze šablon eliminuje přepisování starých souborů, chrání firemní styl a drží `Normal.dotm` čistou pro běžnou práci.",
        "Volba správného formátu při výměně dat: `.docx` pro živou týmovou editaci, `.pdf` (`PDF/A`) pro neměnnou prezentaci a tisk, `.rtf`/`.odt` pro kompatibilitu a `.txt` (`UTF-8`) pro čistá textová data.",
        "Přesnost tabulátorů a tabulek: ovládnutí pěti typů zarážek s vodícími znaky a vlastností tabulek (`Opakovat řádky záhlaví`, `Nepovolit rozdělení řádku`, `Ctrl+Tab` v buňce, `Převést text na tabulku`) řeší drtivou většinu kancelářských zadání.",
        "Aktualizace výpočtů: vědět, že vzorce Wordu typu `=SUM(ABOVE)` vyžadují aktualizaci klávesou `F9`, zabraňuje trapným součtovým chybám na vytištěných fakturách.",
        "Připravenost k praktické části: maturant dokáže navrhnout šablonu s vlastními styly, naimportovat CSV tabulku, nastavit opakování záhlaví, vytvořit ceník s desetinným tabulátorem a vyexportovat výsledek do zabezpečeného PDF."
      ],
      priklady: [
        "Srovnání metod pro ceník a objednávku: pro jednoduchý dvouřádkový lístek stačí odstavec s pravým/desetinným tabulátorem a tečkami; jakmile přibude kód zboží, množství, jednotková cena a součet přes dvě strany, volíme formátovanou tabulku se vzorcem `=SUM(ABOVE)`.",
        "Migrace ze starého archivu: starý firemní vzor `smlouva.doc` otevřeme, převedeme přes `Soubor → Informace → Převést` na moderní OOXML, doladíme styly a uložíme jako novou šablonu `Smlouva.dotx`."
      ]
    }
  ],
  doplnujici: [
    "Jaký je rozdíl mezi soubory `.docx`, `.dotx` a `.dotm`? Co se stane při dvojkliku na šablonu `.dotx` v Průzkumníku a jak ji správně upravíte, případně jak obnovíte poškozenou `Normal.dotm`?",
    "Porovnejte formáty `PDF`, `PDF/A`, `RTF`, `ODT` a `TXT` – kdy který zvolíte a na co si musíte dát pozor při ukládání prostého textu s českou diakritikou?",
    "Vyjmenujte všech pět typů tabulátorových zarážek, popište práci s vodícími znaky a vysvětlete, jak vložíte tabulátor uvnitř buňky tabulky (`Ctrl+Tab`).",
    "Jakým postupem převedete data z textového `.csv` souboru oddělená středníky na tabulku MS Wordu a jak zajistíte, aby se záhlaví dlouhé tabulky opakovalo na každé stránce a řádek se nerozdělil napůl?",
    "Vysvětlete rozdíl mezi stiskem kláves `Delete` a `Backspace` v označeném řádku tabulky a jak fungují vzorce typu `=SUM(ABOVE)` oproti výpočtům v Excelu?",
    "Jak v MS Wordu vyřešíte situaci, kdy široká vložená tabulka z Excelu přetéká za pravý okraj stránky nebo za celostránkovou tabulkou vznikne nechtěná prázdná poslední strana?"
  ]
});

/* ============================ 4. MS Word – vkládání objektů, hypertextový odkaz, záložky, křížový odkaz ============================ */
window.AS_QUESTIONS.push({
  id: 4,
  skupina: "Word & DTP",
  nazev: "MS Word – vkládání objektů do textu (obrázky, grafy, textové pole, automatické tvary, symboly, …), hypertextový odkaz, záložky, křížový odkaz",
  bloky: [
    {
      nadpis: "Úvod – grafické objekty a propojená navigace",
      minuty: 1,
      body: [
        "Rozšíření textového dokumentu: moderní dokumenty kombinují souvislý text s obrázky, diagramy, datovými grafy, rovnicemi a interaktivními odkazy, které zvyšují srozumitelnost a umožňují rychlou orientaci.",
        "Dva základní modely umístění objektu: režim `V textu` (`In Line with Text` – objekt se chová jako jeden velký znak přímo v odstavci a drží pevné pořadí) vs. `Plovoucí objekt` (s nastaveným obtékáním textu, ukotvený zelenou/modrou značkou kotvy `⚓` k vybranému odstavci).",
        "Kontextové karty pásu karet: po kliknutí na jakýkoli objekt (obrázek, tvar, graf, textové pole) se na pravém konci pásu karet zobrazí specializovaná karta (`Formát obrázku`, `Formát obrazce`, `Návrh grafu`, `Návrh SmartArt`).",
        "Propojení dokumentu odkazy: `hypertextový odkaz` směruje na web, soubor či místo v dokumentu, `záložka` označuje konkrétní bod nebo blok textu a `křížový odkaz` automaticky aktualizuje odkazy na nadpisy, obrázky a stránky.",
        "Osnova výkladu: práce s obrázky a kompresí, vkládání grafů a schémat `SmartArt`, textová pole a automatické tvary, symboly a editor rovnic, a mechanismy hypertextových odkazů, záložek a křížových odkazů."
      ],
      priklady: [
        "Stabilní odborná práce vs. reklamní leták: v maturitní práci vkládáme snímky obrazovky zásadně `V textu` na samostatný vycentrovaný odstavec (nikam neodskočí při dopisování textu), kdežto v letáku použijeme plovoucí obtékání `Čtverec` nebo `Těsně`.",
        "Aktuální provázání textu: věta „jak dokládá Obrázek 3 na straně 12“ nemá být napsána ručně, ale pomocí `křížového odkazu`, aby se po přidání nových stran sama opravila."
      ]
    },
    {
      nadpis: "Vkládání obrázků, obtékání textu a komprese",
      minuty: 2.5,
      body: [
        "Způsoby vložení obrázku (`Vložení → Obrázky`): vložení souboru z disku (`Toto zařízení`), integrovaná galerie `Stock obrázky` a vektorové `Ikony` (`.svg`), vyhledání `Online obrázky` a nástroj `Snímek obrazovky` (okamžitě vyfotí vybrané okno nebo výřez obrazovky).",
        "Rastrové a vektorové formáty ve Wordu: pro fotografie volíme ztrátový formát `JPG`, pro screenshoty, schémata a průhlednost bezztrátový `PNG`, pro moderní grafiku a loga škálovatelný vektor `SVG` (při zvětšení se nikdy nerozpixeluje a lze mu snadno měnit barvy výplně).",
        "Režimy obtékání textu: přes `Možnosti rozložení` / `Zalamovat text` volíme `V textu`, `Čtverec`, `Těsně` (obtéká obrys PNG), `Skrz`, `Nahoře a dole`, `Za textem` (podklad, razítko) a `Před textem`; obrys doladíme přes `Upravit body obtékání`.",
        "Ukotvení a poloha plovoucího objektu: plovoucí obrázek má zapnutou kotvu k odstavci (viditelnou při zapnutých `¶`), přičemž lze přepínat `Přesunout s textem` vs. `Opravit pozici na stránce` (`Zamknout kotvu` brání nechtěnému přeskakování kotvy mezi odstavci při tažení).",
        "Úpravy, oříznutí a poměr stran: na kartě `Formát obrázku` jsou nástroje `Odebrat pozadí`, korekce jasu a barev, `Styly obrázku` (stíny, rámečky) a `Oříznout` (včetně oříznutí na tvar); velikost měníme zásadně za `rohové úchyty` se zachováním poměru stran, aby nedošlo k deformaci snímku.",
        "Komprese obrázků a přístupnost: fotografie z telefonu mohou soubor `.docx` nafouknout na desítky MB a navíc oříznutá část obrázku v souboru tajně zůstává; nástroj `Formát obrázku → Komprimovat obrázky` vymaže oříznuté oblasti a sníží rozlišení (`Tisk 220 ppi`, `Web 150 ppi`, `E-mail 96 ppi`), přičemž `Alternativní text` popíše obrázek pro zrakově postižené."
      ],
      priklady: [
        "Vložení naskenovaného podpisu do smlouvy: vložíme průhledný `PNG` obrázek podpisu, nastavíme mu obtékání `Před textem` (nebo `Za textem`), přesuneme jej nad podpisovou linku a ořízneme přebytečné bílé okraje.",
        "Zmenšení 45MB dokumentu na 2 MB: klikneme na libovolný obrázek → `Formát obrázku → Komprimovat obrázky`, ZRUŠÍME zaškrtnutí `Použít pouze pro tento obrázek`, necháme zapnuté `Odstranit oříznuté oblasti obrázků` a zvolíme `Web (150 ppi)`."
      ]
    },
    {
      nadpis: "Grafy a diagramy SmartArt",
      minuty: 2,
      body: [
        "Vložení grafu přímo ve Wordu (`Vložení → Graf`): po výběru typu grafu (sloupcový/pruhový pro srovnání hodnot, spojnicový pro trend v čase, výsečový pro podíly z celku, bodový XY) se otevře zmenšený list Excelu, kam zapíšeme kategorie a čísla.",
        "Úprava dat a prvků grafu: data lze kdykoli změnit na kartě `Návrh grafu → Upravit data` (nebo v plném okně Excelu); tlačítko `+` (`Prvky grafu`) vpravo od grafu zapíná či skrývá název grafu, popisky os, legendu, datové tabulky a spojnice trendu.",
        "Vkládání hotového grafu z Excelu: zkopírovaný graf z `.xlsx` lze vložit přes volby vložení buď jako `vložený` (nese si vlastní kopii dat uvnitř `.docx`), jako `propojený` (změna čísel v původním Excelu aktualizuje graf ve Wordu), nebo jako statický `obrázek` (pro zabránění nechtěným změnám či úniku podkladových dat).",
        "Diagramy SmartArt (`Vložení → SmartArt`): sada profesionálních vektorových schémat dělená na `Seznam`, `Proces`, `Cyklus`, `Hierarchie` (organizační pavouk firmy), `Vztah`, `Matice` a `Jehlan` – na rozdíl od ručního kreslení šipek se boxy samy rozvrhnou a rovnoměrně přizpůsobí délce textu.",
        "Ovládání SmartArt přes textové podokno: po rozkliknutí šipky vlevo od diagramu se otevře `Textové podokno` fungující jako odrážkový seznam – `Enter` přidá nový tvar, `Tab` posune uzel na nižší úroveň hierarchie a `Shift+Tab` jej vrátí o úroveň výš; kontextová karta `Návrh SmartArt` dovoluje změnit rozložení i paletu barev jediným kliknutím."
      ],
      priklady: [
        "Organizační struktura školy: vložíme `SmartArt → Hierarchie → Organizační diagram`, otevřeme `Textové podokno`, napíšeme `Ředitel školy`, pod něj pomocí `Tab` doplníme `Zástupce pro teorii` a `Zástupce pro praxi` a diagram se vykreslí zcela symetricky.",
        "Ochrana dat před zveřejněním: pokud graf z citlivé firemní účetní tabulky vložíme do veřejné zprávy s volbou `Vložit jako obrázek`, máme jistotu, že příjemce po rozbalení `.docx` nezjistí utajená zdrojová data v pozadí."
      ]
    },
    {
      nadpis: "Textová pole, automatické tvary, WordArt a iniciála",
      minuty: 2,
      body: [
        "Textové pole (`Vložení → Textové pole`): samostatný pohyblivý kontejner s vlastním textem, výplní, ohraničením a vnitřním okrajem, ideální pro postranní rámečky (`sidebar`), upoutávky, popisky u fotografií či návrh obálky; lze v něm měnit `Směr textu` (např. svislý nápis).",
        "Řetězení textových polí: na kartě `Formát obrazce → Vytvořit propojení` spojíme první textové pole s dalším prázdným polem, takže přebytečný text plynule přetéká mezi boxy i přes více stran.",
        "Automatické tvary (`Vložení → Obrazce`): vektorové geometrické prvky – čáry, šipky, obdélníky, elipsy, bubliny, hvězdy a značky vývojových diagramů; podržení `Shift` při kreslení vynutí přesný čtverec, kružnici nebo přímku pod úhlem `15°/45°`, podržení `Ctrl` kreslí symetricky ze středu.",
        "Práce s textem v obrazci a vrstvením: pravým klikem → `Přidat text` lze psát přímo do každého obrazce; na kartě `Formát obrazce` ovládáme vrstvy (`Přenést blíž / Odsunout dál`), přesné `Zarovnání` (`Zarovnat na střed`, `Rozmístit vodorovně`) a sjednocení více vybraných prvků tlačítkem `Seskupit` (`Ctrl+G`).",
        "Kreslicí plátno (`Vložení → Obrazce`): volitelný obdélníkový kontejner (`Nové kreslicí plátno`) sdružující větší schéma z desítek šipek a čar, díky němuž drží celé schéma pohromadě jako jediný objekt.",
        "WordArt a Iniciála: `WordArt` (`Vložení → WordArt`) přidává dekorativní textové efekty (stíny, záře, transformace) pro plakáty a nadpisy; `Iniciála` (`Vložení → Přidat iniciálu` – `Do textu` nebo `Na okraj`) zvětší první písmeno úvodního odstavce kapitoly přes několik řádků podle knižní tradice."
      ],
      priklady: [
        "Tvorba vývojového diagramu bez rozpadnutí: nejprve vložíme `Nové kreslicí plátno`, do něj nakreslíme obdélníky rozhodování a spojovací šipky s kotvícími body (spojnice drží i při posunu tvaru), prvky srovnáme pomocí `Zarovnat → Zarovnat na střed` a celek seskupíme přes `Ctrl+G`.",
        "Časopisová sazba s přetékáním: na straně 1 vytvoříme úzký postranní rámeček pro rozhovor, na straně 2 druhý prázdný rámeček a spojíme je příkazem `Vytvořit propojení`, takže text při úpravách plynule přetéká mezi oběma boxy."
      ]
    },
    {
      nadpis: "Symboly, speciální znaky, pole a rovnice",
      minuty: 2,
      body: [
        "Dialog Symboly (`Další symboly`): na kartě `Vložení → Symbol` vkládáme znaky mimo klávesnici (`α`, `β`, `Ω`, `€`, `≠`, `≤`, `≈`, `×`, `±`, `©`, `™`), čteme jejich kódy `Unicode` a přiřazujeme vlastní klávesové zkratky.",
        "Karta Speciální znaky a zkratky Unicode: rychlé vložení pomlčky (`–`), dlouhé pomlčky (`—`), nezlomitelné mezery (`°`), nezlomitelného spojovníku (`Ctrl+Shift+-`), volitelného rozdělovníku (`Ctrl+-`, jenž se zobrazí jen při dělení slova na konci řádku) a rychlé psaní znaků zadáním hexadecimálního kódu a stiskem `Alt+X` (např. `2264` + `Alt+X` → `≤`).",
        "Vkládání data a dynamických polí: přes `Vložení → Rychlé části` doplníme `Datum a čas` (s volbou `Aktualizovat automaticky`), vlastnosti dokumentu (`Autor`) nebo systémová pole (`FileName`, `NumPages`) aktualizovaná klávesou `F9`.",
        "Editor rovnic (`Vložení → Rovnice`, `Alt+=`): profesionální sazba matematických, fyzikálních a chemických výrazů (zlomky, odmocniny, indexy, integrály, sumy, matice) z kontextové karty `Rovnice`.",
        "Lineární syntaxe rovnic (`UnicodeMath`/`LaTeX`): uvnitř pole rovnice píšeme z klávesnice výrazy jako `a/b` + Mezerník (zlomek), `x^2` + Mezerník (mocnina), `x_i` či `\\alpha`, `\\sum`, `\\sqrt(x)` + Mezerník mnohem rychleji než myší.",
        "Vyvarování se zastaralých symbolových fontů: historická písma `Symbol` či `Wingdings` jsou závislá na konkrétním fontu a při převodu na web nebo bez vložení písem se mohou rozbít – pro ikony a znaky proto přednostně volíme standardní znaky `Unicode` nebo systémovou paletu `Win+.`."
      ],
      priklady: [
        "Rychlý zápis kvadratické rovnice a vzorce: stiskneme `Alt+=`, napíšeme `x_{1,2} = (-b +- \\sqrt(b^2 - 4ac))/(2a)` (s využitím `\\pm` pro `±`) a stiskem mezerníku Word okamžitě vykreslí čistý profesionální zlomek s odmocninou.",
        "Zadání znaku Euro a znaku přibližně: v textu napíšeme `20AC` a ihned stiskneme `Alt+X` → vznikne `€`; pro znak `≈` napíšeme `2248` + `Alt+X`, aniž bychom museli otevírat tabulku znaků."
      ]
    },
    {
      nadpis: "Hypertextové odkazy a záložky",
      minuty: 2,
      body: [
        "Hypertextový odkaz (`Vložení → Odkaz`, `Ctrl+K`): promění označený text nebo obrázek v interaktivní odkaz – při editaci ve Wordu se otevírá kombinací `Ctrl+Klik`, po exportu do `PDF` či v `Režimu čtení` stačí běžné kliknutí.",
        "Čtyři cíle hypertextového odkazu: v dialogu `Ctrl+K` volíme `Existující soubor nebo webová stránka`, `Místo v tomto dokumentu` (`Nadpis` či `Záložka`), `Vytvořit nový dokument` nebo `E-mailová adresa` (`mailto:...` včetně předmětu).",
        "Čitelnost odkazu a popisky: v poli `Text k zobrazení` uvádíme smysluplný popis (např. „Portál Ústavu pro jazyk český“) namísto dlouhé syrové URL adresy, v tlačítku `Nápověda tlačítka...` doplníme text bubliny po najetí myší; odstranění odkazu zajistí pravý klik → `Odebrat hypertextový odkaz`.",
        "Záložky (`Vložení → Záložka`, `Ctrl+Shift+F5`): neviditelný pojmenovaný bod (kurzor) nebo označená pasáž textu v dokumentu sloužící jako přesný cíl skoku či výpočtů; název záložky musí začínat písmenem, může obsahovat písmena, číslice a podtržítko `_`, nesmí obsahovat mezery a má max. `40 znaků`.",
        "Viditelnost záložek a skoky po dokumentu: protože jsou záložky ve výchozím stavu neviditelné, lze jejich zobrazení šedými hranatými závorkami `[...]` zapnout v `Soubor → Možnosti → Upřesnit → Zobrazit záložky`; okamžitý skok na jakoukoli záložku provádí okno `Přejít na` (`Ctrl+G` nebo `F5`).",
        "Praktické využití záložek: kromě navigace a cíle hypertextových odkazů umožňují definovat rozsah stránek pro rejstřík, odkazovat se křížovým odkazem na konkrétní odstavec bez nadpisu nebo provádět výpočty nad čísly mimo tabulku."
      ],
      priklady: [
        "Klikací tlačítko návratu na obsah: do zápatí nebo na konec kapitol vložíme text `Zpět na obsah`, stiskneme `Ctrl+K`, zvolíme `Místo v tomto dokumentu` a vybereme záložku `zacatek_obsahu` (nebo `Začátek dokumentu`).",
        "Záložka na klíčovou definici: označíme odstavec s definicí GDPR, stiskneme `Ctrl+Shift+F5`, pojmenujeme ji `definice_gdpr` (bez mezer a diakritiky pro jistotu kompatibility) a kliknutím na `Přidat` ji uložíme jako cíl budoucích odkazů."
      ]
    },
    {
      nadpis: "Křížové odkazy (Cross-references)",
      minuty: 2.5,
      body: [
        "Účel křížového odkazu: nástroj `Křížový odkaz` (`Vložení` / `Reference`) vkládá do textu dynamický odkaz na jiný prvek téhož dokumentu – `Nadpis`, `Záložku`, `Poznámku pod čarou`, `Vysvětlivku`, `Rovnici`, `Obrázek`, `Tabulku` či číslovanou položku.",
        "Přínos oproti ručnímu číslování: při doplnění nové kapitoly či obrázku se všechna následující čísla kapitol, obrázků i stránek posunou; křížový odkaz je ve skutečnosti dynamické pole (`REF` / `PAGEREF`), takže se jedním příkazem přepočítá na aktuální hodnoty bez jediné zapomenuté nesrovnalosti.",
        "Volby zobrazení odkazu (`Vložit odkaz na`): u `Nadpisu` lze vložit `Text nadpisu`, `Číslo nadpisu`, `Číslo stránky` nebo text `výše/níže`; u `Obrázku` a `Tabulky` volíme nejčastěji `Pouze návěští a číslo` (vloží přesně „Obrázek 4“ pro včlenění do věty „viz Obrázek 4“) nebo `Celý titulek`.",
        "Propojení jako hypertextový odkaz: ponechání zaškrtávátka `Vložit jako hypertextový odkaz` zajistí, že křížový odkaz funguje v dokumentu i exportovaném PDF jako klikací odkaz rovnou na odkazovaný obrázek či kapitolu.",
        "Aktualizace křížových odkazů (`F9`): křížové odkazy se nepřebarvují okamžitě při psaní; pro aktualizaci vybereme celý text (`Ctrl+A`) a stiskneme `F9` (případně pravý klik → `Aktualizovat pole`), případně zapneme volbu `Možnosti → Zobrazení → Aktualizovat pole před tiskem`.",
        "Řešení chyby `Chyba! Nenalezen zdroj odkazu.`: vzniká při smazání cílového nadpisu, titulku nebo záložky (případně jejím přepsáním při editaci konce odstavce); řešení spočívá v obnově cíle nebo smazání a znovuvložení křížového odkazu."
      ],
      priklady: [
        "Odborný odkaz na obrázek a stranu: po vložení titulku pod obrázek napíšeme do věty „Architektura systému je znázorněna na “, vložíme křížový odkaz na `Obrázek` s volbou `Pouze návěští a číslo`, dopíšeme ` na str. ` a vložíme druhý křížový odkaz na tentýž obrázek s volbou `Číslo stránky`.",
        "Ochrana před rozbitou záložkou: pokud musíme přepsat text označený záložkou, zapneme si v `Možnosti → Upřesnit → Zobrazit záložky` šedé závorky `[text]` a píšeme UVNITŘ závorek, abychom záložku nechtěně nesmazali."
      ]
    },
    {
      nadpis: "Závěr – přehlednost, velikost souboru a živé odkazy",
      minuty: 1,
      body: [
        "Správné rozhodnutí o umístění objektů: v dlouhých odborných textech upřednostňovat obrázky `V textu`, v grafických letácích a časopisech využívat plovoucí obtékání se zamčenou kotvou, textová pole a kreslicí plátno.",
        "Udržování nízké velikosti souboru: používat vektorové ikony `SVG`, screenshoty `PNG`, fotografie `JPG` a nezapomínat na `Komprimovat obrázky` se smazáním oříznutých okrajů.",
        "Bohatý odborný zápis: kombinace editoru rovnic (`Alt+=`), Unicode symbolů (`Alt+X`), pevných spojovníků a datových grafů dělá z Wordu univerzální nástroj i pro technické obory.",
        "Dynamická provázanost: důsledné spojení `Titulky + Záložky + Křížové odkazy + Ctrl+A / F9` zabrání chybám typu „viz obrázek 5“ ukazujícímu na neexistující nebo přečíslovaný obrázek.",
        "Maturitní minimum v praxi: ovládat vložení a kompresi obrázku, seskupení a zarovnání tvarů, řetězení textových polí, zápis rovnice a vytvoření klikacího křížového odkazu na titulek obrázku i na vlastní záložku."
      ],
      priklady: [
        "Finální kontrola dokumentu s 20 obrázky: před odevzdáním zkomprimujeme obrázky na `150 ppi`, stiskem `Ctrl+A` a `F9` aktualizujeme všechny křížové odkazy a pomocí `Ctrl+F` vyhledáme slovo `Chyba!` pro odhalení případných přerušených odkazů.",
        "Interaktivní elektronická příručka: kombinací barevných `SmartArt` schémat, srozumitelných `ScreenTip` popisků v hypertextových odkazech a klikacích křížových odkazů exportovaných do PDF vznikne přehledný digitální manuál."
      ]
    }
  ],
  doplnujici: [
    "Jaký je rozdíl mezi obtékáním obrázku `V textu`, `Čtverec`, `Těsně` a `Za textem / Před textem` a k čemu slouží `kotva` objektu?",
    "Proč se po oříznutí fotografie velikost souboru `.docx` ihned nezmenší a jakým postupem v MS Wordu snížíte velikost dokumentu plného fotek?",
    "Jak vytvoříte v dokumentu schéma složené z více šipek a obdélníků tak, aby se při přidání textu nahoře nerozuteklo po stránce (`Kreslicí plátno`, `Seskupit`, `Zarovnat`)?",
    "Vysvětlete postup řetězení textových polí a k čemu slouží funkce `SmartArt` včetně ovládání v `Textovém podokně` pomocí `Tab` / `Shift+Tab`.",
    "Jaký je rozdíl mezi `hypertextovým odkazem`, `záložkou` a `křížovým odkazem`? Jaká pravidla platí pro pojmenování záložky?",
    "Proč se křížové odkazy na obrázky a strany někdy nezmění ihned po úpravě textu, jak je aktualizujete a co způsobuje chybu `Chyba! Nenalezen zdroj odkazu.`?"
  ]
});

/* ============================ 5. MS Word – strukturovaný dokument (obsah, rejstřík, seznam obrázků, poznámka pod čarou, číslování stránek) ============================ */
window.AS_QUESTIONS.push({
  id: 5,
  skupina: "Word & DTP",
  nazev: "MS Word – strukturovaný dokument (obsah, rejstřík, seznam obrázků, poznámka pod čarou, číslování stránek)",
  bloky: [
    {
      nadpis: "Úvod – architektura strukturovaného dokumentu",
      minuty: 1,
      body: [
        "Charakteristika strukturovaného dokumentu: rozsáhlejší text (maturitní, ročníková či bakalářská práce, technická příručka, výroční zpráva), který není jen jednolitým blokem textu, ale má logickou hierarchii kapitol a automaticky generovaný orientační aparát.",
        "Základní pravidlo automatizace: všechny generované seznamy ve Wordu čerpají ze sémanticky označených prvků – z nadpisových stylů (`Nadpis 1–3`) pro `Obsah`, ze značek `XE` pro `Rejstřík`, z titulků pro `Seznam obrázků/tabulek` a z polí `PAGE`/`NUMPAGES` pro `Číslování stránek`.",
        "Standardní sled částí odborné práce: `Titulní list` (nečíslovaný) → `Prohlášení a poděkování` → `Abstrakt` → `Automatický obsah` → `Úvod a číslované kapitoly` (s obrázky, tabulkami a poznámkami pod čarou) → `Závěr` → `Seznam literatury` → `Seznam obrázků / tabulek / rejstřík` → `Přílohy`.",
        "Pole pod povrchem dokumentu: obsah (`TOC`), seznam obrázků (`TOC \\c`), rejstřík (`INDEX`) i čísla stran (`PAGE`) jsou dynamická textová pole, jejichž vnitřní kód lze zobrazit přepínačem `Alt+F9` a přepočítat klávesou `F9`.",
        "Osnova výkladu: příprava osnovy a automatický obsah, rejstřík a označování hesel, titulky a seznam obrázků/tabulek, poznámky pod čarou vs. vysvětlivky, číslování stránek pomocí oddílů a finální kontrola před tiskem."
      ],
      priklady: [
        "Rozdíl ručního a automatického obsahu: student, který vypíše čísla kapitol a stran do tabulky ručně, musí při přidání dvou odstavců přepisovat desítky čísel; při použití stylů `Nadpis 1–3` a automatického obsahu trvá aktualizace celého aparátu jediné stisknutí `F9`.",
        "Náhled skrytého kódu pole: stisknutím `Alt+F9` se číslo stránky `14` v zápatí přepne na `{ PAGE }` a obsah na `{ TOC \\o \"1-3\" \\h \\z \\u }` – opětovným `Alt+F9` se zobrazí výsledné hodnoty."
      ]
    },
    {
      nadpis: "Hierarchie kapitol a automatický obsah",
      minuty: 2,
      body: [
        "Příprava osnovy styly nadpisů: aby Word rozpoznal kapitoly a podkapitoly, musí být nadpisy naformátovány vestavěnými styly `Nadpis 1`, `Nadpis 2`, `Nadpis 3` (případně vlastními styly s nastavenou `Úrovní osnovy 1–9` v dialogu `Odstavec`), nikoli pouhým tučným písmem.",
        "Vložení obsahu (`Reference → Obsah`): výběr předpřipravené `Automatické tabulky 1 / 2` nebo dialogu `Vlastní obsah...`, kde nastavíme počet zobrazených úrovní (`Zobrazit úrovně: 3`), styl `Vodícího znaku` (nejčastěji tečky před číslem stránky), zarovnání čísel stran doprava a klikatelnost odkazů.",
        "Zařazení položek mimo styly nadpisů (pole `TC`): výjimečné texty bez stylu nadpisu lze do obsahu zařadit označením a zkratkou `Alt+Shift+O` (vytvoří skryté pole `{ TC \"Text\" \\l 1 }`) a zapnutím volby `Pole položek obsahu` v `Možnostech` vlastního obsahu.",
        "Úprava vzhledu vygenerovaného obsahu: formát písma a odsazení řádků obsahu se NIKDY nemění ručně přímo uvnitř vloženého obsahu (další aktualizace by úpravy zničila), nýbrž úpravou automatických stylů `Obsah 1`, `Obsah 2`, `Obsah 3` v podokně stylů.",
        "Aktualizace obsahu (`F9`): přes `Reference → Aktualizovat tabulku` po dopsání textu vybíráme `Aktualizovat jen čísla stránek` (rychlé přepočítání stran) nebo `Aktualizovat celou tabulku` (načte i nové, smazané či přejmenované nadpisy).",
        "Nejčastější chyby v obsahu: v obsahu se objeví celý odstavec běžného textu nebo prázdné řádky s čísly stran, protože uživatel omylem nechal zapnutý styl `Nadpis 1` na prázdném řádku či odstavci pod nadpisem; řešení je vrátit odstavci styl `Normální` a aktualizovat celou tabulku."
      ],
      priklady: [
        "Sestavení obsahu do 3 úrovní: hlavním kapitolám dáme `Nadpis 1`, podkapitolám `Nadpis 2` a pododdílům `Nadpis 3`, na čistou stránku za úvodem vložíme `Reference → Obsah → Automatická tabulka 1` a za obsah vložíme `Konec stránky` (`Ctrl+Enter`).",
        "Vlastní vzhled položek obsahu: chceme-li mít v obsahu hlavní kapitoly (`Nadpis 1`) tučně s větší mezerou před řádkem, upravíme v podokně stylů definici stylu `Obsah 1` (`Tučné`, `Mezera před: 6 pt`), nikoli řádky obsahu ručně."
      ]
    },
    {
      nadpis: "Rejstřík (Index) a označování hesel",
      minuty: 2.5,
      body: [
        "Rozdíl mezi obsahem a rejstříkem: `Obsah` stojí na začátku dokumentu a řadí hlavní kapitoly postupně podle čísel stránek; `Rejstřík` (`Index`) bývá až na konci knihy či manuálu a řadí odborné pojmy `abecedně` s přesným výčtem stran, na kterých se pojem vyskytuje.",
        "Označení položky rejstříku (`Alt+Shift+X`): přes `Reference → Označit položku` zapíšeme `Hlavní položku` (obvykle v 1. pádě jednotného čísla!), volitelnou `Podpoložku`, rozsah stránek nebo `Křížový odkaz` („viz též...“).",
        "Skrytá pole `{ XE \"...\" }` a past při tisku: kliknutí na `Označit` (nebo `Označit vše` pro každý výskyt v textu) vloží za slovo pole `{ XE \"heslo\" }` formátované jako `Skrytý text`, a Word automaticky zapne zobrazení značek `¶` – před vygenerováním a aktualizací rejstříku i před tiskem je NUTNÉ `¶` VYPNOUT, jinak skryté značky `XE` zaberou místo v textu a posunou čísla stránek!",
        "Hromadná automatizace pomocí souboru AutoMark: u rozsáhlých knih vytvoříme samostatný `.docx` s dvousloupcovou tabulkou (levý sloupec = přesný tvar hledaný v textu, pravý sloupec = tvar zobrazovaný v rejstříku) a spustíme `Vložit rejstřík → Automaticky označit...`.",
        "Vložení a formátování rejstříku: v `Reference → Vložit rejstřík` volíme uspořádání (`Odsazený` vs. `Sdružený`), počet sloupců (obvykle `2`), `Zarovnat čísla stránek vpravo` s tečkami a `Jazyk: Čeština` pro správné abecední řazení `Č`, `Ř`, `Š`, `Ž`, `Ch`.",
        "Aktualizace rejstříku: po označení nových pojmů nebo úpravě stránek klikneme dovnitř rejstříku a stiskneme `F9` (případně `Reference → Aktualizovat rejstřík`), vždy až při vypnutých skrytých znacích `¶`."
      ],
      priklady: [
        "Skloňovaný pojem v textu do 1. pádu rejstříku: v textu stojí věta „při porušení autorských práv“; slovo `autorských práv` označíme přes `Alt+Shift+X`, ale do pole `Hlavní položka` ručně přepíšeme základní tvar `Autorské právo`, aby byl rejstřík odborně čistý.",
        "Posunutá čísla stran v rejstříku: pokud student zapomene vypnout tlačítko `¶` před klikem na `Aktualizovat rejstřík`, značky `{ XE \"...\" }` prodlouží text o několik stran a rejstřík pak ukazuje na špatné stránky oproti výslednému PDF."
      ]
    },
    {
      nadpis: "Titulky a seznam obrázků, tabulek a rovnic",
      minuty: 2,
      body: [
        "Vkládání titulku (`Reference → Vložit titulek`): automaticky očíslovaný popisek objektu složený z `Návěští` (vestavěná `Obrázek`, `Tabulka`, `Rovnice` nebo uživatelovo vlastní `Nové návěští...`, např. `Graf`), dynamického čísla (`pole SEQ`) a krátkého popisu.",
        "Umístění titulků podle českých zvyklostí: pod obrázky, grafy a schémata se titulek vkládá `Pod vybranou položku` (a obrázku nad ním se nastaví `Svázat s následujícím`, aby se popisek neutrhl na další stranu); u tabulek se titulek umisťuje `Nad tabulku` (`Nad vybranou položku`) opět s vazbou `Svázat s následujícím`.",
        "Číslování podle kapitol (`Číslování...`): zaškrtnutím `Zahrnout číslo kapitoly` a volbou stylu `Nadpis 1` s oddělovačem `.` nebo `-` vznikne strukturované číslování jako `Obrázek 2.1`, `Obrázek 2.2` (vyžaduje víceúrovňový číslovaný seznam nadpisů).",
        "Automatický titulek: tlačítko `Automatický titulek...` umožňuje nastavit automatické doplnění popisku ihned v okamžiku vložení vybraného typu objektu (např. tabulky Wordu či grafu Excelu).",
        "Generování seznamu obrázků a tabulek: příkaz `Reference → Vložit seznam obrázků` vytvoří na konci práce přehled všech objektů stejného `Návěští` (zvlášť `Obrázek`, zvlášť `Tabulka`) s čísly stran a prokliky.",
        "Ošetření chyb a aktualizace seznamu: smažeme-li obrázek v textu, musíme smazat i jeho odstavec s titulkem; po jakémkoli vložení či přesunu obrázků aktualizujeme pořadí v titulcích i v seznamu obrázků označením `Ctrl+A` a stiskem `F9`."
      ],
      priklady: [
        "Oddělené seznamy na konci práce: na závěrečnou stránku napíšeme nadpis `Seznam obrázků`, pod něj přes `Vložit seznam obrázků` vygenerujeme výpis návěští `Obrázek`, poté doplníme nadpis `Seznam tabulek` a vygenerujeme druhý přehled s návěštím `Tabulka`.",
        "Přerušení titulku na konci stránky: aby název `Tabulka 1: Přehled verzí` nezůstal dole na stránce 5 a samotná tabulka neskočila až na stranu 6, nastavíme odstavci se stylem `Titulek` (u tabulek) vlastnost `Svázat s následujícím`."
      ]
    },
    {
      nadpis: "Poznámky pod čarou, vysvětlivky a citace",
      minuty: 2,
      body: [
        "Rozdíl poznámky pod čarou a vysvětlivky: `Poznámka pod čarou` (`Footnote`, `Reference → Vložit poznámku pod čarou`, `Alt+Ctrl+F`) umisťuje výklad nebo odkaz na spodní okraj téže stránky pod krátkou oddělovací linku; `Vysvětlivka` (`Endnote`, `Alt+Ctrl+D`) shromažďuje všechny poznámky dohromady na konec oddílu nebo celého dokumentu.",
        "Vazba značky v textu a správné mazání: číslo poznámky v textu je horním indexem dynamicky provázaným s textem dole – pokus smazat text poznámky dole jen zanechá prázdné číslo; pro úplné odstranění poznámky a automatické přečíslování dalších musíme smazat přímo značku (číslo) v hlavním textu!",
        "Formát a rozsah číslování poznámek: spouštěč dialogu `Poznámky pod čarou` nastavuje formát značek (`1, 2, 3`, `a, b, c`, `* † ‡`), `Počáteční číslo` a restart (`Průběžně`, `V každém oddílu`, `Na každé stránce`).",
        "Převod poznámek a navigace: tlačítko `Převést...` v dialogu dovolí jedním kliknutím přeměnit všechny poznámky pod čarou na vysvětlivky a naopak; tlačítko `Další poznámka pod čarou` na kartě `Reference` rychle přeskakuje mezi poznámkami a volba `Zobrazit poznámky` skočí z textu k poznámce a zpět.",
        "Typografické umístění značky v české sazbě: týká-li se poznámka celé věty, klade se horní index bezprostředně ZA interpunkční tečku či čárku; vztahuje-li se pouze k jedinému slovu či pojmu uprostřed věty, píše se hned za slovo bez mezery před případnou čárkou.",
        "Poznámky vs. systém citací (`ČSN ISO 690`): v technických pracích slouží poznámky pod čarou pro výkladové glosy, zatímco citace zdrojů řeší `Reference → Citace a bibliografie` (příp. doplňky `Zotero`/`Citace PRO`)."
      ],
      priklady: [
        "Odborná zkratka s výkladem dole na straně: za cizojazyčný pojem `Copyleft` ve větě vložíme `Alt+Ctrl+F` a dole pod čarou vysvětlíme historický původ termínu, aniž bychom rušili plynulost hlavního odstavce.",
        "Hromadná změna z paty strany na konec práce: pokud redakce časopisu vyžaduje místo poznámek pod čarou souhrnné vysvětlivky až za článkem, otevřeme dialog `Poznámky pod čarou → Převést... → Převést všechny poznámky pod čarou na vysvětlivky`."
      ]
    },
    {
      nadpis: "Číslování stránek a práce s oddíly",
      minuty: 2,
      body: [
        "Technická podstata číslování stránek: číslo stránky není pevný text, nýbrž dynamické pole `{ PAGE }` umístěné v `záhlaví` nebo `zápatí`; při zápisu typu `Strana 5 z 24` se kombinuje s polem celkového počtu stran `{ NUMPAGES }` (nebo počtu stran v oddílu `{ SECTIONPAGES }`).",
        "Vložení čísla bez přepsání zápatí: v `Vložení → Číslo stránky` volby `Začátek`/`Konec stránky` smažou dosavadní text; k již napsanému zápatí přidáme číslo přes `Aktuální pozice` (nebo `Alt+Shift+P`).",
        "Skrytí čísla pouze na 1. straně: u kratší seminární práce, kde má 1. strana zůstat bez čísla a 2. strana začíná číslem `2`, stačí v kartě `Záhlaví a zápatí` zaškrtnout `Jiné na první stránce` bez nutnosti zakládat nový oddíl.",
        "Číslování až od zvolené pozdější strany: za úvod (titulní list, obsah) vložíme `Konec oddílu (Další stránka)`, v zápatí nového oddílu VYPNEME `Propojit s předchozím`, v `Formátovat čísla stránek...` nastavíme `Začít od: 1` (či pokračovat) a smažeme číslo v 1. oddílu.",
        "Zrcadlové číslování pro knižní vazbu: zapnutím `Jiné na lichých a sudých stránkách` vložíme na liché (pravé) stránky číslo vpravo a na sudé (levé) stránky číslo vlevo, aby bylo vždy na vnějším okraji listu.",
        "Formátování čísel stránek: dialog `Formátovat čísla stránek...` dovoluje nastavit římské číslice (`I, II, III` pro předmluvu) či písmena, volitelně `Zahrnout číslo kapitoly` (`1-1`, `1-2`) a přesné `Začít od`."
      ],
      priklady: [
        "Maturitní práce s číslováním od Úvodu na 4. straně: strany 1–3 (titulní list, prohlášení, obsah) tvoří Oddíl 1 bez zobrazených čísel; za obsah vložíme `Konec oddílu (Další stránka)`; v zápatí Oddílu 2 vypneme `Propojit s předchozím`, vložíme pole `PAGE`, v `Formátovat čísla stránek` ponecháme `Pokračovat z předchozího oddílu` (ukáže `4`) nebo nastavíme `Začít od: 1`, a nakonec smažeme číslo v Oddílu 1.",
        "Rychlé zjištění a úprava zápatí s textem: v zápatí máme vlevo `Maturitní práce 2026`, stiskneme `Tab` k pravé zarážce a přes `Číslo stránky → Aktuální pozice → Jednoduché číslo` doplníme `{ PAGE }` bez ztráty textu vlevo."
      ]
    },
    {
      nadpis: "Finální kontrola strukturovaného dokumentu",
      minuty: 2.5,
      body: [
        "Navigační podokno (`Ctrl+F → Nadpisy`): zobrazuje živou osnovu všech kapitol podle stylů `Nadpis 1–3`, odhalí přeskočené úrovně i prázdné odstavce se stylem nadpisu a dovolí přetáhnout celou kapitolu myší.",
        "Správný postup aktualizace před exportem: 1) VYPNOUT skryté znaky `¶` (kvůli skrytým polím `XE` rejstříku!), 2) stisknout `Ctrl+A` a `F9` (zvolit `Aktualizovat celou tabulku` u obsahu a seznamů), 3) zkontrolovat záhlaví a zápatí a 4) povolit `Možnosti → Zobrazení → Aktualizovat pole před tiskem`.",
        "Kontrola typických zlomů a oddílů: v režimu náhledu více stran vedle sebe ověřit, že každý hlavní oddíl začíná na nové stránce (nebo liché stránce u tisku knihy), žádné zápatí omylem nezmizelo a žádný nadpis nezůstal dole sám.",
        "Ověření integrity křížových odkazů a citací: vyhledat řetězec `Chyba!` v dokumentu a zkontrolovat v `Správě pramenů` kompletnost všech použitých citací i bibliografie.",
        "Export finálního PDF s elektronickou osnovou: v `Uložit jako → PDF → Možnosti...` zaškrtnout `Vytvořit záložky pomocí: Nadpisy`, aby čtenář PDF viděl kompletní klikací strom kapitol v boční liště prohlížeče."
      ],
      priklady: [
        "Kontrola stránek po označení rejstříku: před tiskem ověříme při vypnutém `¶` celkový počet stran, stiskneme `Ctrl+A` a `F9`, a porovnáme čísla v obsahu, seznamu obrázků i rejstříku proti náhledu `Ctrl+P`.",
        "Přeházení kapitol v podokně Navigace: pokud vedoucí práce doporučí přesunout celou třetí kapitolu před druhou, stačí v bočním podokně `Navigace` uchopit `Nadpis 1` třetí kapitoly a přetáhnout jej nad druhou – přesune se včetně podkapitol a obrázků, pak jen aktualizujeme obsah (`F9`)."
      ]
    },
    {
      nadpis: "Závěr – shrnutí zásad strukturované sazby",
      minuty: 1,
      body: [
        "Styly jako páteř dokumentu: styly `Nadpis 1–3` napájí současně `Navigační podokno`, `Automatický obsah`, číslování kapitol i `PDF záložky` – bez nich žádná automatizace nefunguje.",
        "Orientace v dokumentu pro čtenáře: `Obsah` zpřehledňuje logickou strukturu na začátku, `Rejstřík` abecední pojmy na konci, `Seznam obrázků/tabulek` ilustrace a `Poznámka pod čarou` komentáře přímo na straně.",
        "Oddíly jako nástroj kontroly stránek: přesné rozdělení `Konci oddílů` a vypínání `Propojit s předchozím` řeší nečíslovanou titulní stranu, římské číslování předmluvy i arabské číslování vlastního textu.",
        "Disciplína aktualizace polí: naučit se před každým tiskem či exportem vypnout `¶` a stisknout `Ctrl+A` → `F9` chrání před odevzdáním neaktuálních čísel stran.",
        "Maturitní shrnutí: absolvent dokáže navrhnout kompletní strukturu 30stránkové odborné práce včetně obsahu, seznamu obrázků, rejstříku, poznámek pod čarou a nezávislého číslování stránek od zvolené kapitoly."
      ],
      priklady: [
        "Checklist pro absolventskou práci: styly `Nadpis 1–3` s víceúrovňovým číslováním → oddíl pro úvodní strany bez čísel → oddíl pro vlastní text s číslováním → titulky pod obrázky a nad tabulkami → obsah + seznam obrázků + rejstřík → vypnout `¶` + `Ctrl+A` + `F9` → export `PDF/A` se záložkami.",
        "Rychlá záchrana rozbité poznámky pod čarou: zjistí-li student dole pod čarou prázdný očíslovaný řádek bez textu, přejde ke značce v hlavním textu a smaže samotné číslo horního indexu – poznámky se čistě přečíslují."
      ]
    }
  ],
  doplnujici: [
    "Jaký je rozdíl mezi `Obsahem` a `Rejstříkem` (`Index`) v dokumentu, jakými příkazy či klávesovými zkratkami se pro ně označují prvky a jak upravíte vzhled vygenerovaného obsahu tak, aby se při aktualizaci neztratil?",
    "Proč po označení hesel rejstříku (`Alt+Shift+X`) Word automaticky zapne zobrazení `¶` a jakou chybu způsobíte, pokud zapomenete `¶` před aktualizací rejstříku a tiskem vypnout?",
    "Jaká typografická pravidla platí v češtině pro umísťování titulků k obrázkům vs. k tabulkám a jak z nich na konci práce vygenerujete oddělené seznamy?",
    "Porovnejte `Poznámku pod čarou` (`Alt+Ctrl+F`) a `Vysvětlivku` (`Alt+Ctrl+D`) – jak poznámku správně smažete a kam se podle českých pravidel umisťuje její značka vůči tečce na konci věty?",
    "Popište krok za krokem postup, jak nastavit číslování stránek tak, aby první 3 strany (titulní list, prohlášení, obsah) nebyly číslovány a od 4. strany začalo číslování hodnotou `1` (nebo `4`).",
    "K čemu slouží klávesa `F9` a kombinace `Alt+F9` ve strukturovaném dokumentu a proč při vložení čísla stránky do zápatí s již napsaným textem nesmíte použít `Konec stránky`, ale `Aktuální pozici`?"
  ]
});

/* ============================ 6. MS Word – hromadná korespondence, formuláře, korektor pravopisu, najít a nahradit ============================ */
window.AS_QUESTIONS.push({
  id: 6,
  skupina: "Word & DTP",
  nazev: "MS Word – hromadná korespondence, formuláře, korektor pravopisu, funkce najít a nahradit",
  bloky: [
    {
      nadpis: "Úvod – automatizace práce a kontrola textu",
      minuty: 1,
      body: [
        "Smysl pokročilých nástrojů Wordu: při rozesílání stovek pozvánek, vytváření řízených dotazníků nebo čištění dlouhých textů by ruční práce trvala hodiny a vedla k chybám – Word proto nabízí výkonné nástroje automatizace a hromadných úprav.",
        "Čtyři klíčové oblasti tématu: `Hromadná korespondence` (`Mail Merge`) spojující vzorový dopis s databází příjemců, `Formuláře` na kartě `Vývojář` pro řízené vyplňování, `Korektor pravopisu a gramatiky` (`Editor`, `F7`) a pokročilé `Najít a nahradit` (`Ctrl+H`) včetně zástupných znaků.",
        "Umístění nástrojů v pásu karet: karta `Korespondence`, karta `Vývojář` (ve výchozím stavu skrytá – zapíná se v `Možnosti → Přizpůsobit pás karet`), karta `Revize` (`Editor`, `Tezaurus`, `Sledování změn`) a karta `Domů → Nahradit`.",
        "Bezpečnostní a kvalitativní přínos: formulář zamčený pro vyplňování chrání pevný text smlouvy před nechtěným přepisem, zatímco zástupné znaky v `Ctrl+H` opraví typografii celého rukopisu během vteřin.",
        "Osnova výkladu: princip a praxe hromadné korespondence včetně českých oslovení a formátování polí, návrh a zamčení formulářů, možnosti jazykové kontroly a hloubkové vyhledávání s nahrazováním."
      ],
      priklady: [
        "Hromadná personalizace v praxi: škola potřebuje rozeslat `250` absolventům potvrzení o maturitní zkoušce s unikátním jménem, datem narození a prospěchem – místo ručního přepisování připraví tabulku v Excelu a propojí ji s jedním vzorovým dopisem Wordu.",
        "Okamžité vyčištění staženého textu: článek zkopírovaný z webu má desítky dvojitých mezer a měkkých zlomů řádku `^l`; funkcí `Ctrl+H` jej vyčistíme na dva kliky."
      ]
    },
    {
      nadpis: "Hromadná korespondence – princip, zdroje a výstupy",
      minuty: 2.5,
      body: [
        "Princip hromadné korespondence (`Mail Merge`): spojuje `hlavní dokument` (vzorový `.docx` s pevným textem a zástupnými poli) a `zdroj dat` (tabulku záznamů, kde každý řádek odpovídá jednomu příjemci a každý sloupec jednomu údaji).",
        "Pět výstupních typů korespondence: v `Korespondence → Spustit hromadnou korespondenci` volíme `Dopisy` (oddělené stránky/oddíly), `E-mailové zprávy` (přes `Outlook`), `Obálky`, `Štítky` nebo `Adresář` (souvislý výpis pod sebou bez zlomů).",
        "Podporované zdroje dat (`Vybrat příjemce`): nejčastěji tabulka `MS Excel` (`.xlsx` – čistá hlavička na 1. řádku bez sloučených buněk a prázdných řádků), soubor `.csv` (pozor na kódování `UTF-8` a oddělovač `;`), databáze `MS Access` (`.accdb`), tabulka v `.docx`, kontakty `Outlook` nebo nový seznam uložený jako `.mdb`.",
        "Vkládání slučovacích polí: tlačítko `Vložit slučovací pole` vloží `«Jmeno»` či `«Prijmeni»` (`{ MERGEFIELD Jmeno }`), příp. hotový `Blok adresy` a `Řádek s pozdravem`; mezery a interpunkci píšeme normálně.",
        "Filtrování, řazení a náhled výsledků: v `Upravit seznam příjemců` vyřazujeme záznamy, řadíme (např. podle `PSČ`) či filtrujeme (`Město = Brno`), a tlačítkem `Náhled výsledků` ověřujeme data.",
        "Dokončení a sloučení (`Dokončit a sloučit`): volba `Upravit jednotlivé dokumenty` vygeneruje zcela nový spojený `.docx` dokument (vhodný pro uložení, kontrolu i tisk do PDF), dále lze zvolit přímý tisk (`Vytisknout dokumenty`) nebo hromadné rozeslání e-mailem (`Odeslat e-mailové zprávy`)."
      ],
      priklady: [
        "Příprava zdroje v Excelu bez chyb: v prvním řádku listu uvedeme stručné názvy sloupců bez mezer a složitostí (`Titul`, `Jmeno`, `Prijmeni`, `Osloveni_5p`, `Pohlavi`, `Ulice`, `Mesto`, `PSC`, `Email`), nad tabulkou nesmí být žádný nadpis ani sloučené buňky.",
        "Rozdíl výstupu Dopisy vs. Adresář: zvolíme-li `Dopisy` pro seznam `50` členů spolku, Word vytvoří `50` stran; pokud chceme vytisknout přehlednou dvoustupňovou ročenku všech členů za sebou na 2 strany, musíme přepnout typ na `Adresář`."
      ]
    },
    {
      nadpis: "Pokročilá hromadná korespondence – pravidla a čeština",
      minuty: 2.5,
      body: [
        "Podmíněné větvení pravidlem `IF`: přes `Pravidla → Pokud...Pak...Jinak` vložíme pole `{ IF { MERGEFIELD Pohlavi } = \"Ž\" \"Vážená paní\" \"Vážený pane\" }`, takže Word automaticky skloňuje oslovení či podmínky pro VIP.",
        "Další užitečná pravidla: `Další záznam` (`{ NEXT }` – posune čtení dat na další řádek tabulky na téže straně při ručním návrhu více vizitek či kupónů na jeden list A4), `Vynechat záznam pokud` (`{ SKIPIF }` – přeskočí řádek splňující podmínku) a `Vyplňovací pole` (`{ FILLIN }` – zeptá se před sloučením na jednorázový společný údaj).",
        "Specifika češtiny – oslovení v 5. pádě (vokativ): na rozdíl od angličtiny vyžaduje český dopis oslovení v 5. pádě („Vážený pane Nováku“, „Milá Jano“); protože Word skloňovat neumí, připravuje se zvláštní sloupec `Osloveni_5p` předem v Excelu (pomocí funkcí či skloňovacích doplňků).",
        "Formátování čísel a dat z Excelu přepínači polí: přenos dat z `.xlsx` přes výchozí rozhraní `OLE DB` někdy zahodí formát buňky (datum se ukáže jako `12/9/2026` nebo cena jako `12500.5`); stiskem `Alt+F9` zobrazíme kód pole a na konec přidáme formátovací přepínač – `\\@ \"d. M. yyyy\"` pro české datum nebo `\\# \"# ##0,00 Kč\"` pro měnu.",
        "Správný postup tvorby štítků: vybrat typ štítku (`Korespondence → Spustit hromadnou korespondenci → Štítky`), upravit rozvržení a pole v úplně prvním štítku vlevo nahoře a poté POVINNĚ kliknout na tlačítko `Aktualizovat štítky` (zkopíruje vzor s polem `{ NEXT }` do všech buněk archu).",
        "Samostatné soubory pro každého příjemce: sloučením přes `Upravit jednotlivé dokumenty` vznikne jeden velký `.docx` se všemi dopisy oddělenými `Koncem oddílu (Další stránka)`; pro automatické uložení desítek samostatných `.pdf` souborů podle jména příjemce je nutné krátké makro `VBA` nebo doplněk."
      ],
      priklady: [
        "Oprava amerického formátu data po sloučení: objeví-li se v náhledu místo českého data zápis `12/9/2026`, stiskneme `Alt+F9`, změníme `{ MERGEFIELD Datum }` na `{ MERGEFIELD Datum \\@ \"d. M. yyyy\" }`, přepneme `Alt+F9` zpět a aktualizujeme pole (`F9`).",
        "Správné oslovení s volitelným titulem: vložíme-li pole `«Titul» «Jmeno»`, zůstane u lidí bez titulu před jménem nevzhledná mezera navíc – řešením je pravidlo `IF`, které mezeru vypíše pouze tehdy, když pole `Titul` není prázdné."
      ]
    },
    {
      nadpis: "Formuláře ve Wordu – ovládací prvky a ochrana",
      minuty: 2.5,
      body: [
        "Zobrazení skryté karty `Vývojář`: nástroje formulářů leží na kartě `Vývojář` (`Developer`), která není ve výchozím nastavení vidět – zapneme ji v `Soubor → Možnosti → Přizpůsobit pás karet` zaškrtnutím `Vývojář` v pravém seznamu hlavních karet.",
        "Moderní `Ovládací prvky obsahu` (Content Controls): na kartě `Vývojář → Ovládací prvky` vkládáme `Prostý text` (bez formátování uvnitř), `Formátovaný text`, `Obrázek` (klikací rámeček pro nahrání fotky), `Výběr data` (rozbalovací kalendář), `Rozevírací seznam` (pevný výběr), `Pole se seznamem` (`Combo Box` – výběr i vlastní zápis) a `Zaškrtávací políčko`.",
        "Vlastnosti prvku a Režim návrhu: přes `Vývojář → Vlastnosti` a `Režim návrhu` upravíme zástupný text, `Název`, `Značku` (`Tag`), položky seznamů a zámky proti smazání či úpravě.",
        "Starší formulářové prvky: pod `Starší nástroje → Starší formuláře` najdeme pole z `.doc` podporující typ vstupu a volbu `Vypočítat při ukončení`, které však fungují až po uzamčení dokumentu.",
        "Uzamčení formuláře (`Vývojář → Omezit úpravy`): v bodě 2 zaškrtneme povolený typ úprav `Vyplňování formulářů` (příp. `Jen pro čtení` s výjimkami pro prvky obsahu) a v bodě 3 zapneme `Ano, vynutit ochranu`.",
        "Šablona formuláře vs. Microsoft Forms: uzamčený formulář je nejlepší uložit jako `.dotx` pro opakované čisté vyplňování; pro hromadný online sběr dat do Excelu ale volíme webový `Microsoft Forms`."
      ],
      priklady: [
        "Přihláška na kurz v šabloně formuláře: v bezokrajové tabulce vytvoříme popisky `Jméno`, `Datum narození`, `Vybraný obor`, `Souhlas s GDPR`, vedle nich vložíme ovládací prvky `Prostý text`, `Výběr data`, `Rozevírací seznam` a `Zaškrtávací políčko`, dokument zamkneme volbou `Vyplňování formulářů` a uložíme jako `Prihlaska.dotx`.",
        "Uživatelský komfort s Tabem: po zapnutí ochrany `Vyplňování formulářů` uživatel nemůže smazat otázky ani rozbít tabulku – klávesa `Tab` jej hladce přenáší pouze z jednoho vyplňovaného pole do dalšího."
      ]
    },
    {
      nadpis: "Korektor pravopisu, gramatiky a jazykové nástroje",
      minuty: 2,
      body: [
        "Panel Editor a kontrola pravopisu (`F7`): na kartě `Revize → Editor` / `Pravopis a gramatika` Word boduje text a rozlišuje červené vlnovky (`Pravopis`), modré dvojité podtržení (`Gramatika`) a čárkované podtržení (`Upřesnění` stylu).",
        "Přiřazení jazyka kontroly (`Revize → Jazyk`): přes `Nastavit jazyk kontroly pravopisu` určujeme jazyk přímo označeného textu (nikoli OS) – anglické citace přepneme na `Angličtina` a kód označíme `Nekontrolovat pravopis ani gramatiku`.",
        "Slovníky a nástrahy automatické detekce: odborné termíny a příjmení lze uložit volbou `Přidat do slovníku` do uživatelského souboru `CUSTOM.DIC` nebo dočasně ignorovat přes `Přeskočit vše`; volba `Zjistit jazyk automaticky` u krátkých vět občas omylem přepne češtinu na slovenštinu.",
        "Konfigurace kontroly pravopisu: v `Soubor → Možnosti → Kontrola pravopisu a mluvnice` nastavujeme výjimky pro `VELKÁ PÍSMENA`, slova s číslicemi (`Win11`), adresy URL a hlídání opakovaných slov.",
        "Doplňkové jazykové nástroje (`Revize`): `Tezaurus` (`Shift+F7` – slovník synonym k nahrazení opakujících se slov), `Počet slov` (znaky s mezerami i bez nich – důležité pro výpočet normostran `1 NS = 1 800 znaků včetně mezer`), `Přeložit` a `Číst nahlas` (poslech vlastního textu snadno odhalí vypadlá slova i krkolomné formulace).",
        "Limity automatické kontroly: žádný korektor neodhalí záměnu spisovných slov s jiným významem (`byl`/`bil`, `mě`/`mně`, `vír`/`výr`, `raky`/`roky`) ani všechny jemné shody v dlouhých souvětích – závěrečná lidská korektura zůstává nenahraditelná."
      ],
      priklady: [
        "Oprava „červeného“ odstavce z jiného jazyka: podtrhne-li Word červenou vlnovkou každé správné české slovo, označíme celý text (`Ctrl+A`), dole na stavovém řádku klikneme na jazyk (např. `Slovenština` / `Angličtina`) a přepneme jej na `Čeština`.",
        "Rychlý výpočet normostran překladu: na stavovém řádku klikneme na `Počet slov` (nebo `Ctrl+Shift+G`), přečteme hodnotu `Znaky (včetně mezer)` např. `18 900` a vydělíme `1 800` → text má přesně `10,5 normostrany`."
      ]
    },
    {
      nadpis: "Funkce Najít a nahradit (včetně zástupných znaků)",
      minuty: 2,
      body: [
        "Navigace a dialog `Najít a nahradit`: `Ctrl+F` otevírá levé `Navigační podokno` se zvýrazněním všech výskytů v dokumentu; `Ctrl+H` spouští dialog `Najít a nahradit` se záložkami `Najít`, `Nahradit` a `Přejít na` (`Ctrl+G`, např. skok na stranu, záložku nebo tabulku).",
        "Rozšířené parametry a hledání formátu (`Více >>`): přepínače `Rozlišovat malá a velká písmena`, `Pouze celá slova` a tlačítko `Formát` – umožňuje vyhledat veškerý text psaný např. červenou barvou, kurzívou nebo stylem `Nadpis 3` a hromadně jej přebarvit či změnit na jiný styl, i když pole `Najít` necháme prázdné!",
        "Speciální znaky (`Zvláštní` v dialogu `Ctrl+H`): zástupné kódy pro neviditelné znaky – `^p` (konec odstavce `¶`), `^l` (ruční zalomení řádku `↵`), `^t` (tabulátor), `^s` (pevná mezera), `^m` (konec stránky), `^b` (konec oddílu), `^g` (obrázek), `^&` (vloží nalezený text v poli Nahradit) a `^c` (vloží obsah schránky včetně obrázku!).",
        "Typické hromadné čištění textu: vícenásobné mezery (`  ` → ` ` spuštěné opakovaně), prázdné odstavce (`^p^p` → `^p`), měkké zlomy po kopírování z e-mailu (`^l` → `^p`) nebo mezery před tečkou/čárkou (` ,` → `,`).",
        "Zástupné znaky (`Použít zástupné znaky`): aktivuje regulárním výrazům podobný režim se symboly `?` (jeden libovolný znak), `*` (libovolný řetězec), `<` a `>` (začátek a konec slova), `[0-9]` (číslice), `{2;}` (v českém Windows oddělovač `;` pro 2 a více opakování) a kulaté závorky `(výraz)` ukládající shodu do proměnných `\\1`, `\\2` pro přeskládání v poli `Nahradit čím`.",
        "Pozor na rozdíl `^p` vs. `^13`: při zaškrtnuté volbě `Použít zástupné znaky` kód `^p` v poli `Najít` nefunguje – v tomto režimu musíme konec odstavce zapsat kódem `^13` (a po skončení hledání nezapomenout zástupné znaky zase vypnout!)."
      ],
      priklady: [
        "Hromadné vložení pevných mezer za předložky: zapneme `Použít zástupné znaky`, do `Najít` napíšeme ` ([ksvzouiaKSVZOUIA]) ` (mezera před i za jednopísmennou předložkou/spojkou v závorce) a do `Nahradit` zapíšeme ` \\1^s` – jedním průchodem (s případnou kontrolou zkratek či římských čísel) navážeme stovky předložek.",
        "Prohození pořadí Jméno Příjmení na Příjmení, Jméno: se zapnutými zástupnými znaky hledáme `(<*>) (<*>)` a nahradíme za `\\2, \\1` – řetězec `Jan Novák` se změní na `Novák, Jan`.",
        "Hromadné přebarvování a záměna uvozovek: prázdné pole `Najít` s `Formát → Písmo: Modrá` nahradíme za `Formát → Písmo: Tmavě šedá + Tučné`; rovné uvozovky pak lze snadno vyhledat a nahradit přes `Automatický formát`."
      ]
    },
    {
      nadpis: "Propojení nástrojů a sledování změn v týmu",
      minuty: 1.5,
      body: [
        "Workflow před hromadnou korespondencí: cizí textový vzor nejprve očistíme pomocí `Ctrl+H` (`^l` → `^p`, odstranění dvojitých mezer), následně napojíme na excelovský zdroj, v náhledu ověříme formát dat/čísel (`\\@`, `\\#`) a u výsledného sloučeného souboru spustíme `F7`.",
        "Sledování změn a komentáře (`Ctrl+Shift+E`): na kartě `Revize → Sledování změn` Word barevně značí každou vsuvku a smazání s autorem a časem, aby je schvalovatel mohl tlačítky `Přijmout` či `Odmítnout` vyřídit.",
        "Porovnání a sloučení verzí (`Revize → Porovnat`): zapomněl-li kolega zapnout sledování změn a poslal upravenou kopii, nástroj `Porovnat` dva `.docx` soubory porovná a zobrazí veškeré rozdíly jako přehledné revize.",
        "Kombinace formuláře a korespondence: odpovědi sesbírané online formulářem `Microsoft Forms` vyexportujeme jedním klikem do `.xlsx` a ihned je použijeme jako vstup pro hromadnou korespondenci v MS Wordu pro tisk jmenných certifikátů.",
        "Bezpečné dokončení revizovaného dokumentu: před odesláním či zamčením formuláře musíme přijmout nebo odmítnout všechny změny (`Přijmout všechny změny`) a smazat interní komentáře (`Odstranit všechny komentáře`), jinak zůstanou skryté v souboru."
      ],
      priklady: [
        "Chyba prázdného pole v náhledu sloučeného textu: po sloučení dopisů spustíme `Ctrl+H` a vyhledáme dvě mezery za sebou (`  `), abychom odhalili místa, kde chybějící prostřední jméno nebo nepovinný titul vytvořil mezeru navíc.",
        "Odhalení neoznačených změn od klienta: klient poslal zpět návrh smlouvy bez zapnutého sledování změn; přes `Revize → Porovnat` vybereme náš originál a klientovu verzi a během vteřiny vidíme každé změněné číslo či slovo."
      ]
    },
    {
      nadpis: "Závěr – shrnutí automatizace a kontroly textu",
      minuty: 1,
      body: [
        "Časová úspora hromadné korespondence: rozlišení pěti typů výstupů (`Dopisy`, `E-maily`, `Obálky`, `Štítky` s `Aktualizovat štítky`, `Adresář`), použití pravidel `{ IF }` a formátování čísel přepínači `\\#`/`\\@` zvládne stovky dokumentů bez ručního přepisování.",
        "Spolehlivost řízených formulářů: povolení karty `Vývojář`, vložení moderních `ovládacích prvků obsahu`, uzamčení na `Vyplňování formulářů` a distribuce jako `.dotx` drží data i vzhled pevně pod kontrolou.",
        "Jazyková hygiena bez slepé důvěry: `Editor` (`F7`) s nastaveným jazykem textu, `CUSTOM.DIC` a `Tezaurus` (`Shift+F7`) zachytí většinu chyb, ale konečnou věcnou a významovou korekturu (`mě`/`mně`, `byl`/`bil`) dělá člověk.",
        "Mistrovství funkce `Najít a nahradit` (`Ctrl+H`): od prosté náhrady slov přes hromadnou změnu formátů a speciální znaky (`^p`, `^l`, `^t`, `^s`) až po zástupné znaky se zpětnými odkazy `\\1`, `\\2`.",
        "Maturitní kontrolní přehled: umět předvést napojení Excel tabulky do hromadné korespondence s podmínkou pro oslovení, vytvořit zamčený formulář s rozevíracím seznamem a pomocí `Ctrl+H` hromadně vyčistit text."
      ],
      priklady: [
        "Kompletní rozeslání maturitních certifikátů: excelovská tabulka se sloupcem `Prospel_vyznamenanim` a `Osloveni_5p` → šablona Wordu s polem `IF` („prospěl s vyznamenáním“ vs. „prospěl“) → kontrola náhledu → sloučení do PDF a kontrola přes `F7`.",
        "Dvoustupňová očista textu před sazbou: `Ctrl+H` vymaže `^l` → `^p`, `^p^p` → `^p` a dvojité mezery, pak zástupné znaky svážou jednopísmenné předložky pomocí `^s` a nakonec `F7` projde zbylé překlepy."
      ]
    }
  ],
  doplnujici: [
    "Popište celý postup tvorby hromadné korespondence od přípravy zdroje dat v MS Excelu až po `Dokončit a sloučit` – jaký je rozdíl mezi typem `Dopisy` a `Adresář`?",
    "Jak v hromadné korespondenci vyřešíte rozdílné oslovení pro muže a ženy (`Pravidla → Pokud...Pak...Jinak`), české 5. pády a opravíte americký formát data přeneseného z Excelu (`Alt+F9`)?",
    "Jak povolíte kartu `Vývojář`, jaké moderní `ovládací prvky obsahu` znáte a jakým přesným postupem formulář uzamknete, aby šlo jen vyplňovat pole bez poškození okolního textu?",
    "Proč někdy korektor pravopisu (`F7`) podtrhává naprosto správná česká slova a jaké chyby v češtině automatický korektor naopak vůbec neodhalí?",
    "Vysvětlete význam speciálních znaků `^p`, `^l`, `^t`, `^s` a `^c` v dialogu `Najít a nahradit` (`Ctrl+H`) a jak v něm hromadně změníte formát určitého slova či stylu bez přepsání textu?",
    "Uveďte příklad využití volby `Použít zástupné znaky` v `Ctrl+H` (např. svázání předložek pevnou mezerou nebo prohození jména a příjmení pomocí závorek `(...)` a `\\1`, `\\2`) a vysvětlete, proč v tomto režimu místo `^p` píšeme `^13`."
  ]
});
