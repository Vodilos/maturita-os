window.AS_QUIZ = window.AS_QUIZ || [];

/* ============================ 1. Druhy softwaru, licence, autorská práva, nápověda, ochrana dat ============================ */
window.AS_QUIZ.push({
  qid: 1,
  items: [
    {
      id: "1-01",
      typ: "abcd",
      otazka: "Která trojice správně přiřazuje konkrétní příklady ke kategoriím systémového, vývojového a aplikačního softwaru?",
      moznosti: [
        "Systémový: `MS Word`; vývojový: `Windows 11`; aplikační: `Visual Studio Code`",
        "Systémový: `Windows 11` a ovladače `*.sys`; vývojový: `Visual Studio Code` a `GCC`; aplikační: `MS Word` a `GIMP`",
        "Systémový: `Git` a `Python`; vývojový: `LibreOffice`; aplikační: `UEFI` a ovladače zařízení",
        "Systémový: `Adobe InDesign`; vývojový: `7-Zip`; aplikační: `Linux` a `BitLocker`"
      ],
      spravne: 1,
      vysvetleni: "Systémový software tvoří OS, firmware a ovladače. Vývojový slouží programátorům (`IDE`, překladače, verzování) a aplikační řeší konkrétní úlohy uživatele.",
      blok: 0
    },
    {
      id: "1-02",
      typ: "abcd",
      otazka: "Jaký je hlavní rozdíl mezi licencemi `Freeware`, `Trial` (`Shareware`) a `Demoverze`?",
      moznosti: [
        "`Freeware` má veřejný zdrojový kód pod `GPL`, `Trial` jej ukrývá a `Demoverze` stojí jednorázový poplatek.",
        "`Freeware` vyžaduje měsíční předplatné, `Trial` je navždy zdarma a `Demoverze` je určena jen pro školy.",
        "`Freeware` je zdarma bez časového limitu s uzavřeným kódem, `Trial` omezuje dobu zkoušení a `Demoverze` blokuje funkce či vkládá vodoznak.",
        "Všechny tři označují nelegální pirátské verze bez platné smlouvy `EULA`."
      ],
      spravne: 2,
      vysvetleni: "`Freeware` je bezplatný s uzavřeným kódem (často jen pro nekomerční užití). `Trial`/`Shareware` omezují zkušební dobu a `Demoverze` vypíná klíčové funkce.",
      blok: 1
    },
    {
      id: "1-03",
      typ: "pn",
      otazka: "Předplatné `Microsoft 365` funguje v modelu `SaaS` s průběžnými aktualizacemi funkcí a cloudem `OneDrive`, zatímco `Office 2024` představuje jednorázovou trvalou licenci bez nových funkcí do budoucna.",
      spravne: true,
      vysvetleni: "Model `SaaS` (`Software as a Service`) nabízí průběžný vývoj a instalaci na více zařízení za pravidelný poplatek. Trvalá licence platí pro danou verzi natrvalo, avšak bez budoucích funkčních novinek.",
      blok: 1
    },
    {
      id: "1-04",
      typ: "abcd",
      otazka: "Co se stane, pokud firma přímo začlení zdrojový kód pod silnou copyleftovou licencí `GNU GPL` do svého nového komerčního programu a chce jej šířit zákazníkům?",
      moznosti: [
        "Musí celý výsledný odvozený program uvolnit rovněž pod licencí `GNU GPL` včetně zdrojového kódu.",
        "Stačí uvést autora v nápovědě a vlastní kód může ponechat přísně tajný.",
        "Licence `GNU GPL` zakazuje jakýkoli komerční prodej a distribuci firmám.",
        "Kód pod `GNU GPL` se po pěti letech automaticky mění na `Public Domain`."
      ],
      spravne: 0,
      vysvetleni: "Silná copyleftová licence `GNU GPL` vyžaduje, aby každé odvozené a dále šířené dílo zachovalo stejnou licenci včetně přístupu ke zdrojovému kódu. U permisivních licencí (`MIT`, `BSD`) tato povinnost není.",
      blok: 2
    },
    {
      id: "1-05",
      typ: "abcd",
      otazka: "Co přesně povoluje a zakazuje fotografie označená licencí Creative Commons `CC BY-NC-ND`?",
      moznosti: [
        "Dovoluje komerční prodej bez uvedení autora i ořez pro leták.",
        "Dovoluje libovolné úpravy a fotomontáže, pokud výsledné dílo vyjde pod `GPL`.",
        "Zakazuje jakékoliv stažení obrázku, povoluje pouze prohlížení online.",
        "Povoluje bezplatné sdílení s uvedením autora (`BY`), ale zakazuje komerční užití (`NC`) i jakékoli úpravy či odvozená díla (`ND`)."
      ],
      spravne: 3,
      vysvetleni: "Moduly `CC` znamenají `BY` (uvést autora), `NC` (nekomerční užití) a `ND` (nezpracovávat). Takovou fotografii nelze použít v reklamě ani ořezávat či přebarvovat.",
      blok: 2
    },
    {
      id: "1-06",
      typ: "karta",
      otazka: "Jaký je rozdíl mezi licencováním `per-device`, `per-user` a plovoucí síťovou licencí (`floating`)?",
      odpoved: "Licence `per-device` je vázána na konkrétní počítač, `per-user` opravňuje jednu konkrétní osobu na více jejích zařízeních a `floating` licence dovoluje instalaci na více strojů, přičemž licenční server hlídá jen maximální počet současně běžících instancí.",
      blok: 2
    },
    {
      id: "1-07",
      typ: "abcd",
      otazka: "Co povoluje oprávněnému uživateli `§ 66` českého `autorského zákona č. 121/2000 Sb.` u počítačových programů?",
      moznosti: [
        "Nainstalovat zakoupenou licenci pro jedno PC na všechny počítače v rodině.",
        "Pořídit jednu záložní kopii nutnou k provozu, studovat chování programu a výjimečně dekompilovat rozhraní jen pro dosažení interoperability.",
        "Stáhnout si libovolný komerční program z internetu zdarma pro vlastní studijní potřebu podle `§ 30`.",
        "Odstranit protikopírovací ochranu `DRM` a poslat kopii kamarádovi."
      ],
      spravne: 1,
      vysvetleni: "Zákonná výjimka `§ 66 AZ` dovoluje oprávněnému držiteli licence zhotovit jednu záložní kopii a řešit interoperabilitu. Volné užití pro osobní potřebu dle `§ 30` se na počítačové programy vůbec nevztahuje.",
      blok: 3
    },
    {
      id: "1-08",
      typ: "pn",
      otazka: "Stažení a instalace nelegálního komerčního softwaru s crackem výhradně pro domácí školní procvičování je podle `§ 30` českého autorského zákona zcela legální.",
      spravne: false,
      vysvetleni: "Volné užití pro osobní potřebu (`§ 30 AZ`) platí pro filmy či hudbu, nikoli však pro počítačové programy a elektronické databáze. Nelegální užití softwaru zakládá náhradu škody i trestní odpovědnost dle `§ 270 TZ`.",
      blok: 3
    },
    {
      id: "1-09",
      typ: "abcd",
      otazka: "Jak dlouho trvají majetková autorská práva v ČR a kdo je ze zákona vykonává u zaměstnaneckého díla (`§ 58 AZ`)?",
      moznosti: [
        "Trvají `10 let` od vydání; vykonává je vždy stát.",
        "Trvají `50 let` po smrti autora; vykonává je výhradně autor i po odchodu ze zaměstnání.",
        "Trvají po celý život autora a `70 let` po jeho smrti; u zaměstnaneckého díla je vykonává zaměstnavatel.",
        "Trvají navždy a po smrti autora přecházejí povinně do `Creative Commons`."
      ],
      spravne: 2,
      vysvetleni: "Majetková práva trvají za života autora plus `70 let` po jeho smrti (osobnostní práva jsou nepřevoditelná). Vytvoří-li zaměstnanec dílo při plnění pracovních úkolů, vykonává majetková práva zaměstnavatel.",
      blok: 3
    },
    {
      id: "1-10",
      typ: "karta",
      otazka: "Jak jsou rozděleny úrovně technické podpory `L1–L3` na firemním helpdesku a co vyjadřuje smlouva `SLA`?",
      odpoved: "Úroveň `L1` řeší první kontakt, hesla a základní návody, `L2` pokročilou konfiguraci a diagnostiku a `L3` vývojáře či úzké specialisty. Smlouva `SLA` garantuje maximální dobu reakce a vyřešení požadavku.",
      blok: 4
    },
    {
      id: "1-11",
      typ: "abcd",
      otazka: "Která dvojice klávesových zkratek v MS Office a Windows slouží pro otevření kontextové nápovědy a spuštění aplikace `Rychlý pomocník` pro vzdálenou pomoc?",
      moznosti: [
        "`F1` pro kontextovou nápovědu a `Win+Ctrl+Q` pro `Rychlého pomocníka`",
        "`F7` pro kontextovou nápovědu a `Ctrl+Alt+Del` pro `Rychlého pomocníka`",
        "`Alt+F9` pro kontextovou nápovědu a `Win+L` pro `Rychlého pomocníka`",
        "`Ctrl+H` pro kontextovou nápovědu a `Win+Shift+S` pro `Rychlého pomocníka`"
      ],
      spravne: 0,
      vysvetleni: "Klávesa `F1` spouští vestavěnou nápovědu programu (v MS 365 doplněnou polem `Alt+Q`) a `Win+Ctrl+Q` otevírá `Rychlého pomocníka` pro bezpečné sdílení obrazovky přes kód.",
      blok: 4
    },
    {
      id: "1-12",
      typ: "pn",
      otazka: "Závažný únik osobních údajů musí správce podle nařízení `GDPR` nahlásit dozorovému úřadu (`ÚOOÚ`) nejpozději do `72 hodin` od jeho zjištění.",
      spravne: true,
      vysvetleni: "Nařízení EU `2016/679` (`GDPR`) ukládá správci ohlásit bezpečnostní incident s rizikem pro práva občanů ÚOOÚ do `72 hodin`. V ČR dohlíží na dodržování Úřad pro ochranu osobních údajů.",
      blok: 5
    },
    {
      id: "1-13",
      typ: "abcd",
      otazka: "Co v moderním zálohovacím pravidle `3-2-1-1-0` znamenají poslední dvě číslice `1` a `0`?",
      moznosti: [
        "`1` heslo pro všechny zálohy a `0` komprese souborů.",
        "`1` cloudovou synchronizaci `OneDrive` a `0` externích disků.",
        "`1` roční archiv a `0` přírůstkových kopií.",
        "`1` kopii odpojenou od sítě (`offline`) nebo neměnnou (`immutable`) proti ransomwaru a `0` chyb při testu obnovy."
      ],
      spravne: 3,
      vysvetleni: "Rozšířené pravidlo `3-2-1-1-0` vyžaduje 3 kopie, 2 typy médií, 1 kopii mimo budovu, 1 kopii nedosažitelnou pro ransomware (`offline`/`immutable`) a 0 chyb při pravidelném testování obnovy.",
      blok: 6
    },
    {
      id: "1-14",
      typ: "karta",
      otazka: "Proč před odesláním `.docx` dokumentu mimo firmu spouštíme nástroj `Soubor → Informace → Kontrola dokumentu`?",
      odpoved: "Odstraní skrytá metadata, která v souboru automaticky zůstávají, například jméno autora, název organizace, interní komentáře, historii revizí nebo oříznuté části obrázků.",
      blok: 5
    }
  ]
});

/* ============================ 2. MS Word – nastavení, typografie, písmo, odstavce, sloupce, styly, rozvržení, záhlaví/zápatí ============================ */
window.AS_QUIZ.push({
  qid: 2,
  items: [
    {
      id: "2-01",
      typ: "abcd",
      otazka: "Co přesně zobrazí zapnutí netisknutelných znaků `¶` (`Zobrazit vše`, zkratka `Ctrl+Shift+8`) pro pevnou mezeru, tabulátor a ruční zalomení řádku?",
      moznosti: [
        "Pevnou mezeru jako kroužek `°`, tabulátor jako šipku `→` a ruční zalomení řádku jako zalomenou šipku `↵`.",
        "Pevnou mezeru jako tečku `·`, tabulátor jako `¶` a zalomení řádku jako hvězdičku `*`.",
        "Všechny mezery i tabulátory jako prázdné červené rámečky.",
        "Pouze konce stránek a oddílů bez zobrazení mezer."
      ],
      spravne: 0,
      vysvetleni: "Tlačítko `¶` zobrazí běžnou mezeru jako `·`, pevnou mezeru jako `°`, tabulátor jako `→`, konec odstavce jako `¶` a měkké zalomení (`Shift+Enter`) jako `↵`.",
      blok: 0
    },
    {
      id: "2-02",
      typ: "abcd",
      otazka: "Kde je podle české typografické normy `ČSN 01 6910` nutné vložit pevnou mezeru (`Ctrl+Shift+Mezerník`)?",
      moznosti: [
        "Před každou tečku a čárku v souvětí.",
        "Uvnitř závorek mezi závorku a první písmeno.",
        "Za neslabičné předložky (`k`, `s`, `v`, `z`), mezi číslo a jednotku (`25 kg`, `50 %`) a v datech (`9. 12. 2026`).",
        "Mezi každou desátou mezeru v odstavci zarovnaném na střed."
      ],
      spravne: 2,
      vysvetleni: "Pevná mezera zabraňuje nevhodnému rozdělení řádku za jednopísmennými předložkami a mezi číslem a jednotkou, v datech či u titulů (`Ing. Novák`).",
      blok: 1
    },
    {
      id: "2-03",
      typ: "pn",
      otazka: "Podle české typografie znamená zápis `50 %` s mezerou přídavné jméno padesátiprocentní a číselný rozsah se píše s krátkým spojovníkem a mezerami (`str. 10 - 15`).",
      spravne: false,
      vysvetleni: "Zápis `50 %` s mezerou znamená podstatné jméno padesát procent, kdežto `50%` bez mezery je padesátiprocentní. Rozsahy se píší bez mezer delší pomlčkou `–` (`str. 10–15`).",
      blok: 1
    },
    {
      id: "2-04",
      typ: "karta",
      otazka: "Jaký je rozdíl mezi spojovníkem `-`, pomlčkou `–` (`Alt+0150` / `Ctrl+-` na NumPadu) a nezlomitelným spojovníkem (`Ctrl+Shift+-`)?",
      odpoved: "Spojovník `-` spojuje složená slova a dělí slova bez mezer (`Wi-Fi`), pomlčka `–` slouží jako větná vsuvka s mezerami nebo rozsah bez mezer (`2020–2026`) a nezlomitelný spojovník brání rozdělení výrazu na konci řádku (`IČO-123`).",
      blok: 1
    },
    {
      id: "2-05",
      typ: "abcd",
      otazka: "Jakými klávesovými zkratkami nastavíte v MS Wordu horní index (`m²`), dolní index (`H₂O`) a odstraníte veškeré ruční formátování písma?",
      moznosti: [
        "`Ctrl+Shift+B` / `Ctrl+B` / `Ctrl+Q`",
        "`Ctrl+Shift+=` (horní index) / `Ctrl+=` (dolní index) / `Ctrl+Mezerník` (vymazat formát písma)",
        "`Ctrl+M` / `Ctrl+T` / `Shift+F3`",
        "`Alt+=` / `Ctrl+D` / `Ctrl+E`"
      ],
      spravne: 1,
      vysvetleni: "`Ctrl+Shift+=` zapíná horní index, `Ctrl+=` dolní index a `Ctrl+Mezerník` smaže přímé znakové formátování (zatímco `Ctrl+Q` maže přímé formátování odstavce).",
      blok: 2
    },
    {
      id: "2-06",
      typ: "abcd",
      otazka: "Které nastavení v dialogu `Písmo` (`Ctrl+D`) zobrazí malá písmena jako zmenšené verze velkých písmen téhož řezu a která zkratka cyklicky mění velikost písmen vybraného slova?",
      moznosti: [
        "`Všechna velká` a zkratka `Ctrl+Shift+U`",
        "`Prostrkání` a zkratka `F4`",
        "`Ligatury` a zkratka `Alt+X`",
        "`Kapitálky` (`Small Caps`) a zkratka `Shift+F3`"
      ],
      spravne: 3,
      vysvetleni: "`Kapitálky` zachovávají typografickou proporci počátečního velkého písmene a snížených verzálek u ostatních znaků. Zkratka `Shift+F3` přepíná mezi `malá`, `VELKÁ` a `První Velké`.",
      blok: 2
    },
    {
      id: "2-07",
      typ: "abcd",
      otazka: "Jaký je rozdíl mezi odsazením `První řádek` a `Předsazení` (`Ctrl+T`) v nastavení odstavce?",
      moznosti: [
        "`První řádek` posune doprava jen první řádek odstavce; `Předsazení` nechá první řádek vlevo a odsadí doprava druhý a všechny další řádky.",
        "`První řádek` zarovná text na střed a `Předsazení` do bloku.",
        "`První řádek` přidá prázdný odstavec před nadpis a `Předsazení` za nadpis.",
        "Oba pojmy znamenají totéž, pouze se přepínají mezi výškou a šířkou papíru."
      ],
      spravne: 0,
      vysvetleni: "Odsazení prvního řádku se používá v souvislém textu místo tabulátoru. Předsazení (`Ctrl+T`) ponechá první řádek čnít vlevo, což se hodí pro seznamy literatury a definice.",
      blok: 3
    },
    {
      id: "2-08",
      typ: "pn",
      otazka: "Volba `Kontrola osamocených řádků` brání ponechání jednoho osamělého řádku odstavce na konci nebo začátku stránky (`vdova`/`sirotek`) a volba `Svázat s následujícím` zabrání odtržení nadpisu od prvního odstavce pod ním.",
      spravne: true,
      vysvetleni: "Obě volby na kartě `Tok textu a stránky` v dialogu `Odstavec` automaticky přesunou řádek či nadpis na další stranu bez nutnosti vkládat ruční konce stránek.",
      blok: 3
    },
    {
      id: "2-09",
      typ: "karta",
      otazka: "Jak v MS Wordu vyrovnáte délku dvousloupcového článku tak, aby na poslední stránce končily oba sloupce stejně vysoko?",
      odpoved: "Umístíte kurzor bezprostředně za konec textu v posledním sloupci a vložíte `Rozložení → Konce → Nepřetržitý` (`Nepřetržitý konec oddílu`), čímž Word text rozdělí rovnoměrně mezi oba sloupce.",
      blok: 4
    },
    {
      id: "2-10",
      typ: "abcd",
      otazka: "Co znamená vlastnost stylu `Založeno na: Normální` a jak správně nastavíte automatické víceúrovňové číslování kapitol `1.`, `1.1`, `1.1.1`?",
      moznosti: [
        "Styl zkopíruje barvu motivu jednou provždy; číslování zapíšeme ručně před nadpis.",
        "Styl dědí pouze okraje stránky; číslování se zapíná na kartě `Zobrazení`.",
        "Styl dědí změny provedené v rodičovském stylu `Normální`; víceúrovňové číslování pak přes `Definovat nový víceúrovňový seznam` propojíme každou úrovní se styly `Nadpis 1–3`.",
        "Styl zakáže jakékoli ruční úpravy; číslování se dělá tabulátory."
      ],
      spravne: 2,
      vysvetleni: "Díky dědičnosti (`Založeno na`) stačí změnit písmo ve stylu `Normální` a upraví se i podřízené styly. Propojením úrovní seznamu se styly `Nadpis 1–3` zajistíme automatické přečíslování při přesunech kapitol.",
      blok: 5
    },
    {
      id: "2-11",
      typ: "abcd",
      otazka: "Jakým postupem umístíte doprostřed dokumentu orientovaného `Na výšku` jednu jedinou stránku orientovanou `Na šířku` pro širokou tabulku?",
      moznosti: [
        "Vložíte před tabulku i za ni obyčejný `Konec stránky` (`Ctrl+Enter`) a přepnete orientaci.",
        "Vložíte před tabulku i za ni `Konec oddílu (Další stránka)` a u prostředního oddílu přepnete `Orientace → Na šířku`.",
        "Tabulku otočíte nástrojem `Směr textu` na `90°` bez konce oddílu.",
        "Vytvoříte dva samostatné soubory `.docx` a spojíte je při tisku."
      ],
      spravne: 1,
      vysvetleni: "Orientace papíru, okraje a záhlaví jsou vlastnosti oddílu, nikoli jednotlivé stránky. Proto musí před i za širokou stranou ležet `Konec oddílu (Další stránka)`.",
      blok: 6
    },
    {
      id: "2-12",
      typ: "pn",
      otazka: "Chcete-li v prvním oddílu odstranit zápatí s číslem stránky, musíte nejprve smazat číslo v 1. oddílu a teprve potom v 2. oddílu vypnout `Propojit s předchozím`.",
      spravne: false,
      vysvetleni: "Dokud je ve 2. oddílu zapnuté `Propojit s předchozím`, smaže odstranění zápatí v 1. oddílu i zápatí v oddílu druhém. Nejprve je nutné přejít do 2. oddílu, tlačítko `Propojit s předchozím` VYPNOUT a pak teprve mazat v 1. oddílu.",
      blok: 6
    },
    {
      id: "2-13",
      typ: "abcd",
      otazka: "K čemu slouží v nastavení stránky volba `Zrcadlové okraje`?",
      moznosti: [
        "Vytiskne text obráceně zrcadlově pro nažehlovací fólie.",
        "Nastaví na všech čtyřech stranách papíru přesně stejný okraj `2,5 cm`.",
        "Skryje záhlaví a zápatí na úplně první stránce dokumentu.",
        "Přepne levý a pravý okraj na `Vnitřní` (s prostorem pro vazbu) a `Vnější` při oboustranném knižním tisku."
      ],
      spravne: 3,
      vysvetleni: "`Zrcadlové okraje` zajistí, aby při oboustranném tisku byl širší vnitřní okraj na hřbetu vždy na správné straně listu (vlevo u liché, vpravo u sudé stránky).",
      blok: 6
    },
    {
      id: "2-14",
      typ: "karta",
      otazka: "Jak v záhlaví dokumentu zobrazíte na každé stránce název právě probírané hlavní kapitoly automaticky bez vytváření oddílu pro každou kapitolu?",
      odpoved: "Vložíte do záhlaví dynamické pole `StyleRef` (`Vložení → Rychlé části → Pole → StyleRef`) navázané na styl `Nadpis 1`, které si samo přečte název aktuální kapitoly na dané stránce.",
      blok: 6
    }
  ]
});

/* ============================ 3. MS Word – šablony, export/import dat, tabulátory, tabulky ============================ */
window.AS_QUIZ.push({
  qid: 3,
  items: [
    {
      id: "3-01",
      typ: "abcd",
      otazka: "Co se stane v Průzkumníku Windows při běžném dvojkliku na soubor šablony `.dotx` a jak samotnou šablonu upravíte?",
      moznosti: [
        "Otevře se přímo originál šablony k úpravám; pro nový dokument je nutné použít kopírování souboru.",
        "Vytvoří se nový nepojmenovaný dokument (`Dokument1.docx`) podle vzoru šablony a originál zůstane chráněn; šablonu upravíte přes `Pravý klik → Otevřít` nebo zevnitř Wordu přes `Soubor → Otevřít`.",
        "Word zobrazí chybu, protože šablony `.dotx` nelze v Průzkumníku vůbec otevírat.",
        "Soubor se automaticky převede na čistý text `.txt`."
      ],
      spravne: 1,
      vysvetleni: "Výchozí akce při dvojkliku na `.dotx`/`.dotm` je `Nový`, nikoli `Otevřít`. Chcete-li změnit samotnou šablonu, musíte použít kontextovou volbu `Otevřít`.",
      blok: 1
    },
    {
      id: "3-02",
      typ: "pn",
      otazka: "Přejmenování či smazání souboru `Normal.dotm` v `%AppData%\\Microsoft\\Templates\\` při zavřeném Wordu donutí aplikaci při příštím startu vytvořit novou čistou výchozí šablonu.",
      spravne: true,
      vysvetleni: "Do `Normal.dotm` se ukládají výchozí styly, okraje a písmo prázdného dokumentu (`Ctrl+N`). Její přejmenování je nejrychlejší cestou, jak napravit omylem uložené formátování do výchozí šablony.",
      blok: 1
    },
    {
      id: "3-03",
      typ: "abcd",
      otazka: "Jakou vnitřní strukturu má nativní formát `.docx`, jaký formát zaručuje dlouhodobou archivaci včetně povinného vložení písem a jaké kódování použít u `.txt` s češtinou?",
      moznosti: [
        "`.docx` je komprimovaný `ZIP` archiv s XML soubory, pro archivaci slouží norma `PDF/A` a pro `.txt` s diakritikou kódování `UTF-8`.",
        "`.docx` je nekomprimovaný binární proud, pro archivaci slouží `.rtf` a pro `.txt` kódování `ASCII`.",
        "`.docx` je databáze `.mdb`, pro archivaci slouží `.odt` a pro `.txt` kódování `Base64`.",
        "`.docx` ukládá jen rastrové obrázky stran, pro archivaci slouží `.dotm` a pro `.txt` kódování `ISO-8859-1`."
      ],
      spravne: 0,
      vysvetleni: "Formát OOXML (`.docx`) je ZIP archiv obsahující `word/document.xml` a styly. `PDF/A` vyžaduje vložení všech fontů a `UTF-8` bezpečně uchová českou diakritiku.",
      blok: 2
    },
    {
      id: "3-04",
      typ: "abcd",
      otazka: "Jaký je rozdíl mezi vložením excelovské tabulky do Wordu jako `vložený objekt` oproti volbě `propojený objekt` (`OLE`)?",
      moznosti: [
        "Vložený objekt nejde vůbec upravit; propojený objekt se změní na prostý text.",
        "Vložený objekt smaže původní soubor `.xlsx`; propojený objekt vytvoří dvě kopie.",
        "Mezi oběma možnostmi není žádný rozdíl, obě ukládají pouze snímek obrazovky.",
        "Vložený objekt si nese kopii dat uvnitř `.docx` nezávisle na zdroji; propojený objekt čerpá ze zdrojového `.xlsx` a při jeho změně se ve Wordu aktualizuje."
      ],
      spravne: 3,
      vysvetleni: "Dynamické propojení (`Propojit a použít cílové styly`) zachovává vazbu na původní `.xlsx` sešit (vyžaduje však jeho dostupnost v cestě). Vložený objekt zvětší `.docx`, ale je soběstačný.",
      blok: 2
    },
    {
      id: "3-05",
      typ: "karta",
      otazka: "Vyjmenujte všech pět typů tabulátorových zarážek v MS Wordu a vysvětlete účel `vodících znaků`.",
      odpoved: "Existuje tabulátor `Levý`, `Na střed`, `Pravý`, `Desetinný` (zarovnává pod desetinnou čárku) a `Svislá čára` (vykreslí linku bez stisku `Tab`). `Vodící znaky` vyplňují mezeru před zarážkou tečkami, pomlčkami nebo plnou linkou.",
      blok: 3
    },
    {
      id: "3-06",
      typ: "abcd",
      otazka: "Jak v ceníku srovnáte částky `12,50 Kč` a `1 450,00 Kč` přesně pod desetinnou čárku a jak vložíte tabulátor uvnitř buňky tabulky?",
      moznosti: [
        "Pravým tabulátorem; uvnitř buňky stačí stisknout `Tab`.",
        "Svislou čarou; uvnitř buňky stiskneme `Alt+Tab`.",
        "Desetinným tabulátorem; uvnitř buňky tabulky vložíme skutečný tabulátor zkratkou `Ctrl+Tab`.",
        "Mezerníkem při zapnutém zarovnání do bloku; uvnitř buňky `Shift+Tab`."
      ],
      spravne: 2,
      vysvetleni: "Desetinný tabulátor (`┴·`) srovnává čísla přesně podle desetinné čárky. Protože `Tab` v tabulce skáče do další buňky, pro zarážku uvnitř buňky slouží `Ctrl+Tab`.",
      blok: 3
    },
    {
      id: "3-07",
      typ: "pn",
      otazka: "Stisk klávesy `Tab` uvnitř buňky tabulky vloží znak tabulátoru `→` a zarovná text na nejbližší tabulátorovou zarážku v téže buňce.",
      spravne: false,
      vysvetleni: "Běžný stisk `Tab` přesune kurzor do další buňky tabulky (a v poslední buňce přidá nový řádek). Pro vložení tabulátoru uvnitř buňky je nutné použít `Ctrl+Tab`.",
      blok: 3
    },
    {
      id: "3-08",
      typ: "abcd",
      otazka: "Jak nejrychleji převedete vložené řádky z `.csv` souboru tvaru `Novák;Jan;IT4` na řádnou tabulku v MS Wordu?",
      moznosti: [
        "Označíte text a zvolíte `Vložení → Tabulka → Převést text na tabulku` s oddělovačem `Jiný: ;`.",
        "Ručně nahradíte všechny středníky novými odstavci a vložíte prázdnou mřížku.",
        "Nakreslíte tabulku tužkou kolem každého slova zvlášť.",
        "Převedete soubor na `.pdf` a otevřete jej znovu."
      ],
      spravne: 0,
      vysvetleni: "Příkaz `Převést text na tabulku` rozpozná konce řádků a zvolený oddělovač (středník, tabulátor, čárka) a během sekundy vytvoří přesnou mřížku buněk.",
      blok: 4
    },
    {
      id: "3-09",
      typ: "abcd",
      otazka: "Jaký je rozdíl mezi stiskem klávesy `Delete` a `Backspace` při označeném celém řádku tabulky a co provede `Tab` v úplně poslední buňce tabulky?",
      moznosti: [
        "Obě klávesy řádek smažou; `Tab` vyskočí pod tabulku.",
        "`Delete` vymaže pouze text uvnitř buněk, kdežto `Backspace` odstraní celý řádek ze struktury tabulky; `Tab` v poslední buňce přidá na konec tabulky nový řádek.",
        "`Delete` odstraní řádek a `Backspace` vymaže jen obsah; `Tab` přesune kurzor do první buňky.",
        "Obě klávesy vymažou jen obsah; nový řádek lze přidat pouze přes kontextové menu."
      ],
      spravne: 1,
      vysvetleni: "Častou začátečnickou chybou je stisk `Delete` ve snaze smazat přebytečný řádek – řádek zůstane prázdný. Strukturní smazání provede `Backspace` nebo `Rozložení → Odstranit`.",
      blok: 4
    },
    {
      id: "3-10",
      typ: "abcd",
      otazka: "Které dvě volby zajistí čitelnost dlouhé tabulky přecházející přes více stránek?",
      moznosti: [
        "`Sloučit buňky` a `Rozložit výšku řádků rovnoměrně`",
        "`Směr textu` a `Zobrazit mřížku`",
        "`Opakovat řádky záhlaví` (na kartě `Rozložení`) a `Nepovolit rozdělení řádku na více stránek` (ve `Vlastnostech tabulky`)",
        "`Přizpůsobit obsahu` a `Rozdělit tabulku`"
      ],
      spravne: 2,
      vysvetleni: "`Opakovat řádky záhlaví` automaticky zopakuje hlavičku nahoře na každé další straně. Zákaz rozdělení řádku zabrání nechtěnému rozseknutí jedné položky napůl přes zlom stránky.",
      blok: 4
    },
    {
      id: "3-11",
      typ: "karta",
      otazka: "Jak v buňce tabulky Wordu sečtete čísla nad ní (např. `=SUM(ABOVE)`) a proč si musíte dát pozor po úpravě některého z čísel?",
      odpoved: "Použijete příkaz `Rozložení → Vzorec` se zápisem `=SUM(ABOVE)`. Na rozdíl od MS Excelu se vzorec ve Wordu při změně čísel nepřepočítá sám, musíte jej ručně aktualizovat klávesou `F9`.",
      blok: 5
    },
    {
      id: "3-12",
      typ: "pn",
      otazka: "Při abecedním či číselném řazení údajů v tabulce příkazem `Rozložení → Seřadit` musíte zapnout přepínač `Řádek záhlaví`, aby se první řádek s názvy sloupců nezařadil mezi data.",
      spravne: true,
      vysvetleni: "Když je aktivní volba `Můj seznam obsahuje: Řádek záhlaví`, Word první řádek ponechá nahoře a navíc podle jeho názvů pojmenuje rozbalovací nabídky třídících klíčů.",
      blok: 5
    },
    {
      id: "3-13",
      typ: "abcd",
      otazka: "Co pomůže, když za tabulkou vyplňující celou stránku vznikne zdánlivě nesmazatelná prázdná poslední strana dokumentu?",
      moznosti: [
        "Smazat samotný odstavec `¶` za tabulkou klávesou `Delete`.",
        "Převést tabulku na text.",
        "Zapnout volbu `Jiné na první stránce`.",
        "Zapnout `¶` a osamělému koncovému odstavci `¶` na prázdné straně zmenšit velikost písma na `1 pt` (nebo lehce zmenšit výšku posledního řádku tabulky)."
      ],
      spravne: 3,
      vysvetleni: "Za každou tabulkou musí ve Wordu existovat alespoň jeden odstavec `¶`, který nelze smazat. Zmenšením jeho velikosti na `1 pt` se odstavec vejde pod tabulku na původní stranu.",
      blok: 6
    },
    {
      id: "3-14",
      typ: "karta",
      otazka: "Co znamená popisek `[Režim kompatibility]` v záhlaví okna Wordu po otevření staršího `.doc` souboru a jak jej odstraníte?",
      odpoved: "Omezuje nové funkce moderního formátu OOXML kvůli zachování chování starého `.doc` (Word 97–2003). Odstraníte jej převodem na moderní `.docx` přes `Soubor → Informace → Převést`.",
      blok: 2
    }
  ]
});

/* ============================ 4. MS Word – vkládání objektů, hypertextový odkaz, záložky, křížový odkaz ============================ */
window.AS_QUIZ.push({
  qid: 4,
  items: [
    {
      id: "4-01",
      typ: "abcd",
      otazka: "Jaký je hlavní rozdíl mezi umístěním obrázku `V textu` (`In Line with Text`) a plovoucím režimem obtékání (`Čtverec` / `Těsně`)?",
      moznosti: [
        "Obrázek `V textu` se chová jako součást řádku odstavce v pevném pořadí a hodí se do odborných prací; plovoucí objekt má kotvu `⚓` k odstavci a lze s ním volně hýbat po stránce.",
        "Obrázek `V textu` nejde zmenšit, kdežto plovoucí objekt ano.",
        "Plovoucí obrázek nesmí mít titulek, kdežto `V textu` může být pouze černobílý.",
        "`V textu` umožňuje vložení obrázku za text jako vodoznak."
      ],
      spravne: 0,
      vysvetleni: "V dlouhých dokumentech je režim `V textu` stabilní a při dopisování odstavců obrázek nikam neodskočí. Plovoucí obtékání se hodí spíše do letáků, časopisů a pozvánek.",
      blok: 0
    },
    {
      id: "4-02",
      typ: "abcd",
      otazka: "Která trojice obrazových formátů nejlépe odpovídá fotografii, snímku obrazovky s ostrým textem a škálovatelné ikoně?",
      moznosti: [
        "Fotografie: `SVG`; screenshot: `JPG`; ikona: `BMP`",
        "Fotografie: `PNG`; screenshot: `GIF`; ikona: `JPG`",
        "Fotografie: `JPG`; screenshot/průhlednost: `PNG`; škálovatelná vektorová ikona: `SVG`",
        "Fotografie: `PDF`; screenshot: `SVG`; ikona: `JPG`"
      ],
      spravne: 2,
      vysvetleni: "`JPG` efektivně komprimuje plynulé přechody fotografií, `PNG` uchová ostrý text a průhlednost bez ztrátových artefaktů a vektorový `SVG` lze libovolně zvětšovat bez rozpixelování.",
      blok: 1
    },
    {
      id: "4-03",
      typ: "pn",
      otazka: "Pouhé oříznutí velké fotografie nástrojem `Formát obrázku → Oříznout` okamžitě smaže oříznuté okraje a zmenší velikost souboru `.docx`.",
      spravne: false,
      vysvetleni: "Word ve výchozím nastavení uchovává oříznuté okraje v souboru pro případné pozdější vrácení. Ke skutečnému odstranění a zmenšení souboru je nutné spustit `Komprimovat obrázky` se zaškrtnutou volbou `Odstranit oříznuté oblasti obrázků`.",
      blok: 1
    },
    {
      id: "4-04",
      typ: "karta",
      otazka: "Které volby v dialogu `Komprimovat obrázky` zaručí zmenšení velikosti všech obrázků v dokumentu i po jejich oříznutí?",
      odpoved: "Zrušíte zaškrtnutí volby `Použít pouze pro tento obrázek`, necháte zapnuté `Odstranit oříznuté oblasti obrázků` a zvolíte cílové rozlišení (např. `Web 150 ppi` nebo `E-mail 96 ppi`).",
      blok: 1
    },
    {
      id: "4-05",
      typ: "abcd",
      otazka: "Jak v `Textovém podokně` diagramu `SmartArt` posunete položku na nižší úroveň hierarchie (podřízený uzel) a zpět na vyšší úroveň?",
      moznosti: [
        "Klávesami `Ctrl+M` a `Ctrl+Q`",
        "Klávesou `Tab` (nižší úroveň) a `Shift+Tab` (vyšší úroveň)",
        "Klávesami `F5` a `F9`",
        "Klávesami `Enter` a `Delete`"
      ],
      spravne: 1,
      vysvetleni: "`Textové podokno` funguje jako odrážková osnova – `Enter` přidá uzel na stejné úrovni, `Tab` jej zanoří a `Shift+Tab` jej vrátí o úroveň výš.",
      blok: 2
    },
    {
      id: "4-06",
      typ: "abcd",
      otazka: "Jak zajistíte přetékání textu z jednoho textového pole do druhého a jak udržíte složitější schéma z mnoha šipek a tvarů pohromadě?",
      moznosti: [
        "Řetězení přes `Křížový odkaz`; schéma drží `Vodoznak`.",
        "Řetězení přes `Ctrl+K`; schéma drží `Svázat řádky`.",
        "Řetězení není ve Wordu možné; tvary lze jen zkopírovat do Malování.",
        "Řetězení přes `Formát obrazce → Vytvořit propojení`; tvary sjednotíme vložením do `Kreslicího plátna` nebo seskupením `Seskupit` (`Ctrl+G`)."
      ],
      spravne: 3,
      vysvetleni: "`Vytvořit propojení` propojí tok textu mezi boxy i přes stránky. `Nové kreslicí plátno` a funkce `Seskupit` (`Ctrl+G`) chrání schéma před rozpadem při úpravě okolního textu.",
      blok: 3
    },
    {
      id: "4-07",
      typ: "pn",
      otazka: "Podržíte-li při tažení myší při kreslení obrazce klávesu `Shift`, Word vynutí přesný čtverec, kruh nebo čáru pod úhlem násobků `15°/45°`.",
      spravne: true,
      vysvetleni: "Klávesa `Shift` při kreslení uzamkne poměr stran `1:1` u obdélníku a elipsy nebo přesné kroky úhlů u přímek a šipek; klávesa `Ctrl` kreslí symetricky ze středu.",
      blok: 3
    },
    {
      id: "4-08",
      typ: "abcd",
      otazka: "Které klávesové zkratky otevřou `Editor rovnic` a převedou napsaný hexadecimální kód na znak `Unicode` přímo v textu?",
      moznosti: [
        "`Alt+=` otevře editor rovnic a `Alt+X` převede předchozí hexadecimální kód (např. `20AC` na `€`).",
        "`Ctrl+=` otevře editor rovnic a `Ctrl+Shift+X` převede kód Unicode.",
        "`Shift+F7` otevře editor rovnic a `Alt+F9` převede kód Unicode.",
        "`Ctrl+Shift+F5` otevře editor rovnic a `F1` převede kód Unicode."
      ],
      spravne: 0,
      vysvetleni: "Editor rovnic spouští `Alt+=` (a podporuje lineární zápis `a/b`, `x^2` či `\\sqrt(x)`). Kombinace `Alt+X` za kódem jako `20AC` nebo `2264` jej ihned změní na znak `€` nebo `≤`.",
      blok: 4
    },
    {
      id: "4-09",
      typ: "karta",
      otazka: "Proč je při vkládání odborných symbolů a šipek vhodnější používat standardní kódy `Unicode` místo starých symbolových fontů `Symbol` a `Wingdings`?",
      odpoved: "Písma `Symbol` a `Wingdings` mapují znaky na písmena latinky podle konkrétního fontu, takže se při převodu na web nebo bez vložení písma mohou zobrazit jako nesmyslné znaky; standard `Unicode` je přenositelný napříč systémy.",
      blok: 4
    },
    {
      id: "4-10",
      typ: "abcd",
      otazka: "Jaká pravidla platí pro pojmenování `Záložky` (`Vložení → Záložka`, `Ctrl+Shift+F5`) a jak záložky v textu zobrazíte?",
      moznosti: [
        "Název může mít libovolné mezery i délku; záložky zobrazíte jen v režimu `Osnova`.",
        "Název musí obsahovat pouze číslice; záložky se zobrazují jako červené vlajky.",
        "Název musí začínat písmenem, nesmí obsahovat mezery (používá se `_`), má max. `40 znaků` a zobrazí se jako šedé závorky `[...]` volbou `Zobrazit záložky` v `Možnosti → Upřesnit`.",
        "Název musí končit tečkou a příponou `.bm`; záložky se tisknou automaticky v zápatí."
      ],
      spravne: 2,
      vysvetleni: "Záložka musí začínat písmenem bez mezer (do `40` znaků). Zapnutí viditelnosti šedých hranatých závorek `[...]` v `Upřesnit` chrání před jejím nechtěným smazáním při editaci textu.",
      blok: 5
    },
    {
      id: "4-11",
      typ: "abcd",
      otazka: "Jaké cíle podporuje dialog `Hypertextového odkazu` (`Ctrl+K`) a jak odkaz otevřete při psaní v editoru MS Wordu?",
      moznosti: [
        "Pouze webové URL adresy; v editoru se otevírá dvojklikem.",
        "Web/soubor, místo v témže dokumentu (`Nadpis`/`Záložka`), nový dokument nebo e-mail (`mailto:`); v editoru se otevírá pomocí `Ctrl+Klik`.",
        "Pouze externí soubory `.docx` a `.xlsx`; otevírá se klávesou `F9`.",
        "Pouze záložky uvnitř téže stránky; otevírá se přes `Shift+Klik`."
      ],
      spravne: 1,
      vysvetleni: "Dialog `Ctrl+K` podporuje čtyři typy cílů a vlastní čitelný `Text k zobrazení` i bublinovou `Nápovědu tlačítka`. V editoru chrání před náhodným otevřením při psaní nutnost držet `Ctrl`.",
      blok: 5
    },
    {
      id: "4-12",
      typ: "abcd",
      otazka: "Jakou volbu v okně `Křížový odkaz` vyberete, chcete-li do věty „podle Obrázek 4“ vložit pouze označení a číslo bez dlouhého textu titulku?",
      moznosti: [
        "`Celý titulek`",
        "`Číslo stránky`",
        "`výše/níže`",
        "`Pouze návěští a číslo`"
      ],
      spravne: 3,
      vysvetleni: "Volba `Pouze návěští a číslo` vloží přesně např. `Obrázek 4` nebo `Tabulka 2` (jako dynamické pole `REF`), aniž by do věty vtáhla celý popisný titulek.",
      blok: 6
    },
    {
      id: "4-13",
      typ: "pn",
      otazka: "Křížové odkazy na čísla obrázků a stránek se okamžitě automaticky přepočítávají při každém napsání nového odstavce bez nutnosti aktualizovat pole.",
      spravne: false,
      vysvetleni: "Křížové odkazy jsou dynamická pole (`REF`, `PAGEREF`), která se sama průběžně nepřekreslují při každém úhozu. Aktualizují se označením (`Ctrl+A`) a stiskem `F9` nebo při tisku.",
      blok: 6
    },
    {
      id: "4-14",
      typ: "karta",
      otazka: "Co znamená text `Chyba! Nenalezen zdroj odkazu.` na místě křížového odkazu a proč vzniká?",
      odpoved: "Znamená, že cílový nadpis, titulek obrázku nebo záložka byly smazány či přepsány včetně neviditelného pole/závorky. Předchází se jí editací uvnitř zobrazených závorek záložky a kontrolou dokumentu po přesunech.",
      blok: 6
    }
  ]
});

/* ============================ 5. MS Word – strukturovaný dokument (obsah, rejstřík, seznam obrázků, poznámka pod čarou, číslování stránek) ============================ */
window.AS_QUIZ.push({
  qid: 5,
  items: [
    {
      id: "5-01",
      typ: "abcd",
      otazka: "Jakou klávesovou zkratkou přepnete v MS Wordu zobrazení výsledků polí na jejich vnitřní definice (např. `{ PAGE }`, `{ TOC ... }`) a jakou zkratkou označená pole aktualizujete?",
      moznosti: [
        "`Alt+F9` zobrazí kódy polí, `F9` pole aktualizuje.",
        "`Ctrl+F9` zobrazí kódy polí, `F5` pole aktualizuje.",
        "`Shift+F7` zobrazí kódy polí, `F7` pole aktualizuje.",
        "`Ctrl+H` zobrazí kódy polí, `F1` pole aktualizuje."
      ],
      spravne: 0,
      vysvetleni: "`Alt+F9` globálně přepíná mezi výsledkem a kódem pole v celém dokumentu, zatímco `F9` přepočítá aktuálně vybraná pole (obsah, rejstřík, seznamy i křížové odkazy).",
      blok: 0
    },
    {
      id: "5-02",
      typ: "abcd",
      otazka: "Jak správně změníte písmo a rozestupy vygenerovaného automatického obsahu, aby se vaše úprava při příští aktualizaci tabulky neztratila?",
      moznosti: [
        "Ručně upravíte vygenerované řádky obsahu a vyberete `Aktualizovat jen čísla stránek`.",
        "Upravíte definice automatických stylů `Obsah 1`, `Obsah 2`, `Obsah 3` v podokně stylů.",
        "Převedete obsah na prostý text pomocí `Ctrl+Shift+F9`.",
        "Změníte normu v `Možnosti → Kontrola pravopisu`."
      ],
      spravne: 1,
      vysvetleni: "Ruční formátování uvnitř obsahu se při volbě `Aktualizovat celou tabulku` přepíše. Trvalý vzhled každé úrovně obsahu řídí styly `Obsah 1` až `Obsah 9`.",
      blok: 1
    },
    {
      id: "5-03",
      typ: "pn",
      otazka: "Volba `Aktualizovat jen čísla stránek` v obsahu přepočítá posunuté stránky bez načítání nových nebo přejmenovaných nadpisů, kdežto `Aktualizovat celou tabulku` znovu sestaví obsah z aktuálních nadpisů.",
      spravne: true,
      vysvetleni: "Pokud jste dopisovali pouze běžný text a měnily se délky kapitol, stačí aktualizovat čísla stránek; po přidání či úpravě nadpisů je nutné aktualizovat celou tabulku.",
      blok: 1
    },
    {
      id: "5-04",
      typ: "abcd",
      otazka: "Jaký je hlavní rozdíl mezi `Obsahem` a `Rejstříkem` (`Index`) a jakou zkratkou se označuje položka rejstříku?",
      moznosti: [
        "`Obsah` řadí kapitoly abecedně na konci dokumentu; `Rejstřík` stojí na začátku podle stránek (`Ctrl+K`).",
        "`Obsah` i `Rejstřík` znamenají totéž, liší se jen počtem sloupců (`F9`).",
        "`Obsah` řadí kapitoly podle pořadí stran na začátku práce; `Rejstřík` řadí pojmy abecedně s čísly výskytů na konci a položky se označují zkratkou `Alt+Shift+X`.",
        "`Rejstřík` se generuje výhradně z nadpisů `Nadpis 1–3` bez dalšího označování (`Alt+Shift+O`)."
      ],
      spravne: 2,
      vysvetleni: "`Obsah` přináší chronologickou osnovu práce vpředu, zatímco `Rejstřík` na konci nabízí abecední seznam klíčových slov označených skrytými poli `XE` (`Alt+Shift+X` nebo souborem `AutoMark`).",
      blok: 2
    },
    {
      id: "5-05",
      typ: "pn",
      otazka: "Před aktualizací rejstříku a exportem do PDF musíte nechat zapnuté netisknutelné znaky `¶`, aby Word dokázal přečíst skrytá pole `{ XE \"...\" }`.",
      spravne: false,
      vysvetleni: "Je to přesně naopak: při zapnutém `¶` zabírají skrytá pole `XE` na obrazovce reálný prostor a roztahují text na více stran, takže by rejstřík vypočítal špatná čísla stránek! Před aktualizací a tiskem musí být `¶` vypnuté.",
      blok: 2
    },
    {
      id: "5-06",
      typ: "karta",
      otazka: "V textu je slovo vyskloňováno jako `křížových odkazů`. Jak jej správně zařadíte do rejstříku v základním 1. pádě?",
      odpoved: "Označíte slovo v textu, stisknete `Alt+Shift+X` (`Reference → Označit položku`) a v dialogu do políčka `Hlavní položka` ručně přepíšete základní tvar `Křížový odkaz`.",
      blok: 2
    },
    {
      id: "5-07",
      typ: "abcd",
      otazka: "Kam se podle českých typografických zvyklostí vkládají titulky u obrázků a grafů oproti tabulkám?",
      moznosti: [
        "U obrázků nad objekt a u tabulek pod objekt.",
        "U obou vždy do zápatí stránky.",
        "U obrázků doprostřed přes obrázek a u tabulek vlevo na okraj.",
        "U obrázků a grafů `Pod vybranou položku`, kdežto u tabulek `Nad vybranou položku` (se zapnutým `Svázat s následujícím`)."
      ],
      spravne: 3,
      vysvetleni: "Popisek obrázku či grafu patří pod objekt, kdežto nadpis tabulky patří nad tabulku, aby čtenář ihned věděl, co sloupce obsahují. Vazba `Svázat s následujícím` udrží titulek a objekt na jedné straně.",
      blok: 3
    },
    {
      id: "5-08",
      typ: "abcd",
      otazka: "Jak v odborné práci vygenerujete zvlášť `Seznam obrázků` a zvlášť `Seznam tabulek`?",
      moznosti: [
        "Dvakrát použijete `Reference → Vložit seznam obrázků`, poprvé s návěštím `Obrázek` a podruhé s návěštím `Tabulka`.",
        "Vložíte dvakrát stejný `Automatický obsah`.",
        "Označíte všechny titulky stylem `Nadpis 1`.",
        "Nelze to oddělit, Word vždy míchá obrázky a tabulky dohromady."
      ],
      spravne: 0,
      vysvetleni: "Nástroj `Vložit seznam obrázků` filtruje podle vybraného `Návěští titulku`, takže dokáže vytvořit samostatný seznam pro každé použité návěští (`Obrázek`, `Tabulka`, `Graf`, `Rovnice`).",
      blok: 3
    },
    {
      id: "5-09",
      typ: "abcd",
      otazka: "Jaký je rozdíl mezi `Poznámkou pod čarou` a `Vysvětlivkou` a jak poznámku z dokumentu korektně odstraníte?",
      moznosti: [
        "Obě leží na konci knihy; odstraní se smazáním textu poznámky.",
        "`Poznámka pod čarou` je pouze pro obrázky; maže se klávesou `Esc`.",
        "`Poznámka pod čarou` (`Alt+Ctrl+F`) leží dole na dané straně, `Vysvětlivka` (`Alt+Ctrl+D`) na konci oddílu či dokumentu; odstranění vyžaduje smazat přímo její značku (číslo) v hlavním textu.",
        "Vysvětlivka je jen skrytý komentář pro recenzenty a při tisku mizí."
      ],
      spravne: 2,
      vysvetleni: "Smazáním samotného textu poznámky pod čarou zůstane dole prázdný očíslovaný řádek. Kompletní odstranění i přečíslování dalších poznámek zajistí smazání odkazu (horního indexu) přímo ve větě.",
      blok: 4
    },
    {
      id: "5-10",
      typ: "karta",
      otazka: "Kam se v české sazbě umisťuje značka poznámky pod čarou vůči interpunkci na konci věty a jak se staví u jednoho slova uprostřed věty?",
      odpoved: "Vztahuje-li se poznámka k celé větě, umisťuje se značka bezprostředně ZA koncovou tečku či čárku. Týká-li se jen jednoho pojmu uprostřed věty, píše se hned za dané slovo bez mezery.",
      blok: 4
    },
    {
      id: "5-11",
      typ: "abcd",
      otazka: "Proč je při vkládání čísla stránky do zápatí, kde už máte napsaný název práce, nutné použít `Číslo stránky → Aktuální pozice` místo `Konec stránky`?",
      moznosti: [
        "`Konec stránky` vloží číslo vždy jako římskou číslici.",
        "Volba `Konec stránky` smaže a přepíše celý dosavadní obsah zápatí, kdežto `Aktuální pozice` přidá pole `{ PAGE }` přesně ke kurzoru bez ztráty textu.",
        "`Konec stránky` funguje jen na 1. straně.",
        "`Aktuální pozice` jako jediná umí počítat celkový počet stran `{ NUMPAGES }`."
      ],
      spravne: 1,
      vysvetleni: "Přednastavené galerie `Začátek stránky` a `Konec stránky` nahradí celé záhlaví či zápatí. Pokud v zápatí už leží text, použijete `Aktuální pozici` (nebo zkratku `Alt+Shift+P`).",
      blok: 5
    },
    {
      id: "5-12",
      typ: "abcd",
      otazka: "Co musíte udělat pro to, aby úvodní 3 strany (titulní list, prohlášení, obsah) nebyly číslovány a od 4. strany začalo číslování hodnotou `1`?",
      moznosti: [
        "Zaškrtnout volbu `Jiné na první stránce`.",
        "Vložit `Konec stránky` (`Ctrl+Enter`) za obsah a nastavit v `Formátovat čísla stránek` hodnotu `1`.",
        "Smazat čísla ručně na prvních třech stranách pomocí bílého obdélníku.",
        "Vložit za obsah `Konec oddílu (Další stránka)`, v zápatí 2. oddílu VYPNOUT `Propojit s předchozím`, nastavit `Začít od: 1` a poté smazat číslo v 1. oddílu."
      ],
      spravne: 3,
      vysvetleni: "`Jiné na první stránce` skryje číslo pouze na 1. straně. Pro skrytí na prvních třech stranách a nezávislý start od `1` je nutný `Konec oddílu` a odpojení `Propojit s předchozím`.",
      blok: 5
    },
    {
      id: "5-13",
      typ: "pn",
      otazka: "V `Navigačním podokně` (`Ctrl+F → Nadpisy`) můžete přehledně kontrolovat hierarchii kapitol a myší přetáhnout celou kapitolu i s podkapitolami a obrázky na jiné místo v dokumentu.",
      spravne: true,
      vysvetleni: "Přetažení nadpisu v `Navigačním podokně` přesune celý obsah patřící pod danou úroveň nadpisu mnohem bezpečněji než zdlouhavé označování a přesun přes schránku.",
      blok: 6
    },
    {
      id: "5-14",
      typ: "karta",
      otazka: "V jakém přesném pořadí provedete finální aktualizaci a export strukturovaného dokumentu s rejstříkem do klikacího PDF?",
      odpoved: "Nejprve vypnete skryté znaky `¶`, poté označíte dokument `Ctrl+A` a stisknete `F9` (`Aktualizovat celou tabulku` u obsahu a seznamů), vyhledáním `Chyba!` ověříte odkazy a v `Uložit jako → PDF → Možnosti` zapnete `Vytvořit záložky pomocí: Nadpisy`.",
      blok: 6
    }
  ]
});

/* ============================ 6. MS Word – hromadná korespondence, formuláře, korektor pravopisu, najít a nahradit ============================ */
window.AS_QUIZ.push({
  qid: 6,
  items: [
    {
      id: "6-01",
      typ: "abcd",
      otazka: "Které dvě hlavní součásti spojuje `Hromadná korespondence` (`Mail Merge`) a jaké požadavky platí pro zdrojovou tabulku v `MS Excelu`?",
      moznosti: [
        "Spojuje `hlavní dokument` a `zdroj dat`; v Excelu musí tabulka začínat na 1. řádku čistými názvy sloupců bez sloučených buněk a prázdných řádků.",
        "Spojuje šablonu `.dotx` a `.pdf`; tabulka v Excelu musí mít nad tabulkou hlavní titulek se sloučenými buňkami.",
        "Spojuje dva soubory `.docx`; v Excelu nesmí být žádné textové sloupce.",
        "Spojuje formulář a databázi `CUSTOM.DIC`; názvy sloupců musí obsahovat zástupné znaky `^p`."
      ],
      spravne: 0,
      vysvetleni: "Hlavní dokument nese pevný text se slučovacími poli (`MERGEFIELD`), zdroj dat dodává jednotlivé záznamy. Nad hlavičkovým řádkem tabulky v Excelu nesmí být prázdné řádky ani sloučené buňky.",
      blok: 1
    },
    {
      id: "6-02",
      typ: "abcd",
      otazka: "Jaký je rozdíl mezi typem hromadné korespondence `Dopisy` a `Adresář`?",
      moznosti: [
        "`Dopisy` slouží jen pro e-maily, kdežto `Adresář` tiskne papírové obálky.",
        "`Dopisy` vyžadují zdroj v Accessu, zatímco `Adresář` čte jen z Excelu.",
        "`Dopisy` vloží za každým záznamem konec oddílu na novou stranu, kdežto `Adresář` vypíše všechny záznamy souvisle pod sebe bez přechodu na novou stránku.",
        "Mezi oběma typy není žádný rozdíl."
      ],
      spravne: 2,
      vysvetleni: "Chcete-li pro 100 lidí vygenerovat 100 samostatných listů, volíte `Dopisy`. Pokud chcete ze stejných dat vytvořit souvislý katalog nebo seznam členů za sebou na 3 strany, zvolíte `Adresář`.",
      blok: 1
    },
    {
      id: "6-03",
      typ: "abcd",
      otazka: "Jak v hromadné korespondenci vyřešíte oslovení v českém 5. pádě a opravíte americký formát data `12/9/2026` přenesený z Excelu?",
      moznosti: [
        "Word sám skloňuje česká jména; datum opravíte změnou písma na `Arial`.",
        "Vokativ připravíte ve zvláštním sloupci `Osloveni_5p` v Excelu (s podmínkou `IF` pro rod); kód pole po `Alt+F9` doplníte o přepínač `\\@ \"d. M. yyyy\"`.",
        "Oslovení změníte pomocí `Tezauru` (`Shift+F7`); datum skryjete v `Kontrole dokumentu`.",
        "Použijete pravidlo `{ NEXT }` pro 5. pád a přepínač `^s` pro datum."
      ],
      spravne: 1,
      vysvetleni: "MS Word neumí české skloňování, proto se 5. pád připravuje předem v Excelu a páruje s pravidlem `IF` pro muže/ženy. Přepínač `\\@ \"d. M. yyyy\"` (pro čísla `\\# \"# ##0,00 Kč\"`) vynutí správný český formát.",
      blok: 2
    },
    {
      id: "6-04",
      typ: "pn",
      otazka: "Při tvorbě archu samolepicích `Štítků` je po naformátování prvního štítku vlevo nahoře nutné kliknout na `Aktualizovat štítky`, aby Word rozvržení s polem `{ NEXT }` zkopíroval do všech zbývajících políček archu.",
      spravne: true,
      vysvetleni: "Bez tlačítka `Aktualizovat štítky` by se vytisklo pouze první políčko na celém archu, nebo by všechna políčka ukazovala stejného člověka bez přechodu na další záznam (`{ NEXT }`).",
      blok: 2
    },
    {
      id: "6-05",
      typ: "karta",
      otazka: "Jak v hromadné korespondenci zabráníte vzniku nadbytečné mezery před jménem u příjemce, který nemá vyplněný akademický titul?",
      odpoved: "Nepíšete mezeru napevno mezi `«Titul»` a `«Jmeno»`, ale použijete pravidlo `Pokud...Pak...Jinak` (`{ IF { MERGEFIELD Titul } <> \"\" \"{ MERGEFIELD Titul } \" \"\" }`), které mezeru za titulem vloží jen tehdy, není-li pole prázdné.",
      blok: 2
    },
    {
      id: "6-06",
      typ: "abcd",
      otazka: "Kde aktivujete kartu `Vývojář` a jakým postupem zamknete formulář z ovládacích prvků obsahu tak, aby uživatel nemohl přepsat pevný text otázek?",
      moznosti: [
        "`Vložení → Doplňky`; zamknete nastavením atributu `Jen pro čtení` v Průzkumníku.",
        "`Revize → Sledování změn`; zamknete zkratkou `Ctrl+Shift+E`.",
        "`Korespondence → Pravidla`; zamknete kliknutím na `Aktualizovat štítky`.",
        "`Soubor → Možnosti → Přizpůsobit pás karet` (zaškrtnout `Vývojář`); zamknete přes `Vývojář → Omezit úpravy` volbou `Vyplňování formulářů` a tlačítkem `Ano, vynutit ochranu`."
      ],
      spravne: 3,
      vysvetleni: "Karta `Vývojář` je ve výchozím stavu skrytá. Uzamčením dokumentu přes `Omezit úpravy → Vyplňování formulářů` a uložením jako šablony `.dotx` umožníte jen bezpečné vyplňování polí pomocí `Tab`.",
      blok: 3
    },
    {
      id: "6-07",
      typ: "pn",
      otazka: "Moderní `Ovládací prvky obsahu` (např. `Výběr data` nebo `Pole se seznamem`) fungují pouze ve starém binárním formátu `.doc`, nikoli v moderním `.docx`/`.dotx`.",
      spravne: false,
      vysvetleni: "Je to přesně obráceně: moderní `Content Controls` jsou dostupné výhradně ve formátech OOXML (`.docx`/`.dotx`/`.docm`), zatímco starý `.doc` podporoval pouze starší formulářové prvky.",
      blok: 3
    },
    {
      id: "6-08",
      typ: "abcd",
      otazka: "Co označuje červená vlnovka vs. modré dvojité podtržení v `Editoru` (`F7`) a kolik znaků tvoří jednu normostranu (`NS`) v dialogu `Počet slov`?",
      moznosti: [
        "Červená vlnovka značí `pravopisnou chybu` (překlep), modré dvojité podtržení `gramatickou chybu` (shoda, interpunkce); jedna normostrana má `1 800 znaků včetně mezer`.",
        "Červená vlnovka značí gramatiku, modré podtržení cizí slova; jedna normostrana má `1 000 slov`.",
        "Červená vlnovka značí dlouhou větu, modré podtržení duplicitní slovo; jedna normostrana má `2 500 znaků bez mezer`.",
        "Obě barvy označují pouze chybějící slova ve slovníku `CUSTOM.DIC`; jedna normostrana má `180 řádků`."
      ],
      spravne: 0,
      vysvetleni: "`Editor` (`F7`) barevně rozlišuje překlepy (`Pravopis`), gramatické chyby (`Gramatika`) a stylistická `Upřesnění`. Počet normostran zjistíte vydělením hodnoty `Znaky (včetně mezer)` číslem `1 800`.",
      blok: 4
    },
    {
      id: "6-09",
      typ: "pn",
      otazka: "Automatický korektor pravopisu v MS Wordu spolehlivě odhalí každou záměnu spisovných slov s odlišným významem, například `byl` vs. `bil` nebo `mě` vs. `mně`.",
      spravne: false,
      vysvetleni: "Slova `bil` či `roky`/`raky` jsou pravopisně zcela správná česká slova, takže korektor jejich významovou záměnu často nepozná. Závěrečnou kontrolu musí provést člověk (pomůže i `Číst nahlas`).",
      blok: 4
    },
    {
      id: "6-10",
      typ: "karta",
      otazka: "Proč Word někdy podtrhne červenou vlnovkou každé naprosto správné české slovo v odstavci a jak to nejrychleji napravíte?",
      odpoved: "Text má přiřazený nesprávný jazyk kontroly pravopisu (např. angličtinu nebo slovenštinu po zkopírování či špatné autodetekci). Označíte text (`Ctrl+A`) a na stavovém řádku (nebo v `Revize → Jazyk`) přepnete jazyk na `Čeština`.",
      blok: 4
    },
    {
      id: "6-11",
      typ: "abcd",
      otazka: "Co v dialogu `Najít a nahradit` (`Ctrl+H`) znamenají speciální kódy `^p`, `^l`, `^t`, `^s` a `^c`?",
      moznosti: [
        "`^p` = pevná mezera, `^l` = levý tabulátor, `^t` = titulek, `^s` = styl, `^c` = citace",
        "`^p` = konec odstavce, `^l` = ruční zalomení řádku, `^t` = tabulátor, `^s` = pevná mezera, `^c` = obsah schránky",
        "`^p` = stránka, `^l` = oddíl, `^t` = tabulka, `^s` = obrázek, `^c` = kurzíva",
        "`^p` = pomlčka, `^l` = spojovník, `^t` = tečka, `^s` = závorka, `^c` = číslo"
      ],
      spravne: 1,
      vysvetleni: "Pomocí sekvencí ze nabídky `Zvláštní` lze hromadně vyčistit text: např. `^l` → `^p` převede měkké zlomy na odstavce a `^p^p` → `^p` smaže prázdné řádky.",
      blok: 5
    },
    {
      id: "6-12",
      typ: "abcd",
      otazka: "Jak v okně `Ctrl+H` změníte v celém dokumentu všechna slova psaná stylem `Nadpis 3` na `Nadpis 2` nebo veškerý modrý text na tučný šedý, aniž byste hledali konkrétní slovo?",
      moznosti: [
        "Nelze to, pole `Najít` musí obsahovat alespoň jedno písmeno.",
        "Zapíšete do pole `Najít` název barvy v závorkách `[Modrá]`.",
        "Použijete klávesovou zkratku `Shift+F3` na celý dokument.",
        "Pole `Najít` i `Nahradit` necháte textově prázdná a nastavíte hledaný a cílový styl nebo písmo přes tlačítko `Více >> → Formát`."
      ],
      spravne: 3,
      vysvetleni: "Tlačítko `Formát` pod volbou `Více >>` dovoluje vyhledávat i nahrazovat čistě podle stylu, fontu, barvy nebo parametrů odstavce při prázdných textových polích.",
      blok: 5
    },
    {
      id: "6-13",
      typ: "abcd",
      otazka: "Co udělá dialog `Najít a nahradit` se zapnutou volbou `Použít zástupné znaky`, když hledáme `(<*>) (<*>)` a nahradíme za `\\2, \\1`, a jak se v tomto režimu zapíše konec odstavce?",
      moznosti: [
        "Vymaže všechna slova; konec odstavce je `^p`.",
        "Převede text na velká písmena; konec odstavce je `\\n`.",
        "Prohodí dvě sousední slova a vloží čárku (`Jan Novák` → `Novák, Jan`); konec odstavce se při zástupných znacích zapisuje kódem `^13`.",
        "Vloží mezi slova pevnou mezeru; konec odstavce je `{2;}`."
      ],
      spravne: 2,
      vysvetleni: "Závorky `(...)` ukládají zachycené skupiny pro zpětné odkazy `\\1`, `\\2`. Při zapnutých zástupných znacích přestává v poli `Najít` fungovat `^p` a nahrazuje jej kód `^13`.",
      blok: 5
    },
    {
      id: "6-14",
      typ: "karta",
      otazka: "Kolega upravil návrh smlouvy, ale zapomněl zapnout `Sledování změn` (`Ctrl+Shift+E`). Jak ve Wordu okamžitě zjistíte, co přesně změnil?",
      odpoved: "Použijete nástroj `Revize → Porovnat`, vyberete původní verzi a upravenou kopii od kolegy – Word vytvoří přehledný srovnávací dokument se všemi rozdíly vyznačenými jako revize.",
      blok: 6
    }
  ]
});
