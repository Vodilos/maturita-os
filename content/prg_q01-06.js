window.PRG_QUESTIONS = window.PRG_QUESTIONS || [];

/* ============================ 1. Jazyk C – struktura programu, komentáře, scanf, do-while ============================ */
window.PRG_QUESTIONS.push({
  id: 1,
  skupina: "C – výpočty",
  nazev: "Jazyk C – struktura programu, komentáře, načítání a kontrola vstupů (scanf), cyklus opakování (do-while)",
  bloky: [
    {
      nadpis: "Analýza zadání a základní kostra programu v C",
      minuty: 25,
      body: [
        "Direktivy preprocesoru: na samém začátku souboru `.c` vkládáme hlavičkové soubory `#include <stdio.h>` pro vstup a výstup a `#include <math.h>` pro matematické funkce a konstanty.",
        "Symbolické konstanty (`#define`): pomocí `#define` definujeme pojmenované konstanty bez středníku na konci (např. `#define MAX_POKUSU 5`), čímž zpřehledníme kód a usnadníme úpravy.",
        "Vstupní bod `int main(void)`: každý spustitelný program v C začíná funkcí `main`, jejíž tělo ohraničují složené závorky `{ ... }` a končí příkazem `return 0;` signalizujícím bezchybný běh.",
        "Středníky a odsazení bloků: každý jednoduchý příkaz končí středníkem `;` a vnořené bloky podmínek či cyklů odsazujeme jednotně o `2` nebo `4` mezery pro okamžitou čitelnost.",
        "Volba datových typů: pro volby menu a počitadla volíme `int`, pro geometrické rozměry a desetinné výsledky typ `double` s dvojnásobnou přesností a pro znakové volby `char`.",
        "Překlad a varování kompilátoru: zdrojový kód překládáme se zapnutými varováními (`gcc -Wall -Wextra -std=gnu11 main.c -o vypocet -lm`), abychom včas odhalili typové nesrovnalosti."
      ],
      priklady: [
        "Minimální kostra výpočetního programu: vložení `#include <stdio.h>`, definice `int main(void)` s deklarací proměnných na začátku bloku a ukončení pomocí `return 0;`.",
        "Výběr mezi `float` a `double`: pro obvod a obsah kruhu vždy preferujeme `double`, protože má přibližně `15` platných číslic oproti `6–7` u `float` a přirozeně spolupracuje se `sqrt()` a `M_PI`."
      ]
    },
    {
      nadpis: "Komentáře a čitelnost zdrojového kódu",
      minuty: 20,
      body: [
        "Blokové komentáře (`/* ... */`): hodí se pro hlavičku souboru se jménem autora, datem, zadáním úlohy a pro vícelinkové vysvětlení složitějšího algoritmu.",
        "Řádkové komentáře (`//`): zavedené normou `C99` komentují vše od dvojitého lomítka do konce řádku a výborně popisují význam proměnných nebo důvod konkrétní podmínky.",
        "Dokumentace proměnných a sekcí: u každé vstupní a výstupní proměnné stručně uvedeme její fyzikální či geometrický význam (např. `double r; // polomer kruhu`).",
        "Pravidlo dobrého komentáře: nepopisujeme triviální syntaxi (`// zvysi i o 1`), ale záměr a podmínku (`// overeni kladne delky strany a ochrana proti neciselnemu vstupu`).",
        "Pozor na vnořování komentářů: standardní C nepovoluje vnořit `/* ... /* ... */ ... */`, protože první `*/` blok předčasně uzavře a zbytek kódu vyvolá chybu překladu."
      ],
      priklady: [
        "Hlavičkový komentář maturitní práce: nahoře v `main.c` uvedeme název úlohy, autora, použité knihovny a stručný přehled vstupů a výstupů.",
        "Čitelné oddělení fází programu: v `main()` oddělíme prázdnými řádky a komentáři část `1. Vyber ulohy`, `2. Nacteni a validace vstupu`, `3. Vypocet` a `4. Dotaz na opakovani`."
      ]
    },
    {
      nadpis: "Výpis dat (printf) a načítání vstupů (scanf)",
      minuty: 40,
      body: [
        "Formátovaný výstup `printf`: vypisuje textové výzvy a hodnoty proměnných pomocí zástupných specifikátorů (`%d` pro `int`, `%.2f` pro `double`, `%c` pro `char`, `%s` pro řetězec).",
        "Řídicí sekvence znaků: pro přehlednou konzoli používáme nový řádek `\\n` a tabulátor `\\t`, případně zdvojené `%%` pro vytištění znaku procenta.",
        "Adresní operátor `&` ve `scanf`: funkce `scanf` potřebuje znát adresu proměnné v paměti (`scanf(\"%lf\", &a)`), vynechání znaku `&` vede ke čtení náhodné adresy a pádu programu.",
        "Specifikátor `%lf` vs. `%.2f`: pro `double` musíme ve `scanf` vždy použít `%lf` (jinak zapíše jen polovinu bajtů typu `float`), zatímco v `printf` stačí `%.2f` pro zaokrouhlení na dvě desetinná místa.",
        "Záludnost načítání znaku (`%c`): předchozí stisk klávesy `Enter` zanechá ve vstupním bufferu znak `\\n`, proto před `%c` vždy píšeme mezeru `scanf(\" %c\", &volba)`, která bílé znaky přeskočí.",
        "Srozumitelné uživatelské výzvy: před každým `scanf` vypíšeme jasnou výzvu s rozsahem nebo jednotkou, aby uživatel věděl, co má zadat."
      ],
      priklady: [
        "Bezpečné načtení znaku `'a'` nebo `'n'`: zápis `scanf(\" %c\", &pokracovat);` s mezerou před `%c` spolehlivě ignoruje předchozí `Enter` z načtení čísla.",
        "Zarovnaný výpis dvou výsledků: `printf(\"Obvod O = %.2f\\nObsah S = %.2f\\n\", obvod, obsah);` vypíše přehledně obě hodnoty pod sebe na `2` desetinná místa.",
        "Typická chyba s `&`: napsat `scanf(\"%lf\", a);` místo `&a` je kritická chyba práce s pamětí, kterou ihned odhalí kompilátor při přepínači `-Wall`."
      ]
    },
    {
      nadpis: "Kontrola vstupních hodnot a čištění bufferu (stdin)",
      minuty: 45,
      body: [
        "Návratová hodnota `scanf`: funkce vrací počet úspěšně přečtených a převedených položek (`1` při jednom čísle), `0` při nevhodném znaku (např. písmena) a `EOF` (`-1`) při konci proudu.",
        "Zachycení nečíselného vstupu: výraz `if (scanf(\"%lf\", &a) != 1)` okamžitě pozná, že uživatel zadal text místo čísla, a zabrání výpočtu z neinicializované proměnné.",
        "Vyčištění vstupního bufferu (`stdin`): po chybném vstupu zůstávají neplatné znaky ve frontě a příští `scanf` by na nich selhal znovu – vyčistíme je smyčkou `int ch = getchar(); while (ch != '\\n' && ch != -1) { ch = getchar(); }`.",
        "Kontrola záporných hodnot a nuly: v geometrii musí být rozměry přísně kladné (`a > 0`), proto po úspěšném načtení čísla ověříme podmínku `if (a <= 0)` a vyzveme uživatele k opravě.",
        "Ochrana před nekonečnou smyčkou na `EOF`: při testování ze souboru nebo prázdném `stdin` hlídáme návrat `EOF` (`-1`) nebo počitadlo pokusů (`MAX_POKUSU`), aby validační smyčka při konci vstupu bezpečně skončila.",
        "Oddělení validačních hlášek: jinou chybovou zprávu vypíšeme pro neplatný formát (`zadejte cislo`) a jinou pro zápornou či nulovou hodnotu (`rozmer musi byt kladny`)."
      ],
      priklady: [
        "Úplná smyčka pro načtení kladného čísla: dokud `scanf(\"%lf\", &a) != 1 || a <= 0`, vypíše program konkrétní varování, vyčistí zbylý řádek přes `getchar()` a čte znovu.",
        "Co se stane bez vyčištění bufferu: zadá-li uživatel `\"abc\"` bez smyčky `getchar()`, zůstane `'a'` ve frontě, `scanf` ihned vrací `0` dokola a konzole se zacyklí.",
        "Ověření celočíselné volby menu: u `volba` kontrolujeme jak `scanf(\"%d\", &volba) != 1`, tak platný interval `volba < 1 || volba > 2`."
      ]
    },
    {
      nadpis: "Cyklus opakování s podmínkou na konci (do-while)",
      minuty: 40,
      body: [
        "Logika cyklu `do-while`: tělo cyklu se provede vždy alespoň jednou a teprve na konci proběhne vyhodnocení podmínky pro případné další opakování.",
        "Syntaktická povinnost středníku: na rozdíl od cyklů `while` a `for` musí za uzavírací závorkou `while (podminka);` následovat středník `;`.",
        "Srovnání `do-while`, `while` a `for`: `do-while` řídí hlavní opakování celého výpočtu (uživatel chce nejdříve počítat a pak se rozhodne, zda pokračovat), `while` hlídá neznámý počet chybných vstupů a `for` prochází známý počet kroků.",
        "Obsluha volby `'a'` i `'A'`: v podmínce opakování porovnáváme `while (pokracovat == 'a' || pokracovat == 'A');`, takže program reaguje na malé i velké písmeno.",
        "Vkládání validačních cyklů dovnitř `do-while`: vnější `do-while` opakuje celou úlohu, zatímco vnitřní cykly zajišťují načtení čistých vstupů před samotným výpočtem.",
        "Správné ukončení programu: jakmile uživatel zadá `'n'` (nebo jakýkoli jiný znak než `'a'`/`'A'`), podmínka se vyhodnotí jako nepravdivá, rozloučíme se a `main` vrátí `0`."
      ],
      priklady: [
        "Klasická smyčka opakování: `do { /* vyber a vypocet */ printf(\"Opakovat? (a/n): \"); scanf(\" %c\", &pokracovat); } while (pokracovat == 'a' || pokracovat == 'A');`.",
        "Rozdíl proti `while`: u `while (pokracovat == 'a')` bychom museli proměnnou `pokracovat` před vstupem uměle nastavit na `'a'`, zatímco `do-while` vyjadřuje záměr přirozeně.",
        "Chyba přiřazení v podmínce: zápis `while (pokracovat = 'a')` s jediným `=` přiřadí `'a'` a způsobí nekonečný cyklus, správně musí být `==`."
      ]
    },
    {
      nadpis: "Sestavení, ladění a testování hraničních vstupů",
      minuty: 45,
      body: [
        "Návrh testovací sady vstupů: otestujeme běžná kladná čísla (`5`), desetinné vstupy (`2.5`), hraniční nulu (`0`), záporné číslo (`-5`), nečíselný text (`abc`) i vícenásobné opakování (`a` pak `n`).",
        "Trasování proměnných krok za krokem: při nečekaném chování doplníme dočasné ladicí výpisy nebo využijeme krokování v debuggeru ke kontrole návratové hodnoty `scanf`.",
        "Přesměrování testovacích vstupů: v terminálu můžeme připravený testovací soubor předat přímo pomocí `vypocet.exe < test.txt` a ověřit stabilitu bez ručního psaní.",
        "Nejčastější začátečnické chyby: záměna `%f` za `%lf` ve `scanf`, chybějící `&` před proměnnou, chybějící mezera v `\" %c\"` a zapomenutý středník za `do-while`.",
        "Kontrola chování po chybě: po chybném vstupu nesmí program provést výpočet se starou nebo neinicializovanou hodnotou proměnné (`double a = 0.0;`).",
        "Ověření správnosti výpočtu: každý výsledek zkontrolujeme ručně na kalkulačce, abychom vyloučili chybu v prioritě operátorů nebo v typu dělení."
      ],
      priklady: [
        "Trasování vstupu `-5`, `1`, `4`, `n`: první hodnota `-5` vyvolá chybovou hlášku pro neplatnou volbu, další `1` vybere čtverec, `4` spočítá `O = 16.00`, `S = 16.00` a `'n'` ukončí cyklus.",
        "Test nečíselného vstupu `abc`: `scanf` vrátí `0`, buffer se vyčistí až po `\\n`, program nevypíše žádný nesmyslný výsledek a bezpečně požádá o nový vstup."
      ]
    },
    {
      nadpis: "Kontrola požadavků a příprava na obhajobu kódu",
      minuty: 25,
      body: [
        "Revize podle checklistu zadání: projdeme bod po bodu hlavičky, komentáře, kontrolu `scanf`, kontrolu `<= 0`, výpis výsledků a funkční `do-while` smyčku.",
        "Čistota a formátování kódu: odstraníme zakomentované zbytky ladění, sjednotíme odsazení a zkontrolujeme, že každá funkce i proměnná má jasný název.",
        "Vysvětlení funkce `scanf`: umíme komisi vysvětlit význam adresy `&`, návratové hodnoty `scanf != 1` a důvod vyčištění fronty `stdin`.",
        "Vysvětlení volby cyklu `do-while`: obhájíme, proč pro uživatelské opakování volíme cyklus s podmínkou na konci a jak funguje mezera před `%c`.",
        "Finální zkouška před odevzdáním: po poslední kosmetické úpravě program vždy znovu zkompilujeme a spustíme s platným i neplatným vstupem."
      ],
      priklady: [
        "Odpověď komisi na otázku o bufferu: po zadání `\"ahoj\"` zůstávají znaky v paměti `stdin`, proto je nutné je přečíst přes `getchar()` až po znak konce řádku.",
        "Rychlá úprava na přání komise: umíme během minuty změnit podmínku kladnosti na interval (např. `a > 0 && a <= 1000`) nebo upravit počet desetinných míst v `printf`."
      ]
    }
  ],
  ukazky: [
    {
      blok: 0,
      titulek: "Základní kostra programu v C se směrodatnými hlavičkami",
      jazyk: "c",
      kod: "#include <stdio.h>\n#include <math.h>\n\n#define MAX_POKUSU 5\n\n/* Zakladni kostra maturitniho programu v jazyce C */\nint main(void) {\n    double a = 0.0;\n    printf(\"Program pripraven ke zpracovani vstupu (vychozi a=%.2f).\\n\", a);\n    return 0;\n}"
    },
    {
      blok: 1,
      titulek: "Správné komentáře hlavičky souboru a proměnných",
      jazyk: "c",
      kod: "/* =====================================================\n * Ukol: Vypocet obvodu a obsahu ctverce\n * Autor: Student IT4\n * Popis: Ukazka citelnych komentarovych konvenci v C\n * ===================================================== */\n#include <stdio.h>\n\nint main(void) {\n    double strana = 4.0; // delka strany ctverce v cm\n    double obvod = 4.0 * strana;\n    double obsah = strana * strana;\n\n    // Vystup zaokrouhleny na dve desetinna mista\n    printf(\"Obvod: %.2f cm, Obsah: %.2f cm2\\n\", obvod, obsah);\n    return 0;\n}"
    },
    {
      blok: 2,
      titulek: "Formátovaný výstup printf a bezpečné načtení znaku scanf",
      jazyk: "c",
      kod: "#include <stdio.h>\n\nint main(void) {\n    int volba = 0;\n    double polomer = 0.0;\n    char volbaOpakovani = 'n';\n\n    printf(\"Zadejte cislo volby: \");\n    scanf(\"%d\", &volba);\n\n    printf(\"Zadejte polomer r: \");\n    scanf(\"%lf\", &polomer);\n\n    // Mezera pred %c preskoci znak konce radku po cisle\n    printf(\"Pokracovat (a/n)? \");\n    scanf(\" %c\", &volbaOpakovani);\n\n    printf(\"Volba=%d, r=%.2f, odpoved='%c'\\n\", volba, polomer, volbaOpakovani);\n    return 0;\n}"
    },
    {
      blok: 3,
      titulek: "Kompletní kontrola vstupu (scanf != 1, <= 0 a čištění bufferu)",
      jazyk: "c",
      kod: "#include <stdio.h>\n\nint main(void) {\n    double a = 0.0;\n    int pokusy = 0;\n    int platne = 0;\n\n    while (!platne && pokusy < 5) {\n        printf(\"Zadejte kladnou stranu a: \");\n        int res = scanf(\"%lf\", &a);\n        if (res != 1) {\n            printf(\"Chyba: neplatny neciselny vstup!\\n\");\n            int ch = getchar();\n            while (ch != '\\n' && ch != -1) { ch = getchar(); }\n            pokusy++;\n            if (res < 0) { break; }\n        } else if (a <= 0.0) {\n            printf(\"Chyba: strana musi byt kladna (> 0)!\\n\");\n            pokusy++;\n        } else {\n            platne = 1;\n        }\n    }\n\n    if (platne) {\n        printf(\"Prijata strana a = %.2f\\n\", a);\n    }\n    return 0;\n}"
    },
    {
      blok: 4,
      titulek: "Opakování celého výpočtu pomocí cyklu do-while",
      jazyk: "c",
      kod: "#include <stdio.h>\n\nint main(void) {\n    char pokracovat = 'n';\n    int pruchod = 0;\n\n    do {\n        pruchod++;\n        printf(\"Vypocet c. %d probehl uspesne.\\n\", pruchod);\n        printf(\"Chcete opakovat? (a/n): \");\n        if (scanf(\" %c\", &pokracovat) != 1) {\n            pokracovat = 'n';\n        }\n    } while (pokracovat == 'a' || pokracovat == 'A');\n\n    printf(\"Program byl ukoncen.\\n\");\n    return 0;\n}"
    },
    {
      blok: 5,
      titulek: "Ukázka ladění vstupů s ochranou proti zacyklení",
      jazyk: "c",
      kod: "#include <stdio.h>\n\nint main(void) {\n    int volba = 0;\n    int res = 0;\n    printf(\"Zadejte volbu (1 nebo 2): \");\n    res = scanf(\"%d\", &volba);\n    if (res != 1 || (volba != 1 && volba != 2)) {\n        printf(\"Diagnostika: scanf vratil %d, volba=%d (neplatna)\\n\", res, volba);\n        return 1;\n    }\n    printf(\"Diagnostika OK: vybrano %d\\n\", volba);\n    return 0;\n}"
    }
  ],
  ide: {
    engine: "c",
    zadani: "Napište konzolový program v jazyce C s komentáři, nabídkou 2 základních výpočtů (1 = čtverec, 2 = kruh), kontrolou vstupu přes scanf (ošetření nečíselného vstupu i hodnot <= 0 s vyčištěním bufferu) a opakováním celého výpočtu pomocí cyklu do-while ('a'/'n').",
    vzorce: [
      "1. Čtverec: O = 4 * a, S = a * a",
      "2. Kruh: O = 2 * M_PI * r, S = M_PI * r * r",
      "Kontrola typu: scanf(\"%lf\", &x) == 1",
      "Opakování: do { ... } while (pokracovat == 'a' || pokracovat == 'A');"
    ],
    defaultStdin: "1\n5\nn\n",
    soubory: [
      {
        nazev: "main.c",
        jazyk: "c",
        prazdny: "/* Zde napište svůj program v C */\n",
        kostra: "#include <stdio.h>\n#include <math.h>\n\n/* Kostra programu: doplnte validaci vstupu a cyklus do-while */\nint main(void) {\n    int volba = 0;\n    double rozmer = 0.0;\n    char pokracovat = 'n';\n\n    do {\n        printf(\"1 - Ctverec, 2 - Kruh\\nZadejte volbu: \");\n        /* TODO: zkontrolujte navratovou hodnotu scanf a rozsah 1..2 */\n        scanf(\"%d\", &volba);\n\n        printf(\"Zadejte rozmer: \");\n        /* TODO: zkontrolujte neciselny vstup i hodnotu <= 0 */\n        scanf(\"%lf\", &rozmer);\n\n        /* TODO: spocitejte a vypiste obvod a obsah */\n\n        printf(\"Opakovat? (a/n): \");\n        scanf(\" %c\", &pokracovat);\n    } while (pokracovat == 'a' || pokracovat == 'A');\n\n    return 0;\n}\n",
        vzor: "/* ============================================================\n * Maturitni uloha 1: Struktura C, scanf validace a do-while\n * Popis: Vypocet obvodu a obsahu ctverce (1) nebo kruhu (2)\n * ============================================================ */\n#include <stdio.h>\n#include <math.h>\n\n#define MAX_POKUSU 5\n\nint main(void) {\n    char pokracovat = 'n';\n\n    // Hlavni cyklus opakovani celeho vypoctu\n    do {\n        int volba = 0;\n        double rozmer = 0.0;\n        int pokusy = 0;\n        int volbaOk = 0;\n        int rozmerOk = 0;\n\n        printf(\"=== ZAKLADNI GEOMETRICKÉ VYPOCTY ===\\n\");\n        printf(\"1 - Ctverec (strana a)\\n\");\n        printf(\"2 - Kruh (polomer r)\\n\");\n\n        // 1. Nacteni a overeni volby menu (1 nebo 2)\n        while (!volbaOk && pokusy < MAX_POKUSU) {\n            printf(\"Zadejte volbu (1-2): \");\n            int res = scanf(\"%d\", &volba);\n            if (res != 1) {\n                printf(\"Chyba: neplatny vstup, zadejte cele cislo!\\n\");\n                int ch = getchar();\n                while (ch != '\\n' && ch != -1) { ch = getchar(); }\n                pokusy++;\n                if (res < 0) { break; }\n            } else if (volba < 1 || volba > 2) {\n                printf(\"Chyba: neplatna volba! Vyberte 1 nebo 2.\\n\");\n                pokusy++;\n            } else {\n                volbaOk = 1;\n            }\n        }\n\n        if (!volbaOk) {\n            printf(\"Chyba: nepodarilo se nacist platnou volbu.\\n\");\n            break;\n        }\n\n        // 2. Nacteni a overeni kladneho rozmeru (> 0)\n        pokusy = 0;\n        while (!rozmerOk && pokusy < MAX_POKUSU) {\n            if (volba == 1) {\n                printf(\"Zadejte stranu ctverce a: \");\n            } else {\n                printf(\"Zadejte polomer kruhu r: \");\n            }\n            int res = scanf(\"%lf\", &rozmer);\n            if (res != 1) {\n                printf(\"Chyba: neciselny vstup, zadejte kladne cislo!\\n\");\n                int ch = getchar();\n                while (ch != '\\n' && ch != -1) { ch = getchar(); }\n                pokusy++;\n                if (res < 0) { break; }\n            } else if (rozmer <= 0.0) {\n                printf(\"Chyba: rozmer musi byt kladne cislo (> 0)!\\n\");\n                pokusy++;\n            } else {\n                rozmerOk = 1;\n            }\n        }\n\n        if (!rozmerOk) {\n            printf(\"Chyba: nepodarilo se nacist platny rozmer.\\n\");\n            break;\n        }\n\n        // 3. Vypocet a formatovany vypis vysledku\n        if (volba == 1) {\n            double obvod = 4.0 * rozmer;\n            double obsah = rozmer * rozmer;\n            printf(\"Ctverec (a = %.2f): Obvod O = %.2f, Obsah S = %.2f\\n\", rozmer, obvod, obsah);\n        } else {\n            double obvod = 2.0 * M_PI * rozmer;\n            double obsah = M_PI * rozmer * rozmer;\n            printf(\"Kruh (r = %.2f): Obvod O = %.2f, Obsah S = %.2f\\n\", rozmer, obvod, obsah);\n        }\n\n        // 4. Dotaz na opakovani (mezera pred %c preskoci znak '\\n')\n        printf(\"Chcete provest dalsi vypocet? (a/n): \");\n        if (scanf(\" %c\", &pokracovat) != 1) {\n            pokracovat = 'n';\n        }\n    } while (pokracovat == 'a' || pokracovat == 'A');\n\n    printf(\"Konec programu.\\n\");\n    return 0;\n}\n"
      }
    ]
  },
  checklist: [
    "Program obsahuje hlavičkové soubory `#include <stdio.h>` a `#include <math.h>` i korektní `int main(void)` s `return 0;`",
    "Zdrojový kód je přehledně odsazený a doplněný smysluplnými komentáři (`/* ... */` i `//`)",
    "Každý vstup přes `scanf` kontroluje návratovou hodnotu (`!= 1`) a čistí buffer `stdin` při zadání písmen",
    "Všechny geometrické rozměry jsou kontrolovány proti nule a záporným hodnotám (`<= 0`)",
    "Načítání znakové odpovědi pro opakování používá `\" %c\"` s mezerou před specifikátorem",
    "Celý výpočet je uzavřen v cyklu `do { ... } while (pokracovat == 'a' || pokracovat == 'A');`",
    "Program byl otestován na platných, záporných i nečíselných vstupech a opakování `'a'` → `'n'`"
  ],
  doplnujici: [
    "Co přesně vrací funkce `scanf(\"%lf\", &a)` při zadání platného čísla, při zadání textu `abc` a při konci vstupu (`EOF`)?",
    "Proč po neúspěšném volání `scanf` při zadání písmen musíme vyčistit vstupní buffer přes `getchar()` a co se stane bez tohoto kroku?",
    "Jaký je rozdíl mezi formátovacím specifikátorem `%f` a `%lf` ve funkci `scanf` oproti funkci `printf`?",
    "Proč píšeme mezeru před `%c` v zápisu `scanf(\" %c\", &pokracovat)`?",
    "Porovnejte chování cyklů `do-while`, `while` a `for` – proč je pro nabídku opakování programu nejvhodnější `do-while`?",
    "Jaký je rozdíl mezi blokovým komentářem `/* ... */` a řádkovým `//` a proč nesmíme blokové komentáře v C vnořovat?"
  ]
});

/* ============================ 2. Jazyk C – rovinné útvary a trojúhelníková nerovnost ============================ */
window.PRG_QUESTIONS.push({
  id: 2,
  skupina: "C – výpočty",
  nazev: "Jazyk C – rovinné útvary (čtverec, obdélník, kruh, trojúhelník a trojúhelníková nerovnost): výpočet obvodu a obsahu",
  bloky: [
    {
      nadpis: "Matematická analýza rovinných útvarů a volba datových typů",
      minuty: 25,
      body: [
        "Přehled řešených útvarů: aplikace pokrývá čtverec (`a`), obdélník (`a, b`), kruh (`r`) a obecný trojúhelník zadaný třemi stranami (`a, b, c`).",
        "Přesnost výpočtů v `double`: všechny rozměry, obvody i obsahy ukládáme do proměnných typu `double`, abychom předešli ztrátě přesnosti u odmocnin a čísla `π`.",
        "Matematická knihovna `<math.h>`: poskytuje funkci `sqrt()` pro druhou odmocninu, `pow()` pro mocninu a konstantu `M_PI` pro Ludolfovo číslo.",
        "Oddělení výpočtu a výpisu: nejprve ověříme všechny vstupní podmínky, následně spočítáme proměnné `obvod` a `obsah` a teprve poté vypíšeme výsledky.",
        "Plán testovacích hodnot: před psaním kódu si připravíme ručně spočítané etalony (např. čtverec `a=5`, obdélník `a=4, b=6`, kruh `r=3`, trojúhelník `3, 4, 5`).",
        "Výběrová struktura menu: každému ze čtyř rovinných útvarů přiřadíme číslo `1–4` a ošetříme chybnou volbu uživatele."
      ],
      priklady: [
        "Kontrolní sada etalonů: pro trojúhelník se stranami `3, 4, 5` musí program vrátit přesně `O = 12.00` a `S = 6.00`, protože jde o pravoúhlý trojúhelník.",
        "Jednotný výpis výsledku: všechny větve vypisují `Obvod O` v délkových jednotkách (`%.2f`) a `Obsah S` v jednotkách čtverečních."
      ]
    },
    {
      nadpis: "Výpočty pro čtverec a obdélník",
      minuty: 35,
      body: [
        "Vzorce pro čtverec: z jedné kladné strany `a` vypočítáme obvod `O = 4.0 * a` a obsah `S = a * a`.",
        "Vzorce pro obdélník: ze dvou kladných stran `a`, `b` vypočítáme obvod `O = 2.0 * (a + b)` a obsah `S = a * b`.",
        "Priorita operátorů v C: násobení má přednost před sčítáním, proto musíme u obvodu obdélníku zapsat závorky `2.0 * (a + b)` – zápis `2 * a + b` by byl chybný.",
        "Kontrola obou rozměrů zvlášť: u obdélníku validujeme každou stranu `a > 0` i `b > 0` samostatně, aby uživatel při chybě druhé strany nemusel zadávat první znovu.",
        "Násobení vs. volání `pow(a, 2)`: prosté `a * a` je rychlejší a přesnější než volání obecné mocninné funkce `pow(a, 2.0)`.",
        "Výpočet úhlopříčky jako rozšíření: u obou čtyřúhelníků lze snadno doplnit úhlopříčku `u = sqrt(a * a + b * b)` (u čtverce `a * sqrt(2.0)`)."
      ],
      priklady: [
        "Častá chyba v závorkách: výraz `2 * a + b` pro `a = 5, b = 3` vrátí `13` místo správného obvodu obdélníku `2 * (5 + 3) = 16`.",
        "Čtverec vs. obdélník: u obdélníku musíme načíst dva nezávislé vstupy `a` a `b`, přičemž pro `a == b` dostaneme speciální případ čtverce."
      ]
    },
    {
      nadpis: "Výpočty pro kruh a práce s konstantou π",
      minuty: 35,
      body: [
        "Vzorce pro kruh z poloměru `r`: obvod kruhu je `O = 2.0 * M_PI * r` a obsah kruhu `S = M_PI * r * r`.",
        "Použití přesné konstanty `M_PI`: namísto nepřesného `3.14` používáme `M_PI` z `<math.h>` (nebo vlastní `#define PI 3.141592653589793`), aby při větších poloměrech nevznikaly odchylky.",
        "Rozlišení poloměru `r` a průměru `d`: zadání vždy jasně uvádí, že uživatel zadává poloměr `r`; pokud by zadával průměr `d`, musíme nejprve spočítat `r = d / 2.0`.",
        "Validace poloměru: poloměr musí být přísně kladný (`r > 0`), nulový kruh nemá v geometrické kalkulačce smysl.",
        "Zaokrouhlování až na výstupu: mezivýpočty uchováváme v plné přesnosti `double` a zaokrouhlujeme pouze formátováním `%.2f` v `printf`.",
        "Ošetření překladu v GCC: na Linuxu při linkování matematických funkcí a konstant přidáváme přepínač `-lm` na konec příkazu `gcc`."
      ],
      priklady: [
        "Vliv nepřesného `3.14` na výsledek: pro `r = 100` dá `3.14 * r * r` hodnotu `31400.00`, zatímco přesné `M_PI * r * r` vyjde `31415.93` (rozdíl téměř `16` jednotek).",
        "Ověření pro `r = 3`: program s `M_PI` vypíše `O = 18.85` a `S = 28.27`."
      ]
    },
    {
      nadpis: "Trojúhelník – trojúhelníková nerovnost a Heronův vzorec",
      minuty: 50,
      body: [
        "Trojúhelníková nerovnost: tři kladné úsečky `a, b, c` tvoří skutečný trojúhelník právě tehdy, když součet každých dvou stran je ostře větší než strana třetí (`a + b > c && a + c > b && b + c > a`).",
        "Proč nestačí pouhé `a > 0, b > 0, c > 0`: úsečky `2, 3, 10` jsou všechny kladné, ale dvě kratší na sebe ani nedosáhnou; úsečky `1, 2, 3` pak leží v jedné přímce (degenerovaný trojúhelník).",
        "Výpočet obvodu a poloobvodu: obvod je `O = a + b + c` a poloobvod `s = O / 2.0` (dělení reálným `2.0`, nikoli celým `2`, aby se u celých čísel neztratilo `.5`).",
        "Heronův vzorec pro obsah: z poloobvodu `s` spočítáme obsah `S = sqrt(s * (s - a) * (s - b) * (s - c))` bez nutnosti znát výšku nebo úhly.",
        "Ochrana před `NaN` v odmocnině: pokud neověříme trojúhelníkovou nerovnost předem, je součin pod odmocninou záporný a `sqrt()` vrátí neplatnou hodnotu `-nan`.",
        "Srozumitelná reakce na neplatný trojúhelník: po zamítnutí trojice stran vypíšeme srozumitelné vysvětlení a nabídneme uživateli zadat strany znovu.",
        "Ověření zvláštních případů: kromě obecných trojúhelníků program stejně přesně spočítá rovnostranný (`5, 5, 5`) i rovnoramenný (`5, 5, 6`) trojúhelník."
      ],
      priklady: [
        "Pravoúhlý trojúhelník `3, 4, 5`: `O = 12`, `s = 6.0`, pod odmocninou `6 * 3 * 2 * 1 = 36`, takže `S = sqrt(36) = 6.00`.",
        "Neplatný trojúhelník `1, 2, 10`: podmínka `1 + 2 > 10` selže, program vypíše varování o trojúhelníkové nerovnosti a nevolá `sqrt()`.",
        "Nebezpečí dělení `2` u `int`: pokud by `O` bylo typu `int` se hodnotou `9`, výraz `O / 2` by v C dal `4` místo `4.5`, proto používáme `double` a `2.0`."
      ]
    },
    {
      nadpis: "Menu výběru útvaru, validace a opakování výpočtu",
      minuty: 40,
      body: [
        "Přehledná nabídka `1–4`: po spuštění zobrazíme `1 - Ctverec`, `2 - Obdelnik`, `3 - Kruh`, `4 - Trojuhelnik` a volbu ověříme proti rozsahu `1..4`.",
        "Větvení `switch (volba)`: pro každý útvar vytvoříme samostatnou větev `case 1:` až `case 4:` zakončenou `break;` a pojistnou větev `default:`.",
        "Sjednocená validace stran: každou vstupní stranu ověřujeme na nečíselný vstup (`scanf != 1`), vyčištění bufferu `getchar()` i kladnost (`<= 0`).",
        "Vnitřní smyčka pro trojúhelník: u `case 4:` obalíme načtení stran `a, b, c` smyčkou, která se opakuje nejen při neplatném čísle, ale i při porušení trojúhelníkové nerovnosti.",
        "Hlavní smyčka `do-while`: po dokončení výpočtu kteréhokoli útvaru se zeptáme na pokračování (`a/n`) a umožníme počítat další útvar bez restartu programu.",
        "Bezpečný konec při vyčerpání vstupu: všechny validační smyčky hlídají `MAX_POKUSU` a návratovou hodnotu `< 0` (`EOF`), aby program nezamrzl."
      ],
      priklady: [
        "Kombinace vnější a vnitřní smyčky: vnější `do-while` opakuje celý výběr útvaru, vnitřní smyčka v `case 4` opakuje jen zadání tří stran při selhání trojúhelníkové nerovnosti.",
        "Volba mimo rozsah: při zadání volby `7` nebo `-5` program vypíše chybu a vyžádá novou volbu z intervalu `1–4`."
      ]
    },
    {
      nadpis: "Přesnost reálných čísel, překlad s -lm a testování",
      minuty: 35,
      body: [
        "Proč je nutný přepínač `-lm`: standardní knihovna C neobsahuje matematické funkce v jádru `libc`, proto při překladu připojujeme `libm` přepínačem `-lm` na konci příkazu.",
        "Zaokrouhlovací chyby IEEE 754: reálná čísla v binární soustavě nelze vždy uložit přesně (např. `0.1 + 0.2`), proto u porovnávání dvou `double` na rovnost používáme toleranci `fabs(x - y) < 1e-9`.",
        "Testování extrémně tenkých trojúhelníků: i pro strany `100.0`, `100.0`, `0.1` musí výpočet proběhnout bez chyby odmocniny díky `double`.",
        "Kompletní testovací scénář: projdeme všechny `4` útvary s platnými daty, dále nečíselný vstup (`abc`), nulu (`0`), záporné číslo (`-5`) i trojúhelník `2, 3, 10`.",
        "Prevence duplikace chyb: při opakovaném běhu v `do-while` vždy vynulujeme pomocné příznaky platnosti vstupu, aby neovlivnily další průchod."
      ],
      priklady: [
        "Správný příkaz pro překlad v GCC: `gcc -Wall -Wextra -std=gnu11 main.c -o rovinne_utvary -lm` přeloží kód bez chybějící reference na `sqrt`.",
        "Porovnání rovnosti stran v `double`: pro detekci pravoúhlého trojúhelníku bychom testovali `fabs(a*a + b*b - c*c) < 1e-9`, nikoli ostré `==`."
      ]
    },
    {
      nadpis: "Kontrola dokumentace a obhajoba rovinných výpočtů",
      minuty: 20,
      body: [
        "Komentáře u geometrických vzorců: u trojúhelníku jasně okomentujeme podmínku trojúhelníkové nerovnosti i jednotlivé kroky Heronova vzorce.",
        "Přehlednost výstupů pro uživatele: u každého výsledku vypíšeme název útvaru, zadané parametry a vypočtený obvod i obsah.",
        "Schopnost rozšíření programu: umíme na žádost komise přidat např. pravoúhlý trojúhelník, lichoběžník nebo kosočtverec jako `case 5:`.",
        "Kontrola čistoty bez varování: před odevzdáním ověříme nulový počet varování kompilátoru a bezchybný běh výchozích testů.",
        "Stručné shrnutí matematických pojmů: dokážeme vysvětlit rozdíl mezi obvodem a obsahem, pojem poloobvodu `s` a účel `M_PI`."
      ],
      priklady: [
        "Obhajoba Heronova vzorce: vysvětlíme, že umožňuje určit obsah libovolného obecného trojúhelníku čistě ze tří známých délek stran `a, b, c`.",
        "Okamžitá úprava výstupu: na pokyn komise doplníme výpis poloměru kružnice opsané nebo úhlopříčky obdélníku `sqrt(a*a + b*b)`."
      ]
    }
  ],
  ukazky: [
    {
      blok: 1,
      titulek: "Výpočet obvodu a obsahu čtverce a obdélníku",
      jazyk: "c",
      kod: "#include <stdio.h>\n\nint main(void) {\n    double a = 5.0, b = 3.0;\n    printf(\"Ctverec (a=%.2f): O = %.2f, S = %.2f\\n\", a, 4.0 * a, a * a);\n    printf(\"Obdelnik (%.2f x %.2f): O = %.2f, S = %.2f\\n\", a, b, 2.0 * (a + b), a * b);\n    return 0;\n}"
    },
    {
      blok: 2,
      titulek: "Výpočet kruhu pomocí konstanty M_PI",
      jazyk: "c",
      kod: "#include <stdio.h>\n#include <math.h>\n\nint main(void) {\n    double r = 3.0;\n    double obvod = 2.0 * M_PI * r;\n    double obsah = M_PI * r * r;\n    printf(\"Kruh (r=%.2f): O = %.2f, S = %.2f\\n\", r, obvod, obsah);\n    return 0;\n}"
    },
    {
      blok: 3,
      titulek: "Trojúhelníková nerovnost a Heronův vzorec",
      jazyk: "c",
      kod: "#include <stdio.h>\n#include <math.h>\n\nint main(void) {\n    double a = 3.0, b = 4.0, c = 5.0;\n    // Kontrola existence trojuhelniku pred vypoctem odmocniny\n    if (a + b > c && a + c > b && b + c > a) {\n        double obvod = a + b + c;\n        double s = obvod / 2.0; // poloobvod\n        double obsah = sqrt(s * (s - a) * (s - b) * (s - c));\n        printf(\"Trojuhelnik: O = %.2f, S = %.2f\\n\", obvod, obsah);\n    } else {\n        printf(\"Chyba: strany %.2f, %.2f, %.2f netvori trojuhelnik!\\n\", a, b, c);\n    }\n    return 0;\n}"
    },
    {
      blok: 4,
      titulek: "Větvení switch-case pro 4 rovinné útvary",
      jazyk: "c",
      kod: "#include <stdio.h>\n#include <math.h>\n\nint main(void) {\n    int volba = 4;\n    double a = 3.0, b = 4.0, c = 5.0;\n    switch (volba) {\n        case 1:\n            printf(\"Ctverec: O=%.2f, S=%.2f\\n\", 4.0 * a, a * a);\n            break;\n        case 2:\n            printf(\"Obdelnik: O=%.2f, S=%.2f\\n\", 2.0 * (a + b), a * b);\n            break;\n        case 3:\n            printf(\"Kruh: O=%.2f, S=%.2f\\n\", 2.0 * M_PI * a, M_PI * a * a);\n            break;\n        case 4:\n            if (a + b > c && a + c > b && b + c > a) {\n                double s = (a + b + c) / 2.0;\n                printf(\"Trojuhelnik: O=%.2f, S=%.2f\\n\", a + b + c, sqrt(s * (s - a) * (s - b) * (s - c)));\n            }\n            break;\n        default:\n            printf(\"Neplatna volba.\\n\");\n            break;\n    }\n    return 0;\n}"
    },
    {
      blok: 5,
      titulek: "Bezpečné porovnání reálných čísel pomocí fabs()",
      jazyk: "c",
      kod: "#include <stdio.h>\n#include <math.h>\n\nint main(void) {\n    double a = 3.0, b = 4.0, c = 5.0;\n    // Test pravouhlosti s toleranci pro desetinna cisla\n    if (fabs(a * a + b * b - c * c) < 1e-9) {\n        printf(\"Trojuhelnik je pravouhly.\\n\");\n    }\n    return 0;\n}"
    }
  ],
  ide: {
    engine: "c",
    zadani: "Vytvořte program v jazyce C pro výpočet obvodu a obsahu 4 rovinných útvarů: 1 = čtverec, 2 = obdélník, 3 = kruh, 4 = trojúhelník. U všech rozměrů ověřte typ (scanf != 1) i kladnost (> 0), u trojúhelníku ověřte trojúhelníkovou nerovnost a použijte Heronův vzorec. Celý program opakujte cyklem do-while.",
    vzorce: [
      "Čtverec: O = 4 * a, S = a * a",
      "Obdélník: O = 2 * (a + b), S = a * b",
      "Kruh: O = 2 * M_PI * r, S = M_PI * r * r",
      "Trojúhelník: a+b>c && a+c>b && b+c>a, s = (a+b+c)/2.0, S = sqrt(s*(s-a)*(s-b)*(s-c))"
    ],
    defaultStdin: "4\n3\n4\n5\nn\n",
    soubory: [
      {
        nazev: "main.c",
        jazyk: "c",
        prazdny: "/* Zde napište program v C pro rovinné útvary */\n",
        kostra: "#include <stdio.h>\n#include <math.h>\n\nint main(void) {\n    int volba = 0;\n    char pokracovat = 'n';\n\n    do {\n        printf(\"1-Ctverec, 2-Obdelnik, 3-Kruh, 4-Trojuhelnik\\nVolba: \");\n        scanf(\"%d\", &volba);\n\n        switch (volba) {\n            case 1: /* TODO: ctverec */ break;\n            case 2: /* TODO: obdelnik */ break;\n            case 3: /* TODO: kruh */ break;\n            case 4: /* TODO: trojuhelnik + nerovnost + Heron */ break;\n            default: printf(\"Neplatna volba!\\n\"); break;\n        }\n\n        printf(\"Opakovat? (a/n): \");\n        scanf(\" %c\", &pokracovat);\n    } while (pokracovat == 'a' || pokracovat == 'A');\n    return 0;\n}\n",
        vzor: "/* ============================================================\n * Maturitni uloha 2: Rovinne utvary v jazyce C\n * Utvary: ctverec, obdelnik, kruh, trojuhelnik (Heronuv vzorec)\n * ============================================================ */\n#include <stdio.h>\n#include <math.h>\n\n#define MAX_POKUSU 5\n\n/* Pomocna funkce pro bezpecne nacteni kladneho realneho cisla */\ndouble nactiKladnyRozmer(void) {\n    double hodnota = 0.0;\n    int pokusy = 0;\n    while (pokusy < MAX_POKUSU) {\n        int res = scanf(\"%lf\", &hodnota);\n        if (res != 1) {\n            printf(\"Chyba: neciselny vstup, zadejte kladne cislo: \");\n            int ch = getchar();\n            while (ch != '\\n' && ch != -1) { ch = getchar(); }\n            pokusy++;\n            if (res < 0) { return -1.0; }\n        } else if (hodnota <= 0.0) {\n            printf(\"Chyba: hodnota musi byt kladna (> 0), zkuste znovu: \");\n            pokusy++;\n        } else {\n            return hodnota;\n        }\n    }\n    return -1.0;\n}\n\nint main(void) {\n    char pokracovat = 'n';\n\n    do {\n        int volba = 0;\n        int volbaOk = 0;\n        int pokusy = 0;\n\n        printf(\"=== ROVINNE UTVARY ===\\n\");\n        printf(\"1 - Ctverec\\n2 - Obdelnik\\n3 - Kruh\\n4 - Trojuhelnik\\n\");\n\n        // Overeni vyberu menu 1..4\n        while (!volbaOk && pokusy < MAX_POKUSU) {\n            printf(\"Zadejte volbu (1-4): \");\n            int res = scanf(\"%d\", &volba);\n            if (res != 1) {\n                printf(\"Chyba: zadejte cele cislo 1 az 4!\\n\");\n                int ch = getchar();\n                while (ch != '\\n' && ch != -1) { ch = getchar(); }\n                pokusy++;\n                if (res < 0) { break; }\n            } else if (volba < 1 || volba > 4) {\n                printf(\"Chyba: neplatna volba! Vyberte 1 az 4.\\n\");\n                pokusy++;\n            } else {\n                volbaOk = 1;\n            }\n        }\n\n        if (!volbaOk) {\n            printf(\"Chyba: nepodarilo se nacist volbu.\\n\");\n            break;\n        }\n\n        switch (volba) {\n            case 1: {\n                double a = 0.0;\n                printf(\"Zadejte stranu a: \");\n                a = nactiKladnyRozmer();\n                if (a > 0.0) {\n                    printf(\"Ctverec: Obvod O = %.2f, Obsah S = %.2f\\n\", 4.0 * a, a * a);\n                } else {\n                    printf(\"Chyba: neplatny rozmer ctverce.\\n\");\n                }\n                break;\n            }\n            case 2: {\n                double a = 0.0, b = 0.0;\n                printf(\"Zadejte stranu a: \");\n                a = nactiKladnyRozmer();\n                if (a <= 0.0) { printf(\"Chyba: neplatna strana a.\\n\"); break; }\n                printf(\"Zadejte stranu b: \");\n                b = nactiKladnyRozmer();\n                if (b <= 0.0) { printf(\"Chyba: neplatna strana b.\\n\"); break; }\n                printf(\"Obdelnik: Obvod O = %.2f, Obsah S = %.2f\\n\", 2.0 * (a + b), a * b);\n                break;\n            }\n            case 3: {\n                double r = 0.0;\n                printf(\"Zadejte polomer r: \");\n                r = nactiKladnyRozmer();\n                if (r > 0.0) {\n                    printf(\"Kruh: Obvod O = %.2f, Obsah S = %.2f\\n\", 2.0 * M_PI * r, M_PI * r * r);\n                } else {\n                    printf(\"Chyba: neplatny polomer.\\n\");\n                }\n                break;\n            }\n            case 4: {\n                double a = 0.0, b = 0.0, c = 0.0;\n                int platny = 0;\n                int pokusyTr = 0;\n                // Overeni trojuhelnikove nerovnosti\n                while (!platny && pokusyTr < MAX_POKUSU) {\n                    printf(\"Zadejte stranu a: \");\n                    a = nactiKladnyRozmer();\n                    if (a <= 0.0) { break; }\n                    printf(\"Zadejte stranu b: \");\n                    b = nactiKladnyRozmer();\n                    if (b <= 0.0) { break; }\n                    printf(\"Zadejte stranu c: \");\n                    c = nactiKladnyRozmer();\n                    if (c <= 0.0) { break; }\n\n                    if (a + b > c && a + c > b && b + c > a) {\n                        platny = 1;\n                    } else {\n                        printf(\"Chyba: strany %.2f, %.2f, %.2f nesplnuji trojuhelnikovou nerovnost!\\n\", a, b, c);\n                        pokusyTr++;\n                    }\n                }\n                if (platny) {\n                    double obvod = a + b + c;\n                    double s = obvod / 2.0; // poloobvod pro Heronuv vzorec\n                    double obsah = sqrt(s * (s - a) * (s - b) * (s - c));\n                    printf(\"Trojuhelnik: Obvod O = %.2f, Obsah S = %.2f\\n\", obvod, obsah);\n                } else {\n                    printf(\"Chyba: trojuhelnik nelze sestrojit.\\n\");\n                }\n                break;\n            }\n            default:\n                printf(\"Chyba: neznama volba.\\n\");\n                break;\n        }\n\n        printf(\"Chcete pocitat dalsi utvar? (a/n): \");\n        if (scanf(\" %c\", &pokracovat) != 1) {\n            pokracovat = 'n';\n        }\n    } while (pokracovat == 'a' || pokracovat == 'A');\n\n    printf(\"Konec programu.\\n\");\n    return 0;\n}\n"
      }
    ]
  },
  checklist: [
    "Program nabízí všechny 4 útvary: čtverec, obdélník, kruh a trojúhelník",
    "Všechny vstupy jsou načteny jako `double` (`%lf`) a chráněny proti textu (`scanf != 1`) i hodnotám `<= 0`",
    "U obdélníku jsou správně závorky ve vzorci obvodu `2.0 * (a + b)`",
    "Kruh využívá přesnou konstantu `M_PI` z `<math.h>` místo zaokrouhleného `3.14`",
    "Trojúhelník před výpočtem obsahu ověřuje všechny tři podmínky trojúhelníkové nerovnosti (`a + b > c`, `a + c > b`, `b + c > a`)",
    "Obsah trojúhelníku je spočítán Heronovým vzorcem s reálným poloobvodem `obvod / 2.0`",
    "Celý program umožňuje opakovaný výběr útvaru cyklem `do-while`"
  ],
  doplnujici: [
    "Jak zní úplná podmínka trojúhelníkové nerovnosti a co nastane při zavolání `sqrt()` v Heronově vzorci, pokud ji zapomenete zkontrolovat?",
    "Vysvětlete, proč při výpočtu poloobvodu trojúhelníku zapisujeme `(a + b + c) / 2.0` a nikoli `2`?",
    "Proč preferujeme datový typ `double` a konstantu `M_PI` místo `float` a konstanty `3.14`?",
    "Jak funguje větvení `switch-case` a co by se stalo, kdybyste za některým z případů zapomněli `break;`?",
    "Proč je při kompilaci programu s funkcí `sqrt()` v prostředí GCC potřeba připojit přepínač `-lm`?",
    "Jak byste program rozšířili o výpočet pravouhlosti zadaného trojúhelníku pomocí Pythagorovy věty a `fabs()`?"
  ]
});

/* ============================ 3. Jazyk C – prostorová tělesa a switch-case ============================ */
window.PRG_QUESTIONS.push({
  id: 3,
  skupina: "C – výpočty",
  nazev: "Jazyk C – prostorová tělesa (krychle, kvádr, válec, kužel, koule, jehlan): povrch, objem a výběrové menu (switch-case)",
  bloky: [
    {
      nadpis: "Přehled prostorových těles a návrh aplikace",
      minuty: 25,
      body: [
        "Šest povinných těles: program počítá povrch `S` a objem `V` pro krychli, kvádr, rotační válec, rotační kužel, kouli a pravidelný čtyřboký jehlan.",
        "Obecný princip hranolů a jehlanů: objem válce i hranolu je `V = S_p * v`, zatímco objem jehlanu a kužele tvoří přesně třetinu (`V = (1.0 / 3.0) * S_p * v`).",
        "Rozměry a jednotky: povrch `S` vyjadřujeme ve čtverečných jednotkách (plocha pláště a podstav), kdežto objem `V` v krychlových jednotkách.",
        "Návrh konzolového menu: tělesům přiřadíme čísla `1–6` a případně volbu `0` pro okamžité ukončení, čímž nabídneme přehledné uživatelské rozhraní.",
        "Matematická výbava `<math.h>`: kromě `M_PI` využijeme funkci `sqrt()` pro délku tvořící strany kužele `s` a stěnovou výšku jehlanu `v_s`.",
        "Sjednocení validační funkce: pomocná funkce pro načtení kladného čísla `double` zkrátí kód napříč šesti větvemi na polovinu a zaručí jednotné chování."
      ],
      priklady: [
        "Vstupní parametry podle tělesa: krychle i koule vyžadují `1` údaj (`a` resp. `r`), válec, kužel a jehlan `2` údaje (`r, v` resp. `a, v`) a kvádr `3` hrany (`a, b, c`).",
        "Srovnání válce a kužele stejných rozměrů: válec o `r = 3, v = 4` má objem `36π`, zatímco kužel se stejnými rozměry přesně třetinový `12π`."
      ]
    },
    {
      nadpis: "Výběrové menu pomocí příkazu switch-case",
      minuty: 35,
      body: [
        "Konstrukce `switch (vyraz)`: vyhodnotí celočíselný nebo znakový výraz a předá řízení přímo na odpovídající návěští `case konstanta:`.",
        "Klíčová role `break;`: po provedení vybrané větve ukončí `break` celý blok `switch`; bez `break` nastává propadávání (`fall-through`) do následujících případů.",
        "Záchytná větev `default:`: zachytí každou jinou hodnotu než `1–6`, vypíše srozumitelné upozornění a ochrání program před tichým přeskočením výpočtu.",
        "Omezení typu výrazu ve `switch`: řídicí proměnná smí být pouze celočíselného typu (`int`, `char`, `enum`), nikdy nelze použít `double` ani textový řetězec.",
        "Lokální proměnné uvnitř `case`: deklarujeme-li uvnitř větve `case` novou proměnnou (např. `double r;`), uzavřeme tělo větve do složených závorek `{ ... }`.",
        "Propojení s `do-while`: celé menu i příkaz `switch` obalíme cyklem `do-while`, aby uživatel mohl spočítat více těles po sobě."
      ],
      priklady: [
        "Propadávání bez `break`: zapomeneme-li `break;` na konci `case 1:`, po výpočtu krychle program okamžitě začne načítat rozměry kvádru z `case 2:`.",
        "Blok `{ ... }` v `case`: v normě C způsobuje deklarace `double s = ...;` přímo za `case 4:` bez složených závorek chybu překladu (`a label can only be part of a statement`).",
        "Menu se znaky vs. čísly: menu `'a'`..`'f'` nebo `'1'`..`'6'` s `int volba` umožňuje čisté porovnání v `switch`."
      ]
    },
    {
      nadpis: "Krychle a kvádr – povrch, objem a kontrola hran",
      minuty: 30,
      body: [
        "Krychle o hraně `a`: tvoří ji `6` shodných čtvercových stěn, proto povrch `S = 6.0 * a * a` a objem `V = a * a * a`.",
        "Kvádr o hranách `a, b, c`: má tři dvojice protilehlých stěn, tedy `S = 2.0 * (a * b + b * c + a * c)` a `V = a * b * c`.",
        "Kontrola vstupních hran: všechny zadané hrany `a, b, c` musí být kladné (`> 0`), při selhání jediné hrany se zbylé nenačítají.",
        "Tělesová úhlopříčka jako rozšíření: u krychle platí `u = a * sqrt(3.0)` a u kvádru `u = sqrt(a * a + b * b + c * c)`.",
        "Čitelnost vzorce povrchu kvádru: správné závorky kolem součtu všech tří dvojic ploch (`2.0 * (...)`) vylučují chybu priority operátorů."
      ],
      priklady: [
        "Kontrolní výpočet krychle `a = 5`: `S = 6 * 25 = 150.00` a `V = 125.00`.",
        "Kontrolní výpočet kvádru `a = 2, b = 3, c = 4`: `S = 2 * (6 + 12 + 8) = 52.00` a `V = 2 * 3 * 4 = 24.00`."
      ]
    },
    {
      nadpis: "Válec a kužel – rotující tělesa a strana kužele",
      minuty: 45,
      body: [
        "Rotační válec (`r, v`): povrch tvoří dvě kruhové podstavy a rozvinutý obdélníkový plášť `S = 2.0 * M_PI * r * (r + v)`, objem je `V = M_PI * r * r * v`.",
        "Rotační kužel (`r, v`): nejprve pomocí Pythagorovy věty spočítáme délku tvořící přímky (strany) kužele `s = sqrt(r * r + v * v)`.",
        "Povrch a objem kužele: součet podstavy a pláště je `S = M_PI * r * (r + s)` a objem je `V = (1.0 / 3.0) * M_PI * r * r * v`.",
        "Kritická past celočíselného dělení: výraz `1 / 3` vyhodnotí jazyk C jako celé číslo `0` a celý objem by vyšel `0.00` – musíme vždy psát `1.0 / 3.0`!",
        "Kontrola poloměru a výšky: u obou těles vyžadujeme `r > 0` i `v > 0` před výpočtem.",
        "Zobrazení pomocné hodnoty `s`: u kužele je užitečné vypsat uživateli i vypočtenou délku strany `s`, aby si mohl výsledek snadno zkontrolovat."
      ],
      priklady: [
        "Pythagorejský kužel `r = 3, v = 4`: strana vyjde přesně `s = 5.00`, povrch `S = 24 * M_PI = 75.40` a objem `V = 12 * M_PI = 37.70`.",
        "Ukázka pasti `1 / 3`: zápis `V = (1 / 3) * M_PI * r * r * v;` vrací vždy `0.00` bez varování při překladu, kdežto `(1.0 / 3.0)` počítá přesně.",
        "Válec `r = 2, v = 10`: `S = 2 * M_PI * 2 * 12 = 150.80` a `V = M_PI * 4 * 10 = 125.66`."
      ]
    },
    {
      nadpis: "Koule a pravidelný čtyřboký jehlan",
      minuty: 45,
      body: [
        "Koule o poloměru `r`: povrch je roven čtyřnásobku obsahu hlavní kružnice `S = 4.0 * M_PI * r * r` a objem `V = (4.0 / 3.0) * M_PI * r * r * r`.",
        "Past zlomku `4 / 3`: stejně jako u kužele by celočíselné `4 / 3` dalo `1` místo `1.3333...`, proto důsledně píšeme `4.0 / 3.0`.",
        "Pravidelný čtyřboký jehlan (`a, v`): podstavou je čtverec o straně `a` (`S_p = a * a`) a plášť tvoří `4` shodné rovnoramenné trojúhelníky.",
        "Výpočet stěnové výšky `v_s`: z těžiště podstavy ke středu hrany je vzdálenost `a / 2.0`, tedy `v_s = sqrt((a / 2.0) * (a / 2.0) + v * v)`.",
        "Povrch a objem jehlanu: povrch `S = a * a + 2.0 * a * v_s` (součet čtverce a čtyř trojúhelníků `4 * (a * v_s / 2)`) a objem `V = (1.0 / 3.0) * a * a * v`.",
        "Jednotná validace vstupů: kontrola `r > 0` u koule a `a > 0, v > 0` u jehlanu zabrání nesmyslným záporným objemům."
      ],
      priklady: [
        "Koule o poloměru `r = 3`: povrch `S = 36 * M_PI = 113.10` a objem `V = 36 * M_PI = 113.10` (číselně shodné!).",
        "Pravidelný čtyřboký jehlan `a = 6, v = 4`: `a / 2.0 = 3`, stěnová výška `v_s = sqrt(9 + 16) = 5.00`, `S = 36 + 60 = 96.00` a `V = 48.00`.",
        "Častý omyl u jehlanu: záměna tělesové výšky `v` za stěnovou výšku `v_s` při výpočtu pláště – správně je nutné nejprve spočítat `v_s` Pythagorovou větou."
      ]
    },
    {
      nadpis: "Integrace, ladění a ošetření chyb v rozsáhlém menu",
      minuty: 35,
      body: [
        "Čisté oddělení větví `switch`: každá větev `case 1..6` má svůj vlastní komentář, načtení vstupů, ověření platnosti, výpočet a formátovaný výpis.",
        "Eliminace opakovaného kódu: funkce `nactiKladnyRozmer()` zajišťuje kompletní validaci pro všech `6` těles bez kopírování smyček `while`.",
        "Ověření všech větví testováním: postupně projdeme `1` až `6` se známými hodnotami a porovnáme výsledky s ručními výpočty.",
        "Testování hraničních a chybných vstupů: vyzkoušíme neplatnou volbu `0` a `9`, text `abc` při zadání volby i rozměru a zápornou hodnotu `-5`.",
        "Řízení opakování po chybě: pokud se během zadávání nepodaří získat platný rozměr ani na `5` pokusů, větev se čistě ukončí bez výpočtu."
      ],
      priklady: [
        "Testovací průchod více tělesy: volba `1` (`a=5`) → `'a'` → volba `4` (`r=3, v=4`) → `'a'` → volba `6` (`a=6, v=4`) → `'n'`.",
        "Test chyby menu: zadání `9` vypíše varování a vyzve znovu k zadání volby `1–6`."
      ]
    },
    {
      nadpis: "Finalizace kódu a příprava k ústní obhajobě",
      minuty: 25,
      body: [
        "Kontrola checklistu úlohy: potvrzení všech `6` těles, použití `switch-case`, kontroly vstupů, `1.0 / 3.0` i `4.0 / 3.0` a opakování `do-while`.",
        "Komentáře odvozených vzorců: u kužele a jehlanu jsou přehledně popsány pomocné proměnné `s` a `vs`.",
        "Schopnost vysvětlit konstrukci `switch`: umíme porovnat `switch-case` se žebříčkem `if / else if` a zdůvodnit roli `break` a `default`.",
        "Připravenost na doplňující úpravu: např. přidat výpočet hmotnosti tělesa `m = V * hustota` nebo rozšířit menu o trojboký hranol.",
        "Kontrola čistého překladu: spuštění `gcc -Wall -Wextra -std=gnu11 main.c -o telesa -lm` bez jediného varování."
      ],
      priklady: [
        "Zdůvodnění `switch-case` před komisí: přehledně větví diskrétní celočíselnou volbu `1–6`, zvýrazňuje jednotlivá tělesa a větev `default` garantuje odchycení neplatných voleb.",
        "Doplnění hmotnosti tělesa: stačí k výsledku objemu přičíst jeden vstup `hustota` a vypsat `hmotnost = V * hustota`."
      ]
    }
  ],
  ukazky: [
    {
      blok: 1,
      titulek: "Struktura menu pomocí switch-case se složenými závorkami",
      jazyk: "c",
      kod: "#include <stdio.h>\n\nint main(void) {\n    int volba = 2;\n    switch (volba) {\n        case 1: {\n            printf(\"Vybrana krychle\\n\");\n            break;\n        }\n        case 2: {\n            printf(\"Vybran kvadr\\n\");\n            break;\n        }\n        default:\n            printf(\"Chyba: neznama volba!\\n\");\n            break;\n    }\n    return 0;\n}"
    },
    {
      blok: 2,
      titulek: "Krychle a kvádr – povrch a objem",
      jazyk: "c",
      kod: "#include <stdio.h>\n\nint main(void) {\n    double a = 2.0, b = 3.0, c = 4.0;\n    printf(\"Krychle (a=%.2f): S=%.2f, V=%.2f\\n\", a, 6.0 * a * a, a * a * a);\n    printf(\"Kvadr (%.2f x %.2f x %.2f): S=%.2f, V=%.2f\\n\",\n           a, b, c, 2.0 * (a * b + b * c + a * c), a * b * c);\n    return 0;\n}"
    },
    {
      blok: 3,
      titulek: "Válec a kužel (Pythagorova věta pro stranu s)",
      jazyk: "c",
      kod: "#include <stdio.h>\n#include <math.h>\n\nint main(void) {\n    double r = 3.0, v = 4.0;\n    double s = sqrt(r * r + v * v); // delka strany kuzele\n    double S_valec = 2.0 * M_PI * r * (r + v);\n    double V_valec = M_PI * r * r * v;\n    double S_kuzel = M_PI * r * (r + s);\n    double V_kuzel = (1.0 / 3.0) * M_PI * r * r * v;\n\n    printf(\"Valec: S=%.2f, V=%.2f\\n\", S_valec, V_valec);\n    printf(\"Kuzel (s=%.2f): S=%.2f, V=%.2f\\n\", s, S_kuzel, V_kuzel);\n    return 0;\n}"
    },
    {
      blok: 4,
      titulek: "Koule a pravidelný čtyřboký jehlan",
      jazyk: "c",
      kod: "#include <stdio.h>\n#include <math.h>\n\nint main(void) {\n    double r = 3.0;\n    double S_koule = 4.0 * M_PI * r * r;\n    double V_koule = (4.0 / 3.0) * M_PI * r * r * r;\n\n    double a = 6.0, v = 4.0;\n    double vs = sqrt((a / 2.0) * (a / 2.0) + v * v); // stenova vyska\n    double S_jehlan = a * a + 2.0 * a * vs;\n    double V_jehlan = (1.0 / 3.0) * a * a * v;\n\n    printf(\"Koule: S=%.2f, V=%.2f\\n\", S_koule, V_koule);\n    printf(\"Jehlan (vs=%.2f): S=%.2f, V=%.2f\\n\", vs, S_jehlan, V_jehlan);\n    return 0;\n}"
    },
    {
      blok: 5,
      titulek: "Oprava chyby celočíselného dělení 1/3 vs 1.0/3.0",
      jazyk: "c",
      kod: "#include <stdio.h>\n\nint main(void) {\n    double chybne = (1 / 3) * 90.0;     // vyjde 0.00!\n    double spravne = (1.0 / 3.0) * 90.0; // vyjde 30.00\n    printf(\"Chybne: %.2f | Spravne: %.2f\\n\", chybne, spravne);\n    return 0;\n}"
    }
  ],
  ide: {
    engine: "c",
    zadani: "Napište konzolovou aplikaci v C se switch-case menu (1 = krychle, 2 = kvádr, 3 = válec, 4 = kužel, 5 = koule, 6 = pravidelný čtyřboký jehlan) pro výpočet povrchu S a objemu V. Ošetřete vstupy, použijte reálné zlomky (1.0/3.0, 4.0/3.0) a cyklus do-while.",
    vzorce: [
      "Krychle: S = 6*a*a, V = a*a*a",
      "Kvádr: S = 2*(a*b + b*c + a*c), V = a*b*c",
      "Válec: S = 2*M_PI*r*(r+v), V = M_PI*r*r*v",
      "Kužel: s = sqrt(r*r+v*v), S = M_PI*r*(r+s), V = (1.0/3.0)*M_PI*r*r*v",
      "Koule: S = 4*M_PI*r*r, V = (4.0/3.0)*M_PI*r*r*r",
      "Jehlan: vs = sqrt((a/2.0)*(a/2.0)+v*v), S = a*a + 2*a*vs, V = (1.0/3.0)*a*a*v"
    ],
    defaultStdin: "4\n3\n4\nn\n",
    soubory: [
      {
        nazev: "main.c",
        jazyk: "c",
        prazdny: "/* Zde napište program v C pro prostorová tělesa */\n",
        kostra: "#include <stdio.h>\n#include <math.h>\n\nint main(void) {\n    int volba = 0;\n    char pokracovat = 'n';\n    do {\n        printf(\"1-Krychle 2-Kvadr 3-Valec 4-Kuzel 5-Koule 6-Jehlan\\nVolba: \");\n        scanf(\"%d\", &volba);\n        switch (volba) {\n            case 1: /* TODO: krychle */ break;\n            case 2: /* TODO: kvadr */ break;\n            case 3: /* TODO: valec */ break;\n            case 4: /* TODO: kuzel */ break;\n            case 5: /* TODO: koule */ break;\n            case 6: /* TODO: jehlan */ break;\n            default: printf(\"Neplatna volba!\\n\"); break;\n        }\n        printf(\"Opakovat? (a/n): \");\n        scanf(\" %c\", &pokracovat);\n    } while (pokracovat == 'a' || pokracovat == 'A');\n    return 0;\n}\n",
        vzor: "/* ============================================================\n * Maturitni uloha 3: Prostorova telesa (povrch a objem) v C\n * Telesa: krychle, kvadr, valec, kuzel, koule, ctyrboky jehlan\n * ============================================================ */\n#include <stdio.h>\n#include <math.h>\n\n#define MAX_POKUSU 5\n\n/* Bezpecne nacteni kladneho rozmeru s kontrolou scanf a <= 0 */\ndouble nactiKladnyRozmer(void) {\n    double x = 0.0;\n    int pokusy = 0;\n    while (pokusy < MAX_POKUSU) {\n        int res = scanf(\"%lf\", &x);\n        if (res != 1) {\n            printf(\"Chyba: neciselny vstup, zadejte kladne cislo: \");\n            int ch = getchar();\n            while (ch != '\\n' && ch != -1) { ch = getchar(); }\n            pokusy++;\n            if (res < 0) { return -1.0; }\n        } else if (x <= 0.0) {\n            printf(\"Chyba: rozmer musi byt kladny (> 0), zkuste znovu: \");\n            pokusy++;\n        } else {\n            return x;\n        }\n    }\n    return -1.0;\n}\n\nint main(void) {\n    char pokracovat = 'n';\n\n    do {\n        int volba = 0;\n        int volbaOk = 0;\n        int pokusy = 0;\n\n        printf(\"=== PROSTOROVA TELESA ===\\n\");\n        printf(\"1 - Krychle\\n2 - Kvadr\\n3 - Valec\\n4 - Kuzel\\n5 - Koule\\n6 - Ctyrboky jehlan\\n\");\n\n        while (!volbaOk && pokusy < MAX_POKUSU) {\n            printf(\"Zadejte volbu (1-6): \");\n            int res = scanf(\"%d\", &volba);\n            if (res != 1) {\n                printf(\"Chyba: zadejte cele cislo 1 az 6!\\n\");\n                int ch = getchar();\n                while (ch != '\\n' && ch != -1) { ch = getchar(); }\n                pokusy++;\n                if (res < 0) { break; }\n            } else if (volba < 1 || volba > 6) {\n                printf(\"Chyba: neplatna volba! Vyberte 1 az 6.\\n\");\n                pokusy++;\n            } else {\n                volbaOk = 1;\n            }\n        }\n\n        if (!volbaOk) {\n            printf(\"Chyba: nepodarilo se nacist platnou volbu.\\n\");\n            break;\n        }\n\n        switch (volba) {\n            case 1: {\n                double a = 0.0;\n                printf(\"Zadejte hranu krychle a: \");\n                a = nactiKladnyRozmer();\n                if (a > 0.0) {\n                    printf(\"Krychle: Povrch S = %.2f, Objem V = %.2f\\n\", 6.0 * a * a, a * a * a);\n                } else {\n                    printf(\"Chyba: neplatny rozmer krychle.\\n\");\n                }\n                break;\n            }\n            case 2: {\n                double a = 0.0, b = 0.0, c = 0.0;\n                printf(\"Zadejte hranu a: \");\n                a = nactiKladnyRozmer();\n                if (a <= 0.0) { printf(\"Chyba: neplatna hrana a.\\n\"); break; }\n                printf(\"Zadejte hranu b: \");\n                b = nactiKladnyRozmer();\n                if (b <= 0.0) { printf(\"Chyba: neplatna hrana b.\\n\"); break; }\n                printf(\"Zadejte hranu c: \");\n                c = nactiKladnyRozmer();\n                if (c <= 0.0) { printf(\"Chyba: neplatna hrana c.\\n\"); break; }\n                printf(\"Kvadr: Povrch S = %.2f, Objem V = %.2f\\n\",\n                       2.0 * (a * b + b * c + a * c), a * b * c);\n                break;\n            }\n            case 3: {\n                double r = 0.0, v = 0.0;\n                printf(\"Zadejte polomer podstavy r: \");\n                r = nactiKladnyRozmer();\n                if (r <= 0.0) { printf(\"Chyba: neplatny polomer.\\n\"); break; }\n                printf(\"Zadejte vysku valce v: \");\n                v = nactiKladnyRozmer();\n                if (v <= 0.0) { printf(\"Chyba: neplatna vyska.\\n\"); break; }\n                printf(\"Valec: Povrch S = %.2f, Objem V = %.2f\\n\",\n                       2.0 * M_PI * r * (r + v), M_PI * r * r * v);\n                break;\n            }\n            case 4: {\n                double r = 0.0, v = 0.0;\n                printf(\"Zadejte polomer kuzele r: \");\n                r = nactiKladnyRozmer();\n                if (r <= 0.0) { printf(\"Chyba: neplatny polomer.\\n\"); break; }\n                printf(\"Zadejte vysku kuzele v: \");\n                v = nactiKladnyRozmer();\n                if (v <= 0.0) { printf(\"Chyba: neplatna vyska.\\n\"); break; }\n                double s = sqrt(r * r + v * v); // delka strany kuzele\n                printf(\"Kuzel (strana s = %.2f): Povrch S = %.2f, Objem V = %.2f\\n\",\n                       s, M_PI * r * (r + s), (1.0 / 3.0) * M_PI * r * r * v);\n                break;\n            }\n            case 5: {\n                double r = 0.0;\n                printf(\"Zadejte polomer koule r: \");\n                r = nactiKladnyRozmer();\n                if (r > 0.0) {\n                    printf(\"Koule: Povrch S = %.2f, Objem V = %.2f\\n\",\n                           4.0 * M_PI * r * r, (4.0 / 3.0) * M_PI * r * r * r);\n                } else {\n                    printf(\"Chyba: neplatny polomer koule.\\n\");\n                }\n                break;\n            }\n            case 6: {\n                double a = 0.0, v = 0.0;\n                printf(\"Zadejte stranu podstavy jehlanu a: \");\n                a = nactiKladnyRozmer();\n                if (a <= 0.0) { printf(\"Chyba: neplatna strana a.\\n\"); break; }\n                printf(\"Zadejte vysku jehlanu v: \");\n                v = nactiKladnyRozmer();\n                if (v <= 0.0) { printf(\"Chyba: neplatna vyska.\\n\"); break; }\n                double vs = sqrt((a / 2.0) * (a / 2.0) + v * v); // stenova vyska\n                printf(\"Jehlan (vs = %.2f): Povrch S = %.2f, Objem V = %.2f\\n\",\n                       vs, a * a + 2.0 * a * vs, (1.0 / 3.0) * a * a * v);\n                break;\n            }\n            default:\n                printf(\"Chyba: neznama volba menu.\\n\");\n                break;\n        }\n\n        printf(\"Chcete pocitat dalsi teleso? (a/n): \");\n        if (scanf(\" %c\", &pokracovat) != 1) {\n            pokracovat = 'n';\n        }\n    } while (pokracovat == 'a' || pokracovat == 'A');\n\n    printf(\"Konec programu.\\n\");\n    return 0;\n}\n"
      }
    ]
  },
  checklist: [
    "Menu `switch-case` pokrývá všech 6 těles (krychle, kvádr, válec, kužel, koule, pravidelný čtyřboký jehlan) a větev `default`",
    "Každá větev `case` je správně ukončena `break;` a lokální proměnné jsou v bloku `{ ... }`",
    "Všechny zlomky v objemech jsou zapsány reálně (`1.0 / 3.0`, `4.0 / 3.0`), nikoli celočíselně (`1 / 3`)",
    "U kužele se nejprve spočítá tvořící strana `s = sqrt(r*r + v*v)` a u jehlanu stěnová výška `vs = sqrt((a/2.0)*(a/2.0) + v*v)`",
    "Vstupní rozměry jsou chráněny funkcí ověřující `scanf != 1` i kladnost `> 0`",
    "Výsledky povrchu `S` a objemu `V` se vypisují srozumitelně na 2 desetinná místa",
    "Celý výběr těles je obalen cyklem `do-while` pro opakování bez restartu aplikace"
  ],
  doplnujici: [
    "Proč by při použití výrazu `(1 / 3) * M_PI * r * r * v` vyšel objem kužele vždy roven nule a jak tomu v C zabránit?",
    "Vysvětlete funkci příkazu `break` a větve `default` uvnitř konstrukce `switch-case`.",
    "Proč musíte uvnitř větve `case` v jazyce C uzavřít nově deklarované proměnné do složených závorek `{ ... }`?",
    "Jak pomocí Pythagorovy věty odvodíte tvořící stranu kužele `s` a stěnovou výšku pravidelného čtyřbokého jehlanu `v_s`?",
    "Jaké datové typy smí být v řídicím výrazu `switch (...)` a proč nelze přímo větvit podle typu `double` nebo řetězce?",
    "Jakým způsobem zamezíte duplikování kódu při kontrole vstupů napříč šesti různými tělesy?"
  ]
});

/* ============================ 4. JavaScript – HTML formulář, select a dynamické vzorce ============================ */
window.PRG_QUESTIONS.push({
  id: 4,
  skupina: "JS – výpočty",
  nazev: "JavaScript – HTML formulář výpočtů, výběr útvaru nebo tělesa (select) a dynamické zobrazení přiložených vzorců",
  bloky: [
    {
      nadpis: "Propojení HTML5 formuláře a JavaScriptu v prohlížeči",
      minuty: 25,
      body: [
        "Oddělení vrstev webové aplikace: `HTML5` definuje sémantickou strukturu formuláře, `CSS` upravuje přehledný vzhled a `JavaScript` zajišťuje interaktivitu, přepínání polí a samotné výpočty.",
        "Sémantické formulářové značky: používáme `<form>`, `<fieldset>`, `<legend>`, propojené popisky `<label for=\"...\">` a pole `<input>` s unikátními atributy `id`.",
        "Správné vložení skriptu: tag `<script>` umisťujeme na konec `<body>` nebo inicializaci spouštíme až po události `DOMContentLoaded`, aby všechny DOM prvky již existovaly.",
        "Zabránění znovunačtení stránky: výchozí akce `<form>` odešle data a obnoví stránku, proto v obsluze události `submit` vždy voláme `event.preventDefault()`.",
        "Přehledná struktura ovládacích prvků: kromě hlavního výběru útvaru a vstupních polí přidáme tlačítko pro výpočet (`Vypočítat`) a tlačítko pro vymazání (`Vymazat`).",
        "Lokální provoz bez serveru: celá klientská aplikace v HTML a JS běží okamžitě po otevření souboru `index.html` v prohlížeči bez potřeby kompilátoru."
      ],
      priklady: [
        "Bezpečné zachycení formuláře: `form.addEventListener('submit', function (e) { e.preventDefault(); vypocitej(); });` umožní spustit výpočet kliknutím i stiskem `Enter` bez bliknutí stránky.",
        "Klíčová role `for` a `id`: propojení `<label for=\"strana-a\">Strana a</label>` s `<input id=\"strana-a\">` zlepší přístupnost a kliknutí na popisek aktivuje příslušné pole."
      ]
    },
    {
      nadpis: "Výběr útvaru nebo tělesa pomocí prvku select",
      minuty: 35,
      body: [
        "Rozbalovací seznam `<select>`: prvek `<select id=\"tvar\">` obsahuje položky `<option value=\"ctverec\">Čtverec</option>`, jejichž krátká strojová `value` slouží jako klíč v JavaScriptu.",
        "Logické seskupení pomocí `<optgroup>`: v jedné nabídce přehledně oddělíme rovinné útvary (`<optgroup label=\"Rovinné útvary\">`) od prostorových těles (`<optgroup label=\"Prostorová tělesa\">`).",
        "Čtení aktuálně zvolené položky: vlastnost `selectEl.value` vrátí řetězec aktivního atributu `value`, zatímco `selectEl.options[selectEl.selectedIndex].text` poskytne zobrazovaný text.",
        "Reakce na změnu výběru (`change`): pomocí `selectEl.addEventListener('change', aktualizujFormular)` reagujeme ihned v okamžiku, kdy uživatel přepne na jiný útvar.",
        "Datově řízený slovník `TVARY`: místo dlouhého řetězce `if / else if` uložíme parametry, popisky a vzorce každého útvaru do jednoho objektu `const TVARY = { ... }`.",
        "Smysluplný výchozí stav: při prvním otevření stránky je vybrán první útvar (`ctverec`), takže formulář rovnou zobrazuje příslušné pole i jeho vzorce."
      ],
      priklady: [
        "Seskupený výběr útvarů a těles: `<select id=\"tvar\"><optgroup label=\"Rovinné\"><option value=\"ctverec\">Čtverec</option>...</optgroup><optgroup label=\"Prostorová\"><option value=\"valec\">Válec</option>...</optgroup></select>`.",
        "Přístup přes klíč objektu: `const cfg = TVARY[selectEl.value];` okamžitě načte konfiguraci zvoleného útvaru bez opakovaných podmínek."
      ]
    },
    {
      nadpis: "Dynamické zobrazování a skrývání vstupních polí",
      minuty: 40,
      body: [
        "Proměnný počet parametrů: čtverec a koule potřebují jediný údaj (`a` resp. `r`), obdélník, válec a kužel dva údaje (`a, b` resp. `r, v`) a trojúhelník či kvádr tři údaje (`a, b, c`).",
        "Obalové skupiny polí (`div.pole`): každé vstupní pole obalíme do vlastního `<div>`, kterému při přepnutí útvaru přidáme nebo odebereme třídu `.hidden` (`display: none`).",
        "Dynamická úprava popisků `<label>`: stejné pole lze podle útvaru popsat přesně (např. `Poloměr podstavy r` u kužele vs. `Poloměr koule r` u koule), aby nedošlo k záměně.",
        "Čištění starého stavu při přepnutí: při každé změně `<select>` vymažeme předchozí výsledek i starou chybovou hlášku, aby u nového útvaru nezůstala hodnota minulého.",
        "Zachování klidného layoutu: skrytá pole s `display: none` nezabírají prázdné místo a formulář se plynule přizpůsobí bez zbytečného prázdného prostoru.",
        "Přístupnost živých oblastí: kontejner výsledku a chyb označíme atributem `aria-live=\"polite\"`, aby čtečky obrazovky oznámily nový výpočet."
      ],
      priklady: [
        "Přepínání polí ze seznamu `pole`: pokud `cfg.pole` obsahuje `['r', 'v']`, zobrazíme pouze bloky pro `r` a `v` a bloky `a`, `b`, `c` skryjeme třídou `.hidden`.",
        "Vyčištění hodnot nebo jen výsledku: při změně ze čtverce na trojúhelník smažeme obsah `#vysledek`, aby uživatel neviděl starý obvod čtverce vedle prázdných polí."
      ]
    },
    {
      nadpis: "Dynamické zobrazení přiložených vzorců",
      minuty: 45,
      body: [
        "Smysl přiložených vzorců v rozhraní: uživatel ihned vidí, jaké matematické vztahy program pro zvolený útvar používá a které veličiny označují písmena `a, b, c, r, v`.",
        "Uložení vzorců v konfiguraci: každý záznam v `TVARY` obsahuje pole řetězců `vzorce`, například `['Obvod: O = 4 · a', 'Obsah: S = a²']`.",
        "Okamžité vykreslení při načtení i změně: funkce `zobrazVzorce(cfg)` se spustí jak při startu stránky, tak uvnitř obsluhy události `change` prvku `<select>`.",
        "Bezpečné vytváření DOM prvků: nové prvky seznamu `<li>` vytváříme přes `document.createElement('li')` a text zapisujeme přes `.textContent`, abychom předešli rizikům XSS.",
        "Typografie matematických symbolů: v řetězcích využíváme čitelné znaky `π`, `√`, horní indexy `²`, `³` a střední tečku `·` nebo jasný zápis `1/3 · π · r² · v`.",
        "Doplňkový výpis s dosazením: po úspěšném výpočtu můžeme pod výsledek vypsat i konkrétní číselné dosazení do vzorce pro snazší kontrolu."
      ],
      priklady: [
        "Dynamická aktualizace boxu vzorců: vybere-li uživatel `Kužel`, box `#vzorce-seznam` ihned zobrazí tři vzorce: stranu `s = √(r² + v²)`, povrch `S = π · r · (r + s)` a objem `V = 1/3 · π · r² · v`.",
        "Bezpečný zápis `textContent` vs. `innerHTML`: protože vzorce jsou čisté texty v konfiguraci, `li.textContent = vzorec` zaručuje čisté vykreslení bez parsování HTML."
      ]
    },
    {
      nadpis: "Práce s DOM prvky a událostmi",
      minuty: 40,
      body: [
        "Výběr prvků v DOM: pro unikátní prvky volíme rychlé `document.getElementById('...')`, pro skupiny ovládacích prvků `document.querySelectorAll('...')`.",
        "Registrace událostí přes `addEventListener`: umožňuje připojit více posluchačů na jeden prvek a drží logiku čistě v JS souboru místo inline atributů `onchange=\"...\"` v HTML.",
        "Oddělení UI a výpočtové logiky: funkce `aktualizujRozhrani()` řeší pouze viditelnost polí a zobrazení vzorců, zatímco `vypocitej()` provádí validaci a matematiku.",
        "Práce s tlačítkem Reset: vlastní posluchač na tlačítku `Vymazat` vyčistí textová pole, skryje chyby i výsledek a znovu obnoví výchozí stav formuláře.",
        "Reaktivní zážitek i během psaní: volitelně lze při opravě vstupu na událost `input` skrýt červené zvýraznění chyby konkrétního pole."
      ],
      priklady: [
        "Inicializace v `readyState`: `if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();` zajistí bezpečné spuštění v každé situaci.",
        "Skrytí chyby při opravě: posluchač `input` na formulářových polích odstraní třídu `.is-error`, jakmile uživatel začne hodnotu opravovat."
      ]
    },
    {
      nadpis: "Vizuální úprava (CSS) a testování uživatelského rozhraní",
      minuty: 35,
      body: [
        "Přehledná formulářová karta: formulář umístíme do centrovaného kontejneru (`max-width: 560px; margin: 24px auto;`) s jemným rámečkem a dostatečnými rozestupy.",
        "Vizuální odlišení bloku vzorců: panel přiložených vzorců oddělíme jemným pozadím a neproporcionálním písmem, aby byl na první pohled rozpoznatelný od vstupních polí.",
        "Dostatečná velikost prvků a kontrast: rozbalovací seznam `<select>`, inputy i tlačítka mají jednotnou výšku, čitelné písmo a vysoký kontrast textu.",
        "Testování všech položek `<select>` v prohlížeči: postupně přepneme všechny útvary a ověříme, že se vždy zobrazí správná vstupní pole a odpovídající vzorce.",
        "Kontrola konzole v DevTools (`F12`): v kartě `Console` nesmí při žádném přepnutí ani výpočtu vzniknout žádná červená chyba `TypeError` nebo `ReferenceError`."
      ],
      priklady: [
        "CSS pro třídu `.hidden`: pravidlo `.hidden { display: none; }` spolehlivě skryje nepotřebné bloky polí pro daný útvar.",
        "Kontrola přes DevTools: v inspektoru prvků (`Elements`) ověříme, že po přepnutí na `Kruh` má třídu `.hidden` vše kromě pole `r`."
      ]
    },
    {
      nadpis: "Checklist a obhajoba návrhu formulářové aplikace",
      minuty: 20,
      body: [
        "Kontrola kompletní synchronizace: vybraná možnost v `<select>`, viditelné popisky vstupů, zobrazené vzorce a prováděný výpočet si vždy přesně odpovídají.",
        "Obhajoba datové konfigurace `TVARY`: vysvětlíme, proč objektový slovník umožňuje přidat další těleso na jediném místě bez přepisování formuláře.",
        "Vysvětlení prevence výchozího odeslání: popíšeme roli `e.preventDefault()` a proč se bez něj formulářová data ztratí obnovením stránky.",
        "Rozdíl `textContent` vs. `innerHTML`: obhájíme použití `textContent` pro výpis vzorců a výsledků z pohledu bezpečnosti aplikace.",
        "Ověření samostatné přenositelnosti: stránka funguje lokálně z disku v libovolném moderním prohlížeči bez internetového připojení."
      ],
      priklady: [
        "Rychlé přidání nového útvaru komisi: doplněním klíče `koule` do objektu `TVARY` a jedné `<option value=\"koule\">` v HTML funguje ihned i přepínání vzorců.",
        "Kontrola po reloadu: po stisknutí `F5` musí inicializační funkce ihned vykreslit vzorce pro aktuálně vybranou položku `<select>`."
      ]
    }
  ],
  ukazky: [
    {
      blok: 0,
      titulek: "Sémantická HTML5 kostra formuláře výpočtů",
      jazyk: "html",
      kod: "<form id=\"calc-form\" novalidate>\n  <fieldset>\n    <legend>Geometrická kalkulačka</legend>\n    <label for=\"tvar\">Vyberte útvar nebo těleso:</label>\n    <select id=\"tvar\">\n      <optgroup label=\"Rovinné útvary\">\n        <option value=\"ctverec\">Čtverec</option>\n        <option value=\"kruh\">Kruh</option>\n      </optgroup>\n      <optgroup label=\"Prostorová tělesa\">\n        <option value=\"valec\">Válec</option>\n      </optgroup>\n    </select>\n    <div id=\"vzorce-box\" aria-live=\"polite\"></div>\n    <button type=\"submit\">Vypočítat</button>\n  </fieldset>\n</form>"
    },
    {
      blok: 1,
      titulek: "Konfigurační objekt útvarů a napojení události change",
      jazyk: "js",
      kod: "const TVARY = {\n  ctverec: {\n    nazev: 'Čtverec',\n    pole: ['a'],\n    popisky: { a: 'Strana a' },\n    vzorce: ['Obvod: O = 4 · a', 'Obsah: S = a²']\n  },\n  kruh: {\n    nazev: 'Kruh',\n    pole: ['r'],\n    popisky: { r: 'Poloměr r' },\n    vzorce: ['Obvod: O = 2 · π · r', 'Obsah: S = π · r²']\n  }\n};\n\nconst selectEl = document.getElementById('tvar');\nselectEl.addEventListener('change', aktualizujRozhrani);"
    },
    {
      blok: 2,
      titulek: "Dynamické přepínání viditelnosti vstupních polí",
      jazyk: "js",
      kod: "const VSECHNA_POLE = ['a', 'b', 'c', 'r', 'v'];\n\nfunction prepniPole(cfg) {\n  VSECHNA_POLE.forEach(function (klic) {\n    const obal = document.getElementById('wrap-' + klic);\n    const label = document.querySelector('label[for=\"inp-' + klic + '\"]');\n    const aktivni = cfg.pole.indexOf(klic) !== -1;\n    obal.classList.toggle('hidden', !aktivni);\n    if (aktivni && cfg.popisky[klic]) {\n      label.textContent = cfg.popisky[klic] + ':';\n    }\n  });\n}"
    },
    {
      blok: 3,
      titulek: "Dynamické vykreslení seznamu přiložených vzorců",
      jazyk: "js",
      kod: "function zobrazVzorce(cfg) {\n  const seznam = document.getElementById('vzorce-seznam');\n  seznam.textContent = ''; // bezpecne vycisteni\n  cfg.vzorce.forEach(function (vzorec) {\n    const li = document.createElement('li');\n    li.textContent = vzorec;\n    seznam.appendChild(li);\n  });\n}"
    },
    {
      blok: 4,
      titulek: "Bezpečné zpracování formuláře s e.preventDefault()",
      jazyk: "js",
      kod: "document.getElementById('calc-form').addEventListener('submit', function (e) {\n  e.preventDefault(); // zabrani obnoveni stranky\n  spocitejAktualniTvar();\n});"
    }
  ],
  ide: {
    engine: "js",
    zadani: "Vytvořte interaktivní HTML5 + JavaScript formulář se seskupeným prvkem <select> pro výběr rovinných útvarů (čtverec, obdélník, kruh, trojúhelník) a prostorových těles (krychle, válec, kužel, koule). Při každé změně výběru dynamicky přepněte potřebná vstupní pole a zobrazte přiložené vzorce, ošetřete neplatné vstupy a vypište výsledek.",
    vzorce: [
      "HTML: <select> s <optgroup> pro 2D útvary a 3D tělesa",
      "JS: událost change okamžitě mění viditelná pole a text boxu vzorců",
      "Validace: kontrola isNaN / <= 0 i trojúhelníkové nerovnosti",
      "Výstup: formátování pomocí Math.PI a .toFixed(2)"
    ],
    soubory: [
      {
        nazev: "index.html",
        jazyk: "html",
        prazdny: "<!-- Napište HTML5 formulář a JavaScript pro výběr útvaru a dynamické vzorce -->\n",
        kostra: "<!doctype html>\n<html lang=\"cs\">\n<head>\n  <meta charset=\"utf-8\">\n  <title>Výpočty – formulář a vzorce</title>\n  <style>\n    body { font-family: system-ui, sans-serif; max-width: 560px; margin: 20px auto; padding: 0 12px; }\n    .hidden { display: none; }\n    .vzorce-box { background: #f1f5f9; padding: 10px 14px; border-radius: 6px; margin: 12px 0; }\n  </style>\n</head>\n<body>\n  <h2>Geometrické výpočty</h2>\n  <form id=\"calc-form\">\n    <label for=\"tvar\">Útvar / těleso:</label>\n    <select id=\"tvar\">\n      <option value=\"ctverec\">Čtverec</option>\n      <option value=\"kruh\">Kruh</option>\n      <option value=\"valec\">Válec</option>\n    </select>\n    <div id=\"vzorce-box\" class=\"vzorce-box\"></div>\n    <div id=\"wrap-a\"><label for=\"inp-a\">Strana a:</label> <input id=\"inp-a\" type=\"text\" inputmode=\"decimal\"></div>\n    <!-- TODO: doplňte další pole a JS obsluhu change/submit -->\n    <button type=\"submit\">Vypočítat</button>\n  </form>\n  <div id=\"vysledek\"></div>\n  <script>\n    // TODO: doplňte dynamické vzorce, kontrolu vstupů a výpočet\n  <\/script>\n</body>\n</html>\n",
        vzor: "<!doctype html>\n<html lang=\"cs\">\n<head>\n  <meta charset=\"utf-8\">\n  <title>Geometrická kalkulačka – dynamický formulář a vzorce</title>\n  <style>\n    body { font-family: system-ui, sans-serif; max-width: 580px; margin: 20px auto; padding: 0 14px; color: #1e293b; }\n    .karta { border: 1px solid #cbd5e1; border-radius: 10px; padding: 18px; background: #ffffff; }\n    .radek { margin-bottom: 12px; }\n    label { display: block; font-weight: 600; margin-bottom: 4px; }\n    select, input { width: 100%; padding: 8px 10px; box-sizing: border-box; border: 1px solid #94a3b8; border-radius: 6px; font-size: 15px; }\n    .hidden { display: none; }\n    .vzorce-box { background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 10px 14px; margin: 14px 0; }\n    .vzorce-box h3 { margin: 0 0 6px; font-size: 14px; color: #334155; }\n    .vzorce-box ul { margin: 0; padding-left: 18px; font-family: monospace; font-size: 14px; }\n    .btn-rada { display: flex; gap: 8px; margin-top: 10px; }\n    button { padding: 9px 16px; border: none; border-radius: 6px; cursor: pointer; font-weight: 600; }\n    button[type=\"submit\"] { background: #2563eb; color: #ffffff; }\n    button[type=\"button\"] { background: #e2e8f0; color: #1e293b; }\n    .chyba { color: #b91c1c; background: #fef2f2; border: 1px solid #fecaca; padding: 8px 12px; border-radius: 6px; margin-top: 12px; }\n    .vysledek { color: #0f172a; background: #f0fdf4; border: 1px solid #bbf7d0; padding: 10px 12px; border-radius: 6px; margin-top: 12px; }\n  </style>\n</head>\n<body>\n  <div class=\"karta\">\n    <h2>Geometrická kalkulačka</h2>\n    <form id=\"calc-form\" novalidate>\n      <div class=\"radek\">\n        <label for=\"tvar\">Vyberte útvar nebo těleso:</label>\n        <select id=\"tvar\">\n          <optgroup label=\"Rovinné útvary (2D)\">\n            <option value=\"ctverec\">Čtverec</option>\n            <option value=\"obdelnik\">Obdélník</option>\n            <option value=\"kruh\">Kruh</option>\n            <option value=\"trojuhelnik\">Trojúhelník</option>\n          </optgroup>\n          <optgroup label=\"Prostorová tělesa (3D)\">\n            <option value=\"krychle\">Krychle</option>\n            <option value=\"valec\">Válec</option>\n            <option value=\"kuzel\">Kužel</option>\n            <option value=\"koule\">Koule</option>\n          </optgroup>\n        </select>\n      </div>\n\n      <!-- Panel pro dynamicke zobrazeni prilozenych vzorcu -->\n      <div id=\"vzorce-box\" class=\"vzorce-box\" aria-live=\"polite\">\n        <h3>Přiložené vzorce pro: <span id=\"vzorce-nazev\"></span></h3>\n        <ul id=\"vzorce-seznam\"></ul>\n      </div>\n\n      <!-- Vstupni pole prepinana podle vyberu -->\n      <div id=\"wrap-a\" class=\"radek\"><label for=\"inp-a\">Strana a:</label><input id=\"inp-a\" type=\"text\" inputmode=\"decimal\" placeholder=\"např. 5\"></div>\n      <div id=\"wrap-b\" class=\"radek hidden\"><label for=\"inp-b\">Strana b:</label><input id=\"inp-b\" type=\"text\" inputmode=\"decimal\" placeholder=\"např. 3\"></div>\n      <div id=\"wrap-c\" class=\"radek hidden\"><label for=\"inp-c\">Strana c:</label><input id=\"inp-c\" type=\"text\" inputmode=\"decimal\" placeholder=\"např. 4\"></div>\n      <div id=\"wrap-r\" class=\"radek hidden\"><label for=\"inp-r\">Poloměr r:</label><input id=\"inp-r\" type=\"text\" inputmode=\"decimal\" placeholder=\"např. 3\"></div>\n      <div id=\"wrap-v\" class=\"radek hidden\"><label for=\"inp-v\">Výška v:</label><input id=\"inp-v\" type=\"text\" inputmode=\"decimal\" placeholder=\"např. 4\"></div>\n\n      <div class=\"btn-rada\">\n        <button id=\"btn-spocitat\" type=\"submit\">Vypočítat</button>\n        <button id=\"btn-reset\" type=\"button\">Vymazat</button>\n      </div>\n    </form>\n    <div id=\"chyba-box\" class=\"chyba hidden\" role=\"alert\"></div>\n    <div id=\"vysledek-box\" class=\"vysledek hidden\" aria-live=\"polite\"></div>\n  </div>\n\n  <script>\n    'use strict';\n    /* Konfigurace vsech podporovanych utvaru a teles */\n    const TVARY = {\n      ctverec: {\n        nazev: 'Čtverec',\n        pole: ['a'],\n        popisky: { a: 'Strana čtverce a' },\n        vzorce: ['Obvod: O = 4 · a', 'Obsah: S = a²'],\n        spocitej: function (p) {\n          return ['Obvod O = ' + (4 * p.a).toFixed(2), 'Obsah S = ' + (p.a * p.a).toFixed(2)];\n        }\n      },\n      obdelnik: {\n        nazev: 'Obdélník',\n        pole: ['a', 'b'],\n        popisky: { a: 'Strana a', b: 'Strana b' },\n        vzorce: ['Obvod: O = 2 · (a + b)', 'Obsah: S = a · b'],\n        spocitej: function (p) {\n          return ['Obvod O = ' + (2 * (p.a + p.b)).toFixed(2), 'Obsah S = ' + (p.a * p.b).toFixed(2)];\n        }\n      },\n      kruh: {\n        nazev: 'Kruh',\n        pole: ['r'],\n        popisky: { r: 'Poloměr kruhu r' },\n        vzorce: ['Obvod: O = 2 · π · r', 'Obsah: S = π · r²'],\n        spocitej: function (p) {\n          return ['Obvod O = ' + (2 * Math.PI * p.r).toFixed(2), 'Obsah S = ' + (Math.PI * p.r * p.r).toFixed(2)];\n        }\n      },\n      trojuhelnik: {\n        nazev: 'Trojúhelník',\n        pole: ['a', 'b', 'c'],\n        popisky: { a: 'Strana a', b: 'Strana b', c: 'Strana c' },\n        vzorce: ['Podmínka: a + b > c, a + c > b, b + c > a', 'Obvod: O = a + b + c', 'Obsah (Heron): S = √(s · (s - a) · (s - b) · (s - c))'],\n        spocitej: function (p) {\n          if (!(p.a + p.b > p.c && p.a + p.c > p.b && p.b + p.c > p.a)) {\n            return { chyba: 'Chyba: strany netvoří trojúhelník (neplatí trojúhelníková nerovnost).' };\n          }\n          const o = p.a + p.b + p.c;\n          const s = o / 2;\n          const obsah = Math.sqrt(s * (s - p.a) * (s - p.b) * (s - p.c));\n          return ['Obvod O = ' + o.toFixed(2), 'Obsah S = ' + obsah.toFixed(2)];\n        }\n      },\n      krychle: {\n        nazev: 'Krychle',\n        pole: ['a'],\n        popisky: { a: 'Hrana krychle a' },\n        vzorce: ['Povrch: S = 6 · a²', 'Objem: V = a³'],\n        spocitej: function (p) {\n          return ['Povrch S = ' + (6 * p.a * p.a).toFixed(2), 'Objem V = ' + (p.a * p.a * p.a).toFixed(2)];\n        }\n      },\n      valec: {\n        nazev: 'Válec',\n        pole: ['r', 'v'],\n        popisky: { r: 'Poloměr podstavy r', v: 'Výška válce v' },\n        vzorce: ['Povrch: S = 2 · π · r · (r + v)', 'Objem: V = π · r² · v'],\n        spocitej: function (p) {\n          return ['Povrch S = ' + (2 * Math.PI * p.r * (p.r + p.v)).toFixed(2), 'Objem V = ' + (Math.PI * p.r * p.r * p.v).toFixed(2)];\n        }\n      },\n      kuzel: {\n        nazev: 'Kužel',\n        pole: ['r', 'v'],\n        popisky: { r: 'Poloměr podstavy r', v: 'Výška kužele v' },\n        vzorce: ['Strana kužele: s = √(r² + v²)', 'Povrch: S = π · r · (r + s)', 'Objem: V = 1/3 · π · r² · v'],\n        spocitej: function (p) {\n          const s = Math.sqrt(p.r * p.r + p.v * p.v);\n          return ['Strana s = ' + s.toFixed(2), 'Povrch S = ' + (Math.PI * p.r * (p.r + s)).toFixed(2), 'Objem V = ' + ((1 / 3) * Math.PI * p.r * p.r * p.v).toFixed(2)];\n        }\n      },\n      koule: {\n        nazev: 'Koule',\n        pole: ['r'],\n        popisky: { r: 'Poloměr koule r' },\n        vzorce: ['Povrch: S = 4 · π · r²', 'Objem: V = 4/3 · π · r³'],\n        spocitej: function (p) {\n          return ['Povrch S = ' + (4 * Math.PI * p.r * p.r).toFixed(2), 'Objem V = ' + ((4 / 3) * Math.PI * p.r * p.r * p.r).toFixed(2)];\n        }\n      }\n    };\n\n    const VSECHNA_POLE = ['a', 'b', 'c', 'r', 'v'];\n\n    function initKalkulacka() {\n      const form = document.getElementById('calc-form');\n      const select = document.getElementById('tvar');\n      const vzorceNazev = document.getElementById('vzorce-nazev');\n      const vzorceSeznam = document.getElementById('vzorce-seznam');\n      const chybaBox = document.getElementById('chyba-box');\n      const vysledekBox = document.getElementById('vysledek-box');\n      const resetBtn = document.getElementById('btn-reset');\n\n      // Aktualizuje zobrazena pole a vzorce podle vyberu v <select>\n      function aktualizujRozhrani() {\n        const cfg = TVARY[select.value];\n        if (!cfg) { return; }\n        vzorceNazev.textContent = cfg.nazev;\n        vzorceSeznam.textContent = '';\n        cfg.vzorce.forEach(function (v) {\n          const li = document.createElement('li');\n          li.textContent = v;\n          vzorceSeznam.appendChild(li);\n        });\n        VSECHNA_POLE.forEach(function (klic) {\n          const obal = document.getElementById('wrap-' + klic);\n          const lbl = document.querySelector('label[for=\"inp-' + klic + '\"]');\n          const aktivni = cfg.pole.indexOf(klic) !== -1;\n          obal.classList.toggle('hidden', !aktivni);\n          if (aktivni && cfg.popisky[klic]) {\n            lbl.textContent = cfg.popisky[klic] + ':';\n          }\n        });\n        chybaBox.classList.add('hidden');\n        vysledekBox.classList.add('hidden');\n      }\n\n      // Zpracovani vypoctu po odeslani formulare\n      form.addEventListener('submit', function (e) {\n        e.preventDefault();\n        const cfg = TVARY[select.value];\n        const hodnoty = {};\n        for (let i = 0; i < cfg.pole.length; i++) {\n          const klic = cfg.pole[i];\n          const raw = document.getElementById('inp-' + klic).value.trim().replace(',', '.');\n          const num = Number(raw);\n          if (raw === '' || isNaN(num) || !isFinite(num)) {\n            chybaBox.textContent = 'Chyba: pole \"' + cfg.popisky[klic] + '\" musí obsahovat platné číslo.';\n            chybaBox.classList.remove('hidden');\n            vysledekBox.classList.add('hidden');\n            return;\n          }\n          if (num <= 0) {\n            chybaBox.textContent = 'Chyba: hodnota \"' + cfg.popisky[klic] + '\" musí být kladná (> 0).';\n            chybaBox.classList.remove('hidden');\n            vysledekBox.classList.add('hidden');\n            return;\n          }\n          hodnoty[klic] = num;\n        }\n        const vystup = cfg.spocitej(hodnoty);\n        if (vystup && vystup.chyba) {\n          chybaBox.textContent = vystup.chyba;\n          chybaBox.classList.remove('hidden');\n          vysledekBox.classList.add('hidden');\n          return;\n        }\n        chybaBox.classList.add('hidden');\n        vysledekBox.textContent = cfg.nazev + ' – ' + vystup.join(' | ');\n        vysledekBox.classList.remove('hidden');\n      });\n\n      resetBtn.addEventListener('click', function () {\n        form.reset();\n        aktualizujRozhrani();\n      });\n\n      select.addEventListener('change', aktualizujRozhrani);\n      aktualizujRozhrani();\n    }\n\n    if (document.getElementById('calc-form')) {\n      initKalkulacka();\n    } else {\n      document.addEventListener('DOMContentLoaded', initKalkulacka);\n    }\n  <\/script>\n</body>\n</html>\n"
      }
    ]
  },
  checklist: [
    "Formulář obsahuje sémantické prvky (`<form>`, `<label for>`, `<select>`, `<optgroup>`) a nezpůsobuje reload stránky (`e.preventDefault()`)",
    "Při načtení stránky i při každé změně `<select>` se okamžitě zobrazují pouze potřebná vstupní pole pro vybraný útvar/těleso",
    "Popisky `<label>` se dynamicky aktualizují podle vybraného útvaru",
    "Panel přiložených vzorců okamžitě zobrazuje vzorce odpovídající zvolené možnosti v `<select>`",
    "Vykreslování textu vzorců a výsledků do DOM používá bezpečně `.textContent` místo nechráněného `innerHTML`",
    "Předchozí výsledek a chyby se při přepnutí útvaru čistě mažou",
    "Aplikace bezchybně počítá po odeslání formuláře jak kliknutím myši, tak stiskem klávesy `Enter`"
  ],
  doplnujici: [
    "Proč musíme u události `submit` formuláře zavolat `event.preventDefault()`, když chceme výsledek zobrazit na téže stránce pomocí JavaScriptu?",
    "Jaký je rozdíl mezi zápisem vzorce přes `textContent` a `innerHTML` z hlediska bezpečnosti (`XSS`) a výkonu?",
    "Proč je výhodnější uložit metadata útvarů (pole, popisky, vzorce) do konfiguračního objektu `TVARY` než psát desítky větví `if / else if`?",
    "Jak funguje seskupení `<optgroup>` uvnitř `<select>` a jak v JavaScriptu přečteme jak hodnotu `value`, tak viditelný text vybrané položky?",
    "Co se stane, pokud `<script>` umístíte do `<head>` bez posluchače `DOMContentLoaded` a okamžitě v něm zavoláte `document.getElementById(...)`?",
    "Jak zajistíte, aby při přepnutí ze čtverce na válec nezůstal na obrazovce zobrazený starý výsledek nebo zbytečná pole?"
  ]
});

/* ============================ 5. JavaScript – validace vstupů, nečíselné a záporné hodnoty, výpočet, komentáře ============================ */
window.PRG_QUESTIONS.push({
  id: 5,
  skupina: "JS – výpočty",
  nazev: "JavaScript – kontrola vstupních údajů, ošetření nečíselných a záporných hodnot, výpočet a komentáře v kódu",
  bloky: [
    {
      nadpis: "Proč nestačí HTML5 atributy a jak správně číst vstupy v JS",
      minuty: 25,
      body: [
        "Nedostatky samotného HTML5: atributy `type=\"number\"` a `min=\"0\"` lze obejít v nástrojích vývojáře, prohlížeče různě pracují s českou desetinnou čárkou a `type=\"number\"` často vrací prázdný řetězec místo chybného textu.",
        "Normalizace řetězce před převodem: načtenou hodnotu z `input.value` nejprve očistíme metodou `.trim()` a případnou českou čárku nahradíme tečkou `.replace(',', '.')`.",
        "Nebezpečná past `Number(\"\") === 0`: prázdný řetězec nebo samé mezery převede `Number(\"   \")` na nulu `0` místo `NaN`, proto musíme prázdnotu zkontrolovat ještě před převodem (`if (raw === '')`).",
        "Rozdíl mezi `Number(str)` a `parseFloat(str)`: funkce `parseFloat(\"12abc\")` potichu odřízne písmena a vrátí `12`, kdežto `Number(\"12abc\")` přísně vrátí `NaN` a odhalí nečíselný vstup.",
        "Použití `type=\"text\"` s `inputmode=\"decimal\"`: umožňuje uživateli zadat desetinnou tečku i čárku a dává našemu JS validátoru plnou kontrolu nad detekcí nečíselného vstupu."
      ],
      priklady: [
        "Záludnost `parseFloat` vs. `Number`: při vstupu `\"5cm\"` vrátí `parseFloat` číslo `5`, kdežto `Number(\"5cm\")` správně vrátí `NaN`, díky čemuž uživatele upozorníme na chybu.",
        "Normalizace českého vstupu: řetězec `\" 12,5 \"` projde řetězcem `.trim().replace(',', '.')` na `\"12.5\"` a `Number(\"12.5\")` dá přesné číslo `12.5`."
      ]
    },
    {
      nadpis: "Ošetření nečíselných hodnot (isNaN, Number.isNaN, Number.isFinite)",
      minuty: 40,
      body: [
        "Speciální hodnota `NaN`: `Not-a-Number` reprezentuje neplatný číselný výsledek a jako jediná hodnota v JS se nerovná ani sama sobě (`NaN === NaN` je `false`).",
        "Rozdíl `isNaN(x)` vs. `Number.isNaN(x)`: globální `isNaN(\"abc\")` nejprve provede převod na číslo a vrátí `true`, zatímco striktní `Number.isNaN(\"abc\")` vrátí `false` – správně proto nejprve převedeme `const num = Number(raw)` a pak testujeme `Number.isNaN(num)`.",
        "Výhoda `Number.isFinite(num)`: na rozdíl od `Number.isNaN` odmítne nejen `NaN`, ale i přetečení na `Infinity` a `-Infinity` při extrémních vstupech.",
        "Vizuální označení chybného pole: neplatnému `<input>` přidáme CSS třídu `.is-error` (červený rámeček a podbarvení), nastavíme `aria-invalid=\"true\"` a focus přesuneme na první chybné pole.",
        "Srozumitelné hlášky podle příčiny: odlišíme zprávu pro prázdné pole (`Pole nesmí být prázdné`), textový vstup (`Zadejte platné číslo`) a nekladnou hodnotu (`Rozměr musí být větší než nula`).",
        "Prevence úniku `NaN` do výstupu: validační funkce musí výpočet okamžitě zastavit dříve, než dojde k dosazení do matematických vzorců."
      ],
      priklady: [
        "Kompletní test nečíselného vstupu: `if (raw === '' || Number.isNaN(num) || !Number.isFinite(num))` spolehlivě zachytí prázdné pole, `\"abc\"`, `\"12px\"` i `\"Infinity\"`.",
        "Chyba prázdného vstupu u `isNaN(\"\")`: výraz `isNaN(\"\")` vrátí `false` (protože `Number(\"\")` je `0`!), proto je nutná explicitní kontrola `raw === ''`."
      ]
    },
    {
      nadpis: "Kontrola záporných hodnot, nuly a geometrických omezení",
      minuty: 40,
      body: [
        "Ošetření záporných čísel a nuly: po ověření číselného typu testujeme `if (num <= 0)` – geometrická délka ani poloměr nesmí být záporné ani nulové.",
        "Geometrické podmínky nad rámec kladnosti: u trojúhelníku kontrolujeme i po ověření kladnosti stran trojúhelníkovou nerovnost `a + b > c && a + c > b && b + c > a`.",
        "Strukturovaný výsledek validátoru: funkce `nactiKladneCislo(inputEl, nazev)` vrací jednotný objekt `{ ok: true, hodnota: num }` nebo `{ ok: false, chyba: '...' }`.",
        "Vymazání starého výsledku při chybě: jakmile jakákoli kontrola selže, skryjeme či vyčistíme box předchozího platného výsledku, aby uživatele nemátl.",
        "Sběr všech chyb najednou vs. první chyba: při více polích můžeme validovat všechna pole v cyklu, zvýraznit červeně každé chybné a vypsat přehledný seznam problémů.",
        "Ochrana před extrémními čísly: kontrola přetečení po výpočtu (`!Number.isFinite(vysledek)`) upozorní uživatele při zadání astronomických hodnot typu `1e200`."
      ],
      priklady: [
        "Vstup `-5` pro poloměr kruhu: validátor vrátí `{ ok: false, chyba: 'Poloměr r musí být kladné číslo větší než 0.' }` a zamezí výpočtu záporného obvodu `-31.42`.",
        "Neplatný trojúhelník `2, 3, 10`: všechny tři strany projdou kontrolou `> 0`, následně je zastaví podmínka trojúhelníkové nerovnosti ještě před voláním `Math.sqrt()`."
      ]
    },
    {
      nadpis: "Výpočty v JavaScriptu a práce s objektem Math",
      minuty: 45,
      body: [
        "Vestavěný objekt `Math`: poskytuje přesné konstanty (`Math.PI`) i funkce (`Math.sqrt()` pro odmocninu, `Math.pow(x, n)` nebo operátor `x ** n`, `Math.abs()`).",
        "Reprezentace čísel v JavaScriptu: všechna čísla jsou `64bitová` reálná čísla dle normy `IEEE 754`, proto odpadá past celočíselného dělení (`1 / 3 === 0.3333333333333333`).",
        "Pozor na nepřesnosti desítkové soustavy: výrazy jako `0.1 + 0.2` dávají `0.30000000000000004`, proto výsledky vždy zaokrouhlujeme před zobrazením uživateli.",
        "Zaokrouhlování metodou `.toFixed(2)`: vrací formátovaný řetězec se dvěma desetinnými místy (vhodný pro výpis), nikoli číslo pro další výpočty.",
        "Numerické zaokrouhlení v `Math.round`: potřebujeme-li zaokrouhlené číslo pro další počítání, použijeme `Math.round((x + Number.EPSILON) * 100) / 100`.",
        "Lokalizovaný výstup pro českého uživatele: při formátování výsledku lze nahradit tečku čárkou (`.toFixed(2).replace('.', ',')`) nebo využít `toLocaleString('cs-CZ')`."
      ],
      priklady: [
        "Výpočet kužele v JS: `const s = Math.sqrt(r * r + v * v); const S = Math.PI * r * (r + s); const V = (1 / 3) * Math.PI * r * r * v;`.",
        "Rozdíl `toFixed` v JS oproti C: na rozdíl od C v JS výraz `1 / 3` automaticky vrací desetinné číslo, ovšem `(2.5).toFixed(2)` vrací text `'2.50'`."
      ]
    },
    {
      nadpis: "Komentáře, JSDoc a čistá struktura JavaScript kódu",
      minuty: 35,
      body: [
        "Direktiva `'use strict';`: na začátku skriptu či modulu zapíná přísný režim, který brání tichým chybám (např. náhodnému vytvoření globální proměnné bez `let`/`const`).",
        "Řádkové (`//`) a blokové (`/* ... */`) komentáře: blokové použijeme pro popis sekcí a hlavičky souboru, řádkové pro zdůvodnění netriviálních kroků validace a vzorců.",
        "Dokumentační komentáře `JSDoc`: před každou důležitou funkcí zapíšeme `/** ... @param {string} raw ... @returns {{ok: boolean}} */`, což pomáhá čtenáři i editoru (`IDE`).",
        "Moderní deklarace `const` a `let`: místo zastaralého `var` s funkčním rozsahem používáme `const` (výchozí pro neměnné reference) a `let` (pro měnící se proměnné).",
        "Samopopisné názvy funkcí a proměnných: názvy `nactiKladneCislo`, `overTrojuhelnik` či `jeKladne` šetří zbytečné komentáře a usnadňují obhajobu."
      ],
      priklady: [
        "Komentář `JSDoc` nad validátorem: jasně definuje vstupní parametr `raw` (surový text z inputu), návratový typ a chování při nečíselném vstupu.",
        "Komentář vysvětlující „proč“: `// Používáme Number() místo parseFloat(), aby \"12abc\" neskončilo jako 12` vysvětluje záměr na první přečtení."
      ]
    },
    {
      nadpis: "Ladění v DevTools a testování hraničních stavů",
      minuty: 35,
      body: [
        "Konzole prohlížeče (`F12 → Console`): během vývoje kontrolujeme výpisy chyb, případně využíváme `console.warn()` a `console.error()` pro zachycené neplatné vstupy.",
        "Krokování v panelu `Sources`: nastavením bodu přerušení (`breakpoint`) na řádek s `Number(raw)` okamžitě zkontrolujeme přesnou hodnotu `raw` i `num`.",
        "Matice testovacích vstupů pro validaci: ověříme `\"\"`, `\"   \"`, `\"abc\"`, `\"5abc\"`, `\"-5\"`, `\"0\"`, `\"3,5\"` i extrémní `\"1e309\"`.",
        "Kontrola resetování chybových stavů: po opravě červeného pole a zadání platného čísla musí červený rámeček zmizet a vypsat se čistý výsledek.",
        "Ověření nulového výskytu `NaN` v UI: v žádném testovacím scénáři nesmí uživatel na stránce uvidět řetězec `NaN` nebo `undefined`."
      ],
      priklady: [
        "Testování vstupu `\"12px\"`: ověříme, že program nezobrazí `48.00` ani `NaN`, ale jasně označí pole a vypíše chybovou hlášku.",
        "Testování vstupu `\"0\"` a `\"-5\"`: obě hodnoty musí spustit chybu kladnosti rozměru (`> 0`) a skrýt předchozí výsledek."
      ]
    },
    {
      nadpis: "Finální kontrola kvality kódu a příprava k obhajobě",
      minuty: 20,
      body: [
        "Kontrola pokrytí validací: každý číselný vstup prochází jedinou centrální validační funkcí a žádný výpočet se neprovádí naslepo.",
        "Revize komentářů v celém souboru: hlavička, sekce, JSDoc i komentáře u ošetření vstupů jsou psány jednotně česky a bez překlepů.",
        "Vysvětlení pastí typového převodu v JS: umíme komisi předvést rozdíl mezi `isNaN(\"\")`, `Number(\"\")`, `parseFloat(\"12a\")` a `Number.isNaN()`.",
        "Příprava na rozšíření validace: např. přidání horní hranice vstupu nebo možnosti zvolit počet desetinných míst výstupu.",
        "Závěrečný běh celé testovací sady: všechny útvary a tělesa i všechny neplatné vstupy projdou bez chyb v konzoli."
      ],
      priklady: [
        "Obhajoba před komisí: vysvětlíme, proč jsme před `Number()` vložili `.trim().replace(',', '.')` a proč testujeme `raw === ''` zvlášť.",
        "Rychlá úprava přesnosti: přidáním výběru počtu desetinných míst `pocetDesMíst` změníme jediný parametr `.toFixed(pocetDesMist)`."
      ]
    }
  ],
  ukazky: [
    {
      blok: 0,
      titulek: "Normalizace českého vstupu a přísný převod pomocí Number()",
      jazyk: "js",
      kod: "function prevedVstup(rawText) {\n  const ocisteno = String(rawText).trim().replace(',', '.');\n  if (ocisteno === '') {\n    return NaN; // prazdny retezec nesmi projit jako 0!\n  }\n  return Number(ocisteno);\n}"
    },
    {
      blok: 1,
      titulek: "Kompletní validační funkce pro nečíselné i záporné vstupy",
      jazyk: "js",
      kod: "/**\n * Overi, zda vstupni text predstavuje kladne konecne cislo.\n * @param {string} rawText Hodnota z textoveho pole\n * @param {string} nazevPole Popis pole pro chybovou zpravu\n * @returns {{ok: boolean, hodnota?: number, chyba?: string}}\n */\nfunction nactiKladneCislo(rawText, nazevPole) {\n  const ocisteno = String(rawText).trim().replace(',', '.');\n  if (ocisteno === '') {\n    return { ok: false, chyba: 'Chyba: pole ' + nazevPole + ' nesmí být prázdné.' };\n  }\n  const num = Number(ocisteno);\n  if (Number.isNaN(num) || !Number.isFinite(num)) {\n    return { ok: false, chyba: 'Chyba: pole ' + nazevPole + ' musí obsahovat platné číslo.' };\n  }\n  if (num <= 0) {\n    return { ok: false, chyba: 'Chyba: ' + nazevPole + ' musí být kladné číslo (> 0).' };\n  }\n  return { ok: true, hodnota: num };\n}"
    },
    {
      blok: 2,
      titulek: "Geometrická kontrola trojúhelníkové nerovnosti v JS",
      jazyk: "js",
      kod: "function vypocitejTrojuhelnik(a, b, c) {\n  if (a + b <= c || a + c <= b || b + c <= a) {\n    return { ok: false, chyba: 'Chyba: strany netvoří trojúhelník!' };\n  }\n  const obvod = a + b + c;\n  const s = obvod / 2;\n  const obsah = Math.sqrt(s * (s - a) * (s - b) * (s - c));\n  return { ok: true, obvod: obvod, obsah: obsah };\n}"
    },
    {
      blok: 3,
      titulek: "Výpočty těles s Math.PI, Math.sqrt a toFixed(2)",
      jazyk: "js",
      kod: "function vypocitejKuzel(r, v) {\n  const s = Math.sqrt(r * r + v * v);\n  const povrch = Math.PI * r * (r + s);\n  const objem = (1 / 3) * Math.PI * r * r * v;\n  return {\n    strana: s.toFixed(2),\n    povrch: povrch.toFixed(2),\n    objem: objem.toFixed(2)\n  };\n}"
    },
    {
      blok: 5,
      titulek: "Jednoduchý automatický test validátoru v konzoli",
      jazyk: "js",
      kod: "['', '  ', 'abc', '12abc', '-5', '0', '3,5', '4'].forEach(function (vstup) {\n  console.log(JSON.stringify(vstup), '=>', nactiKladneCislo(vstup, 'Strana a'));\n});"
    }
  ],
  ide: {
    engine: "js",
    zadani: "Vytvořte webovou kalkulačku v HTML a JavaScriptu s důkladně okomentovaným kódem (včetně JSDoc), dynamickým výběrem útvaru (<select>) a zobrazením vzorců, která přísně kontroluje prázdné vstupy, nečíselný text ('abc', '12abc'), českou desetinnou čárku, záporné hodnoty a nulu (<= 0) i trojúhelníkovou nerovnost.",
    vzorce: [
      "Normalizace: raw.trim().replace(',', '.')",
      "Nečíselný vstup: raw === '' || Number.isNaN(num) || !Number.isFinite(num)",
      "Nekladné hodnoty: num <= 0 (odmítnutí záporných čísel a nuly)",
      "Výpočet: Math.PI, Math.sqrt(), .toFixed(2)"
    ],
    soubory: [
      {
        nazev: "index.html",
        jazyk: "html",
        prazdny: "<!-- Napište HTML + JS aplikaci s přísnou kontrolou vstupních údajů a komentáři -->\n",
        kostra: "<!doctype html>\n<html lang=\"cs\">\n<head>\n  <meta charset=\"utf-8\">\n  <title>Validace vstupů v JS</title>\n  <style>\n    body { font-family: system-ui, sans-serif; max-width: 560px; margin: 20px auto; }\n    .hidden { display: none; }\n    .is-error { border-color: #dc2626; background: #fef2f2; }\n  </style>\n</head>\n<body>\n  <h2>Kalkulačka s validací vstupů</h2>\n  <form id=\"calc-form\">\n    <select id=\"tvar\">\n      <option value=\"ctverec\">Čtverec</option>\n      <option value=\"kruh\">Kruh</option>\n      <option value=\"trojuhelnik\">Trojúhelník</option>\n    </select>\n    <div id=\"vzorce-box\"></div>\n    <input id=\"inp-a\" type=\"text\" placeholder=\"Strana a\">\n    <button type=\"submit\">Spočítat</button>\n  </form>\n  <div id=\"chyba\"></div>\n  <div id=\"vysledek\"></div>\n  <script>\n    // TODO: doplňte funkci nactiKladneCislo() s kontrolou isNaN a <= 0\n  <\/script>\n</body>\n</html>\n",
        vzor: "<!doctype html>\n<html lang=\"cs\">\n<head>\n  <meta charset=\"utf-8\">\n  <title>Validace vstupních údajů a výpočty v JavaScriptu</title>\n  <style>\n    body { font-family: system-ui, sans-serif; max-width: 580px; margin: 20px auto; padding: 0 14px; color: #1e293b; }\n    .panel { border: 1px solid #cbd5e1; border-radius: 10px; padding: 18px; background: #ffffff; }\n    .pole { margin-bottom: 12px; }\n    label { display: block; font-weight: 600; margin-bottom: 4px; }\n    select, input { width: 100%; padding: 8px 10px; box-sizing: border-box; border: 1px solid #94a3b8; border-radius: 6px; font-size: 15px; }\n    input.is-error { border-color: #dc2626; background: #fef2f2; outline: none; }\n    .hidden { display: none; }\n    .vzorce { background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 10px 14px; margin: 12px 0; font-family: monospace; font-size: 14px; }\n    button { padding: 9px 16px; border: none; border-radius: 6px; cursor: pointer; font-weight: 600; background: #2563eb; color: #ffffff; }\n    .chyba { color: #b91c1c; background: #fef2f2; border: 1px solid #fecaca; padding: 9px 12px; border-radius: 6px; margin-top: 12px; }\n    .vysledek { color: #0f172a; background: #f0fdf4; border: 1px solid #bbf7d0; padding: 10px 12px; border-radius: 6px; margin-top: 12px; }\n  </style>\n</head>\n<body>\n  <div class=\"panel\">\n    <h2>Validace vstupů a geometrický výpočet</h2>\n    <form id=\"calc-form\" novalidate>\n      <div class=\"pole\">\n        <label for=\"tvar\">Vyberte útvar nebo těleso:</label>\n        <select id=\"tvar\">\n          <option value=\"ctverec\">Čtverec</option>\n          <option value=\"obdelnik\">Obdélník</option>\n          <option value=\"kruh\">Kruh</option>\n          <option value=\"trojuhelnik\">Trojúhelník</option>\n          <option value=\"koule\">Koule</option>\n        </select>\n      </div>\n\n      <!-- Dynamicky zobrazovane priložene vzorce -->\n      <div id=\"vzorce-box\" class=\"vzorce\" aria-live=\"polite\"></div>\n\n      <div id=\"wrap-a\" class=\"pole\"><label for=\"inp-a\">Strana a:</label><input id=\"inp-a\" type=\"text\" inputmode=\"decimal\" placeholder=\"např. 4 nebo 3,5\"></div>\n      <div id=\"wrap-b\" class=\"pole hidden\"><label for=\"inp-b\">Strana b:</label><input id=\"inp-b\" type=\"text\" inputmode=\"decimal\" placeholder=\"např. 6\"></div>\n      <div id=\"wrap-c\" class=\"pole hidden\"><label for=\"inp-c\">Strana c:</label><input id=\"inp-c\" type=\"text\" inputmode=\"decimal\" placeholder=\"např. 5\"></div>\n      <div id=\"wrap-r\" class=\"pole hidden\"><label for=\"inp-r\">Poloměr r:</label><input id=\"inp-r\" type=\"text\" inputmode=\"decimal\" placeholder=\"např. 3\"></div>\n\n      <button id=\"btn-spocitat\" type=\"submit\">Ověřit a vypočítat</button>\n    </form>\n    <div id=\"chyba-box\" class=\"chyba hidden\" role=\"alert\"></div>\n    <div id=\"vysledek-box\" class=\"vysledek hidden\" aria-live=\"polite\"></div>\n  </div>\n\n  <script>\n    /* ================================================================\n     * Maturitni uloha 5: Prisna validace vstupu a vypocet v JS\n     * Osetruje prazdne vstupy, neciselny text (isNaN), <= 0 a trojuhelnik\n     * ================================================================ */\n    'use strict';\n\n    const UTVARY = {\n      ctverec: {\n        nazev: 'Čtverec',\n        pole: ['a'],\n        popisky: { a: 'Strana a' },\n        vzorce: 'Vzorce: O = 4 · a | S = a²',\n        vypocet: function (p) {\n          return 'Obvod O = ' + (4 * p.a).toFixed(2) + ', Obsah S = ' + (p.a * p.a).toFixed(2);\n        }\n      },\n      obdelnik: {\n        nazev: 'Obdélník',\n        pole: ['a', 'b'],\n        popisky: { a: 'Strana a', b: 'Strana b' },\n        vzorce: 'Vzorce: O = 2 · (a + b) | S = a · b',\n        vypocet: function (p) {\n          return 'Obvod O = ' + (2 * (p.a + p.b)).toFixed(2) + ', Obsah S = ' + (p.a * p.b).toFixed(2);\n        }\n      },\n      kruh: {\n        nazev: 'Kruh',\n        pole: ['r'],\n        popisky: { r: 'Poloměr r' },\n        vzorce: 'Vzorce: O = 2 · π · r | S = π · r²',\n        vypocet: function (p) {\n          return 'Obvod O = ' + (2 * Math.PI * p.r).toFixed(2) + ', Obsah S = ' + (Math.PI * p.r * p.r).toFixed(2);\n        }\n      },\n      trojuhelnik: {\n        nazev: 'Trojúhelník',\n        pole: ['a', 'b', 'c'],\n        popisky: { a: 'Strana a', b: 'Strana b', c: 'Strana c' },\n        vzorce: 'Vzorce: a+b>c, a+c>b, b+c>a | O = a+b+c | S = √(s·(s-a)·(s-b)·(s-c))',\n        vypocet: function (p) {\n          // Kontrola trojuhelnikove nerovnosti pred odmocninou\n          if (p.a + p.b <= p.c || p.a + p.c <= p.b || p.b + p.c <= p.a) {\n            return { chyba: 'Chyba: zadané strany netvoří trojúhelník (neplatí trojúhelníková nerovnost).' };\n          }\n          const o = p.a + p.b + p.c;\n          const s = o / 2;\n          const obsah = Math.sqrt(s * (s - p.a) * (s - p.b) * (s - p.c));\n          return 'Obvod O = ' + o.toFixed(2) + ', Obsah S = ' + obsah.toFixed(2);\n        }\n      },\n      koule: {\n        nazev: 'Koule',\n        pole: ['r'],\n        popisky: { r: 'Poloměr koule r' },\n        vzorce: 'Vzorce: S = 4 · π · r² | V = 4/3 · π · r³',\n        vypocet: function (p) {\n          return 'Povrch S = ' + (4 * Math.PI * p.r * p.r).toFixed(2) + ', Objem V = ' + ((4 / 3) * Math.PI * p.r * p.r * p.r).toFixed(2);\n        }\n      }\n    };\n\n    /**\n     * Nacte a overi textovy vstup jako kladne konecne cislo.\n     * @param {HTMLInputElement} inputEl Vstupni element formulare\n     * @param {string} nazev Srozumitelny nazev pole\n     * @returns {{ok: boolean, hodnota?: number, chyba?: string}}\n     */\n    function nactiKladneCislo(inputEl, nazev) {\n      // Povolime i ceskou desetinnou carku a orezeme okolni mezery\n      const raw = inputEl.value.trim().replace(',', '.');\n      if (raw === '') {\n        return { ok: false, chyba: 'Chyba: pole \"' + nazev + '\" nesmí zůstat prázdné.' };\n      }\n      // Pouzijeme Number() misto parseFloat(), aby \"12abc\" nevratilo 12\n      const num = Number(raw);\n      if (isNaN(num) || !Number.isFinite(num)) {\n        return { ok: false, chyba: 'Chyba: hodnota \"' + raw + '\" v poli \"' + nazev + '\" není platné číslo.' };\n      }\n      if (num <= 0) {\n        return { ok: false, chyba: 'Chyba: \"' + nazev + '\" musí být kladné číslo větší než 0.' };\n      }\n      return { ok: true, hodnota: num };\n    }\n\n    function initValidacniKalkulacka() {\n      const form = document.getElementById('calc-form');\n      const select = document.getElementById('tvar');\n      const vzorceBox = document.getElementById('vzorce-box');\n      const chybaBox = document.getElementById('chyba-box');\n      const vysledekBox = document.getElementById('vysledek-box');\n      const klice = ['a', 'b', 'c', 'r'];\n\n      function vymazChyby() {\n        chybaBox.classList.add('hidden');\n        chybaBox.textContent = '';\n        klice.forEach(function (k) {\n          const el = document.getElementById('inp-' + k);\n          el.classList.remove('is-error');\n          el.removeAttribute('aria-invalid');\n        });\n      }\n\n      function aktualizujFormular() {\n        const cfg = UTVARY[select.value];\n        if (!cfg) { return; }\n        vzorceBox.textContent = cfg.vzorce;\n        klice.forEach(function (k) {\n          const wrap = document.getElementById('wrap-' + k);\n          const aktivni = cfg.pole.indexOf(k) !== -1;\n          wrap.classList.toggle('hidden', !aktivni);\n        });\n        vymazChyby();\n        vysledekBox.classList.add('hidden');\n      }\n\n      form.addEventListener('submit', function (e) {\n        e.preventDefault();\n        vymazChyby();\n        const cfg = UTVARY[select.value];\n        const hodnoty = {};\n        const zpravy = [];\n\n        // Projdeme vsechna aktivni pole a shromazdime pripadne chyby\n        cfg.pole.forEach(function (k) {\n          const inp = document.getElementById('inp-' + k);\n          const res = nactiKladneCislo(inp, cfg.popisky[k]);\n          if (!res.ok) {\n            inp.classList.add('is-error');\n            inp.setAttribute('aria-invalid', 'true');\n            zpravy.push(res.chyba);\n          } else {\n            hodnoty[k] = res.hodnota;\n          }\n        });\n\n        if (zpravy.length > 0) {\n          chybaBox.textContent = zpravy.join(' ');\n          chybaBox.classList.remove('hidden');\n          vysledekBox.classList.add('hidden');\n          return;\n        }\n\n        const out = cfg.vypocet(hodnoty);\n        if (typeof out === 'object' && out.chyba) {\n          chybaBox.textContent = out.chyba;\n          chybaBox.classList.remove('hidden');\n          vysledekBox.classList.add('hidden');\n          return;\n        }\n\n        vysledekBox.textContent = cfg.nazev + ': ' + out;\n        vysledekBox.classList.remove('hidden');\n      });\n\n      // Odstraneni cerveneho zvyrazneni pri oprave pole\n      klice.forEach(function (k) {\n        document.getElementById('inp-' + k).addEventListener('input', function () {\n          this.classList.remove('is-error');\n          this.removeAttribute('aria-invalid');\n        });\n      });\n\n      select.addEventListener('change', aktualizujFormular);\n      aktualizujFormular();\n    }\n\n    if (document.getElementById('calc-form')) {\n      initValidacniKalkulacka();\n    } else {\n      document.addEventListener('DOMContentLoaded', initValidacniKalkulacka);\n    }\n  <\/script>\n</body>\n</html>\n"
      }
    ]
  },
  checklist: [
    "Prázdný vstup ani mezery (`\"   \"`) neprojdou jako číslo `0`, ale vyvolají jasnou chybu",
    "Česká desetinná čárka (např. `3,5`) je převedena na tečku před voláním `Number()`",
    "Kód odmítá částečně číselné řetězce typu `12abc` (používá `Number()`, nikoli samotné `parseFloat()`)",
    "Kontrola `isNaN` / `Number.isFinite` bezpečně odchytí všechny nečíselné vstupy i přetečení",
    "Záporné hodnoty i nula (`<= 0`) jsou odmítnuty a u trojúhelníku je ověřena trojúhelníková nerovnost",
    "Při jakékoli chybě vstupu se skryje předchozí platný výsledek a chybné pole se vizuálně označí",
    "Kód používá `'use strict';`, `const`/`let`, JSDoc dokumentaci a smysluplné české komentáře"
  ],
  doplnujici: [
    "Proč samotný atribut `<input type=\"number\" min=\"0\">` v HTML5 nestačí jako jediná validace vstupních dat?",
    "Vysvětlete rozdíl mezi převodem `Number(\"12abc\")` a `parseFloat(\"12abc\")` a proč v přísné validaci volíme `Number()`.",
    "Proč musíme zkontrolovat prázdný řetězec před voláním `Number(raw)` nebo `isNaN(raw)`?",
    "Jaký je rozdíl mezi globální funkcí `isNaN(x)` a metodou `Number.isNaN(x)`?",
    "Proč v JavaScriptu vychází `0.1 + 0.2` jinak než `0.3` a jak správně formátujete výsledek pomocí `.toFixed(2)`?",
    "K čemu slouží komentáře `JSDoc` a direktiva `'use strict';`?"
  ]
});

/* ============================ 6. Modelové zadání 1 – kompletní řešení C + JavaScript ============================ */
window.PRG_QUESTIONS.push({
  id: 6,
  skupina: "JS – výpočty",
  nazev: "Modelové zadání 1 (kompletní řešení C + JavaScript): Aplikace pro výpočty obvodu, obsahu, povrchu a objemu",
  bloky: [
    {
      nadpis: "Rozbor maturitního Modelového zadání 1 a časový plán",
      minuty: 20,
      body: [
        "Cíl Modelového zadání 1: vytvořit kompletní funkční aplikaci pro geometrické výpočty jak v konzolovém jazyce C (`main.c`), tak jako interaktivní webovou aplikaci (`index.html` + `script.js`).",
        "Plný rozsah geometrických objektů: `4` rovinné útvary (čtverec, obdélník, kruh, trojúhelník – obvod `O` a obsah `S`) a `6` prostorových těles (krychle, kvádr, válec, kužel, koule, pravidelný čtyřboký jehlan – povrch `S` a objem `V`).",
        "Povinné prvky v jazyce C: hlavičkové komentáře a komentáře v kódu, výběrové menu `switch-case`, kontrola vstupu přes `scanf != 1` s vyčištěním bufferu, kontrola kladnosti `> 0`, trojúhelníková nerovnost a opakování cyklem `do-while`.",
        "Povinné prvky v JavaScriptu: sémantický HTML5 formulář s `<select>` (`<optgroup>`), dynamické přepínání polí, dynamické zobrazení přiložených vzorců, kontrola `isNaN` a `<= 0` i čisté komentáře.",
        "Organizace projektových souborů: jasné oddělení `main.c` pro překladač C a dvojice `index.html` + `script.js` pro prohlížeč.",
        "Časové rozvržení 4 hodin: cca `90 min` konzolová C část, `100 min` HTML/CSS/JS část, `50 min` křížové testování a příprava na obhajobu."
      ],
      priklady: [
        "Jednotná testovací matice: stejné vstupy (např. trojúhelník `3, 4, 5` a kužel `r=3, v=4`) musí dát totožné výsledky na `2` desetinná místa v C i v JavaScriptu.",
        "Kontrola zadání před začátkem psaní: odškrtneme si všech `10` geometrických položek, abychom ani jednu omylem nevynechali."
      ]
    },
    {
      nadpis: "Konzolová část v C – menu 1–10, komentáře a validace",
      minuty: 35,
      body: [
        "Přehledné dvousekční menu: položky `1–4` vypíšeme pod nadpisem `Rovinné útvary (O, S)` a položky `5–10` pod nadpisem `Prostorová tělesa (S, V)`.",
        "Sdílená funkce `nactiKladnyRozmer()`: centralizuje kontrolu `scanf(\"%lf\", &x) != 1`, vyčištění zbytkových znaků přes `getchar()`, kontrolu `x <= 0` i limit pokusů pro bezpečný konec.",
        "Ověření volby menu `1–10`: celočíselná proměnná `volba` prochází samostatnou validační smyčkou před vstupem do `switch (volba)`.",
        "Struktura vnějšího cyklu `do-while`: obalí zobrazení menu, načtení rozměrů, výpočet a dotaz `\"Opakovat? (a/n): \"` s `scanf(\" %c\", &pokracovat)`.",
        "Čitelné komentáře v `main.c`: oddělíme hlavičku souboru, pomocnou funkci, menu, větve `2D` a `3D` i podmínku opakování."
      ],
      priklady: [
        "Bezpečné volání validátoru pro kvádr: třikrát zavoláme `nactiKladnyRozmer()` pro `a`, `b`, `c` a při návratu `<= 0.0` větev ihned čistě ukončíme.",
        "Ochrana při `volba = -5` nebo `volba = 15`: smyčka menu hodnotu odmítne s jasnou hláškou a vyžádá volbu z intervalu `1–10`."
      ]
    },
    {
      nadpis: "Konzolová část v C – kompletní výpočty všech 10 objektů",
      minuty: 45,
      body: [
        "Větve `case 1` až `case 4` (2D): čtverec (`O = 4*a, S = a*a`), obdélník (`O = 2*(a+b), S = a*b`), kruh (`O = 2*M_PI*r, S = M_PI*r*r`) a trojúhelník s kontrolou nerovnosti a Heronovým vzorcem.",
        "Větve `case 5` až `case 7` (3D hranoly a válec): krychle (`S = 6*a*a, V = a*a*a`), kvádr (`S = 2*(a*b+b*c+a*c), V = a*b*c`) a válec (`S = 2*M_PI*r*(r+v), V = M_PI*r*r*v`).",
        "Větve `case 8–10` (kužel, koule a jehlan): kužel (`s = sqrt(r*r+v*v)`), koule (`(4.0 / 3.0) * M_PI * r*r*r`) a čtyřboký jehlan (`vs = sqrt((a/2.0)*(a/2.0)+v*v)`).",
        "Důsledná ochrana reálných zlomků: v každém objemu jehlanu, kužele i koule používáme `1.0 / 3.0` a `4.0 / 3.0`, nikoli `1 / 3` ani `4 / 3`.",
        "Smyčka pro opravu trojúhelníkové nerovnosti: pokud v `case 4` zadané strany netvoří trojúhelník, uživatel může zadat nové strany bez restartu celého menu.",
        "Jednotný formát výstupu: všechny výsledky tiskneme s přesností `%.2f`, přičemž u kužele a jehlanu vypíšeme i pomocnou hodnotu `s` resp. `vs`."
      ],
      priklady: [
        "Kontrola kužele `r = 3, v = 4`: C program vypíše `s = 5.00`, `Povrch S = 75.40` a `Objem V = 37.70`.",
        "Kontrola jehlanu `a = 6, v = 4`: C program vypíše `vs = 5.00`, `Povrch S = 96.00` a `Objem V = 48.00`."
      ]
    },
    {
      nadpis: "Webová část – HTML5 formulář a dynamický výběr útvaru/tělesa",
      minuty: 30,
      body: [
        "Struktura souboru `index.html`: čistý HTML5 dokument obsahující formulář `#calc-form`, seskupený `<select id=\"objekt\">` se skupinami 2D a 3D, box vzorců `#vzorce-box`, pět vstupních kontejnerů (`a, b, c, r, v`), oblast chyby a oblast výsledku.",
        "Skupiny `<optgroup>` v `<select>`: jasně oddělují čtyři rovinné útvary od šesti prostorových těles pro rychlou orientaci uživatele.",
        "Vlastní styly CSS v hlavičce: čistý kontrastní vzhled bez externích frameworků, třída `.hidden` pro skrývání nepotřebných polí a `.is-error` pro zvýraznění chybných vstupů.",
        "Externí napojení skriptu: logiku oddělíme do samostatného souboru `script.js` připojeného přes `<script src=\"script.js\"><\\/script>` na konci `<body>`.",
        "Vstupní pole typu `text` s `inputmode=\"decimal\"`: zajistí bezproblémové zadávání české desetinné čárky i plné zachycení textových chyb v JS."
      ],
      priklady: [
        "Dva `<optgroup>` v `index.html`: první s popiskem `Rovinné útvary (obvod a obsah)` a druhý `Prostorová tělesa (povrch a objem)`.",
        "Čisté oddělení zodpovědností: v `index.html` není žádná inline událost `onchange` ani `onclick`, veškerá logika sídlí v `script.js`."
      ]
    },
    {
      nadpis: "Webová část – JS konfigurace vzorců a dynamické UI",
      minuty: 35,
      body: [
        "Kompletní slovník `OBJEKTY` v `script.js`: definuje všech `10` položek včetně názvu, seznamu polí, popisků `<label>`, pole vzorců a výpočetní funkce.",
        "Dynamická aktualizace vzorců: funkce `aktualizujRozhrani()` po každé změně `<select>` přepíše seznam `#vzorce-seznam` přes `createElement('li')` a `.textContent`.",
        "Inteligentní skrývání polí: viditelné zůstávají vždy jen ty rozměry, které zvolený útvar či těleso skutečně vyžaduje (např. `r, v` u válce, `a, b, c` u kvádru či trojúhelníku).",
        "Kontextové popisky polí: při přepnutí ze čtverce (`Strana čtverce a`) na jehlan se popisek pole `a` automaticky změní na `Strana podstavy a`.",
        "Čisté mazání stavů: přepnutí `<select>` smaže starý výsledek i předchozí červená chybová hlášení."
      ],
      priklady: [
        "Jednotné přidání nového tělesa: stačí vložit `<option>` do `index.html` a jeden objekt do `OBJEKTY` v `script.js` bez jakýchkoli změn v DOM kódu.",
        "Přepnutí na `Kvádr`: formulář okamžitě zobrazí pole `a`, `b`, `c` a vzorce `S = 2·(a·b + b·c + a·c)` a `V = a·b·c`."
      ]
    },
    {
      nadpis: "Webová část – validace vstupů, výpočty a komentáře v script.js",
      minuty: 35,
      body: [
        "Validátor `nactiKladne()`: normalizuje bílé znaky a desetinnou čárku (`.trim().replace(',', '.')`), odmítá prázdný text, `isNaN` / `!Number.isFinite` i hodnoty `<= 0`.",
        "Konzistentní výpočty všech `10` objektů: používají `Math.PI`, `Math.sqrt()` a zaokrouhlení `.toFixed(2)` shodně s C aplikací.",
        "Kontrola trojúhelníkové nerovnosti v JS: před voláním `Math.sqrt()` v Heronově vzorci ověří `a + b > c && a + c > b && b + c > a`.",
        "Zpracování formuláře a reset: posluchač `submit` s `e.preventDefault()` validuje všechna aktivní pole, při chybě skryje starý výsledek a zvýrazní chybný vstup.",
        "Úplné komentáře v `script.js`: `'use strict';`, hlavičkový komentář, `JSDoc` u funkcí a řádkové komentáře u důležitých podmínek."
      ],
      priklady: [
        "Shodný výpočet koule `r = 3`: jak `main.c`, tak `script.js` vypíšou `S = 113.10` a `V = 113.10`.",
        "Odmítnutí nečíselného vstupu `\"abc\"` nebo `\"-5\"`: obě aplikace zobrazí jasné chybové hlášení a žádný výsledek nepočítají."
      ]
    },
    {
      nadpis: "Křížová verifikace C vs. JS a testování okrajových případů",
      minuty: 25,
      body: [
        "Křížové ověření všech `10` objektů: porovnáme výsledky `main.c` a `script.js` na totožných vstupech a ověříme shodu na `2` desetinná místa.",
        "Testování negativních a nečíselných vstupů: na obou platformách vyzkoušíme `-5`, `0`, `abc`, prázdný řetězec v JS a neplatný trojúhelník `1, 2, 10`.",
        "Testování cyklu `do-while` v C: ověříme opakovaný výpočet různých útvarů pomocí `'a'` a čistý konec po zadání `'n'`.",
        "Testování UI přepínání v JS: projdeme všechny položky `<select>` v prohlížeči a zkontrolujeme nulové chyby v `DevTools Console`.",
        "Kontrola přítomnosti všech `3` souborů: ověříme uložení a bezchybný stav souborů `main.c`, `index.html` a `script.js`."
      ],
      priklady: [
        "Protokol křížového testu: Čtverec `a=5` (`O=20.00, S=25.00`), Trojúhelník `3,4,5` (`O=12.00, S=6.00`), Kužel `r=3,v=4` (`S=75.40, V=37.70`), Jehlan `a=6,v=4` (`S=96.00, V=48.00`).",
        "Kontrola trojúhelníku `2, 3, 10`: obě aplikace vypíšou varování o trojúhelníkové nerovnosti."
      ]
    },
    {
      nadpis: "Kompletní checklist a maturitní obhajoba obou řešení",
      minuty: 15,
      body: [
        "Porovnání C a JavaScriptu před komisí: C nabízí statickou typovou kontrolu, vysokou rychlost a konzolové I/O (`scanf`/`printf`), zatímco JS poskytuje okamžité grafické formuláře v prohlížeči a dynamické DOM.",
        "Srovnání správy vstupů a chyb: v C kontrolujeme návrat `scanf != 1` a čistíme frontu `stdin` přes `getchar()`, v JS převádíme text přes `Number()` a ověřujeme `isNaN` a `<= 0`.",
        "Živá demonstrace obou aplikací: předvedeme spuštění konzolového programu s opakováním i přepínání `<select>` se vzorci na webové stránce.",
        "Připravenost na změnu zadání: dokážeme v obou jazycích rychle změnit přesnost na `3` desetinná místa nebo přidat další rovinný útvar.",
        "Závěrečná kontrola checklistu: všech `10` položek, komentáře, validace i cykly a formuláře jsou `100 %` funkční."
      ],
      priklady: [
        "Ukázková odpověď o rozdílu dělení: v C musíme psát `1.0 / 3.0`, aby nevyšla `0`, zatímco v JS je každé číslo `double`, takže `1 / 3` vyjde přímo `0.333...`.",
        "Závěrečná rychlá kontrola: spuštění výpočtu s `defaultStdin` v C a odeslání formuláře v prohlížeči těsně před odevzdáním."
      ]
    }
  ],
  ukazky: [
    {
      blok: 1,
      titulek: "Menu 1–10 a funkce nactiKladnyRozmer() v main.c",
      jazyk: "c",
      kod: "#include <stdio.h>\n#define MAX_POKUSU 5\n\ndouble nactiKladnyRozmer(void) {\n    double x = 0.0;\n    int pokusy = 0;\n    while (pokusy < MAX_POKUSU) {\n        int res = scanf(\"%lf\", &x);\n        if (res != 1) {\n            printf(\"Chyba: neciselny vstup, zadejte kladne cislo: \");\n            int ch = getchar();\n            while (ch != '\\n' && ch != -1) { ch = getchar(); }\n            pokusy++;\n            if (res < 0) { return -1.0; }\n        } else if (x <= 0.0) {\n            printf(\"Chyba: hodnota musi byt kladna (> 0): \");\n            pokusy++;\n        } else {\n            return x;\n        }\n    }\n    return -1.0;\n}"
    },
    {
      blok: 2,
      titulek: "Výpočet kužele a jehlanu v main.c s reálným dělením",
      jazyk: "c",
      kod: "// Kuzel (r, v)\ndouble s = sqrt(r * r + v * v);\ndouble S_kuzel = M_PI * r * (r + s);\ndouble V_kuzel = (1.0 / 3.0) * M_PI * r * r * v;\n\n// Pravidelny ctyrboky jehlan (a, v)\ndouble vs = sqrt((a / 2.0) * (a / 2.0) + v * v);\ndouble S_jehlan = a * a + 2.0 * a * vs;\ndouble V_jehlan = (1.0 / 3.0) * a * a * v;"
    },
    {
      blok: 3,
      titulek: "HTML5 výběr všech 10 objektů pomocí optgroup",
      jazyk: "html",
      kod: "<select id=\"objekt\">\n  <optgroup label=\"Rovinné útvary (obvod a obsah)\">\n    <option value=\"ctverec\">Čtverec</option>\n    <option value=\"obdelnik\">Obdélník</option>\n    <option value=\"kruh\">Kruh</option>\n    <option value=\"trojuhelnik\">Trojúhelník</option>\n  </optgroup>\n  <optgroup label=\"Prostorová tělesa (povrch a objem)\">\n    <option value=\"krychle\">Krychle</option>\n    <option value=\"kvadr\">Kvádr</option>\n    <option value=\"valec\">Válec</option>\n    <option value=\"kuzel\">Kužel</option>\n    <option value=\"koule\">Koule</option>\n    <option value=\"jehlan\">Čtyřboký jehlan</option>\n  </optgroup>\n</select>"
    },
    {
      blok: 4,
      titulek: "Dynamická konfigurace objektů v script.js",
      jazyk: "js",
      kod: "const OBJEKTY = {\n  kvadr: {\n    nazev: 'Kvádr',\n    pole: ['a', 'b', 'c'],\n    popisky: { a: 'Hrana a', b: 'Hrana b', c: 'Hrana c' },\n    vzorce: ['Povrch: S = 2 · (a·b + b·c + a·c)', 'Objem: V = a · b · c'],\n    vypocet: function (p) {\n      const S = 2 * (p.a * p.b + p.b * p.c + p.a * p.c);\n      const V = p.a * p.b * p.c;\n      return ['Povrch S = ' + S.toFixed(2), 'Objem V = ' + V.toFixed(2)];\n    }\n  }\n};"
    },
    {
      blok: 5,
      titulek: "Jednotná JS validace s podporou české desetinné čárky",
      jazyk: "js",
      kod: "function nactiKladne(rawText, nazev) {\n  const ocisteno = String(rawText).trim().replace(',', '.');\n  if (ocisteno === '') {\n    return { ok: false, chyba: 'Chyba: pole ' + nazev + ' nesmí být prázdné.' };\n  }\n  const num = Number(ocisteno);\n  if (isNaN(num) || !Number.isFinite(num)) {\n    return { ok: false, chyba: 'Chyba: ' + nazev + ' musí být platné číslo.' };\n  }\n  if (num <= 0) {\n    return { ok: false, chyba: 'Chyba: ' + nazev + ' musí být kladné (> 0).' };\n  }\n  return { ok: true, hodnota: num };\n}"
    }
  ],
  ide: {
    engine: "c_js",
    zadani: "Vytvořte kompletní řešení Modelového zadání 1 ve dvou technologiích: 1) Konzolový program v jazyce C (`main.c`) pro výpočet všech 4 rovinných útvarů a 6 prostorových těles se `switch-case`, kontrolou `scanf` a `do-while`, 2) Webovou aplikaci (`index.html` + `script.js`) s HTML formulářem, `<select>`, dynamickým zobrazením přiložených vzorců, kontrolou nečíselných/záporných hodnot a komentáři.",
    vzorce: [
      "Rovinné (O, S): čtverec, obdélník, kruh, trojúhelník (Heron + nerovnost)",
      "Prostorová (S, V): krychle, kvádr, válec, kužel, koule, čtyřboký jehlan",
      "C: switch-case (1–10) + scanf kontrola + buffer flush + do-while",
      "JS: <select> + dynamické vzorce + isNaN / <= 0 validace + komentáře"
    ],
    defaultStdin: "1\n5\nn\n",
    soubory: [
      {
        nazev: "main.c",
        jazyk: "c",
        prazdny: "/* Zde napište kompletní konzolový program v jazyce C (Modelové zadání 1) */\n",
        kostra: "#include <stdio.h>\n#include <math.h>\n\nint main(void) {\n    int volba = 0;\n    char pokracovat = 'n';\n    do {\n        printf(\"1-Ctverec 2-Obdelnik 3-Kruh 4-Trojuhelnik\\n\");\n        printf(\"5-Krychle 6-Kvadr 7-Valec 8-Kuzel 9-Koule 10-Jehlan\\nVolba: \");\n        scanf(\"%d\", &volba);\n        switch (volba) {\n            /* TODO: doplnte vetve 1..10 s validaci vstupu */\n            default: printf(\"Neplatna volba.\\n\"); break;\n        }\n        printf(\"Opakovat? (a/n): \");\n        scanf(\" %c\", &pokracovat);\n    } while (pokracovat == 'a' || pokracovat == 'A');\n    return 0;\n}\n",
        vzor: "/* ==================================================================\n * Modelove zadani 1 (C): Kompletni geometricka konzolova aplikace\n * 1-4: Ctverec, Obdelnik, Kruh, Trojuhelnik (obvod O, obsah S)\n * 5-10: Krychle, Kvadr, Valec, Kuzel, Koule, Jehlan (povrch S, objem V)\n * ================================================================== */\n#include <stdio.h>\n#include <math.h>\n\n#define MAX_POKUSU 5\n\n/* Nacte a overi kladne cislo; pri selhani vycisti buffer a vrati -1.0 */\ndouble nactiKladnyRozmer(void) {\n    double x = 0.0;\n    int pokusy = 0;\n    while (pokusy < MAX_POKUSU) {\n        int res = scanf(\"%lf\", &x);\n        if (res != 1) {\n            printf(\"Chyba: neciselny vstup, zadejte kladne cislo: \");\n            int ch = getchar();\n            while (ch != '\\n' && ch != -1) { ch = getchar(); }\n            pokusy++;\n            if (res < 0) { return -1.0; }\n        } else if (x <= 0.0) {\n            printf(\"Chyba: rozmer musi byt kladny (> 0), zkuste znovu: \");\n            pokusy++;\n        } else {\n            return x;\n        }\n    }\n    return -1.0;\n}\n\nint main(void) {\n    char pokracovat = 'n';\n\n    // Vnejsi cyklus opakovani celeho vypoctu\n    do {\n        int volba = 0;\n        int volbaOk = 0;\n        int pokusy = 0;\n\n        printf(\"=== GEOMETRICKÉ VYPOCTY (2D + 3D) ===\\n\");\n        printf(\"Rovinne (O, S): 1-Ctverec, 2-Obdelnik, 3-Kruh, 4-Trojuhelnik\\n\");\n        printf(\"Telesa  (S, V): 5-Krychle, 6-Kvadr, 7-Valec, 8-Kuzel, 9-Koule, 10-Jehlan\\n\");\n\n        while (!volbaOk && pokusy < MAX_POKUSU) {\n            printf(\"Zadejte volbu (1-10): \");\n            int res = scanf(\"%d\", &volba);\n            if (res != 1) {\n                printf(\"Chyba: zadejte cele cislo 1 az 10!\\n\");\n                int ch = getchar();\n                while (ch != '\\n' && ch != -1) { ch = getchar(); }\n                pokusy++;\n                if (res < 0) { break; }\n            } else if (volba < 1 || volba > 10) {\n                printf(\"Chyba: neplatna volba! Vyberte 1 az 10.\\n\");\n                pokusy++;\n            } else {\n                volbaOk = 1;\n            }\n        }\n\n        if (!volbaOk) {\n            printf(\"Chyba: nepodarilo se nacist platnou volbu.\\n\");\n            break;\n        }\n\n        switch (volba) {\n            case 1: {\n                double a = 0.0;\n                printf(\"Zadejte stranu ctverce a: \");\n                a = nactiKladnyRozmer();\n                if (a > 0.0) {\n                    printf(\"Ctverec: Obvod O = %.2f, Obsah S = %.2f\\n\", 4.0 * a, a * a);\n                } else {\n                    printf(\"Chyba: neplatny rozmer.\\n\");\n                }\n                break;\n            }\n            case 2: {\n                double a = 0.0, b = 0.0;\n                printf(\"Zadejte stranu a: \");\n                a = nactiKladnyRozmer();\n                if (a <= 0.0) { printf(\"Chyba: neplatna strana a.\\n\"); break; }\n                printf(\"Zadejte stranu b: \");\n                b = nactiKladnyRozmer();\n                if (b <= 0.0) { printf(\"Chyba: neplatna strana b.\\n\"); break; }\n                printf(\"Obdelnik: Obvod O = %.2f, Obsah S = %.2f\\n\", 2.0 * (a + b), a * b);\n                break;\n            }\n            case 3: {\n                double r = 0.0;\n                printf(\"Zadejte polomer kruhu r: \");\n                r = nactiKladnyRozmer();\n                if (r > 0.0) {\n                    printf(\"Kruh: Obvod O = %.2f, Obsah S = %.2f\\n\", 2.0 * M_PI * r, M_PI * r * r);\n                } else {\n                    printf(\"Chyba: neplatny polomer.\\n\");\n                }\n                break;\n            }\n            case 4: {\n                double a = 0.0, b = 0.0, c = 0.0;\n                int platny = 0, pokusyTr = 0;\n                while (!platny && pokusyTr < MAX_POKUSU) {\n                    printf(\"Zadejte stranu a: \");\n                    a = nactiKladnyRozmer();\n                    if (a <= 0.0) { break; }\n                    printf(\"Zadejte stranu b: \");\n                    b = nactiKladnyRozmer();\n                    if (b <= 0.0) { break; }\n                    printf(\"Zadejte stranu c: \");\n                    c = nactiKladnyRozmer();\n                    if (c <= 0.0) { break; }\n                    if (a + b > c && a + c > b && b + c > a) {\n                        platny = 1;\n                    } else {\n                        printf(\"Chyba: neplati trojuhelnikova nerovnost!\\n\");\n                        pokusyTr++;\n                    }\n                }\n                if (platny) {\n                    double obvod = a + b + c;\n                    double s = obvod / 2.0;\n                    double obsah = sqrt(s * (s - a) * (s - b) * (s - c));\n                    printf(\"Trojuhelnik: Obvod O = %.2f, Obsah S = %.2f\\n\", obvod, obsah);\n                } else {\n                    printf(\"Chyba: trojuhelnik nelze sestrojit.\\n\");\n                }\n                break;\n            }\n            case 5: {\n                double a = 0.0;\n                printf(\"Zadejte hranu krychle a: \");\n                a = nactiKladnyRozmer();\n                if (a > 0.0) {\n                    printf(\"Krychle: Povrch S = %.2f, Objem V = %.2f\\n\", 6.0 * a * a, a * a * a);\n                } else {\n                    printf(\"Chyba: neplatna hrana.\\n\");\n                }\n                break;\n            }\n            case 6: {\n                double a = 0.0, b = 0.0, c = 0.0;\n                printf(\"Zadejte hranu a: \");\n                a = nactiKladnyRozmer();\n                if (a <= 0.0) { printf(\"Chyba: neplatna hrana a.\\n\"); break; }\n                printf(\"Zadejte hranu b: \");\n                b = nactiKladnyRozmer();\n                if (b <= 0.0) { printf(\"Chyba: neplatna hrana b.\\n\"); break; }\n                printf(\"Zadejte hranu c: \");\n                c = nactiKladnyRozmer();\n                if (c <= 0.0) { printf(\"Chyba: neplatna hrana c.\\n\"); break; }\n                printf(\"Kvadr: Povrch S = %.2f, Objem V = %.2f\\n\",\n                       2.0 * (a * b + b * c + a * c), a * b * c);\n                break;\n            }\n            case 7: {\n                double r = 0.0, v = 0.0;\n                printf(\"Zadejte polomer podstavy r: \");\n                r = nactiKladnyRozmer();\n                if (r <= 0.0) { printf(\"Chyba: neplatny polomer.\\n\"); break; }\n                printf(\"Zadejte vysku valce v: \");\n                v = nactiKladnyRozmer();\n                if (v <= 0.0) { printf(\"Chyba: neplatna vyska.\\n\"); break; }\n                printf(\"Valec: Povrch S = %.2f, Objem V = %.2f\\n\",\n                       2.0 * M_PI * r * (r + v), M_PI * r * r * v);\n                break;\n            }\n            case 8: {\n                double r = 0.0, v = 0.0;\n                printf(\"Zadejte polomer podstavy kuzele r: \");\n                r = nactiKladnyRozmer();\n                if (r <= 0.0) { printf(\"Chyba: neplatny polomer.\\n\"); break; }\n                printf(\"Zadejte vysku kuzele v: \");\n                v = nactiKladnyRozmer();\n                if (v <= 0.0) { printf(\"Chyba: neplatna vyska.\\n\"); break; }\n                double s = sqrt(r * r + v * v);\n                printf(\"Kuzel (s = %.2f): Povrch S = %.2f, Objem V = %.2f\\n\",\n                       s, M_PI * r * (r + s), (1.0 / 3.0) * M_PI * r * r * v);\n                break;\n            }\n            case 9: {\n                double r = 0.0;\n                printf(\"Zadejte polomer koule r: \");\n                r = nactiKladnyRozmer();\n                if (r > 0.0) {\n                    printf(\"Koule: Povrch S = %.2f, Objem V = %.2f\\n\",\n                           4.0 * M_PI * r * r, (4.0 / 3.0) * M_PI * r * r * r);\n                } else {\n                    printf(\"Chyba: neplatny polomer.\\n\");\n                }\n                break;\n            }\n            case 10: {\n                double a = 0.0, v = 0.0;\n                printf(\"Zadejte stranu podstavy jehlanu a: \");\n                a = nactiKladnyRozmer();\n                if (a <= 0.0) { printf(\"Chyba: neplatna strana a.\\n\"); break; }\n                printf(\"Zadejte vysku jehlanu v: \");\n                v = nactiKladnyRozmer();\n                if (v <= 0.0) { printf(\"Chyba: neplatna vyska.\\n\"); break; }\n                double vs = sqrt((a / 2.0) * (a / 2.0) + v * v);\n                printf(\"Jehlan (vs = %.2f): Povrch S = %.2f, Objem V = %.2f\\n\",\n                       vs, a * a + 2.0 * a * vs, (1.0 / 3.0) * a * a * v);\n                break;\n            }\n            default:\n                printf(\"Chyba: neznama volba.\\n\");\n                break;\n        }\n\n        printf(\"Chcete opakovat dalsi vypocet? (a/n): \");\n        if (scanf(\" %c\", &pokracovat) != 1) {\n            pokracovat = 'n';\n        }\n    } while (pokracovat == 'a' || pokracovat == 'A');\n\n    printf(\"Program ukoncen.\\n\");\n    return 0;\n}\n"
      },
      {
        nazev: "index.html",
        jazyk: "html",
        prazdny: "<!-- Napište HTML5 formulář aplikace pro Modelové zadání 1 -->\n",
        kostra: "<!doctype html>\n<html lang=\"cs\">\n<head>\n  <meta charset=\"utf-8\">\n  <title>Modelové zadání 1 – Výpočty</title>\n</head>\n<body>\n  <h2>Geometrická kalkulačka</h2>\n  <form id=\"calc-form\">\n    <select id=\"objekt\">\n      <option value=\"ctverec\">Čtverec</option>\n      <option value=\"valec\">Válec</option>\n    </select>\n    <div id=\"vzorce-box\"></div>\n    <input id=\"inp-a\" type=\"text\" placeholder=\"a\">\n    <button type=\"submit\">Vypočítat</button>\n  </form>\n  <div id=\"vysledek-box\"></div>\n  <script src=\"script.js\"><\/script>\n</body>\n</html>\n",
        vzor: "<!doctype html>\n<html lang=\"cs\">\n<head>\n  <meta charset=\"utf-8\">\n  <title>Modelové zadání 1 – Rovinné útvary a prostorová tělesa</title>\n  <style>\n    body { font-family: system-ui, sans-serif; max-width: 600px; margin: 20px auto; padding: 0 14px; color: #1e293b; }\n    .app-karta { border: 1px solid #cbd5e1; border-radius: 10px; padding: 18px; background: #ffffff; }\n    .skupina-pole { margin-bottom: 12px; }\n    label { display: block; font-weight: 600; margin-bottom: 4px; }\n    select, input { width: 100%; padding: 8px 10px; box-sizing: border-box; border: 1px solid #94a3b8; border-radius: 6px; font-size: 15px; }\n    input.is-error { border-color: #dc2626; background: #fef2f2; }\n    .hidden { display: none; }\n    .vzorce-panel { background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 10px 14px; margin: 14px 0; }\n    .vzorce-panel h3 { margin: 0 0 6px; font-size: 14px; color: #334155; }\n    .vzorce-panel ul { margin: 0; padding-left: 18px; font-family: monospace; font-size: 14px; }\n    .tlacitka { display: flex; gap: 8px; margin-top: 10px; }\n    button { padding: 9px 16px; border: none; border-radius: 6px; cursor: pointer; font-weight: 600; }\n    button[type=\"submit\"] { background: #2563eb; color: #ffffff; }\n    button[type=\"button\"] { background: #e2e8f0; color: #1e293b; }\n    .chyba { color: #b91c1c; background: #fef2f2; border: 1px solid #fecaca; padding: 9px 12px; border-radius: 6px; margin-top: 12px; }\n    .vysledek { color: #0f172a; background: #f0fdf4; border: 1px solid #bbf7d0; padding: 10px 12px; border-radius: 6px; margin-top: 12px; }\n  </style>\n</head>\n<body>\n  <div class=\"app-karta\">\n    <h2>Geometrická aplikace (2D + 3D)</h2>\n    <form id=\"calc-form\" novalidate>\n      <div class=\"skupina-pole\">\n        <label for=\"objekt\">Vyberte útvar nebo těleso:</label>\n        <select id=\"objekt\">\n          <optgroup label=\"Rovinné útvary (obvod a obsah)\">\n            <option value=\"ctverec\">Čtverec</option>\n            <option value=\"obdelnik\">Obdélník</option>\n            <option value=\"kruh\">Kruh</option>\n            <option value=\"trojuhelnik\">Trojúhelník</option>\n          </optgroup>\n          <optgroup label=\"Prostorová tělesa (povrch a objem)\">\n            <option value=\"krychle\">Krychle</option>\n            <option value=\"kvadr\">Kvádr</option>\n            <option value=\"valec\">Válec</option>\n            <option value=\"kuzel\">Kužel</option>\n            <option value=\"koule\">Koule</option>\n            <option value=\"jehlan\">Pravidelný čtyřboký jehlan</option>\n          </optgroup>\n        </select>\n      </div>\n\n      <div id=\"vzorce-box\" class=\"vzorce-panel\" aria-live=\"polite\">\n        <h3>Přiložené vzorce (<span id=\"vzorce-nazev\"></span>):</h3>\n        <ul id=\"vzorce-seznam\"></ul>\n      </div>\n\n      <div id=\"wrap-a\" class=\"skupina-pole\"><label for=\"inp-a\">Strana a:</label><input id=\"inp-a\" type=\"text\" inputmode=\"decimal\" placeholder=\"např. 5\"></div>\n      <div id=\"wrap-b\" class=\"skupina-pole hidden\"><label for=\"inp-b\">Strana b:</label><input id=\"inp-b\" type=\"text\" inputmode=\"decimal\" placeholder=\"např. 3\"></div>\n      <div id=\"wrap-c\" class=\"skupina-pole hidden\"><label for=\"inp-c\">Strana c:</label><input id=\"inp-c\" type=\"text\" inputmode=\"decimal\" placeholder=\"např. 4\"></div>\n      <div id=\"wrap-r\" class=\"skupina-pole hidden\"><label for=\"inp-r\">Poloměr r:</label><input id=\"inp-r\" type=\"text\" inputmode=\"decimal\" placeholder=\"např. 3\"></div>\n      <div id=\"wrap-v\" class=\"skupina-pole hidden\"><label for=\"inp-v\">Výška v:</label><input id=\"inp-v\" type=\"text\" inputmode=\"decimal\" placeholder=\"např. 4\"></div>\n\n      <div class=\"tlacitka\">\n        <button id=\"btn-spocitat\" type=\"submit\">Vypočítat</button>\n        <button id=\"btn-reset\" type=\"button\">Vymazat</button>\n      </div>\n    </form>\n    <div id=\"chyba-box\" class=\"chyba hidden\" role=\"alert\"></div>\n    <div id=\"vysledek-box\" class=\"vysledek hidden\" aria-live=\"polite\"></div>\n  </div>\n  <script src=\"script.js\"><\/script>\n</body>\n</html>\n"
      },
      {
        nazev: "script.js",
        jazyk: "js",
        prazdny: "// Zde napište JavaScript pro Modelové zadání 1\n",
        kostra: "'use strict';\n// TODO: Definujte konfiguraci všech 10 útvarů/těles, dynamické vzorce a validaci vstupů\n",
        vzor: "/* ==================================================================\n * Modelove zadani 1 (JS): Kompletni logika pro 2D utvary a 3D telesa\n * Funkce: dynamicke vzorce, validace (isNaN / <= 0 / trojuhelnik), vypocet\n * ================================================================== */\n'use strict';\n\nconst OBJEKTY = {\n  ctverec: {\n    nazev: 'Čtverec',\n    pole: ['a'],\n    popisky: { a: 'Strana čtverce a' },\n    vzorce: ['Obvod: O = 4 · a', 'Obsah: S = a²'],\n    vypocet: function (p) {\n      return ['Obvod O = ' + (4 * p.a).toFixed(2), 'Obsah S = ' + (p.a * p.a).toFixed(2)];\n    }\n  },\n  obdelnik: {\n    nazev: 'Obdélník',\n    pole: ['a', 'b'],\n    popisky: { a: 'Strana a', b: 'Strana b' },\n    vzorce: ['Obvod: O = 2 · (a + b)', 'Obsah: S = a · b'],\n    vypocet: function (p) {\n      return ['Obvod O = ' + (2 * (p.a + p.b)).toFixed(2), 'Obsah S = ' + (p.a * p.b).toFixed(2)];\n    }\n  },\n  kruh: {\n    nazev: 'Kruh',\n    pole: ['r'],\n    popisky: { r: 'Poloměr kruhu r' },\n    vzorce: ['Obvod: O = 2 · π · r', 'Obsah: S = π · r²'],\n    vypocet: function (p) {\n      return ['Obvod O = ' + (2 * Math.PI * p.r).toFixed(2), 'Obsah S = ' + (Math.PI * p.r * p.r).toFixed(2)];\n    }\n  },\n  trojuhelnik: {\n    nazev: 'Trojúhelník',\n    pole: ['a', 'b', 'c'],\n    popisky: { a: 'Strana a', b: 'Strana b', c: 'Strana c' },\n    vzorce: [\n      'Trojúhelníková nerovnost: a + b > c, a + c > b, b + c > a',\n      'Obvod: O = a + b + c',\n      'Obsah (Heron): S = √(s · (s - a) · (s - b) · (s - c))'\n    ],\n    vypocet: function (p) {\n      if (p.a + p.b <= p.c || p.a + p.c <= p.b || p.b + p.c <= p.a) {\n        return { chyba: 'Chyba: strany netvoří trojúhelník (neplatí trojúhelníková nerovnost).' };\n      }\n      const o = p.a + p.b + p.c;\n      const s = o / 2;\n      const S = Math.sqrt(s * (s - p.a) * (s - p.b) * (s - p.c));\n      return ['Obvod O = ' + o.toFixed(2), 'Obsah S = ' + S.toFixed(2)];\n    }\n  },\n  krychle: {\n    nazev: 'Krychle',\n    pole: ['a'],\n    popisky: { a: 'Hrana krychle a' },\n    vzorce: ['Povrch: S = 6 · a²', 'Objem: V = a³'],\n    vypocet: function (p) {\n      return ['Povrch S = ' + (6 * p.a * p.a).toFixed(2), 'Objem V = ' + (p.a * p.a * p.a).toFixed(2)];\n    }\n  },\n  kvadr: {\n    nazev: 'Kvádr',\n    pole: ['a', 'b', 'c'],\n    popisky: { a: 'Hrana a', b: 'Hrana b', c: 'Hrana c' },\n    vzorce: ['Povrch: S = 2 · (a·b + b·c + a·c)', 'Objem: V = a · b · c'],\n    vypocet: function (p) {\n      const S = 2 * (p.a * p.b + p.b * p.c + p.a * p.c);\n      const V = p.a * p.b * p.c;\n      return ['Povrch S = ' + S.toFixed(2), 'Objem V = ' + V.toFixed(2)];\n    }\n  },\n  valec: {\n    nazev: 'Válec',\n    pole: ['r', 'v'],\n    popisky: { r: 'Poloměr podstavy r', v: 'Výška válce v' },\n    vzorce: ['Povrch: S = 2 · π · r · (r + v)', 'Objem: V = π · r² · v'],\n    vypocet: function (p) {\n      const S = 2 * Math.PI * p.r * (p.r + p.v);\n      const V = Math.PI * p.r * p.r * p.v;\n      return ['Povrch S = ' + S.toFixed(2), 'Objem V = ' + V.toFixed(2)];\n    }\n  },\n  kuzel: {\n    nazev: 'Kužel',\n    pole: ['r', 'v'],\n    popisky: { r: 'Poloměr podstavy r', v: 'Výška kužele v' },\n    vzorce: ['Strana kužele: s = √(r² + v²)', 'Povrch: S = π · r · (r + s)', 'Objem: V = 1/3 · π · r² · v'],\n    vypocet: function (p) {\n      const s = Math.sqrt(p.r * p.r + p.v * p.v);\n      const S = Math.PI * p.r * (p.r + s);\n      const V = (1 / 3) * Math.PI * p.r * p.r * p.v;\n      return ['Strana s = ' + s.toFixed(2), 'Povrch S = ' + S.toFixed(2), 'Objem V = ' + V.toFixed(2)];\n    }\n  },\n  koule: {\n    nazev: 'Koule',\n    pole: ['r'],\n    popisky: { r: 'Poloměr koule r' },\n    vzorce: ['Povrch: S = 4 · π · r²', 'Objem: V = 4/3 · π · r³'],\n    vypocet: function (p) {\n      const S = 4 * Math.PI * p.r * p.r;\n      const V = (4 / 3) * Math.PI * p.r * p.r * p.r;\n      return ['Povrch S = ' + S.toFixed(2), 'Objem V = ' + V.toFixed(2)];\n    }\n  },\n  jehlan: {\n    nazev: 'Pravidelný čtyřboký jehlan',\n    pole: ['a', 'v'],\n    popisky: { a: 'Strana podstavy a', v: 'Výška jehlanu v' },\n    vzorce: ['Stěnová výška: vs = √((a/2)² + v²)', 'Povrch: S = a² + 2 · a · vs', 'Objem: V = 1/3 · a² · v'],\n    vypocet: function (p) {\n      const vs = Math.sqrt((p.a / 2) * (p.a / 2) + p.v * p.v);\n      const S = p.a * p.a + 2 * p.a * vs;\n      const V = (1 / 3) * p.a * p.a * p.v;\n      return ['Stěnová výška vs = ' + vs.toFixed(2), 'Povrch S = ' + S.toFixed(2), 'Objem V = ' + V.toFixed(2)];\n    }\n  }\n};\n\n/**\n * Validuje vstupni retezec na kladne konecne cislo (podporuje i desetinnou carku).\n * @param {HTMLInputElement} inputEl Vstupni element\n * @param {string} nazev Nazev rozmeru\n * @returns {{ok: boolean, hodnota?: number, chyba?: string}}\n */\nfunction nactiKladne(inputEl, nazev) {\n  const raw = inputEl.value.trim().replace(',', '.');\n  if (raw === '') {\n    return { ok: false, chyba: 'Chyba: pole \"' + nazev + '\" nesmí být prázdné.' };\n  }\n  const num = Number(raw);\n  if (isNaN(num) || !Number.isFinite(num)) {\n    return { ok: false, chyba: 'Chyba: \"' + nazev + '\" musí být platné číslo.' };\n  }\n  if (num <= 0) {\n    return { ok: false, chyba: 'Chyba: \"' + nazev + '\" musí být kladné číslo (> 0).' };\n  }\n  return { ok: true, hodnota: num };\n}\n\nfunction initModeloveZadani1() {\n  const form = document.getElementById('calc-form');\n  const select = document.getElementById('objekt');\n  const vzorceNazev = document.getElementById('vzorce-nazev');\n  const vzorceSeznam = document.getElementById('vzorce-seznam');\n  const chybaBox = document.getElementById('chyba-box');\n  const vysledekBox = document.getElementById('vysledek-box');\n  const resetBtn = document.getElementById('btn-reset');\n  const klice = ['a', 'b', 'c', 'r', 'v'];\n\n  function skryjStavy() {\n    chybaBox.classList.add('hidden');\n    vysledekBox.classList.add('hidden');\n    klice.forEach(function (k) {\n      document.getElementById('inp-' + k).classList.remove('is-error');\n    });\n  }\n\n  function aktualizujRozhrani() {\n    const cfg = OBJEKTY[select.value];\n    if (!cfg) { return; }\n    vzorceNazev.textContent = cfg.nazev;\n    vzorceSeznam.textContent = '';\n    cfg.vzorce.forEach(function (v) {\n      const li = document.createElement('li');\n      li.textContent = v;\n      vzorceSeznam.appendChild(li);\n    });\n    klice.forEach(function (k) {\n      const wrap = document.getElementById('wrap-' + k);\n      const lbl = document.querySelector('label[for=\"inp-' + k + '\"]');\n      const aktivni = cfg.pole.indexOf(k) !== -1;\n      wrap.classList.toggle('hidden', !aktivni);\n      if (aktivni && cfg.popisky[k]) {\n        lbl.textContent = cfg.popisky[k] + ':';\n      }\n    });\n    skryjStavy();\n  }\n\n  form.addEventListener('submit', function (e) {\n    e.preventDefault();\n    skryjStavy();\n    const cfg = OBJEKTY[select.value];\n    const hodnoty = {};\n    const chyby = [];\n\n    cfg.pole.forEach(function (k) {\n      const inp = document.getElementById('inp-' + k);\n      const res = nactiKladne(inp, cfg.popisky[k]);\n      if (!res.ok) {\n        inp.classList.add('is-error');\n        chyby.push(res.chyba);\n      } else {\n        hodnoty[k] = res.hodnota;\n      }\n    });\n\n    if (chyby.length > 0) {\n      chybaBox.textContent = chyby.join(' ');\n      chybaBox.classList.remove('hidden');\n      return;\n    }\n\n    const out = cfg.vypocet(hodnoty);\n    if (out && out.chyba) {\n      chybaBox.textContent = out.chyba;\n      chybaBox.classList.remove('hidden');\n      return;\n    }\n\n    vysledekBox.textContent = cfg.nazev + ': ' + out.join(' | ');\n    vysledekBox.classList.remove('hidden');\n  });\n\n  resetBtn.addEventListener('click', function () {\n    form.reset();\n    aktualizujRozhrani();\n  });\n\n  select.addEventListener('change', aktualizujRozhrani);\n  aktualizujRozhrani();\n}\n\nif (document.getElementById('calc-form')) {\n  initModeloveZadani1();\n} else {\n  document.addEventListener('DOMContentLoaded', initModeloveZadani1);\n}\n"
      }
    ]
  },
  checklist: [
    "Soubor `main.c` řeší všechny 4 rovinné útvary (O, S) a 6 prostorových těles (S, V) přes `switch-case`",
    "C program ověřuje vstupy (`scanf != 1`, vyčištění bufferu, `<= 0`, trojúhelníková nerovnost) a opakuje výpočty cyklem `do-while`",
    "Výpočty objemů kužele, jehlanu a koule v C používají reálné zlomky `1.0 / 3.0` a `4.0 / 3.0`",
    "Webová část má oddělené soubory `index.html` a `script.js` se seskupeným prvkem `<select>`",
    "Změna `<select>` v JS okamžitě přepíná potřebná vstupní pole a aktualizuje přiložené vzorce",
    "JS validace odmítá prázdná pole, nečíselné hodnoty (`isNaN`), záporné rozměry i nulu (`<= 0`) a neplatný trojúhelník",
    "Výsledky v C i v JS jsou při stejných vstupech totožné na 2 desetinná místa",
    "Oba kódy obsahují přehledné komentáře a dokumentaci funkcí (`/* ... */`, `//`, `JSDoc`)"
  ],
  doplnujici: [
    "Jak se liší ošetření nečíselného vstupu v jazyce C (`scanf` + čištění `stdin`) oproti JavaScriptu (`Number()` + `isNaN`)?",
    "Porovnejte chování výrazu `1 / 3` v jazyce C a v JavaScriptu a vysvětlete, proč vzniká rozdíl.",
    "Jak v obou aplikacích (C i JS) kontrolujete trojúhelníkovou nerovnost ještě před výpočtem Heronova vzorce?",
    "Proč u konzolové aplikace v C obalujeme celý průběh cyklem `do-while`, zatímco ve webové aplikaci používáme události `change` a `submit`?",
    "Vysvětlete, proč v `index.html` používáme `<input type=\"text\" inputmode=\"decimal\">` a `e.preventDefault()` na formuláři.",
    "Jaké společné testovací vstupy byste zvolili pro křížové ověření správnosti C a JavaScript verze aplikace?"
  ]
});
