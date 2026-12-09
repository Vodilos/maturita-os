window.AS_GUIDES = window.AS_GUIDES || [];

/* ===== 1. Druhy softwaru, licence, autorská práva, nápověda, ochrana dat ===== */
window.AS_GUIDES.push({
  qid: 1,
  program: "Windows & Licence",
  layout: "window",
  windowTitle: "Soubor / Účet, Nápověda a Zabezpečení Windows",
  tabs: [
    {
      name: "Soubor (Office)",
      active: true,
      groups: [
        {
          name: "Účet a licence",
          items: [
            { label: "Informace o produktu (Typ licence)", icon: "shield", pin: 1 },
            { label: "Správa aktivace a aktualizací", icon: "check", pin: null },
            { label: "O aplikaci (Autorská práva)", icon: "help", pin: null }
          ]
        },
        {
          name: "Informace → Zamknout dokument",
          items: [
            { label: "Zašifrovat heslem (AES)", icon: "lock", pin: 2 },
            { label: "Omezit úpravy / Označit jako konečné", icon: "shield", pin: null }
          ]
        }
      ]
    },
    {
      name: "Nápověda",
      groups: [
        {
          name: "Odborná pomoc a podpora",
          items: [
            { label: "Nápověda (F1)", icon: "help", pin: 3 },
            { label: "Kontaktovat podporu", icon: "mail", pin: null },
            { label: "Školení a novinky", icon: "toc", pin: null }
          ]
        },
        {
          name: "Vyhledání funkce",
          items: [
            { label: "Řekněte mi, co chcete udělat", icon: "find", pin: null }
          ]
        }
      ]
    },
    {
      name: "Nastavení Windows",
      groups: [
        {
          name: "Soukromí a zabezpečení",
          items: [
            { label: "Zabezpečení Windows (Defender)", icon: "shield", pin: 4 },
            { label: "Šifrování zařízení / BitLocker", icon: "lock", pin: null }
          ]
        },
        {
          name: "Účty a zálohování",
          items: [
            { label: "Zálohování Windows / Historie souborů", icon: "layers", pin: 5 },
            { label: "Nainstalované aplikace", icon: "grid", pin: null }
          ]
        }
      ]
    }
  ],
  bar: { label: "Hledat", text: "Řekněte mi / Otevřít nápovědu (F1) nebo Zabezpečení Windows…", pin: null },
  workspace: {
    left: {
      title: "Druhy SW a licence",
      items: [
        { label: "Systémový vs. Aplikační software", pin: null },
        { label: "EULA / OEM / FPP / Open Source (GPL, MIT, CC)", pin: 6 }
      ]
    },
    center: {
      title: "Právní rámec a ochrana dat",
      items: [
        { label: "Autorský zákon č. 121/2000 Sb. (osobnostní a majetková práva)", pin: null },
        { label: "Zálohování 3-2-1 a GDPR (ochrana osobních údajů)", pin: null }
      ]
    }
  },
  callouts: [
    { pin: 1, path: "Soubor → Účet → Informace o produktu", desc: "Zobrazení typu licence (předplatné Microsoft 365, trvalá FPP/OEM, multilicence) a stavu aktivace produktu.", shortcut: "" },
    { pin: 2, path: "Soubor → Informace → Zamknout dokument → Zašifrovat heslem", desc: "Zabezpečení dokumentu šifrováním AES-256 proti neoprávněnému otevření; zapomenuté heslo nelze obnovit.", shortcut: "" },
    { pin: 3, path: "Nápověda → Nápověda", desc: "Vestavěná i online kontextová nápověda aplikace, dokumentace postupů a kontakt na technickou podporu.", shortcut: "F1" },
    { pin: 4, path: "Start → Nastavení → Soukromí a zabezpečení → Zabezpečení Windows", desc: "Antivirová ochrana Microsoft Defender, brána firewall, kontrola aplikací a nastavení UAC.", shortcut: "Win+I" },
    { pin: 5, path: "Nastavení → Účty → Zálohování Windows / Historie souborů", desc: "Nastavení zálohování na externí disk či cloud OneDrive podle pravidla 3-2-1 (3 kopie, 2 média, 1 mimo lokalitu).", shortcut: "" },
    { pin: 6, path: "Dokumentace SW / O aplikaci → Licenční ujednání (EULA)", desc: "Rozlišení proprietárních licencí (OEM, FPP, předplatné), svobodného softwaru (GNU GPL, MIT) a licencí Creative Commons dle zákona č. 121/2000 Sb.", shortcut: "" }
  ]
});

/* ===== 2. MS Word – nastavení, typografie, písmo, odstavce, sloupce, styly, rozvržení, záhlaví/zápatí ===== */
window.AS_GUIDES.push({
  qid: 2,
  program: "Microsoft Word",
  layout: "ribbon",
  windowTitle: "Referat_typografie.docx – Word",
  tabs: [
    {
      name: "Domů",
      active: true,
      groups: [
        {
          name: "Písmo",
          items: [
            { label: "Písmo, řez, velikost, indexy", icon: "font", pin: 1 },
            { label: "Barva a zvýraznění textu", icon: "type", pin: null }
          ]
        },
        {
          name: "Odstavec",
          items: [
            { label: "Zarovnání, řádkování, mezery", icon: "para", pin: 2 },
            { label: "Zobrazit vše (¶)", icon: "check", pin: 3 }
          ]
        },
        {
          name: "Styly",
          items: [
            { label: "Normální / Nadpis 1 / Nadpis 2", icon: "style", pin: 4 }
          ]
        }
      ]
    },
    {
      name: "Rozložení",
      groups: [
        {
          name: "Vzhled stránky",
          items: [
            { label: "Okraje", icon: "page", pin: null },
            { label: "Orientace a Velikost", icon: "rotate", pin: null },
            { label: "Sloupce", icon: "cols", pin: 5 },
            { label: "Konce (stránky / oddílu)", icon: "grid", pin: null }
          ]
        }
      ]
    },
    {
      name: "Vložení",
      groups: [
        {
          name: "Záhlaví a zápatí",
          items: [
            { label: "Záhlaví / Zápatí", icon: "page", pin: 6 },
            { label: "Číslo stránky", icon: "toc", pin: null }
          ]
        }
      ]
    },
    {
      name: "Soubor",
      groups: [
        {
          name: "Nastavení programu",
          items: [
            { label: "Možnosti (Automatické opravy, Jednotky)", icon: "check", pin: null }
          ]
        }
      ]
    }
  ],
  bar: { label: "Pravítko", text: "Levý okraj 2,5 cm · Odsazení 1. řádku 1,25 cm · Pravý okraj 2,5 cm", pin: null },
  workspace: {
    center: {
      title: "Stránka dokumentu (A4)",
      items: [
        { label: "Záhlaví nahoře / Zápatí dole (aktivace dvojklikem v okraji stránky)", pin: null },
        { label: "Pevná mezera v jednoznakových předložkách: v°lese (Ctrl+Shift+Mezerník)", pin: null }
      ]
    }
  },
  callouts: [
    { pin: 1, path: "Domů → Písmo (spouštěč dialogu)", desc: "Nastavení rodiny písma (patkové pro tisk, bezpatkové pro nadpisy/obrazovku), řezu, velikosti, proložení a horního/dolního indexu.", shortcut: "Ctrl+D" },
    { pin: 2, path: "Domů → Odstavec (spouštěč dialogu)", desc: "Zarovnání (do bloku s dělením slov), odsazení prvního řádku, řádkování (1,15–1,5), mezery před/za odstavcem a kontrola vdov a sirotků.", shortcut: "" },
    { pin: 3, path: "Domů → Odstavec → Zobrazit vše (¶)", desc: "Zobrazení netisknutelných znaků pro kontrolu typografie dle ČSN 01 6910 (dvojité mezery, prázdné odstavce, pevné mezery Ctrl+Shift+Mezerník).", shortcut: "Ctrl+*" },
    { pin: 4, path: "Domů → Styly → Galerie stylů", desc: "Použití a hromadná úprava pojmenovaných stylů odstavce (Normální, Nadpis 1–3) pro jednotný vzhled a generování osnovy.", shortcut: "Ctrl+Shift+N" },
    { pin: 5, path: "Rozložení → Vzhled stránky → Sloupce (a Okraje)", desc: "Nastavení okrajů stránky (běžně 2,5 cm), orientace, formátu A4 a rozdělení textu do novinových sloupců včetně konce sloupce (Ctrl+Shift+Enter).", shortcut: "" },
    { pin: 6, path: "Vložení → Záhlaví a zápatí → Záhlaví / Zápatí", desc: "Vložení opakujícího se textu či polí na horní a dolní okraj stránky (lze vyvolat i dvojklikem do okraje; volba Jiné na první stránce).", shortcut: "" }
  ]
});

/* ===== 3. MS Word – šablony, export a import dat, tabulátory, tabulky ===== */
window.AS_GUIDES.push({
  qid: 3,
  program: "Microsoft Word",
  layout: "ribbon",
  windowTitle: "Sablona_nabidky.dotx – Word",
  tabs: [
    {
      name: "Vložení",
      active: true,
      groups: [
        {
          name: "Tabulky",
          items: [
            { label: "Tabulka (Vložit / Kreslit / Převést text)", icon: "table", pin: 1 }
          ]
        },
        {
          name: "Text",
          items: [
            { label: "Objekt → Text ze souboru (Import)", icon: "link", pin: null }
          ]
        }
      ]
    },
    {
      name: "Rozložení tabulky",
      groups: [
        {
          name: "Řádky, sloupce a sloučení",
          items: [
            { label: "Vložit nad/pod, vlevo/vpravo", icon: "table", pin: null },
            { label: "Sloučit / Rozdělit buňky", icon: "grid", pin: 2 }
          ]
        },
        {
          name: "Data",
          items: [
            { label: "Opakovat řádky záhlaví / Seřadit", icon: "sort", pin: 3 },
            { label: "Vzorec (=SUM(ABOVE))", icon: "fx", pin: null }
          ]
        }
      ]
    },
    {
      name: "Domů",
      groups: [
        {
          name: "Odstavec",
          items: [
            { label: "Odstavec → Tabulátory…", icon: "para", pin: 4 },
            { label: "Zobrazit netisknutelné znaky (→)", icon: "check", pin: null }
          ]
        }
      ]
    },
    {
      name: "Soubor",
      groups: [
        {
          name: "Šablony a Export",
          items: [
            { label: "Uložit jako → Šablona Wordu (.dotx)", icon: "style", pin: 5 },
            { label: "Exportovat → Vytvořit PDF/XPS", icon: "print", pin: 6 },
            { label: "Otevřít (.rtf, .txt, .pdf, .odt)", icon: "find", pin: null }
          ]
        }
      ]
    }
  ],
  bar: { label: "Pravítko", text: "⊢ Levý 2 cm    ⊥ Na střed 8 cm    ⊣ Desetinný 14 cm (kliknutím na pravítko vložíte zarážku)", pin: null },
  workspace: {
    center: {
      title: "Pracovní plocha – tabulka a tabulátory",
      items: [
        { label: "Tabulka: nový řádek na konci přidáte klávesou Tab · Vzorec v tabulce aktualizujte F9", pin: null },
        { label: "Tabulátory s vodicími znaky: Položka ………………… 150 Kč", pin: null }
      ]
    }
  },
  callouts: [
    { pin: 1, path: "Vložení → Tabulky → Tabulka", desc: "Vložení nové tabulky výběrem v mřížce nebo převod strukturovaného textu odděleného tabulátory/středníky příkazem Převést text na tabulku.", shortcut: "" },
    { pin: 2, path: "Rozložení tabulky → Sloučení → Sloučit / Rozdělit buňky", desc: "Úprava struktury označených buněk; vzhled, ohraničení a stínování se nastavuje na sousední kontextové kartě Návrh tabulky.", shortcut: "" },
    { pin: 3, path: "Rozložení tabulky → Data → Opakovat řádky záhlaví / Seřadit / Vzorec", desc: "Automatické opakování hlavičky na každé stránce, abecední/číselné řazení a jednoduché výpočty (např. =SUM(ABOVE)).", shortcut: "" },
    { pin: 4, path: "Domů → Odstavec (spouštěč) → Tabulátory…", desc: "Přesné zadání zarážek (vlevo, na střed, vpravo, desetinný) a vodicích znaků (tečky, pomlčky, podtržítko); zarážky lze vkládat i kliknutím na vodorovné pravítko.", shortcut: "" },
    { pin: 5, path: "Soubor → Uložit jako → Šablona Wordu (*.dotx)", desc: "Uložení dokumentu jako šablony s předdefinovanými styly a záhlavím; po otevření .dotx se vytvoří nový nezávislý dokument .docx.", shortcut: "" },
    { pin: 6, path: "Soubor → Exportovat → Vytvořit dokument PDF/XPS", desc: "Export do přenositelného PDF nebo uložení jako .rtf, .txt či .odt; import externího textu provádí Vložení → Text → Objekt → Text ze souboru.", shortcut: "" }
  ]
});

/* ===== 4. MS Word – vkládání objektů, hypertextový odkaz, záložky, křížový odkaz ===== */
window.AS_GUIDES.push({
  qid: 4,
  program: "Microsoft Word",
  layout: "ribbon",
  windowTitle: "Dokument_objekty.docx – Word",
  tabs: [
    {
      name: "Vložení",
      active: true,
      groups: [
        {
          name: "Ilustrace",
          items: [
            { label: "Obrázky (z tohoto zařízení / online)", icon: "image", pin: 1 },
            { label: "Obrazce (tvary)", icon: "layers", pin: 2 },
            { label: "Graf a SmartArt", icon: "chart", pin: 3 }
          ]
        },
        {
          name: "Odkazy",
          items: [
            { label: "Odkaz (Hypertextový odkaz)", icon: "link", pin: 4 },
            { label: "Záložka a Křížový odkaz", icon: "toc", pin: 5 }
          ]
        },
        {
          name: "Text a Symboly",
          items: [
            { label: "Textové pole", icon: "frame", pin: null },
            { label: "Rovnice a Symbol (©, Ω, —)", icon: "type", pin: 6 }
          ]
        }
      ]
    },
    {
      name: "Formát obrázku",
      groups: [
        {
          name: "Uspořádat a Velikost",
          items: [
            { label: "Zalamování textu (V textu / Čtverec)", icon: "para", pin: null },
            { label: "Oříznout a Pozice", icon: "image", pin: null }
          ]
        }
      ]
    }
  ],
  bar: { label: "Obtékání", text: "Formát obrázku → Zalamování textu: V textu · Čtverec · Těsně · Za textem · Před textem", pin: null },
  workspace: {
    center: {
      title: "Stránka dokumentu s objekty",
      items: [
        { label: "Vložený obrázek s ikonou Možnosti rozložení vpravo nahoře", pin: null },
        { label: "Klikatelný odkaz (Ctrl + kliknutí) → externí URL nebo Záložka v dokumentu", pin: null }
      ]
    }
  },
  callouts: [
    { pin: 1, path: "Vložení → Ilustrace → Obrázky", desc: "Vložení rastrového obrázku; na kontextové kartě Formát obrázku → Uspořádat → Zalamování textu nastavíte obtékání kolem textu.", shortcut: "" },
    { pin: 2, path: "Vložení → Ilustrace → Obrazce (a Text → Textové pole)", desc: "Vložení vektorových tvarů (šipky, bubliny, diagramy) a plovoucích textových polí s možností propojit přetékající text.", shortcut: "" },
    { pin: 3, path: "Vložení → Ilustrace → Graf / SmartArt", desc: "Vložení datového grafu s vloženou excelovou tabulkou nebo předpřipraveného organizačního a procesního schématu SmartArt.", shortcut: "" },
    { pin: 4, path: "Vložení → Odkazy → Odkaz", desc: "Vytvoření hypertextového odkazu na webovou adresu (https://), e-mail, soubor nebo na nadpis či záložku uvnitř dokumentu.", shortcut: "Ctrl+K" },
    { pin: 5, path: "Vložení → Odkazy → Záložka / Křížový odkaz", desc: "Záložka pojmenuje konkrétní místo v textu; Křížový odkaz vloží dynamický odkaz na nadpis, záložku či titulek obrázku (aktualizace F9).", shortcut: "" },
    { pin: 6, path: "Vložení → Symboly → Rovnice / Symbol", desc: "Zápis matematických vzorců editorem rovnic a vkládání speciálních znaků (©, ™, ±, pomlčka —), které chybí na klávesnici.", shortcut: "Alt+=" }
  ]
});

/* ===== 5. MS Word – strukturovaný dokument (obsah, rejstřík, seznam obrázků, poznámka pod čarou, číslování) ===== */
window.AS_GUIDES.push({
  qid: 5,
  program: "Microsoft Word",
  layout: "ribbon",
  windowTitle: "Maturitni_prace.docx – Word",
  tabs: [
    {
      name: "Reference",
      active: true,
      groups: [
        {
          name: "Obsah",
          items: [
            { label: "Obsah (Automatický obsah)", icon: "toc", pin: 1 },
            { label: "Aktualizovat tabulku (F9)", icon: "check", pin: null }
          ]
        },
        {
          name: "Poznámky pod čarou",
          items: [
            { label: "Vložit poznámku pod čarou", icon: "para", pin: 2 },
            { label: "Vložit vysvětlivku", icon: "type", pin: null }
          ]
        },
        {
          name: "Titulky",
          items: [
            { label: "Vložit titulek / Seznam obrázků", icon: "image", pin: 3 }
          ]
        },
        {
          name: "Rejstřík",
          items: [
            { label: "Označit položku / Vložit rejstřík", icon: "find", pin: 4 }
          ]
        }
      ]
    },
    {
      name: "Vložení",
      groups: [
        {
          name: "Záhlaví a zápatí",
          items: [
            { label: "Číslo stránky", icon: "page", pin: 5 },
            { label: "Formátovat čísla stránek…", icon: "style", pin: null }
          ]
        }
      ]
    },
    {
      name: "Rozložení",
      groups: [
        {
          name: "Vzhled stránky",
          items: [
            { label: "Konce → Konce oddílů (Další stránka)", icon: "rotate", pin: 6 }
          ]
        }
      ]
    }
  ],
  bar: { label: "Navigace", text: "Zobrazení → Navigační podokno (osnova dokumentu generovaná ze stylů Nadpis 1–3)", pin: null },
  workspace: {
    left: {
      title: "Navigační podokno (Ctrl+F)",
      items: [
        { label: "1. Úvod (Nadpis 1)", pin: null },
        { label: "2. Metodika (Nadpis 1)", pin: null },
        { label: "2.1 Postup (Nadpis 2)", pin: null }
      ]
    },
    center: {
      title: "Struktura vícestránkové práce",
      items: [
        { label: "Oddíl 1: Titulní list a Obsah (bez čísla) → Konec oddílu → Oddíl 2: Text od str. 1", pin: null },
        { label: "1 Poznámka pod čarou oddělená vodorovnou linkou na spodku stránky", pin: null }
      ]
    }
  },
  callouts: [
    { pin: 1, path: "Reference → Obsah → Obsah", desc: "Automatické vygenerování obsahu ze stylů Nadpis 1–3; po úpravě stránek celý obsah přepočítáte klávesou F9 (Aktualizovat tabulku).", shortcut: "F9" },
    { pin: 2, path: "Reference → Poznámky pod čarou → Vložit poznámku pod čarou", desc: "Vloží horní index do textu a vlastní poznámku na konec téže stránky (Vysvětlivka se řadí až na konec dokumentu nebo oddílu).", shortcut: "Alt+Ctrl+F" },
    { pin: 3, path: "Reference → Titulky → Vložit titulek / Vložit seznam obrázků", desc: "Automatické číslování obrázků a tabulek (Obrázek 1…) a následné vygenerování jejich přehledového seznamu s čísly stran.", shortcut: "" },
    { pin: 4, path: "Reference → Rejstřík → Označit položku / Vložit rejstřík", desc: "Označení klíčových pojmů v textu (vloží skryté pole XE) a vygenerování abecedního věcného rejstříku na závěr dokumentu.", shortcut: "Alt+Shift+X" },
    { pin: 5, path: "Vložení → Záhlaví a zápatí → Číslo stránky", desc: "Vložení automatického čísla stránky do záhlaví či zápatí a volba formátu (1, 2, 3 nebo i, ii, iii) či počáteční hodnoty.", shortcut: "" },
    { pin: 6, path: "Rozložení → Vzhled stránky → Konce → Konce oddílů", desc: "Rozdělení práce na oddíly; po vypnutí volby Propojit s předchozím v zápatí zůstane titulní list a obsah bez viditelného čísla stránky.", shortcut: "" }
  ]
});

/* ===== 6. MS Word – hromadná korespondence, formuláře, korektor pravopisu, najít a nahradit ===== */
window.AS_GUIDES.push({
  qid: 6,
  program: "Microsoft Word",
  layout: "ribbon",
  windowTitle: "Pozvanka_hromadna.docx – Word",
  tabs: [
    {
      name: "Korespondence",
      active: true,
      groups: [
        {
          name: "Spustit hromadnou korespondenci",
          items: [
            { label: "Spustit korespondenci (Dopisy/Štítky)", icon: "mail", pin: 1 },
            { label: "Vybrat příjemce (Excel / CSV)", icon: "table", pin: 2 }
          ]
        },
        {
          name: "Zápis a vložení polí",
          items: [
            { label: "Vložit slučovací pole («Jméno»)", icon: "link", pin: 3 },
            { label: "Náhled výsledků", icon: "find", pin: null }
          ]
        },
        {
          name: "Dokončit",
          items: [
            { label: "Dokončit a sloučit (Tisk / Upravit)", icon: "print", pin: null }
          ]
        }
      ]
    },
    {
      name: "Revize",
      groups: [
        {
          name: "Kontrola pravopisu",
          items: [
            { label: "Editor / Pravopis a gramatika (F7)", icon: "check", pin: 4 },
            { label: "Jazyk → Nastavit jazyk kontroly", icon: "type", pin: null },
            { label: "Sledování změn", icon: "para", pin: null }
          ]
        }
      ]
    },
    {
      name: "Domů",
      groups: [
        {
          name: "Úpravy",
          items: [
            { label: "Najít (Ctrl+F) / Nahradit (Ctrl+H)", icon: "find", pin: 5 }
          ]
        }
      ]
    },
    {
      name: "Vývojář",
      groups: [
        {
          name: "Ovládací prvky (Formuláře)",
          items: [
            { label: "Textové pole / Zaškrtávací políčko / Seznam", icon: "grid", pin: 6 },
            { label: "Omezit úpravy (Vyplňování formulářů)", icon: "lock", pin: null }
          ]
        }
      ]
    }
  ],
  bar: { label: "Korespondence", text: "Zdroj dat: Seznam_ucastniku.xlsx · Záznam: ◄ 1 / 48 ► · «Oslovení» «Příjmení»", pin: null },
  workspace: {
    center: {
      title: "Hlavní dokument / Formulář",
      items: [
        { label: "Slučovací pole: Vážený pane «Příjmení», zveme Vás na termín «Datum».", pin: null },
        { label: "Formulářový prvek obsahu: [✓] Souhlasím se zpracováním údajů", pin: null }
      ]
    }
  },
  callouts: [
    { pin: 1, path: "Korespondence → Spustit hromadnou korespondenci", desc: "Volba typu výstupu (Dopisy, E-mailové zprávy, Obálky, Štítky) při generování personalizovaných dokumentů.", shortcut: "" },
    { pin: 2, path: "Korespondence → Vybrat příjemce → Použít existující seznam", desc: "Připojení datového zdroje (tabulka Excel .xlsx, .csv nebo Access) se sloupci jmen a adres.", shortcut: "" },
    { pin: 3, path: "Korespondence → Vložit slučovací pole → Dokončit a sloučit", desc: "Vložení polí ze zdroje dat do textu, ověření pomocí Náhled výsledků a vygenerování výsledných dokumentů či tisku.", shortcut: "" },
    { pin: 4, path: "Revize → Kontrola pravopisu → Editor (Pravopis a gramatika)", desc: "Kontrola překlepů (červená vlnovka) a gramatiky (modrá čára), změna jazyka kontroly a přidávání pojmů do vlastního slovníku.", shortcut: "F7" },
    { pin: 5, path: "Domů → Úpravy → Nahradit", desc: "Hromadné hledání a nahrazování slov, formátů i speciálních znaků (^p konec odstavce, ^t tabulátor, odstranění dvojitých mezer); samotné hledání Ctrl+F.", shortcut: "Ctrl+H" },
    { pin: 6, path: "Vývojář → Ovládací prvky → Prvky obsahu (Formuláře)", desc: "Vložení textových polí, zaškrtávacích políček a rozbalovacích seznamů; uzamčení zbytku textu přes Omezit úpravy → Vyplňování formulářů.", shortcut: "" }
  ]
});

/* ===== 7. Propagační materiály – MS Publisher a Adobe InDesign ===== */
window.AS_GUIDES.push({
  qid: 7,
  program: "Adobe InDesign / MS Publisher",
  layout: "panels",
  windowTitle: "Plakat_A4.indd – Adobe InDesign / MS Publisher",
  tabs: [
    {
      name: "Soubor (InDesign)",
      active: true,
      groups: [
        {
          name: "Dokument a Tiskový výstup",
          items: [
            { label: "Nový → Dokument… (A4, Okraje, Spadávka 3 mm)", icon: "page", pin: 1 },
            { label: "Umístit… (Ctrl+D) – vložení grafiky/textu", icon: "image", pin: 2 },
            { label: "Exportovat… (Tiskové PDF, CMYK, ořezové značky)", icon: "print", pin: 3 }
          ]
        }
      ]
    },
    {
      name: "Okna & Rozvržení",
      groups: [
        {
          name: "Stránky a vodicí prvky",
          items: [
            { label: "Okna → Stránky (A-Vzorová stránka)", icon: "layers", pin: 4 },
            { label: "Rozvržení → Okraje a sloupce", icon: "grid", pin: null }
          ]
        },
        {
          name: "Barvy a Obtékání",
          items: [
            { label: "Okna → Vzorníky (CMYK vs. RGB)", icon: "style", pin: null },
            { label: "Okna → Obtékání textu", icon: "para", pin: null }
          ]
        }
      ]
    },
    {
      name: "MS Publisher (Karty)",
      groups: [
        {
          name: "Vložení a Návrh stránky",
          items: [
            { label: "Domů / Vložení → Nakreslit textové pole", icon: "frame", pin: 5 },
            { label: "Zobrazení → Stránka předlohy", icon: "cols", pin: null },
            { label: "Textové pole → Vytvořit propojení (zřetězení)", icon: "link", pin: null }
          ]
        }
      ]
    }
  ],
  bar: { label: "Ovládací lišta", text: "X: 10 mm  Y: 10 mm  Š: 190 mm  V: 277 mm · Spadávka: 3 mm · Tisk: CMYK (300 DPI)", pin: null },
  workspace: {
    left: {
      title: "Nástroje (Toolbox)",
      items: [
        { label: "Výběr (V) / Přímý výběr (A)", pin: null },
        { label: "Text (T) a Obdélníkový rámeček (F) – zřetězení [+]", pin: 6 }
      ]
    },
    center: {
      title: "Plátno stránky (A4 + červený okraj spadávky)",
      items: [
        { label: "Spadávka 3 mm (Bleed) za okrajem stránky pro bezokrajový ořez v tiskárně", pin: null },
        { label: "Zřetězené textové rámečky automaticky přelévají text mezi sloupci", pin: null }
      ]
    },
    right: {
      title: "Panely: Stránky / Vazby / Vlastnosti",
      items: [
        { label: "Vazby (Links): odkazované obrázky s kontrolou 300 PPI a CMYK", pin: null }
      ]
    }
  },
  callouts: [
    { pin: 1, path: "Soubor → Nový → Dokument…", desc: "Nastavení rozměru (A4, A5, DL), okrajů, sloupců a hlavně spadávky (Bleed) 3 mm, aby grafika po ořezu neměla bílé okraje.", shortcut: "Ctrl+N" },
    { pin: 2, path: "Soubor → Umístit… (InDesign) / Vložení → Obrázky (Publisher)", desc: "Vložení obrázků ve vysokém rozlišení (min. 300 DPI pro tisk); InDesign soubory pouze linkuje v panelu Vazby.", shortcut: "Ctrl+D" },
    { pin: 3, path: "Soubor → Exportovat… → Adobe PDF (Tisk)", desc: "Export propagačního materiálu do tiskového PDF v barevném prostoru CMYK (ne RGB) se zapnutou spadávkou a ořezovými značkami.", shortcut: "Ctrl+E" },
    { pin: 4, path: "Okna → Stránky → A-Vzorová stránka", desc: "Úprava vzorové stránky (Master Page), jejíž logo, patička či čísla stránek se automaticky zobrazí na všech propojených stranách.", shortcut: "F12" },
    { pin: 5, path: "MS Publisher: Domů / Vložení → Nakreslit textové pole", desc: "V Publisheru (přístupnější alternativa InDesignu) se letáky a brožury skládají z textových a obrázkových rámečků a šablon.", shortcut: "" },
    { pin: 6, path: "Panel Nástroje (vlevo): Text (T) a Obdélníkový rámeček (F)", desc: "Všechny prvky v DTP leží v rámečcích; kliknutím na červený znak [+] propojíte přetékající text do dalšího textového rámečku.", shortcut: "T / F" }
  ]
});

/* ===== 8. MS Excel – nastavení, prostředí, popis sešitu, editace a adresace buňky, formát, správce názvů ===== */
window.AS_GUIDES.push({
  qid: 8,
  program: "Microsoft Excel",
  layout: "ribbon",
  windowTitle: "Sesit1.xlsx – Excel",
  tabs: [
    {
      name: "Domů",
      active: true,
      groups: [
        {
          name: "Zarovnání a Písmo",
          items: [
            { label: "Zalomit text / Sloučit a zarovnat na střed", icon: "para", pin: null }
          ]
        },
        {
          name: "Číslo",
          items: [
            { label: "Formát čísla (Měna, Procenta, Datum)", icon: "formula", pin: 1 },
            { label: "Vlastní formát buněk (Ctrl+1)", icon: "style", pin: null }
          ]
        },
        {
          name: "Úpravy",
          items: [
            { label: "Vymazat (Obsah / Formáty / Vše)", icon: "check", pin: null }
          ]
        }
      ]
    },
    {
      name: "Vzorce",
      groups: [
        {
          name: "Definované názvy",
          items: [
            { label: "Správce názvů (Ctrl+F3)", icon: "toc", pin: 2 },
            { label: "Definovat název", icon: "type", pin: null }
          ]
        }
      ]
    },
    {
      name: "Soubor",
      groups: [
        {
          name: "Nastavení Excelu",
          items: [
            { label: "Možnosti (Obecné, Vzorce, Upřesnit)", icon: "check", pin: 3 },
            { label: "Uložit jako (.xlsx / .xlsm)", icon: "page", pin: null }
          ]
        }
      ]
    }
  ],
  bar: { label: "B2  |  fx", text: "=B2*$C$1   (F4 přepíná relativní B2 → absolutní $B$2 → smíšenou B$2 / $B2)", pin: 4 },
  workspace: {
    center: {
      title: "List1 – mřížka buněk (sloupce A, B, C… × řádky 1, 2, 3…)",
      items: [
        { label: "Aktivní buňka B2 (editace F2, potvrzení Enter, zrušení Esc; rozsah A1:C10)", pin: 5 },
        { label: "Ouška listů a Stavový řádek dole: [+ List1 | List2] (přepínání Ctrl+PgUp/PgDn)", pin: 6 }
      ]
    }
  },
  callouts: [
    { pin: 1, path: "Domů → Číslo → Formát čísla / Formát buněk", desc: "Nastavení zobrazení hodnoty (Obecné, Číslo, Měna, Procenta, Datum, Text, Vlastní 0,00 \"Kč\") bez změny samotných dat v buňce.", shortcut: "Ctrl+1" },
    { pin: 2, path: "Vzorce → Definované názvy → Správce názvů", desc: "Pojmenování buněk a oblastí (např. sazba_DPH místo $C$1), jejich úprava a mazání pro srozumitelné vzorce napříč listy.", shortcut: "Ctrl+F3" },
    { pin: 3, path: "Soubor → Možnosti", desc: "Globální nastavení prostředí: výchozí písmo, počet listů nového sešitu, styl odkazů (A1 vs. R1C1), vlastní seznamy a chování klávesy Enter.", shortcut: "" },
    { pin: 4, path: "Pole názvů (vlevo) + Řádek vzorců (fx)", desc: "Pole názvů ukazuje adresu nebo pojmenování výběru; řádek fx zobrazuje skutečný vzorec, kde F4 přepíná relativní, absolutní ($A$1) a smíšenou (A$1/$A1) adresaci.", shortcut: "F4" },
    { pin: 5, path: "Pracovní plocha → Aktivní buňka", desc: "Dvojklik nebo F2 umožní upravit stávající obsah bez přepsání; zápis rozsahu A1:C10, výčet A1;C10, odkaz na jiný list List2!A1.", shortcut: "F2" },
    { pin: 6, path: "Dolní lišta → Ouška listů a Stavový řádek", desc: "Přidání (+), přejmenování, přesun a barva oušek listů v sešitu .xlsx; stavový řádek vpravo dole okamžitě ukazuje Součet, Průměr a Počet označených buněk.", shortcut: "Ctrl+PgDn" }
  ]
});

/* ===== 9. MS Excel – posloupnosti, řady, ochrana dat, podmíněné formátování, tisk, oblast tisku ===== */
window.AS_GUIDES.push({
  qid: 9,
  program: "Microsoft Excel",
  layout: "ribbon",
  windowTitle: "Vyuctovani_tisk.xlsx – Excel",
  tabs: [
    {
      name: "Domů",
      active: true,
      groups: [
        {
          name: "Styly",
          items: [
            { label: "Podmíněné formátování", icon: "style", pin: 1 }
          ]
        },
        {
          name: "Úpravy",
          items: [
            { label: "Vyplnit → Řada…", icon: "grid", pin: 2 }
          ]
        }
      ]
    },
    {
      name: "Rozložení stránky",
      groups: [
        {
          name: "Vzhled stránky",
          items: [
            { label: "Oblast tisku → Nastavit oblast tisku", icon: "print", pin: 3 },
            { label: "Tisk názvů (Řádky opakovat nahoře)", icon: "cols", pin: 4 },
            { label: "Okraje a Orientace", icon: "page", pin: null }
          ]
        },
        {
          name: "Přizpůsobit velikost",
          items: [
            { label: "Šířka: 1 stránka", icon: "rotate", pin: null }
          ]
        }
      ]
    },
    {
      name: "Revize",
      groups: [
        {
          name: "Zabezpečení",
          items: [
            { label: "Zamknout list", icon: "lock", pin: 5 },
            { label: "Zamknout sešit", icon: "shield", pin: null }
          ]
        }
      ]
    },
    {
      name: "Zobrazení",
      groups: [
        {
          name: "Zobrazení sešitu",
          items: [
            { label: "Náhled konců stránek", icon: "page", pin: null }
          ]
        }
      ]
    }
  ],
  bar: { label: "Tisk (Ctrl+P)", text: "Soubor → Tisk: Aktivní listy / Výběr · Měřítko: Přizpůsobit všechny sloupce na jednu stránku", pin: null },
  workspace: {
    center: {
      title: "Pracovní list – řady a tisková oblast",
      items: [
        { label: "Úchyt vyplnění (pravý dolní roh buňky [+]) → tažením generuje řadu / kopíruje vzorec", pin: 6 },
        { label: "Modré čárkované hranice v Náhledu konců stránek vymezují stránkování tisku", pin: null }
      ]
    }
  },
  callouts: [
    { pin: 1, path: "Domů → Styly → Podmíněné formátování", desc: "Dynamické zvýraznění buněk podle hodnoty či vzorce (Pravidla zvýraznění, Datové pruhy, Barevné škály, Sady ikon) a úprava priorit ve Správě pravidel.", shortcut: "" },
    { pin: 2, path: "Domů → Úpravy → Vyplnit → Řada…", desc: "Přesné generování lineárních či geometrických řad a kalendářních posloupností zadáním kroku a konečné hodnoty.", shortcut: "" },
    { pin: 3, path: "Rozložení stránky → Vzhled stránky → Oblast tisku", desc: "Určení konkrétního rozsahu buněk k tisku (ostatní data na listu se nevytisknou); náhled a volbu měřítka na 1 stránku zobrazí Ctrl+P.", shortcut: "Ctrl+P" },
    { pin: 4, path: "Rozložení stránky → Vzhled stránky → Tisk názvů", desc: "Nastavení řádků záhlaví (Řádky opakovat nahoře) nebo sloupců vlevo, aby se hlavička opakovala na každém vytištěném listu.", shortcut: "" },
    { pin: 5, path: "Revize → Zabezpečení → Zamknout list / Zamknout sešit", desc: "Ochrana vzorců a struktury heslem (výchozí stav buněk je Uzamčena v Ctrl+1 → Zámek; vstupním buňkám je nutné zámek předem zrušit).", shortcut: "" },
    { pin: 6, path: "Výběr buňky → Úchyt vyplnění (+) v pravém dolním rohu", desc: "Tažením vytvoříte řadu (1, 2 → 3, 4…, dny, měsíce); přidržením Ctrl přepnete kopírování na řadu, dvojklikem vyplníte až po konec sousední tabulky.", shortcut: "" }
  ]
});

/* ===== 10. MS Excel – tvorba a vyhodnocení vzorce, funkce mat./stat./log., vnořování, ověření dat ===== */
window.AS_GUIDES.push({
  qid: 10,
  program: "Microsoft Excel",
  layout: "ribbon",
  windowTitle: "Analyza_vzorcu.xlsx – Excel",
  tabs: [
    {
      name: "Vzorce",
      active: true,
      groups: [
        {
          name: "Knihovna funkcí",
          items: [
            { label: "Vložit funkci (fx / Shift+F3)", icon: "fx", pin: 1 },
            { label: "Automatické shrnutí (Σ, Alt+=)", icon: "formula", pin: 2 },
            { label: "Logické (KDYŽ, A, NEBO) / Mat. / Stat.", icon: "grid", pin: 3 }
          ]
        },
        {
          name: "Závislosti vzorců",
          items: [
            { label: "Předchůdci / Následníci", icon: "link", pin: null },
            { label: "Vyhodnotit vzorec (krokování)", icon: "check", pin: 4 }
          ]
        }
      ]
    },
    {
      name: "Data",
      groups: [
        {
          name: "Datové nástroje",
          items: [
            { label: "Ověření dat (Seznam, Celé číslo…)", icon: "shield", pin: 5 }
          ]
        }
      ]
    }
  ],
  bar: { label: "fx", text: "=KDYŽ(A(B2>=50; C2=\"Ano\"); \"Splnil\"; KDYŽ(B2>=40; \"Oprava\"; \"Nesplnil\"))", pin: 6 },
  workspace: {
    center: {
      title: "Pracovní list – kontrola chyb a ověření vstupů",
      items: [
        { label: "Chybové hodnoty: #DĚLENÍ_NULOU!, #HODNOTA!, #ODKAZ!, #NÁZEV?, ##### (úzký sloupec)", pin: null },
        { label: "Buňka s Ověřením dat [▼]: uživatel vybírá pouze z povoleného rozbalovacího seznamu", pin: null }
      ]
    }
  },
  callouts: [
    { pin: 1, path: "Vzorce → Knihovna funkcí → Vložit funkci", desc: "Průvodce výběrem matematických (SUMA, ZAOKROUHLIT, SUMIF) i statistických (PRŮMĚR, MIN, MAX, POČET, COUNTIF) funkcí s nápovědou argumentů.", shortcut: "Shift+F3" },
    { pin: 2, path: "Vzorce (nebo Domů) → Automatické shrnutí (Σ)", desc: "Okamžité vložení funkce =SUMA(...) nebo PRŮMĚR/POČET/MAX/MIN pro přilehlou souvislou řadu čísel.", shortcut: "Alt+=" },
    { pin: 3, path: "Vzorce → Knihovna funkcí → Logické", desc: "Funkce KDYŽ (IF), A (AND), NEBO (OR), IFERROR a vnořování funkcí (jedna funkce uvnitř argumentu druhé pro víceúrovňové větvení).", shortcut: "" },
    { pin: 4, path: "Vzorce → Závislosti vzorců → Vyhodnotit vzorec", desc: "Krokové vyhodnocení vnořených výpočtů po jednotlivých podvýrazech a trasování šipek Předchůdci / Následníci pro ladění chyb.", shortcut: "" },
    { pin: 5, path: "Data → Datové nástroje → Ověření dat", desc: "Omezení vstupních hodnot (rozbalovací Seznam, rozsah čísel/data, vlastní vzorec) s vlastní vstupní zprávou a chybovým varováním.", shortcut: "" },
    { pin: 6, path: "Řádek vzorců (fx)", desc: "Vzorce vždy začínají znakem =; v českém Excelu se argumenty oddělují středníkem (;), textové řetězce v uvozovkách \"\" a závorky se barevně párují.", shortcut: "" }
  ]
});

/* ===== 11. MS Excel – funkce data a času, textové funkce, vyhledávací funkce ===== */
window.AS_GUIDES.push({
  qid: 11,
  program: "Microsoft Excel",
  layout: "ribbon",
  windowTitle: "Vyhledavani_text_datum.xlsx – Excel",
  tabs: [
    {
      name: "Vzorce",
      active: true,
      groups: [
        {
          name: "Knihovna funkcí",
          items: [
            { label: "Datum a čas (DNES, NYNÍ, ROK, DATEDIF)", icon: "page", pin: 1 },
            { label: "Text (ZLEVA, ZPRAVA, ČÁST, CONCAT, NAJÍT)", icon: "type", pin: 2 },
            { label: "Vyhledávací (SVYHLEDAT, XLOOKUP, INDEX)", icon: "find", pin: 3 },
            { label: "Vložit funkci (Shift+F3)", icon: "fx", pin: null }
          ]
        }
      ]
    },
    {
      name: "Data",
      groups: [
        {
          name: "Datové nástroje",
          items: [
            { label: "Text do sloupců / Dynamické doplňování (Ctrl+E)", icon: "cols", pin: 4 }
          ]
        }
      ]
    }
  ],
  bar: { label: "fx", text: "=SVYHLEDAT(A2; Cenik!$A$2:$D$50; 3; NEPRAVDA)", pin: 5 },
  workspace: {
    center: {
      title: "Datum jako sériové číslo & Vyhledávací tabulka",
      items: [
        { label: "Datum = celé číslo (1 = 1. 1. 1900), čas = desetinná část dne (0,5 = 12:00)", pin: null },
        { label: "Chyba #N/A u SVYHLEDAT: hledaný klíč v tabulce neexistuje nebo chybí 4. argument NEPRAVDA (0)", pin: null }
      ]
    }
  },
  callouts: [
    { pin: 1, path: "Vzorce → Knihovna funkcí → Datum a čas", desc: "Funkce DNES(), NYNÍ() (přepočet F9), ROK/MĚSÍC/DEN, DATUM, DENTÝDNE a NETWORKDAYS (počet pracovních dnů mezi daty).", shortcut: "" },
    { pin: 2, path: "Vzorce → Knihovna funkcí → Text", desc: "Zpracování řetězců: ZLEVA, ZPRAVA, ČÁST (MID), DÉLKA, NAJÍT/HLEDAT, spojování CONCAT/TEXTJOIN, PROČISTIT (TRIM), VELKÁ/MALÁ.", shortcut: "" },
    { pin: 3, path: "Vzorce → Knihovna funkcí → Vyhledávací a referenční", desc: "Klasické SVYHLEDAT (VLOOKUP) a VVYHLEDAT, moderní XLOOKUP (hledá i doleva, má ošetření nenalezení) a dvojice INDEX + POZVYHLEDAT (MATCH).", shortcut: "" },
    { pin: 4, path: "Data → Datové nástroje → Text do sloupců / Dynamické doplňování", desc: "Rozdělení textu podle oddělovače nebo automatické rozpoznání vzoru (Ctrl+E např. pro oddělení jména a příjmení) bez psaní vzorců.", shortcut: "Ctrl+E" },
    { pin: 5, path: "Řádek vzorců (fx)", desc: "U SVYHLEDAT(co; kde; sloupec; NEPRAVDA) zafixujte oblast tabulky absolutně ($A$2:$D$50 klávesou F4) a pro přesnou shodu zadejte NEPRAVDA (0).", shortcut: "F4" }
  ]
});

/* ===== 12. MS Excel – rozsáhlá tabulka, ukotvení příček, filtrování, třídění, kriteriální tabulka, DB funkce ===== */
window.AS_GUIDES.push({
  qid: 12,
  program: "Microsoft Excel",
  layout: "ribbon",
  windowTitle: "Evidence_zakazek_rozsahla.xlsx – Excel",
  tabs: [
    {
      name: "Data",
      active: true,
      groups: [
        {
          name: "Seřadit a filtrovat",
          items: [
            { label: "Seřadit (víceúrovňové třídění)", icon: "sort", pin: 1 },
            { label: "Filtr (Automatický filtr Ctrl+Shift+L)", icon: "filter", pin: 2 },
            { label: "Upřesnit (Rozšířený filtr)", icon: "find", pin: 3 }
          ]
        }
      ]
    },
    {
      name: "Zobrazení",
      groups: [
        {
          name: "Okno",
          items: [
            { label: "Ukotvit příčky (horní řádek / 1. sloupec)", icon: "lock", pin: 4 },
            { label: "Rozdělit okno", icon: "cols", pin: null }
          ]
        }
      ]
    },
    {
      name: "Vzorce",
      groups: [
        {
          name: "Knihovna funkcí",
          items: [
            { label: "Databázové funkce (DSUMA, DPRŮMĚR, DPOČET)", icon: "fx", pin: 5 }
          ]
        }
      ]
    },
    {
      name: "Vložení",
      groups: [
        {
          name: "Tabulky",
          items: [
            { label: "Tabulka (Ctrl+T) + Vložit průřez", icon: "table", pin: null }
          ]
        }
      ]
    }
  ],
  bar: { label: "fx", text: "=DSUMA(A5:F500; \"Cena\"; A1:C3)   [Kriteriální tabulka: AND v jednom řádku, OR na dalším řádku]", pin: 6 },
  workspace: {
    center: {
      title: "Kriteriální tabulka (nahoře) + Rozsáhlá databázová tabulka (dole)",
      items: [
        { label: "Kriteriální oblast A1:C3: přesné názvy sloupců (Obor | Stav | Cena) + podmínky (>1000)", pin: null },
        { label: "Ukotvený řádek hlavičky s šipkami filtru [▼] zůstává viditelný při posouvání tisíců řádků", pin: null }
      ]
    }
  },
  callouts: [
    { pin: 1, path: "Data → Seřadit a filtrovat → Seřadit", desc: "Jednoúrovňové (A→Z, Z→A) i víceúrovňové třídění podle více kritérií současně bez rozdělení souvisejících sloupců řádku.", shortcut: "" },
    { pin: 2, path: "Data → Seřadit a filtrovat → Filtr", desc: "Zapnutí rozbalovacích šipek automatického filtru v záhlaví tabulky pro filtrování podle hodnot, textových masek, číselných podmínek i barvy.", shortcut: "Ctrl+Shift+L" },
    { pin: 3, path: "Data → Seřadit a filtrovat → Upřesnit", desc: "Rozšířený filtr řízený kriteriální tabulkou (podmínky v témže řádku = AND, v dalším řádku = OR) s možností zkopírovat výsledek na jiné místo.", shortcut: "" },
    { pin: 4, path: "Zobrazení → Okno → Ukotvit příčky", desc: "Zafixování horního řádku hlavičky, prvního sloupce nebo oblasti nad a vlevo od aktivní buňky pro pohodlnou orientaci v rozsáhlých tabulkách.", shortcut: "" },
    { pin: 5, path: "Vzorce → Knihovna funkcí → Vložit funkci → Databáze", desc: "Databázové funkce DSUMA (DSUM), DPRŮMĚR (DAVERAGE), DPOČET (DCOUNT), DMAX a DMIN vyhodnocují záznamy splňující podmínky v kriteriální tabulce.", shortcut: "" },
    { pin: 6, path: "Řádek vzorců (fx)", desc: "Syntaxe =DSUMA(databáze; pole; kritéria): databáze včetně záhlaví, pole jako název sloupce v uvozovkách či index, kritéria odkaz na kriteriální tabulku.", shortcut: "" }
  ]
});
