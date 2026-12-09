/* Vizuální průvodci prostředím programů pro okruhy AS 13–23 ("Kde to v programu najít"). */
window.AS_GUIDES = window.AS_GUIDES || [];

window.AS_GUIDES.push(
  {
    qid: 13,
    program: "MS Excel",
    layout: "ribbon",
    windowTitle: "Prodeje_2026.xlsx – Excel",
    tabs: [
      {
        name: "Vložení",
        active: true,
        groups: [
          {
            name: "Tabulky",
            items: [
              { label: "Kontingenční tabulka", icon: "pivot", pin: 1 },
              { label: "Doporučené konting. tab.", icon: "table", pin: null },
              { label: "Tabulka", icon: "table", pin: null }
            ]
          },
          {
            name: "Grafy",
            items: [
              { label: "Doporučené grafy", icon: "chart", pin: 2 },
              { label: "Sloupcový graf", icon: "chart", pin: null },
              { label: "Kontingenční graf", icon: "pivot", pin: null }
            ]
          }
        ]
      },
      {
        name: "Návrh grafu",
        groups: [
          {
            name: "Rozložení grafu",
            items: [
              { label: "Přidat prvek grafu", icon: "chart", pin: 3 },
              { label: "Rychlé rozložení", icon: "grid", pin: null }
            ]
          },
          {
            name: "Data a Typ",
            items: [
              { label: "Zaměnit řádek/sloupec", icon: "rotate", pin: null },
              { label: "Vybrat data", icon: "table", pin: null },
              { label: "Změnit typ grafu", icon: "chart", pin: null },
              { label: "Přesunout graf", icon: "layers", pin: null }
            ]
          }
        ]
      },
      {
        name: "Data",
        groups: [
          {
            name: "Načíst a transformovat data",
            items: [
              { label: "Načíst data", icon: "db", pin: null },
              { label: "Z textu / CSV", icon: "table", pin: 4 },
              { label: "Z webu", icon: "globe", pin: null }
            ]
          },
          {
            name: "Osnova",
            items: [
              { label: "Souhrn", icon: "formula", pin: 5 },
              { label: "Seskupit / Oddělit", icon: "layers", pin: null }
            ]
          }
        ]
      },
      {
        name: "Soubor",
        groups: [
          {
            name: "Export a uložení",
            items: [
              { label: "Exportovat (PDF / XPS)", icon: "print", pin: null },
              { label: "Změnit typ souboru (CSV)", icon: "table", pin: null },
              { label: "Uložit jako (.xlsx)", icon: "page", pin: null }
            ]
          }
        ]
      }
    ],
    bar: { label: "fx", text: "=ZÍSKAT.KONTEXT.DATA(\"Obrat\"; $A$3)", pin: null },
    workspace: {
      left: {
        title: "Listy sešitu",
        items: [
          { label: "Zdrojová_data (seřazeno)", pin: null },
          { label: "Kontingenční_přehled", pin: null },
          { label: "List_Graf1", pin: null }
        ]
      },
      center: {
        title: "Plocha listu a graf",
        items: [
          { label: "Kontingenční tabulka (agregace podle kategorií)", pin: null },
          { label: "Kontingenční graf s interaktivními tlačítky polí", pin: null },
          { label: "Mezisoučty SUBTOTAL po změně hodnoty ve sloupci", pin: null }
        ]
      },
      right: {
        title: "Pole kontingenční tabulky",
        items: [
          { label: "Kvadranty: Filtry / Sloupce / Řádky / Hodnoty", pin: 6 },
          { label: "Formátovat datovou řadu", pin: null }
        ]
      }
    },
    callouts: [
      {
        pin: 1,
        path: "Vložení → Tabulky → Kontingenční tabulka",
        desc: "Z čisté zdrojové tabulky s hlavičkami vytvoří souhrnnou kontingenční tabulku na nový či stávající list a otevře boční panel polí.",
        shortcut: ""
      },
      {
        pin: 2,
        path: "Vložení → Grafy → Doporučené grafy / Kontingenční graf",
        desc: "Vloží zvolený typ grafu (sloupcový, spojnicový, výsečový, bodový XY) nebo graf propojený s kontingenční tabulkou.",
        shortcut: "Alt+F1 / F11"
      },
      {
        pin: 3,
        path: "Návrh grafu → Rozložení grafu → Přidat prvek grafu",
        desc: "Kontextová karta po označení grafu umožňuje přidat názvy os, popisky dat, legendu, spojnici trendu, zaměnit řádky za sloupce či upravit rozsah v dialogu Vybrat data.",
        shortcut: ""
      },
      {
        pin: 4,
        path: "Data → Načíst a transformovat data → Z textu / CSV",
        desc: "Importuje externí CSV či textové soubory přes Editor Power Query – určíte zde oddělovač sloupců, kódování znaků (UTF-8 pro diakritiku) i datové typy.",
        shortcut: ""
      },
      {
        pin: 5,
        path: "Data → Osnova → Souhrn",
        desc: "Automaticky doplní mezisoučty funkcí SUBTOTAL a sbalitelné úrovně osnovy; zdrojovou tabulku je nutné nejprve seřadit podle skupinového sloupce.",
        shortcut: ""
      },
      {
        pin: 6,
        path: "Pravý panel → Pole kontingenční tabulky",
        desc: "Přetažením sloupců do oblastí Filtry, Sloupce, Řádky a Hodnoty měníte strukturu kontingenční tabulky i grafu; export výstupu provedete přes Soubor → Exportovat (PDF, CSV).",
        shortcut: ""
      }
    ]
  },

  {
    qid: 14,
    program: "MS Access",
    layout: "database",
    windowTitle: "Skolni_knihovna.accdb – Access",
    tabs: [
      {
        name: "Domů",
        groups: [
          {
            name: "Zobrazení a Záznamy",
            items: [
              { label: "Datový list / Návrh", icon: "grid", pin: null },
              { label: "Nový / Uložit záznam", icon: "db", pin: null }
            ]
          }
        ]
      },
      {
        name: "Vytvoření",
        groups: [
          {
            name: "Tabulky",
            items: [
              { label: "Tabulka", icon: "table", pin: null },
              { label: "Návrh tabulky", icon: "db", pin: 1 }
            ]
          },
          {
            name: "Další objekty",
            items: [
              { label: "Návrh dotazu", icon: "query", pin: null },
              { label: "Formulář / Sestava", icon: "form", pin: null }
            ]
          }
        ]
      },
      {
        name: "Návrh tabulky",
        active: true,
        groups: [
          {
            name: "Nástroje",
            items: [
              { label: "Primární klíč", icon: "lock", pin: 2 },
              { label: "Indexy", icon: "sort", pin: null },
              { label: "List vlastností", icon: "para", pin: null }
            ]
          },
          {
            name: "Zobrazení",
            items: [
              { label: "Zobrazení Datový list", icon: "table", pin: null }
            ]
          }
        ]
      },
      {
        name: "Databázové nástroje",
        groups: [
          {
            name: "Relace",
            items: [
              { label: "Relace", icon: "rel", pin: 3 }
            ]
          },
          {
            name: "Analyzovat",
            items: [
              { label: "Analyzátor tabulky", icon: "check", pin: null },
              { label: "Dokumentace databáze", icon: "report", pin: null }
            ]
          }
        ]
      },
      {
        name: "Soubor",
        groups: [
          {
            name: "Nastavení a údržba",
            items: [
              { label: "Možnosti", icon: "shield", pin: 4 },
              { label: "Komprimovat a opravit", icon: "db", pin: null }
            ]
          }
        ]
      }
    ],
    bar: { label: "Objekty", text: "Tabulka: Knihy (Návrhové zobrazení)  |  Okno: Relace (ERD)", pin: null },
    workspace: {
      left: {
        title: "Navigační podokno",
        items: [
          { label: "Tabulky: Knihy, Ctenari, Vypujcky", pin: 5 },
          { label: "Dotazy / Formuláře / Sestavy", pin: null }
        ]
      },
      center: {
        title: "Návrh tabulky (Název pole · Datový typ)",
        items: [
          { label: "ID_knihy · Automatické číslo (PK)", pin: null },
          { label: "Nazev · Krátký text (Velikost: 120)", pin: null },
          { label: "Rok_vydani · Číslo (Celé číslo)", pin: null },
          { label: "Relace (ERD): Ctenari (1) ─── (∞) Vypujcky", pin: null }
        ]
      },
      right: {
        title: "Vlastnosti pole (dolní panel)",
        items: [
          { label: "Velikost pole / Formát / Vstupní maska", pin: 6 },
          { label: "Povinné: Ano / Ověřovací pravidlo", pin: null }
        ]
      }
    },
    callouts: [
      {
        pin: 1,
        path: "Vytvoření → Tabulky → Návrh tabulky",
        desc: "Otevře návrhovou mřížku struktury tabulky, kde definujete názvy sloupců a jejich datové typy (Krátký text, Číslo, Datum a čas, Měna, Ano/Ne, Automatické číslo).",
        shortcut: ""
      },
      {
        pin: 2,
        path: "Návrh tabulky → Nástroje → Primární klíč",
        desc: "Označí vybrané pole (typicky ID typu Automatické číslo) jako primární klíč (PK), který zajišťuje jedinečnost každého záznamu a zakazuje hodnotu Null.",
        shortcut: ""
      },
      {
        pin: 3,
        path: "Databázové nástroje → Relace → Relace",
        desc: "Otevře plátno pro návrh relačního modelu (obdoba ERD diagramu) – přetažením primárního klíče na cizí klíč vytvoříte vazby mezi normalizovanými tabulkami.",
        shortcut: ""
      },
      {
        pin: 4,
        path: "Soubor → Možnosti",
        desc: "Globální nastavení prostředí MS Access: výchozí formát databáze (.accdb), umístění souborů, Centrum zabezpečení maker i automatická komprimace.",
        shortcut: ""
      },
      {
        pin: 5,
        path: "Vlevo → Navigační podokno",
        desc: "Zobrazuje všechny objekty databáze podle kategorií (Tabulky, Dotazy, Formuláře, Sestavy); přes pravé tlačítko přepínáte Datový list a Návrhové zobrazení.",
        shortcut: "F11"
      },
      {
        pin: 6,
        path: "Dolní panel návrhu → Vlastnosti pole",
        desc: "Podrobná pravidla zvoleného sloupce – Velikost pole, Formát, Vstupní maska (např. PSČ), Výchozí hodnota, Povinné pole a Ověřovací pravidlo s textem chyby.",
        shortcut: ""
      }
    ]
  },

  {
    qid: 15,
    program: "MS Access",
    layout: "database",
    windowTitle: "Objednavky.accdb – Návrh dotazu",
    tabs: [
      {
        name: "Domů",
        groups: [
          {
            name: "Seřadit a filtrovat",
            items: [
              { label: "Vzestupně / Sestupně", icon: "sort", pin: 1 },
              { label: "Filtr / Výběr / Upřesnit", icon: "filter", pin: null },
              { label: "Přepnout filtr", icon: "filter", pin: null }
            ]
          },
          {
            name: "Záznamy",
            items: [
              { label: "Souhrny (Σ)", icon: "formula", pin: null }
            ]
          }
        ]
      },
      {
        name: "Vytvoření",
        groups: [
          {
            name: "Dotazy",
            items: [
              { label: "Návrh dotazu", icon: "query", pin: 2 },
              { label: "Průvodce dotazem", icon: "wizard", pin: null }
            ]
          }
        ]
      },
      {
        name: "Návrh dotazu",
        active: true,
        groups: [
          {
            name: "Výsledky",
            items: [
              { label: "Spustit (!)", icon: "play", pin: 3 },
              { label: "Zobrazení (SQL / Návrh)", icon: "grid", pin: null }
            ]
          },
          {
            name: "Typ dotazu",
            items: [
              { label: "Výběrový", icon: "query", pin: 4 },
              { label: "Vytvářecí tabulku", icon: "table", pin: null },
              { label: "Přidávací / Odstraňovací", icon: "db", pin: null },
              { label: "Aktualizovat", icon: "check", pin: null },
              { label: "Křížový", icon: "pivot", pin: null }
            ]
          },
          {
            name: "Zobrazit či skrýt",
            items: [
              { label: "Souhrny (Σ)", icon: "formula", pin: null },
              { label: "Parametry", icon: "fx", pin: 5 }
            ]
          }
        ]
      }
    ],
    bar: { label: "SQL", text: "SELECT Nazev, Cena FROM Produkty WHERE Mesto = [Zadej město:] ORDER BY Cena DESC;", pin: null },
    workspace: {
      left: {
        title: "Navigační podokno",
        items: [
          { label: "Tabulky: Zakaznici, Objednavky", pin: null },
          { label: "Dotazy: qTopZakaznici, qKrizovy", pin: null }
        ]
      },
      center: {
        title: "Návrhová mřížka QBE",
        items: [
          { label: "Horní plocha: propojené tabulky (1 ─── ∞)", pin: null },
          { label: "Řádek Řadit: Vzestupně / Sestupně", pin: null },
          { label: "Řádek Kritéria: [Zadej město:] / Like \"Pra*\"", pin: 6 },
          { label: "Křížový dotaz: Záhlaví řádků / sloupců / Hodnota", pin: null }
        ]
      },
      right: {
        title: "Seznam vlastností (F4)",
        items: [
          { label: "Jedinečné hodnoty (DISTINCT): Ano/Ne", pin: null },
          { label: "Nejvyšší hodnoty (TOP): Vše", pin: null }
        ]
      }
    },
    callouts: [
      {
        pin: 1,
        path: "Domů → Seřadit a filtrovat → Vzestupně / Filtr",
        desc: "Okamžité řazení a filtrování přímo v datovém listu tabulky nebo dotazu (filtr podle výběru, textové/číselné filtry i volba Upřesnit → Rozšířený filtr).",
        shortcut: ""
      },
      {
        pin: 2,
        path: "Vytvoření → Dotazy → Návrh dotazu",
        desc: "Otevře návrhovou mřížku QBE (Query By Example) a nabídku Přidat tabulky pro tvorbu dotazů nad jednou i více relačně propojenými tabulkami.",
        shortcut: ""
      },
      {
        pin: 3,
        path: "Návrh dotazu → Výsledky → Spustit (!)",
        desc: "Provede dotaz: výběrový a křížový zobrazí výslednou tabulku, kdežto akční dotaz (Aktualizovat, Vytvářecí, Přidávací, Odstraňovací) přímo upraví či vytvoří data v tabulkách.",
        shortcut: ""
      },
      {
        pin: 4,
        path: "Návrh dotazu → Typ dotazu",
        desc: "Přepíná typ dotazu mezi Výběrovým (SELECT), Vytvářecím tabulku (SELECT INTO), Aktualizačním (UPDATE – přidá řádek Aktualizovat na), Přidávacím, Odstraňovacím a Křížovým (TRANSFORM/PIVOT).",
        shortcut: ""
      },
      {
        pin: 5,
        path: "Návrh dotazu → Zobrazit či skrýt → Parametry",
        desc: "Umožňuje přesně určit datový typ zadaného parametru (např. Datum a čas nebo Měna), aby Access vstup z dialogu před spuštěním správně vyhodnotil.",
        shortcut: ""
      },
      {
        pin: 6,
        path: "Návrhová mřížka QBE → Řádek Kritéria",
        desc: "Sem zapisujete podmínky výběru (např. Like \"Jan*\", >= #1.1.2026#) i výzvy parametrického dotazu v hranatých závorkách [Zadej město:]; řádky pod sebou znamenají NEBO (OR).",
        shortcut: ""
      }
    ]
  },

  {
    qid: 16,
    program: "MS Access",
    layout: "database",
    windowTitle: "Evidence.accdb – fZakaznik (Návrh formuláře)",
    tabs: [
      {
        name: "Vytvoření",
        groups: [
          {
            name: "Formuláře",
            items: [
              { label: "Formulář", icon: "form", pin: null },
              { label: "Návrh formuláře", icon: "frame", pin: 1 },
              { label: "Průvodce formulářem", icon: "wizard", pin: 2 },
              { label: "Rozdělený / Více položek", icon: "layers", pin: null }
            ]
          }
        ]
      },
      {
        name: "Návrh formuláře",
        active: true,
        groups: [
          {
            name: "Ovládací prvky",
            items: [
              { label: "Textové pole", icon: "type", pin: 3 },
              { label: "Popisek / Tlačítko", icon: "frame", pin: null },
              { label: "Pole se seznamem", icon: "filter", pin: null },
              { label: "Podformulář", icon: "layers", pin: null }
            ]
          },
          {
            name: "Nástroje",
            items: [
              { label: "Přidat existující pole", icon: "db", pin: 4 },
              { label: "Seznam vlastností", icon: "para", pin: 5 }
            ]
          }
        ]
      },
      {
        name: "Uspořádat",
        groups: [
          {
            name: "Tabulka a Pozice",
            items: [
              { label: "Skládaný / Tabulkový", icon: "grid", pin: null },
              { label: "Zarovnat / Velikost", icon: "cols", pin: null }
            ]
          }
        ]
      },
      {
        name: "Formát",
        groups: [
          {
            name: "Vzhled prvků",
            items: [
              { label: "Písmo a barvy", icon: "font", pin: null },
              { label: "Podmíněné formátování", icon: "style", pin: null }
            ]
          }
        ]
      }
    ],
    bar: { label: "Zobrazení", text: "Formulářové zobrazení  |  Zobrazení rozložení  |  Návrhové zobrazení", pin: null },
    workspace: {
      left: {
        title: "Navigační podokno",
        items: [
          { label: "Tabulka: Zakaznici", pin: null },
          { label: "Formulář: fZakaznik", pin: null }
        ]
      },
      center: {
        title: "Oddíly formuláře (Návrhové zobrazení)",
        items: [
          { label: "Záhlaví formuláře (hlavní nadpis, logo)", pin: null },
          { label: "Podrobnosti (vázaná textová pole a popisky)", pin: 6 },
          { label: "Zápatí formuláře (tlačítka akcí, součty)", pin: null }
        ]
      },
      right: {
        title: "Seznam vlastností & Seznam polí",
        items: [
          { label: "Zdroj záznamů: Zakaznici", pin: null },
          { label: "Zdroj ovládacího prvku: Prijmeni", pin: null },
          { label: "Výchozí zobrazení: Jeden formulář", pin: null }
        ]
      }
    },
    callouts: [
      {
        pin: 1,
        path: "Vytvoření → Formuláře → Návrh formuláře",
        desc: "Otevře prázdný formulář v návrhovém zobrazení s mřížkou a oddíly, kde přesně navrhnete rozmístění prvků a napojení na zdrojová data.",
        shortcut: ""
      },
      {
        pin: 2,
        path: "Vytvoření → Formuláře → Průvodce formulářem",
        desc: "Krok za krokem vyberete zdrojovou tabulku nebo dotaz (včetně vnořeného podformuláře u vazby 1:N), konkrétní pole a rozložení (Sloupcový, Tabulkový, Datový list, Zarovnaný).",
        shortcut: ""
      },
      {
        pin: 3,
        path: "Návrh formuláře → Ovládací prvky → Textové pole",
        desc: "Galerie ovládacích prvků formuláře: Textové pole (editace/výpočet), Popisek (statický text), Pole se seznamem (výběr cizího klíče), Tlačítko a Podformulář.",
        shortcut: ""
      },
      {
        pin: 4,
        path: "Návrh formuláře → Nástroje → Přidat existující pole",
        desc: "Zobrazí podokno Seznam polí z podkladové tabulky či dotazu; přetažením názvu pole na plochu automaticky vytvoříte vázané textové pole i s popiskem.",
        shortcut: "Alt+F8"
      },
      {
        pin: 5,
        path: "Návrh formuláře → Nástroje → Seznam vlastností",
        desc: "Otevře panel vlastností formuláře (Zdroj záznamů, Výchozí zobrazení, Povolit úpravy) i vybraného prvku (Zdroj ovládacího prvku, Maska, Události).",
        shortcut: "F4"
      },
      {
        pin: 6,
        path: "Plocha návrhu → Oddíly formuláře",
        desc: "Formulář tvoří Záhlaví formuláře (jednou nahoře), Podrobnosti (hlavní záznamová část s datovými poli) a Zápatí formuláře (navigační tlačítka, souhrny).",
        shortcut: ""
      }
    ]
  },

  {
    qid: 17,
    program: "MS Access",
    layout: "database",
    windowTitle: "Fakturace.accdb – rPrehled (Návrh sestavy)",
    tabs: [
      {
        name: "Vytvoření",
        groups: [
          {
            name: "Sestavy",
            items: [
              { label: "Sestava", icon: "report", pin: null },
              { label: "Návrh sestavy", icon: "frame", pin: 1 },
              { label: "Průvodce sestavou", icon: "wizard", pin: 2 },
              { label: "Štítky", icon: "tag", pin: null }
            ]
          }
        ]
      },
      {
        name: "Návrh sestavy",
        active: true,
        groups: [
          {
            name: "Seskupování a souhrny",
            items: [
              { label: "Seskupit a seřadit", icon: "sort", pin: 3 },
              { label: "Souhrny (Σ)", icon: "formula", pin: null }
            ]
          },
          {
            name: "Záhlaví a zápatí",
            items: [
              { label: "Čísla stránek", icon: "page", pin: null },
              { label: "Datum a čas", icon: "check", pin: null }
            ]
          },
          {
            name: "Ovládací prvky",
            items: [
              { label: "Textové pole (=Sum(...))", icon: "fx", pin: 4 },
              { label: "Seznam vlastností", icon: "para", pin: null }
            ]
          }
        ]
      },
      {
        name: "Vzhled stránky",
        groups: [
          {
            name: "Rozložení stránky",
            items: [
              { label: "Okraje / Orientace", icon: "rotate", pin: 5 },
              { label: "Velikost A4 / Sloupce", icon: "cols", pin: null }
            ]
          }
        ]
      },
      {
        name: "Náhled tisku",
        groups: [
          {
            name: "Tisk a export",
            items: [
              { label: "Tisk", icon: "print", pin: null },
              { label: "PDF nebo XPS", icon: "page", pin: null }
            ]
          }
        ]
      }
    ],
    bar: { label: "Zobrazení", text: "Zobrazení sestavy  |  Náhled tisku  |  Zobrazení rozložení  |  Návrhové zobrazení", pin: null },
    workspace: {
      left: {
        title: "Navigační podokno",
        items: [
          { label: "Dotaz: qPolozkyFaktury", pin: null },
          { label: "Sestava: rPrehled", pin: null }
        ]
      },
      center: {
        title: "Oddíly sestavy (Návrhové zobrazení)",
        items: [
          { label: "Záhlaví sestavy / Záhlaví stránky", pin: null },
          { label: "Záhlaví skupiny (seskupení podle kategorie)", pin: null },
          { label: "Podrobnosti (jednotlivé řádky záznamů)", pin: 6 },
          { label: "Zápatí skupiny / Zápatí sestavy (=Sum([Castka]))", pin: null }
        ]
      },
      right: {
        title: "Seskupit, seřadit a souhrny",
        items: [
          { label: "Seskupit podle: Zakaznik", pin: null },
          { label: "Seřadit podle: Datum (Od nejnovějších)", pin: null },
          { label: "Součty a počty v zápatí skupiny/sestavy", pin: null }
        ]
      }
    },
    callouts: [
      {
        pin: 1,
        path: "Vytvoření → Sestavy → Návrh sestavy",
        desc: "Otevře prázdnou návrhovou plochu sestavy pro přesné uspořádání tiskového výstupu, počítaných polí, záhlaví a grafických oddělovačů.",
        shortcut: ""
      },
      {
        pin: 2,
        path: "Vytvoření → Sestavy → Průvodce sestavou",
        desc: "Provede výběrem tabulky či dotazu, přidáním úrovní seskupení, řazením, volbou souhrnů (Suma, Průměr, Min, Max), rozložením a orientací stránky.",
        shortcut: ""
      },
      {
        pin: 3,
        path: "Návrh sestavy → Seskupování a souhrny → Seskupit a seřadit",
        desc: "Otevře spodní podokno, ve kterém nastavujete seskupovací pole (vytvoří Záhlaví/Zápatí skupiny), pořadí řazení i automatické mezisoučty.",
        shortcut: ""
      },
      {
        pin: 4,
        path: "Návrh sestavy → Ovládací prvky → Textové pole",
        desc: "Vloží počítané pole – v Zápatí skupiny nebo Zápatí sestavy vyhodnocuje agregace typu =Sum([Castka]) či =Count(*) (v Zápatí stránky agregační funkce nefungují).",
        shortcut: ""
      },
      {
        pin: 5,
        path: "Vzhled stránky → Rozložení stránky → Okraje / Orientace",
        desc: "Nastavení formátu A4, okrajů a orientace Na výšku / Na šířku, aby šířka sestavy v Náhledu tisku nepřetékala na další prázdný list.",
        shortcut: ""
      },
      {
        pin: 6,
        path: "Plocha návrhu → Oddíly sestavy",
        desc: "Sestava má 7 oddílů: Záhlaví/Zápatí sestavy (jednou v dokumentu), Záhlaví/Zápatí stránky (na každém listu), Záhlaví/Zápatí skupiny a Podrobnosti (každý záznam).",
        shortcut: ""
      }
    ]
  },

  {
    qid: 18,
    program: "MS Access",
    layout: "database",
    windowTitle: "Eshop_DB.accdb – Relace a Externí data",
    tabs: [
      {
        name: "Databázové nástroje",
        groups: [
          {
            name: "Relace",
            items: [
              { label: "Relace", icon: "rel", pin: 1 }
            ]
          }
        ]
      },
      {
        name: "Návrh relací",
        active: true,
        groups: [
          {
            name: "Relace",
            items: [
              { label: "Přidání tabulek", icon: "table", pin: null },
              { label: "Všechny relace", icon: "rel", pin: null }
            ]
          },
          {
            name: "Nástroje",
            items: [
              { label: "Úprava relací", icon: "check", pin: 2 },
              { label: "Sestava relací", icon: "report", pin: null }
            ]
          }
        ]
      },
      {
        name: "Externí data",
        groups: [
          {
            name: "Importovat a propojit",
            items: [
              { label: "Nový zdroj dat → Excel", icon: "table", pin: 3 },
              { label: "Nový zdroj dat → Access", icon: "db", pin: 4 },
              { label: "Textový soubor (.csv)", icon: "page", pin: null },
              { label: "Správce propojených tabulek", icon: "link", pin: 5 }
            ]
          },
          {
            name: "Exportovat",
            items: [
              { label: "Excel (.xlsx)", icon: "table", pin: 6 },
              { label: "PDF / Textový soubor", icon: "print", pin: null }
            ]
          }
        ]
      }
    ],
    bar: { label: "Relace", text: "Zakaznici (1) ─── (∞) Objednavky (1) ─── (∞) PolozkyObjednavky (∞) ─── (1) Produkty", pin: null },
    workspace: {
      left: {
        title: "Navigační podokno",
        items: [
          { label: "Zakaznici (lokální tabulka)", pin: null },
          { label: "PolozkyObjednavky (spojovací tabulka)", pin: null },
          { label: "Sklad_externi -> (propojená tabulka)", pin: null }
        ]
      },
      center: {
        title: "Okno Relace (1:1 · 1:N · M:N)",
        items: [
          { label: "1:1  Zamestnanci.ID_zam ─── Detail.ID_zam", pin: null },
          { label: "1:N  Zakaznici.ID_zak (1) ─── (∞) Objednavky.Zak_ID", pin: null },
          { label: "M:N  Objednavky ──< PolozkyObjednavky >── Produkty", pin: null }
        ]
      },
      right: {
        title: "Dialog Upravit relace",
        items: [
          { label: "[✓] Zajistit referenční integritu", pin: null },
          { label: "[ ] Kaskádově aktualizovat související pole", pin: null },
          { label: "[ ] Kaskádově odstranit související záznamy", pin: null }
        ]
      }
    },
    callouts: [
      {
        pin: 1,
        path: "Databázové nástroje → Relace → Relace",
        desc: "Otevře okno pro definici vazeb 1:1 (primární klíč na primární), 1:N (primární na cizí klíč) a rozklad vazby M:N přes třetí spojovací tabulku se dvěma relacemi 1:N.",
        shortcut: ""
      },
      {
        pin: 2,
        path: "Návrh relací → Nástroje → Úprava relací",
        desc: "Dvojklikem na čáru relace otevřete dialog, kde zapnete Referenční integritu (zabrání osiřelým záznamům) a případně kaskádovou aktualizaci či odstranění.",
        shortcut: ""
      },
      {
        pin: 3,
        path: "Externí data → Importovat a propojit → Nový zdroj dat → Excel",
        desc: "Spustí průvodce importem nebo propojením sešitu .xlsx: označíte první řádek jako záhlaví, upravíte datové typy sloupců a určíte primární klíč.",
        shortcut: ""
      },
      {
        pin: 4,
        path: "Externí data → Importovat a propojit → Nový zdroj dat → Access",
        desc: "Načte tabulky, dotazy, formuláře i sestavy z jiného souboru .accdb (celé s daty nebo jen strukturu), případně připojí sdílené tabulky ze serverové back-end databáze.",
        shortcut: ""
      },
      {
        pin: 5,
        path: "Externí data → Importovat a propojit → Správce propojených tabulek",
        desc: "Umožňuje zkontrolovat a aktualizovat cestu ke zdrojovým souborům propojených tabulek (v navigaci mají ikonu šipky), pokud byl zdrojový soubor přesunut.",
        shortcut: ""
      },
      {
        pin: 6,
        path: "Externí data → Exportovat → Excel (.xlsx)",
        desc: "Vyexportuje označenou tabulku, dotaz nebo sestavu do excelového sešitu .xlsx (volitelně se zachováním formátování a rozvržení) pro další zpracování.",
        shortcut: ""
      }
    ]
  },

  {
    qid: 19,
    program: "DaVinci Resolve / Audacity",
    layout: "timeline",
    windowTitle: "Maturitni_projekt.drp – Střižna (Edit)",
    tabs: [
      {
        name: "Soubor (Projekt)",
        groups: [
          {
            name: "Projekt a média",
            items: [
              { label: "Nový projekt (FPS / Rozlišení)", icon: "video", pin: 1 },
              { label: "Importovat média", icon: "layers", pin: null }
            ]
          },
          {
            name: "Převod a export",
            items: [
              { label: "Exportovat video (MP4 / MKV)", icon: "play", pin: 6 },
              { label: "Audacity: Exportovat audio", icon: "audio", pin: null }
            ]
          }
        ]
      },
      {
        name: "Úpravy (Časová osa)",
        active: true,
        groups: [
          {
            name: "Střih a úprava",
            items: [
              { label: "Výběr (A)", icon: "frame", pin: null },
              { label: "Žiletka / Rozdělit klip", icon: "cut", pin: 2 },
              { label: "Ripple smazat", icon: "cut", pin: null }
            ]
          },
          {
            name: "Zvuk a synchronizace",
            items: [
              { label: "Hlasitost & Keyframes", icon: "audio", pin: 5 },
              { label: "Normalizace / Odšumění", icon: "audio", pin: null }
            ]
          }
        ]
      },
      {
        name: "Efekty a titulky",
        groups: [
          {
            name: "Knihovna efektů",
            items: [
              { label: "Přechody videa (Prolnutí)", icon: "fxvid", pin: 3 },
              { label: "Barevné korekce / Filtry", icon: "fxvid", pin: null },
              { label: "Titulky / Vložit .SRT", icon: "type", pin: 4 }
            ]
          }
        ]
      },
      {
        name: "Renderování (Deliver)",
        groups: [
          {
            name: "Kodek a kontejner",
            items: [
              { label: "Kontejner MP4 · Kodek H.264", icon: "video", pin: null },
              { label: "Audio AAC · 48 kHz", icon: "audio", pin: null }
            ]
          }
        ]
      }
    ],
    bar: { label: "TC", text: "00:01:24:12  |  1920×1080 (Full HD) · 30 fps · 48 kHz / 24-bit", pin: null },
    workspace: {
      left: {
        title: "Knihovna médií a Efekty",
        items: [
          { label: "Klip_01_rozhovor.mp4 (H.264)", pin: null },
          { label: "Hudba_podkres.wav (48 kHz)", pin: null },
          { label: "Přechod: Křížové prolnutí", pin: null }
        ]
      },
      center: {
        title: "Časová osa (stopy V1/V2 a A1/A2)",
        items: [
          { label: "V2 [Titulky]: \"Maturitní projekt 2026\" (.srt)", pin: null },
          { label: "V1 [Video]: [Klip 01] ✂ [Prolnutí] [Klip 02]", pin: null },
          { label: "A1 [Hlas]: ▂▅▇▅▃▆ (mluvené slovo -6 dB)", pin: null },
          { label: "A2 [Hudba]: ▁▂▂▁▁▂ (hudební podkres -22 dB)", pin: null }
        ]
      },
      right: {
        title: "Inspektor (Vlastnosti klipu)",
        items: [
          { label: "Transformace (Pozice / Měřítko)", pin: null },
          { label: "Hlasitost & Klíčové snímky (Fade)", pin: null },
          { label: "Rychlost klipu (%)", pin: null }
        ]
      }
    },
    callouts: [
      {
        pin: 1,
        path: "Soubor → Nový projekt / Nastavení projektu",
        desc: "Před začátkem střihu nastavíte rozlišení (např. 1920×1080), snímkovou frekvenci (25/30/60 fps) a vzorkování zvuku (48 kHz), aby vše sedělo se zdrojem.",
        shortcut: ""
      },
      {
        pin: 2,
        path: "Úpravy → Střih a úprava → Žiletka / Rozdělit klip",
        desc: "Rozdělí video či audio klip v poloze přehrávací hlavy na časové ose; v Audacity slouží ke střihu označení úseku a Rozdělit (Ctrl+I) nebo Delete.",
        shortcut: "B / Ctrl+B"
      },
      {
        pin: 3,
        path: "Efekty a titulky → Knihovna efektů → Přechody videa",
        desc: "Přetažením přechodu (např. Křížové prolnutí / Cross Dissolve nebo stmívačka) mezi dva klipy na stopě V1 vytvoříte plynulé navázání obrazu či zvuku.",
        shortcut: ""
      },
      {
        pin: 4,
        path: "Efekty a titulky → Knihovna efektů → Titulky / Vložit .SRT",
        desc: "Vloží textové titulky na samostatnou horní stopu V2 nebo připojí časovanou titulkovou stopu ve formátu .srt.",
        shortcut: ""
      },
      {
        pin: 5,
        path: "Úpravy / Inspektor → Hlasitost & Keyframes",
        desc: "Hlas (A1) a hudbu (A2) vedete ve vlastních stopách; klíčovými snímky plynule ztlumíte hudbu pod řečí (Fade In/Out) a v Audacity přidáte Normalizaci či Odstranění šumu.",
        shortcut: ""
      },
      {
        pin: 6,
        path: "Soubor / Renderování → Exportovat video",
        desc: "Převede projekt do finálního formátu – zvolíte kontejner (.mp4, .mkv), video kodek (H.264/H.265/AV1) a datový tok (bitrate), pro samostatný zvuk pak bezztrátový WAV či komprimovaný MP3/AAC.",
        shortcut: "Ctrl+Shift+E (Audacity)"
      }
    ]
  },

  {
    qid: 20,
    program: "Webový prohlížeč",
    layout: "browser",
    windowTitle: "Školní portál – Chrome / Edge / Firefox",
    tabs: [
      {
        name: "Lišta karet & Navigace",
        active: true,
        groups: [
          {
            name: "Ovládání prohlížeče",
            items: [
              { label: "Nová karta", icon: "page", pin: 1 },
              { label: "Obnovit zavřenou kartu", icon: "rotate", pin: null },
              { label: "Připnout / Seskupit", icon: "layers", pin: null }
            ]
          },
          {
            name: "Záložky a Historie",
            items: [
              { label: "Přidat záložku (★)", icon: "bookmark", pin: 2 },
              { label: "Správce záložek (HTML)", icon: "bookmark", pin: null },
              { label: "Historie & Vymazat data", icon: "find", pin: 3 }
            ]
          }
        ]
      },
      {
        name: "Nabídka (⋮) & Zabezpečení",
        groups: [
          {
            name: "Soukromí a Doplňky",
            items: [
              { label: "Nové anonymní okno", icon: "incognito", pin: 4 },
              { label: "Rozšíření / Doplňky", icon: "ext", pin: 5 }
            ]
          },
          {
            name: "Nastavení prohlížeče",
            items: [
              { label: "Ochrana soukromí a zabezpečení", icon: "shield", pin: 6 },
              { label: "Správce hesel & Synchronizace", icon: "lock", pin: null }
            ]
          }
        ]
      }
    ],
    bar: { label: "https://", text: "🔒 skola.cz/studium  ·  Certifikát TLS platný · Zobrazit oprávnění webu", pin: null },
    workspace: {
      left: {
        title: "Lišta záložek & Nástroje",
        items: [
          { label: "Složka: Maturita / Zdroje", pin: null },
          { label: "Stažené soubory (Ctrl+J)", pin: null },
          { label: "Vývojářské nástroje (F12)", pin: null }
        ]
      },
      center: {
        title: "Vykreslená stránka (HTTP/HTTPS · jádro Blink/Gecko/WebKit)",
        items: [
          { label: "Zabezpečený přenos HTTPS (šifrovaný TLS kanál)", pin: null },
          { label: "Cookies & LocalStorage oddělené dle původu", pin: null },
          { label: "Ochrana před phishingem a DNS over HTTPS (DoH)", pin: null }
        ]
      },
      right: {
        title: "Oprávnění webu & Doplňky",
        items: [
          { label: "Kamera / Mikrofon / Poloha: Dotázat se", pin: null },
          { label: "Cookies třetích stran: Blokováno", pin: null },
          { label: "Správa přístupů nainstalovaných rozšíření", pin: null }
        ]
      }
    },
    callouts: [
      {
        pin: 1,
        path: "Lišta karet → Nová karta (+) / Znovu otevřít zavřenou",
        desc: "Otevírá a přepíná karty prohlížeče (Ctrl+W kartu zavře, Ctrl+Tab přepíná, Ctrl+Shift+T obnoví omylem zavřenou kartu); karty lze připínat i seskupovat.",
        shortcut: "Ctrl+T / Ctrl+Shift+T"
      },
      {
        pin: 2,
        path: "Adresní řádek (★) / Nabídka (⋮) → Záložky",
        desc: "Uloží adresu do složek záložek (Ctrl+D); ve Správci záložek (Ctrl+Shift+O) je organizujete, synchronizujete s účtem i exportujete či importujete jako soubor .html.",
        shortcut: "Ctrl+D / Ctrl+Shift+O"
      },
      {
        pin: 3,
        path: "Nabídka (⋮) → Historie → Vymazat údaje o prohlížení",
        desc: "Zobrazí přehled navštívených stránek s vyhledáváním a umožní smazat historii, mezipaměť (cache) i soubory cookies.",
        shortcut: "Ctrl+H / Ctrl+Shift+Del"
      },
      {
        pin: 4,
        path: "Nabídka (⋮) → Nové anonymní okno",
        desc: "Po zavření neukládá historii, cookies ani zadané údaje do zařízení (Edge InPrivate, Firefox Ctrl+Shift+P); neskrývá však provoz před poskytovatelem (ISP), školní sítí ani cílovým webem.",
        shortcut: "Ctrl+Shift+N"
      },
      {
        pin: 5,
        path: "Nabídka (⋮) → Rozšíření → Spravovat rozšíření",
        desc: "Instalace, povolování a kontrola oprávnění doplňků (blokátory reklam, správci hesel); v anonymním okně jsou rozšíření standardně vypnutá.",
        shortcut: ""
      },
      {
        pin: 6,
        path: "Nabídka (⋮) → Nastavení → Ochrana soukromí a zabezpečení",
        desc: "Bezpečnostní politika klienta: kontrola TLS certifikátu (zámek v adresním řádku), pravidla cookies 3. stran, oprávnění webů, ochrana proti phishingu a šifrované DNS (DoH).",
        shortcut: ""
      }
    ]
  },

  {
    qid: 21,
    program: "MS OneNote",
    layout: "ribbon",
    windowTitle: "Maturita_poznamky (OneDrive) – OneNote",
    tabs: [
      {
        name: "Domů",
        active: true,
        groups: [
          {
            name: "Základní text",
            items: [
              { label: "Písmo a Styly", icon: "style", pin: null },
              { label: "Odrážky / Číslování", icon: "para", pin: null }
            ]
          },
          {
            name: "Značky",
            items: [
              { label: "Značky (Úkol / Důležité)", icon: "tag", pin: 1 },
              { label: "Najít značky", icon: "find", pin: null }
            ]
          },
          {
            name: "Outlook",
            items: [
              { label: "Úkoly Outlooku", icon: "check", pin: 2 },
              { label: "Podrobnosti schůzky", icon: "mail", pin: null }
            ]
          }
        ]
      },
      {
        name: "Vložení",
        groups: [
          {
            name: "Tabulky a Soubory",
            items: [
              { label: "Tabulka", icon: "table", pin: 3 },
              { label: "Příloha / Výtisk souboru", icon: "page", pin: null },
              { label: "Excelová tabulka", icon: "table", pin: null }
            ]
          },
          {
            name: "Odkazy a Obrázky",
            items: [
              { label: "Odkaz", icon: "link", pin: 4 },
              { label: "Obrázky (OCR textu)", icon: "image", pin: null }
            ]
          },
          {
            name: "Stránky",
            items: [
              { label: "Šablony stránek", icon: "note", pin: 5 }
            ]
          }
        ]
      },
      {
        name: "Zobrazení a Historie",
        groups: [
          {
            name: "Prostředí a Verze",
            items: [
              { label: "Barva stránky / Linky", icon: "page", pin: null },
              { label: "Verze stránky / Koš", icon: "layers", pin: null },
              { label: "Propojené poznámky", icon: "link", pin: null }
            ]
          }
        ]
      },
      {
        name: "Soubor",
        groups: [
          {
            name: "Sdílení a Nastavení",
            items: [
              { label: "Sdílet (OneDrive)", icon: "globe", pin: 6 },
              { label: "Exportovat (.one / .pdf)", icon: "print", pin: null },
              { label: "Možnosti", icon: "shield", pin: null }
            ]
          }
        ]
      }
    ],
    bar: { label: "Blok", text: "Maturita_IT (OneDrive)  ›  Oddíl: Zápisky  ›  Stránka: Porada týmu", pin: null },
    workspace: {
      left: {
        title: "Poznámkové bloky a Oddíly",
        items: [
          { label: "Poznámkový blok (.one na OneDrivu)", pin: null },
          { label: "Oddíl: Teorie | Oddíl: Projekty", pin: null }
        ]
      },
      center: {
        title: "Plátno stránky (kontejnery poznámek)",
        items: [
          { label: "[✓] Úkol: Připravit podklady (Ctrl+1)", pin: null },
          { label: "Tabulka harmonogramu + odkaz [[Harmonogram]]", pin: null },
          { label: "Vložené podrobnosti schůzky z MS Outlook", pin: null }
        ]
      },
      right: {
        title: "Stránky a Podstránky",
        items: [
          { label: "Hlavní stránka: Přehled projektu", pin: null },
          { label: "  ↳ Podstránka: Zápis ze schůzky", pin: null },
          { label: "+ Přidat stránku / Výchozí šablona", pin: null }
        ]
      }
    },
    callouts: [
      {
        pin: 1,
        path: "Domů → Značky → Značky / Najít značky",
        desc: "Přiřazuje poznámkám sémantické značky (Úkol přes Ctrl+1, Důležité přes Ctrl+2, Otázka přes Ctrl+3); funkce Najít značky pak sestaví souhrn všech označených bodů.",
        shortcut: "Ctrl+1 / Ctrl+2"
      },
      {
        pin: 2,
        path: "Domů → Outlook → Úkoly Outlooku / Podrobnosti schůzky",
        desc: "Propojení s MS Outlook: vloží do poznámky téma, čas a účastníky schůzky z kalendáře nebo označený řádek synchronizuje jako úkol Outlooku s praporkem.",
        shortcut: "Ctrl+Shift+1"
      },
      {
        pin: 3,
        path: "Vložení → Tabulky → Tabulka / Excelová tabulka",
        desc: "Vloží tabulku pro přehledné třídění údajů (stisk Tab za prvním slovem vytvoří tabulku ihned při psaní) nebo vloží živý list Excelu.",
        shortcut: ""
      },
      {
        pin: 4,
        path: "Vložení → Odkazy → Odkaz",
        desc: "Vytvoří hypertextový odkaz na webovou adresu, soubor nebo na jinou stránku či oddíl v poznámkovém bloku (zápis [[Název stránky]] odkaz založí okamžitě).",
        shortcut: "Ctrl+K"
      },
      {
        pin: 5,
        path: "Vložení → Stránky → Šablony stránek",
        desc: "Otevře galerii předpřipravených šablon (Poznámky ze schůzky, Studijní zápis) a dovolí nastavit vlastní rozvržení jako výchozí šablonu pro nové stránky oddílu.",
        shortcut: ""
      },
      {
        pin: 6,
        path: "Soubor → Sdílet / Exportovat / Možnosti",
        desc: "Uloží blok na OneDrive nebo SharePoint a nasdílí jej týmu s právy pro úpravy či čtení v reálném čase; export (.one, .pdf, .docx) a nastavení prostředí najdete rovněž na kartě Soubor.",
        shortcut: ""
      }
    ]
  },

  {
    qid: 22,
    program: "MS PowerPoint",
    layout: "ribbon",
    windowTitle: "Obhajoba_projektu.pptx – PowerPoint",
    tabs: [
      {
        name: "Domů",
        active: true,
        groups: [
          {
            name: "Snímky",
            items: [
              { label: "Nový snímek", icon: "slide", pin: 1 },
              { label: "Rozložení", icon: "grid", pin: null },
              { label: "Oddíl", icon: "layers", pin: null }
            ]
          },
          {
            name: "Písmo a Odstavec",
            items: [
              { label: "Písmo (min. 24 pt)", icon: "font", pin: null },
              { label: "Odrážky (6×6)", icon: "para", pin: null }
            ]
          }
        ]
      },
      {
        name: "Návrh",
        groups: [
          {
            name: "Motivy a Varianty",
            items: [
              { label: "Motivy", icon: "style", pin: 2 },
              { label: "Varianty", icon: "style", pin: null }
            ]
          },
          {
            name: "Přizpůsobit",
            items: [
              { label: "Velikost snímku (16:9)", icon: "rotate", pin: 3 },
              { label: "Formát pozadí", icon: "image", pin: null }
            ]
          }
        ]
      },
      {
        name: "Zobrazení",
        groups: [
          {
            name: "Zobrazení prezentace",
            items: [
              { label: "Normální", icon: "slide", pin: null },
              { label: "Řazení snímků", icon: "grid", pin: 4 },
              { label: "Stránka poznámek", icon: "note", pin: null }
            ]
          },
          {
            name: "Zobrazení předlohy",
            items: [
              { label: "Předloha snímků", icon: "layers", pin: 5 }
            ]
          }
        ]
      },
      {
        name: "Soubor",
        groups: [
          {
            name: "Šablony a Nastavení",
            items: [
              { label: "Nový (Šablony)", icon: "page", pin: null },
              { label: "Uložit jako → Šablona (.potx)", icon: "page", pin: 6 },
              { label: "Možnosti", icon: "shield", pin: null }
            ]
          }
        ]
      }
    ],
    bar: { label: "Snímek", text: "Snímek 2 z 10  |  Rozložení: Nadpis a obsah  |  Poměr stran: 16:9", pin: null },
    workspace: {
      left: {
        title: "Podokno miniatur snímků",
        items: [
          { label: "1. Úvodní snímek (Nadpis)", pin: null },
          { label: "2. Cíl práce (pravidlo 6×6)", pin: null },
          { label: "3. Shrnutí (Dva obsahy)", pin: null }
        ]
      },
      center: {
        title: "Plátno snímku (16:9)",
        items: [
          { label: "Stručný nadpis snímku (min. 32–40 pt)", pin: null },
          { label: "• Heslovité odrážky (max. 6 řádků × 6 slov)", pin: null },
          { label: "• Dostatečný kontrast textu vůči pozadí", pin: null }
        ]
      },
      right: {
        title: "Poznámky lektora (dolní podokno)",
        items: [
          { label: "Podrobný scénář řeči jen pro prezentujícího", pin: null }
        ]
      }
    },
    callouts: [
      {
        pin: 1,
        path: "Domů → Snímky → Nový snímek / Rozložení",
        desc: "Vloží nový snímek a umožní zvolit předdefinované rozložení zástupných symbolů (Úvodní, Nadpis a obsah, Dva obsahy, Porovnání) pro čistou strukturu.",
        shortcut: "Ctrl+M"
      },
      {
        pin: 2,
        path: "Návrh → Motivy",
        desc: "Aplikuje jednotnou paletu barev, typografii a efekty na všechny snímky prezentace tak, aby vizuální styl zůstal konzistentní.",
        shortcut: ""
      },
      {
        pin: 3,
        path: "Návrh → Přizpůsobit → Velikost snímku",
        desc: "Přepíná poměr stran mezi širokoúhlým 16:9 (moderní displeje a projektory) a starším 4:3, případně vlastní velikost pro tisk.",
        shortcut: ""
      },
      {
        pin: 4,
        path: "Zobrazení → Zobrazení prezentace → Řazení snímků",
        desc: "Zobrazí všechny snímky v přehledné mřížce miniatur pro rychlou kontrolu stavby prezentace, přesouvání snímků i práci s oddíly.",
        shortcut: ""
      },
      {
        pin: 5,
        path: "Zobrazení → Zobrazení předlohy → Předloha snímků",
        desc: "Hlavní předloha (Slide Master): úpravou nejvyššího snímku vlevo hromadně změníte písma, logo, pozadí či číslování všech navázaných rozložení.",
        shortcut: ""
      },
      {
        pin: 6,
        path: "Soubor → Uložit jako → Šablona aplikace PowerPoint (.potx)",
        desc: "Uloží připravenou předlohu a motiv jako znovupoužitelnou šablonu .potx (na rozdíl od standardní prezentace .pptx nebo přímého předvádění .ppsx); obecné předvolby najdete v Soubor → Možnosti.",
        shortcut: ""
      }
    ]
  },

  {
    qid: 23,
    program: "MS PowerPoint",
    layout: "ribbon",
    windowTitle: "Produkt_demo.pptx – PowerPoint",
    tabs: [
      {
        name: "Vložení",
        groups: [
          {
            name: "Objekty a Média",
            items: [
              { label: "Obrázky / SmartArt", icon: "image", pin: null },
              { label: "Graf / Tabulka", icon: "chart", pin: null },
              { label: "Video / Zvuk", icon: "video", pin: null }
            ]
          },
          {
            name: "Odkazy",
            items: [
              { label: "Odkaz", icon: "link", pin: 1 },
              { label: "Akce (Přejít na snímek)", icon: "play", pin: null }
            ]
          }
        ]
      },
      {
        name: "Přechody",
        groups: [
          {
            name: "Přechod na tento snímek",
            items: [
              { label: "Morfing / Zeslabit / Stírat", icon: "slide", pin: 2 }
            ]
          },
          {
            name: "Časování",
            items: [
              { label: "Při kliknutí / Po čase", icon: "check", pin: null },
              { label: "Použít u všech", icon: "layers", pin: null }
            ]
          }
        ]
      },
      {
        name: "Animace",
        active: true,
        groups: [
          {
            name: "Animace",
            items: [
              { label: "Úvodní / Zvýraznění / Závěrečné", icon: "anim", pin: 3 }
            ]
          },
          {
            name: "Rozšířené možnosti animací",
            items: [
              { label: "Přidat animaci", icon: "anim", pin: null },
              { label: "Podokno animací", icon: "layers", pin: 4 }
            ]
          },
          {
            name: "Časování",
            items: [
              { label: "Spustit / Doba trvání", icon: "play", pin: null }
            ]
          }
        ]
      },
      {
        name: "Prezentace",
        groups: [
          {
            name: "Spustit prezentaci",
            items: [
              { label: "Od začátku", icon: "play", pin: 5 },
              { label: "Od aktuálního snímku", icon: "play", pin: null }
            ]
          },
          {
            name: "Nastavit a Monitory",
            items: [
              { label: "Nastavit prezentaci", icon: "shield", pin: null },
              { label: "Zobrazení prezentujícího", icon: "frame", pin: null }
            ]
          }
        ]
      },
      {
        name: "Soubor",
        groups: [
          {
            name: "Exportovat",
            items: [
              { label: "Vytvořit PDF / XPS", icon: "print", pin: 6 },
              { label: "Vytvořit video (.mp4)", icon: "video", pin: null },
              { label: "Zabalit prezentaci", icon: "layers", pin: null }
            ]
          }
        ]
      }
    ],
    bar: { label: "Prezentace", text: "Spustit: F5 (od začátku) / Shift+F5 (aktuální)  |  Prezentující: Alt+F5", pin: null },
    workspace: {
      left: {
        title: "Miniatury snímků",
        items: [
          { label: "★ 1. Rozcestník (odkazy na snímky)", pin: null },
          { label: "★ 2. Srovnání dat (přechod Morfing)", pin: null }
        ]
      },
      center: {
        title: "Plátno snímku (Animace a Objekty)",
        items: [
          { label: "[1] Nadpis – Úvodní: Objevit se", pin: null },
          { label: "[2] Graf / SmartArt – Zvýraznění", pin: null },
          { label: "[Tlačítko akce] → Snímek 1 / Webová URL", pin: null }
        ]
      },
      right: {
        title: "Podokno animací",
        items: [
          { label: "1 🖱 Nadpis (Při kliknutí, 0,5 s)", pin: null },
          { label: "2 ⏱ Graf (Po předchozí, 0,75 s)", pin: null },
          { label: "3 ⚡ Video (Aktivační událost)", pin: null }
        ]
      }
    },
    callouts: [
      {
        pin: 1,
        path: "Vložení → Odkazy → Odkaz / Akce",
        desc: "Vloží hypertextový odkaz na webovou stránku, soubor nebo konkrétní snímek (Místo v tomto dokumentu); tlačítko Akce umožní skok či spuštění programu při kliknutí.",
        shortcut: "Ctrl+K"
      },
      {
        pin: 2,
        path: "Přechody → Přechod na tento snímek",
        desc: "Nastavuje přechodový efekt při vstupu na celý snímek (např. Zeslabit či plynulý Morfing) a vpravo dobu trvání i automatický posun Po čase.",
        shortcut: ""
      },
      {
        pin: 3,
        path: "Animace → Animace / Rozšířené možnosti → Přidat animaci",
        desc: "Animuje jednotlivé objekty ve 4 skupinách (Úvodní, Zvýrazňující, Závěrečné, Dráhy pohybu); druhou animaci stejnému objektu přidáte přes Přidat animaci.",
        shortcut: ""
      },
      {
        pin: 4,
        path: "Animace → Rozšířené možnosti → Podokno animací",
        desc: "Otevře boční časovou osu animací snímku, kde měníte pořadí, spouštění (Při kliknutí / S předchozí / Po předchozí), zpoždění i Aktivační události.",
        shortcut: ""
      },
      {
        pin: 5,
        path: "Prezentace → Spustit prezentaci / Nastavit prezentaci",
        desc: "Spustí projekci (F5 od začátku, Shift+F5 od aktuálního snímku); v Nastavit prezentaci nastavíte smyčku do stisknutí Esc, kiosek i Zobrazení prezentujícího na dvou monitorech.",
        shortcut: "F5 / Shift+F5"
      },
      {
        pin: 6,
        path: "Soubor → Exportovat",
        desc: "Vyexportuje prezentaci do PDF/XPS (pro tisk a sdílení bez rozhození písem), do videa .mp4 (včetně časování a komentáře), do samospustitelného .ppsx nebo do balíčku pro přenos.",
        shortcut: ""
      }
    ]
  }
);
