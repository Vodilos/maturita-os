# Maturita IT (OS, AS a PRG) – příprava, živý editor kódu a zkouška nanečisto

Offline webová aplikace pro přípravu na maturitní zkoušku oboru **18-20-M/01 Informační technologie** ze tří předmětů: **Operační systémy (OS, 20 okruhů)**, **Aplikační software (AS, 23 okruhů)** a praktické maturity z **Programování (PRG, 12 okruhů)**, doplněná o samostatnou záložku **Editor (`#/editor`)** s volným pískovištěm (`C`, `HTML + JS`, `PHP + XHTML Web`), barevným zvýrazněním syntaxe, živým spouštěním při psaní a exportem celého projektu do `.zip`.

## Spuštění
- **Online (GitHub Pages):** `https://vodilos.github.io/maturita-os/`
- **Offline z disku:** stačí otevřít soubor [`dist/maturita_os.html`](dist/maturita_os.html) v libovolném prohlížeči.

## Předměty a pokrytá témata
- **Operační systémy (OS · 20 okruhů · 280 kvízových otázek):** architektura a správa OS, MS-DOS, Windows 11, Linux a mobilní systémy.
- **Aplikační software (AS · 23 okruhů · 322 kvízových otázek · 23 vizuálních průvodců + obrázky v textu):**
  - *Obecné & licence:* druhy softwaru, licenční modely, autorská práva, nápověda a ochrana dat.
  - *MS Word & DTP:* nastavení a typografická pravidla, styly, šablony, tabulátory a tabulky, vkládání objektů, strukturovaný dokument, hromadná korespondence, formuláře a DTP tvorba propagačních materiálů (MS Publisher, Adobe InDesign).
  - *MS Excel:* prostředí a adresace, posloupnosti a podmíněné formátování, vzorce a funkce (matematické, logické, textové, datum/čas, vyhledávací, databázové), rozsáhlé tabulky, grafy a kontingenční tabulky.
  - *MS Access:* návrh databáze (ERD) a tabulek, filtrace a dotazy, formuláře, sestavy, relace `1:1`/`1:N`/`M:N` a import/export s Excelem.
  - *Web, média & prezentace:* editace zvuku a videa, webový klient a bezpečnost, zpracování informací (MS OneNote a spolupráce s Outlookem) a MS PowerPoint (tvorba snímků, šablony, animace, export).
- **Programování (PRG · 12 praktických okruhů · 168 kvízových otázek · 12 vizuálních průvodců · živý editor kódu):**
  - *C – výpočty:* struktura programu v jazyce C, komentáře, kontrola vstupů (`scanf`), cyklus `do-while`, rovinné útvary (čtverec, obdélník, kruh, trojúhelník), prostorová tělesa a výběrové menu `switch-case`.
  - *JS – výpočty:* HTML formulář, výběr útvaru/tělesa (`select`), dynamické zobrazení vzorců, kontrola vstupů v JavaScriptu a modelové zadání 1 (C + JS).
  - *XHTML & CSS:* validní XHTML syntaxe (`DOCTYPE`, uzavřené tagy), úvodní rozcestník, Varianta A (pevná šířka a vodorovné horní menu) a Varianta B (fluidní layout dle okna a svislé boční menu).
  - *PHP & Web:* PHP modularizace (`menu.php`, `paticka.php` přes `include`/`require`), copyright a jméno autora na podstránkách, práce s obrázky a modelové zadání 2 (XHTML + CSS + JS + PHP).

## Funkce
- **Přepínač předmětů OS / AS / PRG:** v horní liště okamžitě přepnete mezi předměty; pokrok, poznámky, rozpracovaný kód, kvíz i hlasové nahrávky se ukládají odděleně.
- **Samostatná záložka Editor (`#/editor`) a volné pískoviště:** rychlé přepínání mezi **Volným pískovištěm** (*Jazyk C*, *HTML + JS*, *PHP + XHTML Web* s možností přidávat i mazat vlastní soubory) a **Maturitními úlohami PRG 1–12** s automatickým ukládáním do prohlížeče.
- **Živý editor kódu jako ve VS Code / CodePenu:** barevné zvýraznění syntaxe pro `C`, `JS`, `HTML/XHTML`, `CSS` i `PHP` (světlý i tmavý motiv), chytré psaní (automatické uzavírání závorek, uvozovek i HTML/PHP tagů, chytrý `Enter`, `Tab`/`Shift+Tab`, přepínání komentářů `Ctrl+/`), automatické živé spouštění při psaní (~350 ms, lze pozastavit), průběžná diagnostika chyb s čísly řádků a skokem na chybu, přepínání rozložení (vedle sebe / pod sebou), režim celé obrazovky (`Esc` pro návrat) a export celého projektu do `.zip` (`maturita-prg-projekt.zip`).
- **Kontrola zadání a režimy startu (PRG):** režimy *Prázdný soubor (od nuly)*, *Základní kostra* a *Načíst vzorové řešení*, klientský interpret jazyka C (`scanf`/`printf`/`do-while`/`switch`) se skutečnou interaktivní konzolí (terminálem s krokovým čtením vstupů při každém `scanf`, psaním přímo za výzvou programu, historií šipkami `↑`/`↓` a rychlým opakováním posledních vstupů), živý sandbox náhled HTML+JS a offline simulátor PHP (`include`, `date('Y')`, `varianta-a.php` / `varianta-b.php` se zobrazením obrázků) včetně automatické kontroly splnění požadavků zadání.
- **Podrobné osnovy a vizuální obrázky přímo v textu:** rozdělení do časových bloků, čtenářský náhled, obrázky rozhraní („Kde to v programu najít“) vložené přímo do jednotlivých bloků AS i PRG, kopírovatelné karty kódu v PRG, vlastní úpravy i poznámky a export do `.docx`, `.md` i `.zip`.
- **Zkouška nanečisto (ústní i praktická):** pro OS/AS losování otázky a časovač 15 min přípravy + 15 min projevu; pro PRG praktická zkouška u PC s volitelnou délkou (120 / 180 / 240 min či vlastní), checklistem požadavků, vestavěným editorem a následnou obhajobou.
- **Kvíz a Leitnerovo opakování:** procvičování po okruzích, mix všech okruhů předmětu i opakování vlastních chyb (`ABCD`, `Pravda / Nepravda`, `Kartička`) s rozloženým opakováním a správou vlastních otázek.
- **Pokrok a statistiky:** přehled nacvičení, úspěšnost v kvízu a export/import společné zálohy do JSON (zpětně kompatibilní se staršími zálohami OS i OS+AS; uchovává i soubory z Editoru).

## Soukromí a ukládání dat
Aplikace nemá žádný server ani databázi. Všechny vaše úpravy osnov, poznámky, rozpracovaný kód i soubory z Editoru (pískoviště), pokrok, výsledky zkoušek a kvízů (`localStorage`) i hlasové nahrávky (`IndexedDB`) zůstávají výhradně v prohlížeči na vašem zařízení.

## Vrácení před Programování (Rollback)
Pokud se potřebujete kdykoli vrátit ke stabilní verzi před přidáním předmětu **Programování (PRG)** (tj. pouze **OS + AS**):
- **Okamžité spuštění (live i offline):**
  - Online na GitHub Pages: `https://vodilos.github.io/maturita-os/pred-prg.html`
  - Lokálně v repozitáři: otevřete přímo soubor [`docs/pred-prg.html`](docs/pred-prg.html).
- **Vrácení v Gitu na přesný stav před PRG (commit `e203a5b`):**
  ```bash
  # Přepnutí na zálohovanou větev nebo tag:
  git checkout v2-pred-prg
  # nebo:
  git checkout pred-prg
  ```

## Sestavení ze zdrojových kódů
Po úpravě souborů ve složkách `src/` nebo `content/` přestavíte výsledný HTML soubor příkazem:

```bash
python3 build.py
cp dist/maturita_os.html docs/index.html
```

