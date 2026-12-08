# Maturita z operačních systémů – příprava a zkouška nanečisto

Offline webová aplikace pro přípravu na ústní maturitní zkoušku z předmětu **Operační systémy** (20 okruhů, 15 minut přípravy + 15 minut projevu).

## Spuštění
- **Online (GitHub Pages):** `https://vodilos.github.io/maturita-os/`
- **Offline z disku:** stačí otevřít soubor [`dist/maturita_os.html`](dist/maturita_os.html) v libovolném prohlížeči.

## Soukromí a ukládání dat
Aplikace nemá žádný server ani databázi. Všechny vaše úpravy osnov, poznámky, pokrok, výsledky zkoušek (`localStorage`) i hlasové nahrávky (`IndexedDB`) zůstávají výhradně v prohlížeči na vašem zařízení.

## Sestavení ze zdrojových kódů
Po úpravě souborů ve složkách `src/` nebo `content/` přestavíte výsledný HTML soubor příkazem:

```bash
python3 build.py
cp dist/maturita_os.html docs/index.html
```
