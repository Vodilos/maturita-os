# Maturita IT (OS a AS) – příprava a zkouška nanečisto

Offline webová aplikace pro přípravu na ústní maturitní zkoušku oboru **18-20-M/01 Informační technologie** ze dvou předmětů: **Operační systémy (OS, 20 okruhů)** a **Aplikační software (AS, 23 okruhů)** (15 minut přípravy + 15 minut projevu).

## Spuštění
- **Online (GitHub Pages):** `https://vodilos.github.io/maturita-os/`
- **Offline z disku:** stačí otevřít soubor [`dist/maturita_os.html`](dist/maturita_os.html) v libovolném prohlížeči.

## Předměty a pokrytá témata
- **Operační systémy (OS · 20 okruhů · 280 kvízových otázek):** architektura a správa OS, MS-DOS, Windows 11, Linux a mobilní systémy.
- **Aplikační software (AS · 23 okruhů · 322 kvízových otázek · 23 vizuálních průvodců):**
  - *Obecné & licence:* druhy softwaru, licenční modely, autorská práva, nápověda a ochrana dat.
  - *MS Word & DTP:* nastavení a typografická pravidla, styly, šablony, tabulátory a tabulky, vkládání objektů, strukturovaný dokument, hromadná korespondence, formuláře a DTP tvorba propagačních materiálů (MS Publisher, Adobe InDesign).
  - *MS Excel:* prostředí a adresace, posloupnosti a podmíněné formátování, vzorce a funkce (matematické, logické, textové, datum/čas, vyhledávací, databázové), rozsáhlé tabulky, grafy a kontingenční tabulky.
  - *MS Access:* návrh databáze (ERD) a tabulek, filtrace a dotazy, formuláře, sestavy, relace `1:1`/`1:N`/`M:N` a import/export s Excelem.
  - *Web, média & prezentace:* editace zvuku a videa, webový klient a bezpečnost, zpracování informací (MS OneNote a spolupráce s Outlookem) a MS PowerPoint (tvorba snímků, šablony, animace, export).

## Funkce
- **Přepínač předmětů OS / AS:** v horní liště okamžitě přepnete mezi Operačními systémy a Aplikačním softwarem; pokrok, poznámky, kvíz i hlasové nahrávky se ukládají odděleně pro každý předmět.
- **Podrobné osnovy na 15 minut:** rozdělení do časových bloků, čtenářský náhled, vlastní úpravy osnovy i poznámky, interaktivní vizuální průvodce „Kde to v programu najít“ u okruhů AS a export do `.docx`, `.md` i `.zip`.
- **Zkouška nanečisto:** losování otázky, časovač 15 min přípravy + 15 min projevu, sledování tempa a volitelné nahrávání hlasu.
- **Kvíz a Leitnerovo opakování:** procvičování po okruzích, mix všech okruhů předmětu i opakování vlastních chyb (`ABCD`, `Pravda / Nepravda`, `Kartička`) s rozloženým opakováním a správou vlastních otázek.
- **Pokrok a statistiky:** přehled nacvičení, úspěšnost v kvízu a export/import společné zálohy do JSON (zpětně kompatibilní i se staršími zálohami OS).

## Soukromí a ukládání dat
Aplikace nemá žádný server ani databázi. Všechny vaše úpravy osnov, poznámky, pokrok, výsledky zkoušek a kvízů (`localStorage`) i hlasové nahrávky (`IndexedDB`) zůstávají výhradně v prohlížeči na vašem zařízení.

## Sestavení ze zdrojových kódů
Po úpravě souborů ve složkách `src/` nebo `content/` přestavíte výsledný HTML soubor příkazem:

```bash
python3 build.py
cp dist/maturita_os.html docs/index.html
```
