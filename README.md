# Maturita z operačních systémů – příprava a zkouška nanečisto

Offline webová aplikace pro přípravu na ústní maturitní zkoušku z předmětu **Operační systémy** (20 okruhů, 15 minut přípravy + 15 minut projevu).

## Spuštění
- **Online (GitHub Pages):** `https://vodilos.github.io/maturita-os/`
- **Offline z disku:** stačí otevřít soubor [`dist/maturita_os.html`](dist/maturita_os.html) v libovolném prohlížeči.

## Funkce
- **20 maturitních okruhů:** rozdělení do časových bloků na 15minutový projev, čtenářský náhled, úpravy osnovy a vlastní poznámky, export do `.docx`, `.md` i `.zip`.
- **Zkouška nanečisto:** losování otázky, časovač 15 min přípravy + 15 min projevu, sledování tempa a volitelné nahrávání hlasu.
- **Kvíz a Leitnerovo opakování:** procvičování po okruzích, mix všech 20 okruhů i opakování vlastních chyb (`ABCD`, `Pravda / Nepravda`, `Kartička`) s rozloženým opakováním a možností upravovat či přidávat vlastní otázky.
- **Pokrok a statistiky:** přehled nacvičení, úspěšnost v kvízu a export/import zálohy do JSON.

## Soukromí a ukládání dat
Aplikace nemá žádný server ani databázi. Všechny vaše úpravy osnov, poznámky, pokrok, výsledky zkoušek a kvízů (`localStorage`) i hlasové nahrávky (`IndexedDB`) zůstávají výhradně v prohlížeči na vašem zařízení.

## Sestavení ze zdrojových kódů
Po úpravě souborů ve složkách `src/` nebo `content/` přestavíte výsledný HTML soubor příkazem:

```bash
python3 build.py
cp dist/maturita_os.html docs/index.html
```
