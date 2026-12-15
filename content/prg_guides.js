/* Vizuální průvodci prostředím programů pro okruhy PRG 1–12 ("Kde to v programu najít"). */
window.PRG_GUIDES = window.PRG_GUIDES || [];

window.PRG_GUIDES.push(
  /* ===== 1. Jazyk C – struktura programu, komentáře, načítání a kontrola vstupů (scanf), cyklus opakování (do-while) ===== */
  {
    qid: 1,
    program: "Jazyk C (Code::Blocks / GCC)",
    layout: "window",
    windowTitle: "main.c – Code::Blocks (GCC)",
    tabs: [
      {
        name: "Kód a Syntaxe",
        active: true,
        groups: [
          {
            name: "Hlavička a main()",
            items: [
              { label: "#include <stdio.h> / <math.h>", icon: "page", pin: 1 },
              { label: "int main(void) { return 0; }", icon: "play", pin: null },
              { label: "Komentáře (/* blok */ a // řádek)", icon: "note", pin: 2 }
            ]
          },
          {
            name: "Vstup a Validace",
            items: [
              { label: "scanf() – návratová hodnota", icon: "query", pin: 3 },
              { label: "Vyčištění bufferu (getchar)", icon: "filter", pin: null },
              { label: "Kontrola vstupu (<= 0 / chyba)", icon: "shield", pin: 4 }
            ]
          }
        ]
      },
      {
        name: "Sestavení a Spuštění",
        groups: [
          {
            name: "Překlad (GCC)",
            items: [
              { label: "Build (F9) – překlad a linkování", icon: "check", pin: 5 },
              { label: "Run (Ctrl+F10) – konzole", icon: "play", pin: null }
            ]
          },
          {
            name: "Parametry překladače",
            items: [
              { label: "-Wall -Wextra (varování)", icon: "find", pin: null },
              { label: "-lm (matematická knihovna)", icon: "formula", pin: null }
            ]
          }
        ]
      },
      {
        name: "Řízení běhu",
        groups: [
          {
            name: "Opakování programu",
            items: [
              { label: "Cyklus do { ... } while (...)", icon: "rotate", pin: 6 },
              { label: "Vstup volby ('a' / 'n')", icon: "type", pin: null }
            ]
          }
        ]
      }
    ],
    bar: { label: "GCC", text: "gcc -Wall -Wextra main.c -lm -o program  |  Návratový kód: 0", pin: null },
    workspace: {
      left: {
        title: "Struktura souboru main.c",
        items: [
          { label: "1. #include <stdio.h> a <math.h>", pin: null },
          { label: "2. Komentáře účelu programu", pin: null },
          { label: "3. int main(void) + deklarace proměnných", pin: null },
          { label: "4. do { ... } while (volba == 'a' || volba == 'A');", pin: null }
        ]
      },
      center: {
        title: "Editor kódu – kontrola scanf() a cyklus",
        items: [
          { label: "if (scanf(\"%lf\", &a) != 1 || a <= 0) {", pin: null },
          { label: "  while (getchar() != '\\n'); /* vyprázdnění stdin */", pin: null },
          { label: "  printf(\"Chyba: zadejte kladne cislo!\\n\"); }", pin: null },
          { label: "printf(\"Opakovat? (a/n): \"); scanf(\" %c\", &volba);", pin: null }
        ]
      },
      right: {
        title: "Konzole (Build log & Běh)",
        items: [
          { label: "Zadejte kladne a: abc -> Chyba vstupu!", pin: null },
          { label: "Zadejte kladne a: -4 -> Hodnota musi byt > 0!", pin: null },
          { label: "Zadejte kladne a: 5 -> OK · Opakovat? n -> Konec", pin: null }
        ]
      }
    },
    callouts: [
      {
        pin: 1,
        path: "Kód a Syntaxe → Hlavička a main() → #include <stdio.h> / <math.h>",
        desc: "Připojení standardní knihovny vstupu a výstupu (printf, scanf, getchar) a matematické knihovny (sqrt, pow, M_PI) před funkcí main().",
        shortcut: ""
      },
      {
        pin: 2,
        path: "Kód a Syntaxe → Hlavička a main() → Komentáře",
        desc: "Stručné komentáře (// jednořádkový a /* víceřádkový */) vysvětlují účel programu, proměnné i jednotlivé bloky kódu podle požadavku maturitního zadání.",
        shortcut: "Ctrl+Shift+C"
      },
      {
        pin: 3,
        path: "Kód a Syntaxe → Vstup a Validace → scanf() – návratová hodnota",
        desc: "Funkce scanf(\"%lf\", &x) vrací počet úspěšně načtených hodnot; pokud nevrátí 1, uživatel zadal nečíselný text a je nutné vyčistit vstupní buffer pomocí getchar().",
        shortcut: ""
      },
      {
        pin: 4,
        path: "Kód a Syntaxe → Vstup a Validace → Kontrola vstupu",
        desc: "Ověření platnosti vstupních údajů podmínkou if nebo vnořeným cyklem while (např. odmítnutí záporných či nulových rozměrů a <= 0 s výzvou k opakovanému zadání).",
        shortcut: ""
      },
      {
        pin: 5,
        path: "Sestavení a Spuštění → Překlad (GCC) → Build (F9)",
        desc: "Překladač GCC zkontroluje syntaxi a varování (-Wall), sestaví spustitelný program a spustí jej v konzolovém okně pro testování platných i neplatných vstupů.",
        shortcut: "F9"
      },
      {
        pin: 6,
        path: "Řízení běhu → Opakování programu → Cyklus do { ... } while (...)",
        desc: "Vnější cyklus do-while zaručí alespoň jedno provedení výpočtu a opakuje program, dokud uživatel zadává 'a'/'A'; mezera ve formátu \" %c\" přeskočí zbytkový znak Enter.",
        shortcut: ""
      }
    ]
  },

  /* ===== 2. Jazyk C – rovinné útvary (čtverec, obdélník, kruh, trojúhelník a trojúhelníková nerovnost): výpočet obvodu a obsahu ===== */
  {
    qid: 2,
    program: "Jazyk C (Code::Blocks / GCC)",
    layout: "window",
    windowTitle: "rovinne_utvary.c – Code::Blocks",
    tabs: [
      {
        name: "Výpočty a Vzorce",
        active: true,
        groups: [
          {
            name: "Knihovna <math.h>",
            items: [
              { label: "#define PI / M_PI / sqrt()", icon: "formula", pin: 1 },
              { label: "Datový typ double (%.2lf)", icon: "fx", pin: null }
            ]
          },
          {
            name: "Rovinné útvary",
            items: [
              { label: "Čtverec & Obdélník (O, S)", icon: "grid", pin: 2 },
              { label: "Kruh (O = 2πr, S = πr²)", icon: "chart", pin: 3 },
              { label: "Trojúhelník (Heronův vzorec)", icon: "layers", pin: 4 }
            ]
          }
        ]
      },
      {
        name: "Kontrola a Nerovnost",
        groups: [
          {
            name: "Validace rozměrů",
            items: [
              { label: "Kladné strany (a > 0, b > 0, c > 0)", icon: "check", pin: null },
              { label: "Trojúhelníková nerovnost", icon: "shield", pin: 5 }
            ]
          }
        ]
      },
      {
        name: "Menu a Výstup",
        groups: [
          {
            name: "Uživatelské rozhraní",
            items: [
              { label: "Výběr útvaru (switch-case 1–4)", icon: "toc", pin: 6 },
              { label: "Formátovaný tisk (printf %.2f)", icon: "print", pin: null }
            ]
          }
        ]
      }
    ],
    bar: { label: "Heron", text: "s = (a + b + c) / 2.0;   S = sqrt(s * (s - a) * (s - b) * (s - c));", pin: null },
    workspace: {
      left: {
        title: "Přiložené vzorce rovinných útvarů",
        items: [
          { label: "1. Čtverec: O = 4*a, S = a*a", pin: null },
          { label: "2. Obdélník: O = 2*(a+b), S = a*b", pin: null },
          { label: "3. Kruh: O = 2*PI*r, S = PI*r*r", pin: null },
          { label: "4. Trojúhelník: O = a+b+c, S = √(s(s-a)(s-b)(s-c))", pin: null }
        ]
      },
      center: {
        title: "Podmínka existence trojúhelníku",
        items: [
          { label: "if (a + b > c && a + c > b && b + c > a) {", pin: null },
          { label: "  double s = (a + b + c) / 2.0;", pin: null },
          { label: "  printf(\"O = %.2lf, S = %.2lf\\n\", a+b+c, sqrt(s*(s-a)*(s-b)*(s-c)));", pin: null },
          { label: "} else printf(\"Strany netvori trojuhelnik!\\n\");", pin: null }
        ]
      },
      right: {
        title: "Konzole (ověřovací běh)",
        items: [
          { label: "Volba 4 (Trojúhelník): a=3, b=4, c=5", pin: null },
          { label: "Obvod O = 12.00 | Obsah S = 6.00", pin: null },
          { label: "Test chyby: a=1, b=2, c=10 -> Strany netvori trojuhelnik!", pin: null }
        ]
      }
    },
    callouts: [
      {
        pin: 1,
        path: "Výpočty a Vzorce → Knihovna <math.h> → #define PI / M_PI / sqrt()",
        desc: "Pro přesné výpočty s číslem π a odmocninou připojte <math.h> (pro přenositelnost v C definujte i vlastní #define PI 3.141592653589793 a použijte double).",
        shortcut: ""
      },
      {
        pin: 2,
        path: "Výpočty a Vzorce → Rovinné útvary → Čtverec & Obdélník",
        desc: "Výpočet obvodu a obsahu čtverce (O = 4 * a, S = a * a) a obdélníku (O = 2 * (a + b), S = a * b) po kontrole kladnosti stran.",
        shortcut: ""
      },
      {
        pin: 3,
        path: "Výpočty a Vzorce → Rovinné útvary → Kruh",
        desc: "Kruh vyžaduje pouze kladný poloměr r (> 0): obvod O = 2.0 * PI * r a obsah S = PI * r * r (případně PI * pow(r, 2)).",
        shortcut: ""
      },
      {
        pin: 4,
        path: "Výpočty a Vzorce → Rovinné útvary → Trojúhelník (Heronův vzorec)",
        desc: "Obvod trojúhelníku je O = a + b + c; poloviční obvod s = O / 2.0 a obsah bez nutnosti zadávat výšku vypočte Heronův vzorec sqrt(s * (s - a) * (s - b) * (s - c)).",
        shortcut: ""
      },
      {
        pin: 5,
        path: "Kontrola a Nerovnost → Validace rozměrů → Trojúhelníková nerovnost",
        desc: "Před výpočtem Heronova vzorce musí kromě kladnosti stran platit všechny tři podmínky (a + b > c && a + c > b && b + c > a), jinak by pod odmocninou vyšlo záporné číslo (NaN).",
        shortcut: ""
      },
      {
        pin: 6,
        path: "Menu a Výstup → Uživatelské rozhraní → Výběr útvaru (switch-case)",
        desc: "Přehledné konzolové menu 1–4 řízené konstrukcí switch (volba) s ošetřením neznámé volby ve větvi default a formátovaným výpisem na 2 desetinná místa.",
        shortcut: "F9"
      }
    ]
  },

  /* ===== 3. Jazyk C – prostorová tělesa (krychle, kvádr, válec, kužel, koule, jehlan): povrch, objem a výběrové menu (switch-case) ===== */
  {
    qid: 3,
    program: "Jazyk C (Code::Blocks / GCC)",
    layout: "panels",
    windowTitle: "prostorova_telesa.c – Code::Blocks",
    tabs: [
      {
        name: "Výběrové menu",
        active: true,
        groups: [
          {
            name: "Větvení switch-case",
            items: [
              { label: "switch (volba) { case 1..6: ... }", icon: "toc", pin: 1 },
              { label: "break; (ukončení větve)", icon: "cut", pin: null },
              { label: "default: (neplatná volba)", icon: "shield", pin: 2 }
            ]
          },
          {
            name: "Pomocné funkce",
            items: [
              { label: "nactiKladne(popis)", icon: "query", pin: null },
              { label: "vypisMenu()", icon: "note", pin: null }
            ]
          }
        ]
      },
      {
        name: "Mnohostěny",
        groups: [
          {
            name: "Krychle, Kvádr, Jehlan",
            items: [
              { label: "Krychle (S = 6a², V = a³)", icon: "frame", pin: 3 },
              { label: "Kvádr (S = 2(ab+bc+ac), V = abc)", icon: "table", pin: null },
              { label: "Čtyřboký jehlan (stěnová výška)", icon: "layers", pin: 4 }
            ]
          }
        ]
      },
      {
        name: "Rotační tělesa",
        groups: [
          {
            name: "Válec, Kužel, Koule",
            items: [
              { label: "Válec & Kužel (1.0 / 3.0)", icon: "chart", pin: 5 },
              { label: "Délka strany kužele s = √(r²+v²)", icon: "formula", pin: null },
              { label: "Koule (S = 4πr², V = 4/3·πr³)", icon: "globe", pin: 6 }
            ]
          }
        ]
      }
    ],
    bar: { label: "Pozor v C!", text: "(4.0 / 3.0) * PI * r * r * r   — NIKDY (4 / 3), celočíselné dělení v C vrací 1!", pin: null },
    workspace: {
      left: {
        title: "Vzorce těles (6 voleb)",
        items: [
          { label: "1. Krychle: S = 6*a*a, V = a*a*a", pin: null },
          { label: "2. Kvádr: S = 2*(a*b + b*c + a*c), V = a*b*c", pin: null },
          { label: "3. Válec: S = 2*PI*r*(r+v), V = PI*r*r*v", pin: null },
          { label: "4. Kužel: s = sqrt(r*r+v*v), S = PI*r*(r+s)", pin: null },
          { label: "5. Koule: S = 4*PI*r*r, V = (4.0/3.0)*PI*r*r*r", pin: null },
          { label: "6. Jehlan: vs = sqrt((a/2)*(a/2)+v*v), V = a*a*v/3.0", pin: null }
        ]
      },
      center: {
        title: "Větvení switch-case a výpočet kužele/jehlanu",
        items: [
          { label: "case 4: /* Kuzel */", pin: null },
          { label: "  s = sqrt(r * r + v * v);", pin: null },
          { label: "  S = PI * r * (r + s); V = (1.0 / 3.0) * PI * r * r * v;", pin: null },
          { label: "  break;", pin: null }
        ]
      },
      right: {
        title: "Časté chyby v jazyce C",
        items: [
          { label: "1 / 3 vyjde v C jako 0 (nutno 1.0 / 3.0)", pin: null },
          { label: "Chybějící break; způsobí propadnutí do dalšího case", pin: null },
          { label: "Neověřený vstup scanf při volbě menu", pin: null }
        ]
      }
    },
    callouts: [
      {
        pin: 1,
        path: "Výběrové menu → Větvení switch-case → switch (volba)",
        desc: "Příkaz switch (volba) přehledně rozvětví výpočet mezi 6 těles (case 1 až case 6) podle čísla zvoleného uživatelem v menu.",
        shortcut: ""
      },
      {
        pin: 2,
        path: "Výběrové menu → Větvení switch-case → default:",
        desc: "Každá větev case musí končit příkazem break; větev default: zachytí číslo mimo rozsah 1–6 a vypíše srozumitelné upozornění.",
        shortcut: ""
      },
      {
        pin: 3,
        path: "Mnohostěny → Krychle, Kvádr, Jehlan → Krychle & Kvádr",
        desc: "Krychle (1 hrana a: S = 6*a*a, V = a*a*a) a kvádr (3 hrany a, b, c: S = 2*(a*b + b*c + a*c), V = a*b*c) s kontrolou kladnosti všech vstupních hran.",
        shortcut: ""
      },
      {
        pin: 4,
        path: "Mnohostěny → Krychle, Kvádr, Jehlan → Čtyřboký jehlan",
        desc: "U pravidelného čtyřbokého jehlanu (podstava a, výška v) nejprve Pythagorovou větou určete stěnovou výšku vs = sqrt((a/2.0)*(a/2.0) + v*v), pak S = a*a + 2*a*vs a V = (1.0/3.0)*a*a*v.",
        shortcut: ""
      },
      {
        pin: 5,
        path: "Rotační tělesa → Válec, Kužel, Koule → Válec & Kužel",
        desc: "Válec (S = 2*PI*r*(r+v), V = PI*r*r*v) a kužel (s = sqrt(r*r+v*v), S = PI*r*(r+s), V = (1.0/3.0)*PI*r*r*v). Dbejte na zápis 1.0 / 3.0 místo celočíselného 1 / 3!",
        shortcut: ""
      },
      {
        pin: 6,
        path: "Rotační tělesa → Válec, Kužel, Koule → Koule",
        desc: "Povrch koule S = 4.0 * PI * r * r a objem V = (4.0 / 3.0) * PI * r * r * r; celočíselné 4 / 3 by v jazyce C vrátilo 1 místo 1,3333.",
        shortcut: ""
      }
    ]
  },

  /* ===== 4. JavaScript – HTML formulář výpočtů, výběr útvaru nebo tělesa (select) a dynamické zobrazení přiložených vzorců ===== */
  {
    qid: 4,
    program: "HTML + JavaScript (Prohlížeč)",
    layout: "browser",
    windowTitle: "kalkulacka_vzorcu.html – Webový prohlížeč",
    tabs: [
      {
        name: "HTML Formulář",
        active: true,
        groups: [
          {
            name: "Výběr útvaru (<select>)",
            items: [
              { label: "<select id='utvar'> (<option>)", icon: "form", pin: 1 },
              { label: "Událost change / addEventListener", icon: "play", pin: 2 }
            ]
          },
          {
            name: "Vstupní pole (<input>)",
            items: [
              { label: "Vstupní pole (a, b, c, r, v)", icon: "type", pin: 3 },
              { label: "Skrytí neaktivních polí", icon: "layers", pin: null }
            ]
          }
        ]
      },
      {
        name: "JavaScript DOM",
        groups: [
          {
            name: "Dynamické vzorce",
            items: [
              { label: "Objekt VZORCE[utvar] (O, S, V)", icon: "formula", pin: 4 },
              { label: "Výpis do DOM (textContent)", icon: "note", pin: 5 }
            ]
          }
        ]
      },
      {
        name: "DevTools (F12)",
        groups: [
          {
            name: "Ladění skriptu",
            items: [
              { label: "Elements (živý stav formuláře)", icon: "find", pin: 6 },
              { label: "Console (kontrola chyb JS)", icon: "check", pin: null }
            ]
          }
        ]
      }
    ],
    bar: { label: "file:///", text: "kalkulacka_vzorcu.html  ·  Vybráno: Trojúhelník  ·  Aktivní pole: a, b, c", pin: null },
    workspace: {
      left: {
        title: "Formulář výpočtu (<form>)",
        items: [
          { label: "Útvar / těleso: [ Trojúhelník ▼ ] (<select>)", pin: null },
          { label: "Strana a: [ 3 ]   (<input id='in-a'>)", pin: null },
          { label: "Strana b: [ 4 ]   (<input id='in-b'>)", pin: null },
          { label: "Strana c: [ 5 ]   (<input id='in-c'>)", pin: null },
          { label: "[ Vypočítat ]  (type='submit' / button)", pin: null }
        ]
      },
      center: {
        title: "Přiložené vzorce (dynamicky podle výběru)",
        items: [
          { label: "Vybraný útvar: Trojúhelník", pin: null },
          { label: "Obvod: O = a + b + c", pin: null },
          { label: "Obsah: S = √(s · (s - a) · (s - b) · (s - c)), s = O / 2", pin: null },
          { label: "Výsledek: O = 12.00  |  S = 6.00", pin: null }
        ]
      },
      right: {
        title: "Mapa vzorců v JS (VZORCE)",
        items: [
          { label: "ctverec: { vstupy: ['a'], vzorec: 'O = 4·a, S = a²' }", pin: null },
          { label: "kruh: { vstupy: ['r'], vzorec: 'O = 2πr, S = πr²' }", pin: null },
          { label: "valec: { vstupy: ['r','v'], vzorec: 'S = 2πr(r+v), V = πr²v' }", pin: null }
        ]
      }
    },
    callouts: [
      {
        pin: 1,
        path: "HTML Formulář → Výběr útvaru → <select id='utvar'>",
        desc: "Rozbalovací seznam <select> obsahuje položky <option value='...'> pro rovinné útvary i prostorová tělesa (přehledně rozdělené pomocí <optgroup>).",
        shortcut: ""
      },
      {
        pin: 2,
        path: "HTML Formulář → Výběr útvaru → Událost change",
        desc: "Posluchač select.addEventListener('change', aktualizujFormular) reaguje okamžitě na přepnutí výběru a zavolá se i při prvním načtení stránky.",
        shortcut: ""
      },
      {
        pin: 3,
        path: "HTML Formulář → Vstupní pole → Vstupní pole (a, b, c, r, v)",
        desc: "Každý parametr má popisek <label for='...'> a obalový prvek, kterému JS přepíná zobrazení (display: none / block), aby se zobrazily jen potřebné rozměry.",
        shortcut: ""
      },
      {
        pin: 4,
        path: "JavaScript DOM → Dynamické vzorce → Objekt VZORCE[utvar]",
        desc: "Konfigurační objekt v JS drží pro každý útvar či těleso seznam aktivních polí a text přiložených vzorců obvodu, obsahu, povrchu i objemu.",
        shortcut: ""
      },
      {
        pin: 5,
        path: "JavaScript DOM → Dynamické vzorce → Výpis do DOM (textContent)",
        desc: "Po změně <select> zapíše skript odpovídající vzorce do boxu (#vzorec-text.textContent = cfg.vzorec) a smaže staré výsledky předchozího útvaru.",
        shortcut: ""
      },
      {
        pin: 6,
        path: "DevTools (F12) → Ladění skriptu → Elements",
        desc: "V nástrojích pro vývojáře (F12) v kartě Elements snadno zkontrolujete viditelnost vstupních polí a v Console případné překlepy v ID prvků.",
        shortcut: "F12"
      }
    ]
  },

  /* ===== 5. JavaScript – kontrola vstupních údajů, ošetření nečíselných a záporných hodnot, výpočet a komentáře v kódu ===== */
  {
    qid: 5,
    program: "HTML + JavaScript (DevTools)",
    layout: "browser",
    windowTitle: "validace_vypoctu.html – Prohlížeč & DevTools",
    tabs: [
      {
        name: "Validace vstupů",
        active: true,
        groups: [
          {
            name: "Načtení a převod",
            items: [
              { label: "trim() a replace(',', '.')", icon: "type", pin: 1 },
              { label: "Number(val) vs parseFloat()", icon: "fx", pin: 2 }
            ]
          },
          {
            name: "Kontrolní podmínky",
            items: [
              { label: "Number.isNaN(x) / !isFinite(x)", icon: "filter", pin: 3 },
              { label: "x <= 0 a trojúhelník", icon: "shield", pin: 4 }
            ]
          }
        ]
      },
      {
        name: "Výpočet a Komentáře",
        groups: [
          {
            name: "Výpočetní jádro",
            items: [
              { label: "Math.PI, Math.sqrt(), toFixed(2)", icon: "formula", pin: 5 },
              { label: "Stručné komentáře (// a /* */)", icon: "note", pin: 6 }
            ]
          }
        ]
      },
      {
        name: "Chybová hlášení",
        groups: [
          {
            name: "Zpětná vazba v DOM",
            items: [
              { label: "Výpis chyby do #chyba (return)", icon: "check", pin: null },
              { label: "Vymazání starého výsledku", icon: "rotate", pin: null }
            ]
          }
        ]
      }
    ],
    bar: { label: "Console", text: "Vstup \"-4,5\" -> replace(',', '.') -> Number = -4.5 -> CHYBA: Rozměr musí být kladné číslo (> 0)!", pin: null },
    workspace: {
      left: {
        title: "Testovací scénáře vstupů",
        items: [
          { label: "\"\" (prázdné pole) -> Chyba: Vyplňte hodnotu", pin: null },
          { label: "\"abc\" / \"12x\" -> Number() je NaN (Chyba)", pin: null },
          { label: "\"0\" nebo \"-5\" -> Chyba: Rozměr <= 0", pin: null },
          { label: "\"3,5\" -> Převedeno na 3.5 (Platný vstup)", pin: null }
        ]
      },
      center: {
        title: "Funkce nactiKladne(id) v JavaScriptu",
        items: [
          { label: "// Očistí text a převede českou čárku na tečku", pin: null },
          { label: "const raw = el.value.trim().replace(',', '.');", pin: null },
          { label: "const num = Number(raw);", pin: null },
          { label: "if (!raw || Number.isNaN(num) || !Number.isFinite(num) || num <= 0) return null;", pin: null }
        ]
      },
      right: {
        title: "Výstup v uživatelském rozhraní",
        items: [
          { label: "[Chyba] Zadejte kladné číslo větší než 0!", pin: null },
          { label: "Výsledek se při chybě vymaže (žádné NaN v DOM)", pin: null },
          { label: "[OK] Obvod O = 21.99, Obsah S = 38.48", pin: null }
        ]
      }
    },
    callouts: [
      {
        pin: 1,
        path: "Validace vstupů → Načtení a převod → trim() a replace(',', '.')",
        desc: "Odstranění mezer na krajích (.trim()) a převod české desetinné čárky na tečku (.replace(',', '.')) umožní uživateli zadat například 3,5 i 3.5.",
        shortcut: ""
      },
      {
        pin: 2,
        path: "Validace vstupů → Načtení a převod → Number(val) vs parseFloat()",
        desc: "Funkce Number(raw) přísně odmítne smíšený text jako '12abc' (vrátí NaN, kdežto parseFloat by vrátil 12). Před převodem hlídejte prázdný řetězec raw === '', protože Number('') je 0.",
        shortcut: ""
      },
      {
        pin: 3,
        path: "Validace vstupů → Kontrolní podmínky → Number.isNaN(x) / !isFinite(x)",
        desc: "Podmínka zachytí nečíselné vstupy i nekonečno, okamžitě vypíše srozumitelnou chybu do připraveného prvku v DOM a ukončí funkci pomocí return.",
        shortcut: ""
      },
      {
        pin: 4,
        path: "Validace vstupů → Kontrolní podmínky → x <= 0 a trojúhelník",
        desc: "Kromě kontroly kladnosti každého rozměru (num <= 0) ověřte u trojúhelníku trojúhelníkovou nerovnost (a + b > c && a + c > b && b + c > a) dříve než zavoláte Math.sqrt().",
        shortcut: ""
      },
      {
        pin: 5,
        path: "Výpočet a Komentáře → Výpočetní jádro → Math.PI, Math.sqrt(), toFixed(2)",
        desc: "Pro výpočty použijte konstantu Math.PI a metody objektu Math; výsledky zaokrouhlete až při výpisu metodou .toFixed(2), aby se zbytečně neztrácela přesnost v mezivýpočtech.",
        shortcut: ""
      },
      {
        pin: 6,
        path: "Výpočet a Komentáře → Výpočetní jádro → Stručné komentáře",
        desc: "Všechen zdrojový kód musí obsahovat stručné komentáře (// jednořádkové a /* blokové */) vysvětlující účel funkcí, validaci vstupů a vzorce výpočtu.",
        shortcut: "Ctrl+/"
      }
    ]
  },

  /* ===== 6. Modelové zadání 1 (kompletní řešení C + JavaScript): Aplikace pro výpočty obvodu, obsahu, povrchu a objemu ===== */
  {
    qid: 6,
    program: "Jazyk C + HTML/JS (Kompletní úloha 1)",
    layout: "panels",
    windowTitle: "Modelové zadání 1: main.c + index.html + script.js",
    tabs: [
      {
        name: "Konzole C (main.c)",
        active: true,
        groups: [
          {
            name: "Architektura v C",
            items: [
              { label: "Menu 1–10 (útvary i tělesa)", icon: "toc", pin: 1 },
              { label: "do-while + scanf validace", icon: "rotate", pin: 2 }
            ]
          },
          {
            name: "Překlad a Test",
            items: [
              { label: "GCC Build & Run (F9)", icon: "play", pin: null },
              { label: "Test chybných vstupů", icon: "query", pin: null }
            ]
          }
        ]
      },
      {
        name: "Web JS (index.html + script.js)",
        groups: [
          {
            name: "Struktura webové kalkulačky",
            items: [
              { label: "HTML formulář (<select> + vstupy)", icon: "form", pin: 3 },
              { label: "Dynamické zobrazení vzorců", icon: "formula", pin: 4 },
              { label: "JS validace & výpočet", icon: "shield", pin: 5 }
            ]
          }
        ]
      },
      {
        name: "Kontrola zadání",
        groups: [
          {
            name: "Checklist hodnotitele",
            items: [
              { label: "Komentáře v C i JS + shoda výsledků", icon: "check", pin: 6 },
              { label: "Oddělený script.js od index.html", icon: "layers", pin: null }
            ]
          }
        ]
      }
    ],
    bar: { label: "Úloha 1", text: "main.c (CLI aplikace v C)  ⇄  index.html + script.js (Webová aplikace v JS)  ·  Shodné vzorce a validace", pin: null },
    workspace: {
      left: {
        title: "Soubory modelového řešení",
        items: [
          { label: "main.c (kompletní výpočty v C)", pin: null },
          { label: "index.html (HTML formulář a výstup)", pin: null },
          { label: "script.js (vzorce, validace a logika JS)", pin: null }
        ]
      },
      center: {
        title: "Porovnání řešení C vs. JavaScript",
        items: [
          { label: "Výběr tvaru: switch (volba) v C  vs.  <select> + change v JS", pin: null },
          { label: "Validace: scanf() != 1 + <= 0 v C  vs.  Number.isNaN() + <= 0 v JS", pin: null },
          { label: "Opakování: do { ... } while v C  vs.  události formuláře v JS", pin: null },
          { label: "Vzorce: #define PI + math.h v C  vs.  Math.PI + VZORCE[] v JS", pin: null }
        ]
      },
      right: {
        title: "Povinné body zadání",
        items: [
          { label: "[✓] Obvod & obsah rovinných útvarů", pin: null },
          { label: "[✓] Povrch & objem prostorových těles", pin: null },
          { label: "[✓] Přiložené vzorce & stručné komentáře", pin: null },
          { label: "[✓] Ošetření nečíselných a záporných vstupů", pin: null }
        ]
      }
    },
    callouts: [
      {
        pin: 1,
        path: "Konzole C → Architektura v C → Menu 1–10 (útvary i tělesa)",
        desc: "Konzolový program v main.c sdružuje rovinné útvary (čtverec, obdélník, kruh, trojúhelník) i tělesa (krychle, kvádr, válec, kužel, koule, jehlan) a vypisuje přiložený vzorec ke zvolené položce.",
        shortcut: ""
      },
      {
        pin: 2,
        path: "Konzole C → Architektura v C → do-while + scanf validace",
        desc: "Aplikace v C kontroluje nečíselné zadání (scanf != 1), kladnost vstupů i trojúhelníkovou nerovnost a na konci se v cyklu do-while ptá na opakování výpočtu.",
        shortcut: "F9"
      },
      {
        pin: 3,
        path: "Web JS → Struktura webové kalkulačky → HTML formulář (<select> + vstupy)",
        desc: "Stránka index.html obsahuje rozbalovací <select>, popsaná vstupní pole a na konci těla připojuje externí soubor script.js.",
        shortcut: ""
      },
      {
        pin: 4,
        path: "Web JS → Struktura webové kalkulačky → Dynamické zobrazení vzorců",
        desc: "Při výběru útvaru nebo tělesa v <select> JavaScript ihned přepne viditelná vstupní pole a vypíše příslušné přiložené vzorce na stránku.",
        shortcut: ""
      },
      {
        pin: 5,
        path: "Web JS → Struktura webové kalkulačky → JS validace & výpočet",
        desc: "Obsluha tlačítka / submit (s event.preventDefault()) ověří číselnost, kladnost a trojúhelníkovou nerovnost a vypíše buď chybu, nebo zaokrouhlený výsledek.",
        shortcut: "F12"
      },
      {
        pin: 6,
        path: "Kontrola zadání → Checklist hodnotitele → Komentáře v C i JS",
        desc: "Před odevzdáním ověřte přítomnost stručných komentářů v main.c i script.js, shodné výsledky obou verzí (např. válec r=3, v=5) a čisté chování na chybných vstupech.",
        shortcut: ""
      }
    ]
  },

  /* ===== 7. XHTML – pravidla syntaxe, povinná hlavička DOCTYPE, sémantická kostra a úvodní rozcestníková stránka podle předlohy ===== */
  {
    qid: 7,
    program: "XHTML 1.0 + Editor kódu",
    layout: "browser",
    windowTitle: "index.html (XHTML 1.0 Strict) – Rozcestník",
    tabs: [
      {
        name: "Pravidla XHTML",
        active: true,
        groups: [
          {
            name: "Hlavička a Jmenný prostor",
            items: [
              { label: "<!DOCTYPE html PUBLIC ... XHTML 1.0>", icon: "page", pin: 1 },
              { label: "<html xmlns='...xhtml' xml:lang='cs'>", icon: "globe", pin: 2 },
              { label: "<meta ... Content-Type UTF-8 />", icon: "tag", pin: null }
            ]
          },
          {
            name: "Striktní syntaxe XML",
            items: [
              { label: "Malá písmena + křížové uzavření", icon: "check", pin: 3 },
              { label: "Prázdné tagy (<img />, <link />, <br />)", icon: "cut", pin: 4 }
            ]
          }
        ]
      },
      {
        name: "Rozcestník (index.html)",
        groups: [
          {
            name: "Struktura podle předlohy",
            items: [
              { label: "Odkazy na Variantu A i B", icon: "link", pin: 5 },
              { label: "Náhledy a popisy obou variant", icon: "image", pin: null },
              { label: "Věrná shoda s tištěnou předlohou", icon: "frame", pin: null }
            ]
          }
        ]
      },
      {
        name: "Validátor W3C",
        groups: [
          {
            name: "Kontrola správnosti",
            items: [
              { label: "W3C Markup Validator (0 chyb)", icon: "shield", pin: 6 },
              { label: "Povinný atribut alt u <img>", icon: "type", pin: null }
            ]
          }
        ]
      }
    ],
    bar: { label: "XHTML 1.0", text: "index.html  ·  DOCTYPE XHTML 1.0 Strict  ·  Všechny atributy v \"\"  ·  Křížové uzavření značek", pin: null },
    workspace: {
      left: {
        title: "Povinná kostra XHTML 1.0",
        items: [
          { label: "1. <!DOCTYPE html PUBLIC \"-//W3C//DTD XHTML 1.0 Strict//EN\" ...>", pin: null },
          { label: "2. <html xmlns=\"http://www.w3.org/1999/xhtml\" xml:lang=\"cs\">", pin: null },
          { label: "3. <head>: <meta ... />, <title>, <link ... />", pin: null },
          { label: "4. <body>: sémantické bloky + odkazy rozcestníku", pin: null }
        ]
      },
      center: {
        title: "Rozcestníková stránka (index.html dle předlohy)",
        items: [
          { label: "[Hlavička] Nadpis a úvodní text přesně podle předlohy", pin: null },
          { label: "[Karta A] Varianta A -> <a href='varianta-a.php'>Pevná šířka</a>", pin: null },
          { label: "[Karta B] Varianta B -> <a href='varianta-b.php'>Dle okna</a>", pin: null }
        ]
      },
      right: {
        title: "Rozdíly XHTML oproti HTML5",
        items: [
          { label: "XHTML vyžaduje koncové lomítko: <img ... />", pin: null },
          { label: "Zakázáno překřížení: <b><i>text</b></i> je chyba", pin: null },
          { label: "Logické atributy vždy s hodnotou: checked=\"checked\"", pin: null }
        ]
      }
    },
    callouts: [
      {
        pin: 1,
        path: "Pravidla XHTML → Hlavička a Jmenný prostor → <!DOCTYPE ... XHTML 1.0>",
        desc: "Povinná deklarace DOCTYPE na prvním řádku souboru (Strict nebo Transitional) určuje prohlížeči i validátoru striktní pravidla XHTML 1.0.",
        shortcut: ""
      },
      {
        pin: 2,
        path: "Pravidla XHTML → Hlavička a Jmenný prostor → <html xmlns='...xhtml'>",
        desc: "Kořenový element <html> musí obsahovat jmenný prostor xmlns='http://www.w3.org/1999/xhtml' a určení jazyka xml:lang='cs'.",
        shortcut: ""
      },
      {
        pin: 3,
        path: "Pravidla XHTML → Striktní syntaxe XML → Malá písmena a vnoření",
        desc: "Všechny značky i atributy musí být psány malými písmeny, hodnoty atributů v uvozovkách a párové tagy správně uzavřené bez překřížení.",
        shortcut: ""
      },
      {
        pin: 4,
        path: "Pravidla XHTML → Striktní syntaxe XML → Prázdné tagy (<img />, <link />)",
        desc: "Nepárové značky se v XHTML povinně uzavírají mezerou a lomítkem před ostrou závorkou: <meta ... />, <link ... />, <img ... />, <br />.",
        shortcut: ""
      },
      {
        pin: 5,
        path: "Rozcestník (index.html) → Struktura podle předlohy → Odkazy na Variantu A i B",
        desc: "Úvodní stránka index.html musí vizuálně co nejpřesněji odpovídat přiložené předloze a obsahovat zřetelné odkazy na varianta-a.php i varianta-b.php.",
        shortcut: ""
      },
      {
        pin: 6,
        path: "Validátor W3C → Kontrola správnosti → W3C Markup Validator",
        desc: "Ověření validity kódu (uzavřené tagy, správný blokový obsah uvnitř <body>, povinný atribut alt u každého <img>) bez syntaktických chyb.",
        shortcut: "Ctrl+U"
      }
    ]
  },

  /* ===== 8. Varianta A webu – pevná šířka stránek (fixed layout) a vodorovné horní navigační menu ===== */
  {
    qid: 8,
    program: "XHTML + CSS (Varianta A)",
    layout: "browser",
    windowTitle: "varianta-a.php (styl-a.css) – Webový prohlížeč",
    tabs: [
      {
        name: "Fixed Layout (CSS)",
        active: true,
        groups: [
          {
            name: "Pevná šířka stránky",
            items: [
              { label: "#obal { width: 960px; margin: 0 auto; }", icon: "frame", pin: 1 },
              { label: "box-sizing: border-box", icon: "grid", pin: null }
            ]
          },
          {
            name: "Vodorovné horní menu",
            items: [
              { label: "nav ul { display: flex / inline-block }", icon: "toc", pin: 2 },
              { label: "nav a:hover & aktivní položka", icon: "link", pin: 3 }
            ]
          }
        ]
      },
      {
        name: "Vizuální identita A",
        groups: [
          {
            name: "Styl Varianty A",
            items: [
              { label: "Vlastní paleta barev a typografie", icon: "style", pin: 4 },
              { label: "Hlavička, obsah a patička pod sebou", icon: "layers", pin: null }
            ]
          }
        ]
      },
      {
        name: "Chování v okně",
        groups: [
          {
            name: "Kontrola požadavků",
            items: [
              { label: "Centrování na širokém displeji", icon: "cols", pin: 5 },
              { label: "Připojení styl-a.css (<link />)", icon: "globe", pin: 6 }
            ]
          }
        ]
      }
    ],
    bar: { label: "http://", text: "http://localhost/web/varianta-a.php  |  Pevná šířka kontejneru: 960 px (margin: 0 auto)", pin: null },
    workspace: {
      left: {
        title: "Klíčová CSS pravidla (styl-a.css)",
        items: [
          { label: "#obal { width: 960px; margin: 0 auto; }", pin: null },
          { label: "#horni-menu ul { list-style: none; display: flex; }", pin: null },
          { label: "#horni-menu a { display: block; padding: 10px 16px; }", pin: null }
        ]
      },
      center: {
        title: "Wireframe Varianty A (Fixed 960 px)",
        items: [
          { label: "[========= Hlavička webu (pevných 960 px) =========]", pin: null },
          { label: "[  Domů  |  O tématu  |  Galerie  |  Rozcestník  ]", pin: null },
          { label: "[   Hlavní obsah stránky (identický s Variantou B)   ]", pin: null },
          { label: "[====== Patička: © 2026 Jméno Příjmení ======]", pin: null }
        ]
      },
      right: {
        title: "Požadavky Varianty A",
        items: [
          { label: "Šířka zůstává pevná (960 px) při zvětšení okna", pin: null },
          { label: "Navigace je vodorovně nahoře nad obsahem", pin: null },
          { label: "Výrazně jiný design než u Varianty B", pin: null }
        ]
      }
    },
    callouts: [
      {
        pin: 1,
        path: "Fixed Layout (CSS) → Pevná šířka → #obal { width: 960px; margin: 0 auto; }",
        desc: "Hlavní obalový kontejner dostane pevnou šířku v pixelech (např. 960 px) a margin: 0 auto, čímž se celá stránka vycentruje doprostřed okna prohlížeče.",
        shortcut: ""
      },
      {
        pin: 2,
        path: "Fixed Layout (CSS) → Vodorovné horní menu → nav ul { display: flex }",
        desc: "Položky seznamu <ul><li> načtené z menu.php se zbaví odrážek (list-style: none) a seřadí se vodorovně vedle sebe do horní lišty pod hlavičkou.",
        shortcut: ""
      },
      {
        pin: 3,
        path: "Fixed Layout (CSS) → Vodorovné horní menu → nav a:hover & aktivní",
        desc: "Odkazy horního menu dostanou pohodlné vnitřní odsazení (padding), odstraněné podtržení a zřetelný stav při najetí myší (:hover).",
        shortcut: ""
      },
      {
        pin: 4,
        path: "Vizuální identita A → Styl Varianty A → Vlastní paleta a typografie",
        desc: "Varianta A používá ucelené barevné schéma (např. světlý podklad, modrá hlavička a bezpatkové písmo), které se výrazně liší od Varianty B.",
        shortcut: ""
      },
      {
        pin: 5,
        path: "Chování v okně → Kontrola požadavků → Centrování na displeji",
        desc: "Při roztažení okna prohlížeče zůstává obsah široký přesně 960 px a po levém i pravém boku vznikají symetrické prázdné okraje.",
        shortcut: "F12"
      },
      {
        pin: 6,
        path: "Chování v okně → Kontrola požadavků → Připojení styl-a.css",
        desc: "V <head> je styl připojen uzavřenou značkou <link rel='stylesheet' type='text/css' href='styl-a.css' />, zatímco obsahová část zůstává stejná jako u Varianty B.",
        shortcut: ""
      }
    ]
  },

  /* ===== 9. Varianta B webu – šířka dle okna prohlížeče (fluidní layout), svislé boční menu a odlišný grafický design ===== */
  {
    qid: 9,
    program: "XHTML + CSS (Varianta B)",
    layout: "browser",
    windowTitle: "varianta-b.php (styl-b.css) – Webový prohlížeč",
    tabs: [
      {
        name: "Fluidní Layout (CSS)",
        active: true,
        groups: [
          {
            name: "Šířka dle okna prohlížeče",
            items: [
              { label: "#obal { width: 100%; }", icon: "globe", pin: 1 },
              { label: "Pružný obsah (flex: 1 / %)", icon: "cols", pin: 2 }
            ]
          },
          {
            name: "Svislé boční menu",
            items: [
              { label: "#bocni-menu (flex: 0 0 240px)", icon: "toc", pin: 3 },
              { label: "Svislé odkazy (column)", icon: "layers", pin: null }
            ]
          }
        ]
      },
      {
        name: "Odlišný design B",
        groups: [
          {
            name: "Výrazné odlišení od A",
            items: [
              { label: "Odlišná barevná paleta (tmavá / teplá)", icon: "style", pin: 4 },
              { label: "Jiná typografie a rámečky", icon: "font", pin: 5 }
            ]
          }
        ]
      },
      {
        name: "Sdílený obsah",
        groups: [
          {
            name: "Stejný obsah, jiný CSS",
            items: [
              { label: "Identický text i obrázky s A", icon: "page", pin: 6 },
              { label: "Odkaz na Variantu A", icon: "link", pin: null }
            ]
          }
        ]
      }
    ],
    bar: { label: "http://", text: "http://localhost/web/varianta-b.php  |  Fluidní šířka 100 % okna + svislé boční menu", pin: null },
    workspace: {
      left: {
        title: "Boční svislé menu (vlevo)",
        items: [
          { label: "[→ Domů]", pin: null },
          { label: "[→ O tématu]", pin: null },
          { label: "[→ Galerie]", pin: null },
          { label: "[← Rozcestník (index.html)]", pin: null }
        ]
      },
      center: {
        title: "Pružný obsah Varianty B (width: 100 % okna)",
        items: [
          { label: "[======== Hlavička přes 100 % šířky okna ========]", pin: null },
          { label: "[ Hlavní obsah (flex: 1) plynule mění šířku s oknem ]", pin: null },
          { label: "[  Stejné odstavce a obrázky jako ve Variantě A  ]", pin: null },
          { label: "[======== Patička: © 2026 Jméno Příjmení ========]", pin: null }
        ]
      },
      right: {
        title: "Rozdíl oproti Variantě A",
        items: [
          { label: "A: pevných 960 px + horní menu", pin: null },
          { label: "B: 100 % okna + svislé boční menu", pin: null },
          { label: "B: tmavší/teplá paleta + patkové písmo", pin: null }
        ]
      }
    },
    callouts: [
      {
        pin: 1,
        path: "Fluidní Layout (CSS) → Šířka dle okna → #obal { width: 100%; }",
        desc: "Obalový prvek nemá pevnou šířku v pixelech – zabírá 100 % aktuální šířky okna prohlížeče a plynule se roztahuje i zužuje při změně velikosti okna.",
        shortcut: ""
      },
      {
        pin: 2,
        path: "Fluidní Layout (CSS) → Šířka dle okna → Pružný obsah (flex: 1)",
        desc: "Vodorovný flexbox (.rozlozeni { display: flex; }) nechá boční menu na pevnější či procentní šířce a hlavní obsah s flex: 1; min-width: 0 vyplní zbytek okna.",
        shortcut: ""
      },
      {
        pin: 3,
        path: "Fluidní Layout (CSS) → Svislé boční menu → #bocni-menu",
        desc: "Totožný seznam odkazů ze souboru menu.php je nastylován svisle pod sebou (flex-direction: column) v postranním panelu vedle hlavního obsahu.",
        shortcut: ""
      },
      {
        pin: 4,
        path: "Odlišný design B → Výrazné odlišení od A → Odlišná barevná paleta",
        desc: "Zadání vyžaduje výrazně odlišný grafický design oproti Variantě A (např. tmavý či zemitý kontrastní styl, jiný tvar tlačítek a pozadí).",
        shortcut: ""
      },
      {
        pin: 5,
        path: "Odlišný design B → Výrazné odlišení od A → Jiná typografie a rámečky",
        desc: "Odlišení podtrhne změna rodiny písma (např. patkové Georgia pro nadpisy), jiné zaoblení karet, ohraničení a rozestupy v styl-b.css.",
        shortcut: ""
      },
      {
        pin: 6,
        path: "Sdílený obsah → Stejný obsah, jiný CSS → Identický text i obrázky",
        desc: "Obě varianty webu zobrazují stejné texty a obrázky (ideálně načtené ze společného PHP souboru), mění se výhradně připojený styl styl-b.css.",
        shortcut: ""
      }
    ]
  },

  /* ===== 10. PHP modularizace – samostatný soubor menu.php a opakující se části (include / require), copyright a jméno autora na podstránkách ===== */
  {
    qid: 10,
    program: "PHP + Webový server (XAMPP / Apache)",
    layout: "panels",
    windowTitle: "menu.php + paticka.php + varianta-a.php – PHP Projekt",
    tabs: [
      {
        name: "PHP Modularizace",
        active: true,
        groups: [
          {
            name: "Vkládání souborů",
            items: [
              { label: "<?php include 'menu.php'; ?>", icon: "layers", pin: 1 },
              { label: "<?php require 'paticka.php'; ?>", icon: "shield", pin: 2 },
              { label: "include_once / require_once", icon: "check", pin: null }
            ]
          },
          {
            name: "Sdílený obsah",
            items: [
              { label: "menu.php (pouze fragment <nav>)", icon: "toc", pin: 3 },
              { label: "obsah.php (sdílený text A i B)", icon: "note", pin: null }
            ]
          }
        ]
      },
      {
        name: "Opakující se části",
        groups: [
          {
            name: "Hlavička a Patička",
            items: [
              { label: "hlavicka.php (společný záhlavní blok)", icon: "page", pin: 4 },
              { label: "paticka.php (© copyright + autor)", icon: "tag", pin: 5 }
            ]
          }
        ]
      },
      {
        name: "Lokální server",
        groups: [
          {
            name: "Spuštění PHP",
            items: [
              { label: "http://localhost/... (Apache / PHP)", icon: "globe", pin: 6 },
              { label: "date('Y') – dynamický rok", icon: "fx", pin: null }
            ]
          }
        ]
      }
    ],
    bar: { label: "PHP 8", text: "varianta-a.php  →  include 'menu.php'  +  include 'obsah.php'  +  include 'paticka.php'", pin: null },
    workspace: {
      left: {
        title: "Rozdělení PHP souborů",
        items: [
          { label: "menu.php (sdílená navigace <ul><li>)", pin: null },
          { label: "hlavicka.php (opakující se záhlaví)", pin: null },
          { label: "obsah.php (společné texty pro A i B)", pin: null },
          { label: "paticka.php (copyright + jméno autora)", pin: null }
        ]
      },
      center: {
        title: "Sestavení podstránky na straně serveru",
        items: [
          { label: "<?php include 'hlavicka.php'; ?>", pin: null },
          { label: "<?php include 'menu.php'; ?>   /* bez DOCTYPE/html! */", pin: null },
          { label: "<?php include 'obsah.php'; ?>", pin: null },
          { label: "<?php include 'paticka.php'; ?> /* © 2026 Jan Novák */", pin: null }
        ]
      },
      right: {
        title: "Pravidla pro vkládané části",
        items: [
          { label: "Vložený soubor NESMÍ mít <!DOCTYPE> ani <html>", pin: null },
          { label: "Copyright na všech podstránkách webu", pin: null },
          { label: "Celé jméno a příjmení autora stránek", pin: null }
        ]
      }
    },
    callouts: [
      {
        pin: 1,
        path: "PHP Modularizace → Vkládání souborů → <?php include 'menu.php'; ?>",
        desc: "Příkaz include vloží obsah souboru menu.php do všech podstránek na jednom místě – při chybějícím souboru vypíše jen varování (Warning) a zbytek stránky vykreslí.",
        shortcut: ""
      },
      {
        pin: 2,
        path: "PHP Modularizace → Vkládání souborů → <?php require 'paticka.php'; ?>",
        desc: "Příkaz require (případně require_once) funguje obdobně jako include, ale pokud vložený soubor chybí, okamžitě zastaví skript fatální chybou (Fatal Error).",
        shortcut: ""
      },
      {
        pin: 3,
        path: "PHP Modularizace → Sdílený obsah → menu.php (fragment <nav>)",
        desc: "Soubor menu.php obsahuje pouze samotnou navigaci (<nav><ul>...</ul></nav>), nikdy duplicitní hlavičku DOCTYPE, <html> či <body>, aby složená stránka zůstala validní.",
        shortcut: ""
      },
      {
        pin: 4,
        path: "Opakující se části → Hlavička a Patička → hlavicka.php",
        desc: "Kromě menu oddělte do samostatných souborů i další opakující se části (hlavičku, případně společný obsah obsah.php), takže úprava na jediném místě změní obě varianty.",
        shortcut: ""
      },
      {
        pin: 5,
        path: "Opakující se části → Hlavička a Patička → paticka.php (© + autor)",
        desc: "Zadání vyžaduje na všech podstránkách copyright a jméno i příjmení autora (např. &copy; <?php echo date('Y'); ?> Jan Novák), což elegantně zajistí sdílená paticka.php.",
        shortcut: ""
      },
      {
        pin: 6,
        path: "Lokální server → Spuštění PHP → http://localhost/...",
        desc: "PHP skripty se nevykonají při otevření z disku (file:///); projekt uložte do složky webového serveru (např. XAMPP htdocs) a otevírejte přes http://localhost/.",
        shortcut: "F5"
      }
    ]
  },

  /* ===== 11. JavaScript a organizace souborů na webu – propojení úvodní stránky s oběma variantami, práce s obrázky a kontrola požadavků ===== */
  {
    qid: 11,
    program: "Organizace webu + JavaScript",
    layout: "panels",
    windowTitle: "htdocs/web/ – Struktura projektu a JS",
    tabs: [
      {
        name: "Organizace souborů",
        active: true,
        groups: [
          {
            name: "Kořen a Složky",
            items: [
              { label: "index.html (úvodní rozcestník)", icon: "page", pin: 1 },
              { label: "img/ (optimalizované obrázky)", icon: "image", pin: 2 },
              { label: "css/ a js/ (oddělené styly a skripty)", icon: "layers", pin: null }
            ]
          },
          {
            name: "Relativní cesty",
            items: [
              { label: "<img src='img/foto.jpg' alt='...' />", icon: "link", pin: 3 },
              { label: "href='varianta-a.php' / 'varianta-b.php'", icon: "globe", pin: null }
            ]
          }
        ]
      },
      {
        name: "JavaScript na webu",
        groups: [
          {
            name: "Interaktivita a Propojení",
            items: [
              { label: "Náhled obrázků / přepínání", icon: "play", pin: 4 },
              { label: "Zvýraznění aktivního odkazu", icon: "check", pin: 5 }
            ]
          }
        ]
      },
      {
        name: "Kontrola požadavků",
        groups: [
          {
            name: "Finální prověrka",
            items: [
              { label: "Odkazy + 0 rozbitých obrázků", icon: "shield", pin: 6 },
              { label: "DevTools Network (HTTP 200)", icon: "find", pin: null }
            ]
          }
        ]
      }
    ],
    bar: { label: "Cesta", text: "index.html  ⇄  varianta-a.php (styl-a.css)  |  varianta-b.php (styl-b.css)  |  img/*.jpg", pin: null },
    workspace: {
      left: {
        title: "Adresářová struktura webu",
        items: [
          { label: "web/", pin: null },
          { label: "  ├── index.html (rozcestník)", pin: null },
          { label: "  ├── varianta-a.php & styl-a.css", pin: null },
          { label: "  ├── varianta-b.php & styl-b.css", pin: null },
          { label: "  ├── menu.php & paticka.php", pin: null },
          { label: "  ├── js/app.js", pin: null },
          { label: "  └── img/ (názvy malými písmeny bez mezer)", pin: null }
        ]
      },
      center: {
        title: "Propojení stránek a práce s obrázky",
        items: [
          { label: "<a href='varianta-a.php'>Varianta A (pevná šířka)</a>", pin: null },
          { label: "<a href='varianta-b.php'>Varianta B (fluidní)</a>", pin: null },
          { label: "<img src='img/ukazka.jpg' alt='Popis obrázku' width='320' height='200' />", pin: null }
        ]
      },
      right: {
        title: "Časté chyby při odevzdání",
        items: [
          { label: "Absolutní cesta C:\\Users\\... (nefunguje jinde!)", pin: null },
          { label: "Rozdílná velikost písmen (Foto.JPG vs foto.jpg)", pin: null },
          { label: "Chybějící atribut alt nebo lomítko /> v XHTML", pin: null }
        ]
      }
    },
    callouts: [
      {
        pin: 1,
        path: "Organizace souborů → Kořen a Složky → index.html (úvodní rozcestník)",
        desc: "Hlavní vstupní stránka se musí jmenovat přesně index.html v kořenovém adresáři projektu, aby se načetla automaticky a propojovala obě varianty.",
        shortcut: ""
      },
      {
        pin: 2,
        path: "Organizace souborů → Kořen a Složky → img/ (obrázky)",
        desc: "Všechny obrázky ze zadání uložte do složky img/ (názvy bez diakritiky a mezer, malými písmeny) ve vhodném formátu (JPG pro fotografie, PNG/SVG pro loga a grafiku).",
        shortcut: ""
      },
      {
        pin: 3,
        path: "Organizace souborů → Relativní cesty → <img src='img/foto.jpg' alt='...' />",
        desc: "Používejte výhradně relativní cesty (nikdy lokální C:\\Users\\...) a v XHTML vždy uveďte popisný atribut alt a koncové lomítko />.",
        shortcut: ""
      },
      {
        pin: 4,
        path: "JavaScript na webu → Interaktivita → Náhled obrázků / přepínání",
        desc: "JavaScript (např. zvětšení náhledu obrázku po kliknutí, přepínač sekcí nebo dynamické informace) obohacuje obě varianty ze společného souboru js/app.js.",
        shortcut: ""
      },
      {
        pin: 5,
        path: "JavaScript na webu → Interaktivita → Zvýraznění aktivního odkazu",
        desc: "Skript porovná aktuální adresu (location.pathname) s atributem href odkazů ze sdíleného menu.php a přidá třídu .aktivni na právě otevřenou podstránku.",
        shortcut: ""
      },
      {
        pin: 6,
        path: "Kontrola požadavků → Finální prověrka → Odkazy a DevTools Network",
        desc: "Před odevzdáním vyzkoušejte všechny odkazy mezi index.html a variantami A/B a v DevTools (F12 → Network) zkontrolujte stav 200 OK u všech obrázků a stylů.",
        shortcut: "F12"
      }
    ]
  },

  /* ===== 12. Modelové zadání 2 (kompletní řešení XHTML + CSS + JS + PHP): Rozcestník a dvě varianty webu se sdíleným PHP menu ===== */
  {
    qid: 12,
    program: "XHTML + CSS + JS + PHP (Kompletní úloha 2)",
    layout: "browser",
    windowTitle: "Modelový web: index.html ⇄ varianta-a.php / varianta-b.php",
    tabs: [
      {
        name: "Rozcestník (index.html)",
        active: true,
        groups: [
          {
            name: "Úvodní stránka dle předlohy",
            items: [
              { label: "XHTML kostra + shoda s předlohou", icon: "page", pin: 1 },
              { label: "Odkazy na Variantu A i B", icon: "link", pin: 2 }
            ]
          }
        ]
      },
      {
        name: "Dvě varianty (A vs B)",
        groups: [
          {
            name: "Oddělené kaskádové styly",
            items: [
              { label: "Varianta A: pevná šířka + horní menu", icon: "frame", pin: 3 },
              { label: "Varianta B: šířka okna + boční menu", icon: "cols", pin: 4 }
            ]
          }
        ]
      },
      {
        name: "PHP + JS + Kontrola",
        groups: [
          {
            name: "Sdílené soubory a Autor",
            items: [
              { label: "include 'menu.php' & 'paticka.php'", icon: "layers", pin: 5 },
              { label: "Copyright + jméno autora + JS", icon: "shield", pin: 6 }
            ]
          }
        ]
      }
    ],
    bar: { label: "http://", text: "http://localhost/modelovy-web/varianta-a.php  ⇄  varianta-b.php  (sdílené menu.php + paticka.php)", pin: null },
    workspace: {
      left: {
        title: "Kompletní sada souborů",
        items: [
          { label: "index.html (XHTML rozcestník)", pin: null },
          { label: "menu.php (společná navigace)", pin: null },
          { label: "paticka.php (© + jméno autora)", pin: null },
          { label: "varianta-a.php + styl-a.css", pin: null },
          { label: "varianta-b.php + styl-b.css", pin: null },
          { label: "app.js + img/*.svg", pin: null }
        ]
      },
      center: {
        title: "Architektura modelového řešení",
        items: [
          { label: "index.html -> odkazy na varianta-a.php a varianta-b.php", pin: null },
          { label: "Podstránky vkládají <?php include 'menu.php'; ?> a obsah", pin: null },
          { label: "styl-a.css: pevná šířka 960 px + vodorovné horní menu", pin: null },
          { label: "styl-b.css: šířka 100 % okna + svislé boční menu + jiný design", pin: null }
        ]
      },
      right: {
        title: "Checklist před obhajobou",
        items: [
          { label: "[✓] Úvodní stránka věrná předloze", pin: null },
          { label: "[✓] Výrazně odlišný design A vs B", pin: null },
          { label: "[✓] Sdílené menu.php a paticka.php přes PHP", pin: null },
          { label: "[✓] Copyright a celé jméno na všech podstránkách", pin: null }
        ]
      }
    },
    callouts: [
      {
        pin: 1,
        path: "Rozcestník (index.html) → Úvodní stránka → XHTML kostra dle předlohy",
        desc: "Hlavní index.html dodržuje striktní pravidla XHTML (DOCTYPE, xmlns, uzavřené prázdné značky) a vizuálně přesně kopíruje rozložení přiložené předlohy.",
        shortcut: ""
      },
      {
        pin: 2,
        path: "Rozcestník (index.html) → Úvodní stránka → Odkazy na Variantu A i B",
        desc: "Úvodní stránka odkazuje na varianta-a.php i varianta-b.php a z každé podstránky je umožněn návrat zpět na rozcestník.",
        shortcut: ""
      },
      {
        pin: 3,
        path: "Dvě varianty (A vs B) → Oddělené styly → Varianta A (Fixed)",
        desc: "Stránka varianta-a.php používá styl-a.css s pevnou šířkou 960 px vycentrovanou na střed a vodorovným horním navigačním menu.",
        shortcut: ""
      },
      {
        pin: 4,
        path: "Dvě varianty (A vs B) → Oddělené styly → Varianta B (Fluid)",
        desc: "Stránka varianta-b.php nese stejný obsah jako Varianta A, ale pomocí styl-b.css se přizpůsobuje šířce okna prohlížeče (100 %), má boční svislé menu a odlišnou grafiku.",
        shortcut: ""
      },
      {
        pin: 5,
        path: "PHP + JS + Kontrola → Sdílené soubory → include 'menu.php' & 'paticka.php'",
        desc: "Navigace v menu.php a opakující se části (paticka.php, případně obsah.php) jsou uloženy v samostatných souborech a vloženy do podstránek příkazem PHP include.",
        shortcut: ""
      },
      {
        pin: 6,
        path: "PHP + JS + Kontrola → Sdílené soubory → Copyright + jméno autora + JS",
        desc: "Na všech podstránkách je uveden copyright a celé jméno a příjmení autora, obrázky mají relativní cesty i alt a JavaScript doplňuje interaktivní funkce webu.",
        shortcut: "F12"
      }
    ]
  }
);
