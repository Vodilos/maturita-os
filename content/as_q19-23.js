window.AS_QUESTIONS = window.AS_QUESTIONS || [];

/* ============================ 19. Zvuk a video ============================ */
window.AS_QUESTIONS.push({
  id: 19,
  skupina: "Web & Média",
  nazev: "Zvuk a video – základní pojmy, editace audio a video souboru, převod do vhodného formátu, vytvoření projektu, přechody, efekty, titulky, hudba,…",
  bloky: [
    {
      nadpis: "Úvod – podstata digitálního audia a videa",
      minuty: 1,
      body: [
        "Digitalizace analogového signálu: reálný zvuk (tlakové vlny) a obraz jsou spojité analogové veličiny, které počítač převádí na binární hodnoty pomocí převodníku `ADC` (Analog-to-Digital Converter) a při přehrávání zpět převodníkem `DAC`.",
        "Princip zpracování médií: práce s audiem a videem zahrnuje záznam nebo import podkladů, technické úpravy (střih, potlačení šumu, barevnou korekci), skládání více stop na časové ose a finální export do cílového formátu.",
        "Nároky na hardware počítače: střih a renderování videa ve vysokém rozlišení vyžadují rychlé úložiště `NVMe SSD`, dostatek `RAM` (min. `16–32 GB`), vícejádrový procesor a grafickou kartu s hardwarovými enkodéry.",
        "Nelineární editace (NLE): moderní střižny neupravují zdrojové soubory přímo (nedestruktivní práce), ale v souboru projektu ukládají jen odkazy na média a seznam instrukcí pro řezy, přechody a efekty.",
        "Cíl kvalitní produkce: vyvážit technickou kvalitu obrazu a zvuku s rozumnou velikostí souboru, udržet srozumitelný zvuk a používat přechody i efekty střídmě tak, aby podporovaly sdělení."
      ],
      priklady: [
        "Nedestruktivní střih v praxi: zkrátíte-li hodinový záznam přednášky v programu `DaVinci Resolve` na pětiminutový sestřih, původní zdrojový soubor `prednaska.mp4` zůstane na disku beze změny.",
        "Rozdílné cíle exportu: stejný školní projekt lze pro archivaci vyexportovat s vysokým datovým tokem (`50 Mbps`), zatímco pro odeslání přes web nebo `Microsoft Teams` se převede do úsporného `H.264`."
      ]
    },
    {
      nadpis: "Základní pojmy digitálního zvuku a formáty",
      minuty: 2,
      body: [
        "Vzorkovací frekvence (Sample Rate): udává počet odebraných vzorků amplitudy zvukové vlny za sekundu v `Hz` či `kHz`; podle Nyquistova-Shannonova teorému musí být alespoň dvojnásobkem nejvyšší frekvence (pro sluch do `20 kHz` se používá `44,1 kHz` u Audio `CD`, `48 kHz` u videa a filmu, ve studiu `96 kHz`).",
        "Bitová hloubka (Bit Depth): určuje přesnost záznamu každého vzorku a dynamický rozsah mezi šumem a maximem; `16 bit` dává `96 dB` (`65 536` úrovní), `24 bit` dosahuje `144 dB` a `32 bit float` v moderních rekordérech zabraňuje nevratnému přebuzení (`clipping`).",
        "Zvukové kanály a prostorový zvuk: rozlišujeme jednokanálové `mono` (mluvené slovo, podcast, dialogy), dvoukanálové `stereo` (hudba) a prostorové konfigurace `5.1`, `7.1` či objektově orientované `Dolby Atmos`.",
        "Datový tok zvuku (Bitrate): množství dat na sekundu záznamu v `kbps`; nekomprimované `CD` stereo (`44,1 kHz`, `16 bit`, `2` kanály) má `1 411 kbps` (přibližně `10,1 MB/min`), zatímco komprimovaný zvuk volí konstantní (`CBR`) nebo proměnlivý (`VBR`) datový tok.",
        "Nekomprimované a bezztrátové formáty: `WAV` (`PCM` ve Windows) a `AIFF` (macOS) uchovávají surový zvuk beze ztráty jako pracovní standard pro střih; bezztrátové kodeky `FLAC` a `ALAC` zmenší velikost přibližně na polovinu bez jakékoli ztráty kvality.",
        "Ztrátové zvukové formáty: zmenšují soubor o `80–90 %` pomocí psychoakustického modelu odstraňujícího sluchem maskované frekvence; patří sem univerzální `MP3` (`192–320 kbps`), modernější `AAC` (standard pro `.mp4` a `YouTube`), otevřený `Ogg Vorbis` a vysoce efektivní `Opus` pro web a hovory."
      ],
      priklady: [
        "Výpočet velikosti záznamu: jedna minuta nekomprimovaného audia `48 kHz`, `24 bit`, `stereo` zabere `48 000 × 24 × 2 × 60 / 8 = 17 280 000 B`, tedy zhruba `16,5 MiB`.",
        "Volba formátu podle účelu: hlasový komentář pro video uložte v `WAV` (`48 kHz / 24 bit`), hudební archiv ve `FLAC` a pro sdílení nahrávky e-mailem zvolte `MP3` (`256 kbps`) nebo `AAC`.",
        "Záchrana přebuzeného záznamu: při záznamu ve `32 bit float` lze špičky nad `0 dBFS` v editoru dodatečně ztišit bez zkreslení, kdežto u `16 bit` nahrávky jsou oříznuté špičky ztracené."
      ]
    },
    {
      nadpis: "Základní pojmy digitálního videa a komprese",
      minuty: 2,
      body: [
        "Rozlišení obrazu a poměr stran: video tvoří posloupnost rastrových snímků; běžné standardy jsou `HD` (`1280×720`), `Full HD` (`1920×1080`) a `4K UHD` (`3840×2160`) s poměrem stran `16:9`, vertikální videa pro sociální sítě mají `9:16` (`1080×1920`) a filmové formáty `21:9`.",
        "Snímková frekvence (FPS) a řádkování: udává počet snímků za sekundu – `24 fps` pro film, `25 fps` pro evropské `PAL`, `29,97 / 30 fps` pro `NTSC` a web, `50 / 60 fps` pro plynulý pohyb ve hrách a `120+ fps` pro zpomalené záběry (`slow motion`); dnešní video používá progresivní řádkování (`1080p`) místo prokládaného (`1080i`).",
        "Barevná hloubka a podvzorkování: standardní video ukládá `8 bitů` na barevný kanál (`16,7 milionu` barev), kdežto kamery s `HDR` pracují s `10 bity` pro plynulé přechody bez pruhování (`banding`); úsporu zajišťuje podvzorkování jasu (`chroma subsampling` `4:2:0`).",
        "Mezisnímková komprese (GOP): video komprese pracuje se skupinou snímků `GOP` (Group of Pictures) – plný klíčový snímek `I-frame` nese celý obraz a rozdílové snímky `P-frame` a obousměrné `B-frame` ukládají pouze pohybové vektory a změny oproti sousedním snímkům.",
        "Video kodek vs. kontejner: kodek (kodér–dekodér) je matematický algoritmus komprese dat uvnitř stopy (`H.264 / AVC`, `H.265 / HEVC`, `VP9`, otevřený `AV1`, střihové `ProRes` a `DNxHR`), zatímco kontejner je obálka sdružující obraz, zvuk, titulky a metadata (`.mp4`, `.mkv`, `.mov`, `.webm`, `.avi`).",
        "Kompatibilita a účel kontejnerů: `.mp4` s kodekem `H.264` a zvukem `AAC` je nejuniverzálnější formát pro web, mobily a TV; `.mkv` (Matroska) je ideální pro archivaci filmů s mnoha jazyky a titulky a `.webm` spojuje `VP9`/`AV1` s `Opus` pro prohlížeče."
      ],
      priklady: [
        "Proč nejde přehrát soubor MP4: stáhnete-li `.mp4` video zakódované moderním kodekem `H.265` nebo `AV1` na starším PC, systém kontejner `.mp4` otevře, ale bez podpory příslušného kodeku zobrazí černý obraz nebo jen zvuk.",
        "Datový tok pro Full HD: pro `Full HD 1080p` při `30 fps` v kodeku `H.264` na web stačí `8–12 Mbps`, u `60 fps` kolem `15–20 Mbps`, zatímco `H.265` dosáhne srovnatelné kvality s polovičním datovým tokem.",
        "Vložení titulků do kontejneru: kontejnery `.mkv` a `.mp4` dokážou nést více zvukových stop i titulkových souborů `.srt` pohromadě bez zásahu do video stopy."
      ]
    },
    {
      nadpis: "Editace audio souboru a převod formátů",
      minuty: 2.5,
      body: [
        "Nástroje pro úpravu zvuku: mezi nejpoužívanější patří bezplatný editor `Audacity` (střih, efekty, spektrální pohled), odlehčený `Ocenaudio` a pokročilé digitální stanice `DAW` jako `Adobe Audition` nebo `Reaper`.",
        "Základní čištění zvukové stopy: po nahrání z mikrofonu odstraníme dlouhé pauzy a přeřeky nástrojem výběru a ořezu (`Trim`), stálý šum potlačíme funkcí `Noise Reduction` (nejprve odebereme profil z tichého místa) a nízkofrekvenční dunění ořízneme filtrem `High-Pass Filter` kolem `80 Hz`.",
        "Dynamika, normalizace a hlasitost: `Normalize` nastaví nejhlasitější špičku na bezpečnou mez (`-1 dBFS`), `Compressor` srovná hlasitost tichých a hlasitých slov a `Limiter` zamezí přebuzení; pro internet se cílí na celkovou hlasitost `-14 LUFS` (vysílání `-23 LUFS` dle `EBU R128`).",
        "Ekvalizér, náběhy a podkres (Ducking): ekvalizér (`EQ`) zlepší čitelnost hlasu a potlačí sykavky, efekty `Fade In` a `Fade Out` vytvoří plynulý náběh a doznění a ve vícestopém projektu funkce `Auto Ducking` automaticky ztiší hudbu pokaždé, když zazní mluvené slovo.",
        "Transkódování vs. remuxing: transkódování rozbalí stopu a znovu ji zakóduje do jiného kodeku, rozlišení či bitrate (u ztrátových kodeků dochází k poklesu kvality), kdežto remuxing pouze přebalí nezměněná data do jiného kontejneru (např. `.mkv` na `.mp4`) během sekund a beze ztráty.",
        "Software pro převod formátů: pro automatizované převody v příkazovém řádku dominuje univerzální `FFmpeg`, pro pohodlný grafický převod videa s předvolbami zařízení slouží open-source program `HandBrake` nebo `Shutter Encoder`."
      ],
      priklady: [
        "Vyčištění nahrávky v Audacity: označíte 2 sekundy ticha se šumem, zvolíte `Efekt → Odstranění šumu → Získat profil šumu`, poté vyberete celou stopu (`Ctrl+A`), použijete filtr a normalizujete hlasitost na `-14 LUFS`.",
        "Bezztrátový převod přes FFmpeg: příkaz `ffmpeg -i zaznam.mkv -c copy zaznam.mp4` zkopíruje obrazovou i zvukovou stopu beze změny do `.mp4` během okamžiku.",
        "Zmenšení videa přes HandBrake: třígigabajtové nekomprimované video z obrazovky převedete v programu `HandBrake` předvolbou `Fast 1080p30` (`H.264`, kvalita `RF 22`) na zhruba `120 MB` se zachováním ostrého textu."
      ]
    },
    {
      nadpis: "Vytvoření video projektu a práce na časové ose",
      minuty: 2,
      body: [
        "Volba střihového programu (NLE): špičkou s bezplatnou verzí je `DaVinci Resolve` (střih, barvy, zvuk i efekty), z open-source nástrojů vynikají `Shotcut` a `Kdenlive`, v komerční praxi `Adobe Premiere Pro` či `Apple Final Cut Pro` a pro rychlé webové střihy `Clipchamp` či `CapCut`.",
        "Založení projektu a sekvence: při založení projektu nastavíme cílovou složku, rozlišení časové osy (`1920×1080`), snímkovou frekvenci podle záběrů (`25` či `30 fps`) a zvuk na `48 kHz`; pro plynulý střih `4K` záznamů na slabším PC vygenerujeme odlehčené `Proxy` soubory.",
        "Rozhraní střihového programu: plocha se dělí na knihovnu médií (`Media Pool` se složkami `Bins`), náhled zdroje (`Source Monitor`) pro výběr úseku body `I` (In) a `O` (Out), náhled výsledku (`Program Monitor`) a spodní časovou osu (`Timeline`).",
        "Struktura časové osy (Timeline): čas postupuje zleva doprava podle přehrávací hlavy (`Playhead`); vrstvy tvoří oddělené video stopy (`V1`, `V2`, `V3` – horní stopa překrývá spodní, vhodná pro překryvy `B-roll`) a audio stopy (`A1` dialog, `A2` hudba, `A3` efekty `SFX`).",
        "Základní nástroje střihu: šipka výběru posouvá klipy, břitva (`Razor` / `Blade`) dělí klip v místě hlavy, `Ripple Delete` smaže mezeru a přisune navazující klipy bez černého výpadku a přichytávání (`Snapping`) drží klipy přesně u sebe.",
        "Plynulé přechody zvuku J-cut a L-cut: v přirozeném střihu se obraz a zvuk nestříhají vždy současně – u `J-cut` začíná zvuk další scény dříve pod starým obrazem, kdežto u `L-cut` pokračuje hlas z předchozí scény ještě pod novým obrazem."
      ],
      priklady: [
        "Vložení ilustračního B-roll záběru: na stopy `V1` a `A1` umístíte rozhovor s mluvčím a na nadřazenou stopu `V2` položíte krátký záběr dílny (`B-roll`), takže komentář běží nepřerušeně dál.",
        "Rychlý výběr záběrů klávesnicí: v `DaVinci Resolve` i `Premiere Pro` řídí klávesy `J`, `K`, `L` přehrávání vzad, pauzu a vpřed, zatímco `I` a `O` vymezí přesný úsek klipu před vložením na osu.",
        "Využití proxy médií: u náročného `4K H.265` materiálu vygenerujete `720p` `Proxy` soubory pro bleskový střih a finální render automaticky sáhne po ostrých `4K` originálech."
      ]
    },
    {
      nadpis: "Přechody, vizuální efekty a klíčové snímky",
      minuty: 2,
      body: [
        "Přechody mezi klipy (Transitions): základem filmové řeči je čistý ostrý střih (`Cut`); pro naznačení odstupu času nebo změny tématu slouží prolínání (`Cross Dissolve`), zatmění (`Fade to Black`) a pro zvuk `Crossfade` zabraňující lupnutí v místě řezu.",
        "Zásada umírněnosti přechodů: přehnané 3D kostky, hvězdice a stíračky (`Wipe`) působí amatérsky – ve výukových videích i reportážích převažuje ostrý střih, nenápadné prolínání a krátký zvukový přechod.",
        "Korekce barev a Color Grading: nejprve (`Color Correction`) sjednotíme expozici, kontrast a vyvážení bílé mezi záběry; poté (`Color Grading`) dodáme videu jednotnou atmosféru barevnými kolečky a převodní tabulkou `LUT` (Look-Up Table).",
        "Transformace a prostorové efekty: v inspektoru upravujeme polohu (`Position`), měřítko (`Scale`), otočení (`Rotation`), ořez (`Crop`) a průhlednost (`Opacity`), případně měníme rychlost (`Speed Ramp`), stabilizujeme roztřesený záběr nebo rozostříme citlivé údaje (`Gaussian Blur`).",
        "Klíčování pozadí (Chroma Key): umožňuje zprůhlednit jednolité zelené či modré pozadí (`Green Screen`) a vložit pod mluvčího grafiku nebo prezentaci; vyžaduje rovnoměrné nasvícení plátna bez ostrých stínů.",
        "Klíčové snímky animace (Keyframes): klíčový snímek zaznamená hodnotu parametru (hlasitosti, polohy, zvětšení) v konkrétním čase; editor mezi dvěma klíčovými snímky plynule dopočítá změnu (`interpolaci`) zjemněnou křivkou `Ease In / Ease Out`."
      ],
      priklady: [
        "Plynulý zoom pomocí Keyframes: na začátku výkladu nastavíte klíčový snímek `Scale = 100 %` a o tři sekundy později `Scale = 125 %` s křivkou `Ease`, čímž záběr získá jemný dynamický pohyb.",
        "Obraz v obraze (Picture-in-Picture): na stopu `V1` dáte záznam obrazovky, na `V2` kameru lektora zmenšenou na `Scale = 25 %` do dolního rohu a oříznete okraje.",
        "Ztlumení hudby přes klíčové snímky: dvěma klíčovými snímky na audio stopě stáhnete hudbu z `-10 dB` na `-24 dB` těsně před nástupem řeči a po skončení komentáře ji vrátíte zpět."
      ]
    },
    {
      nadpis: "Titulky, hudba a závěrečný export projektu",
      minuty: 2.5,
      body: [
        "Grafické titulky (Titles a Lower Thirds): označují mluvčího (spodní proužek `Lower Third`), názvy kapitol a závěrečné titulky; vyžadují čitelné bezpatkové písmo, vysoký kontrast a umístění uvnitř bezpečných okrajů (`Safe Margins`).",
        "Titulky mluveného slova (Subtitles): ukládají se jako samostatné časované textové soubory – nejrozšířenější je prostý formát `SRT` (pořadové číslo, časové razítko a text), pro web `VTT` a pro stylování `ASS`; oproti vypáleným titulkům (`hardcoded`) je samostatné `.srt` (`softcoded`) lze kdykoli zapnout či přeložit.",
        "Vrstvení hudby, řeči a efektů: vyvážený zvukový mix drží mluvené slovo kolem `-6 až -12 dBFS`, podkresovou hudbu výrazně tišeji kolem `-20 až -28 dBFS` a krátké zvukové efekty (`SFX`) jen jako jemný akcent.",
        "Autorská práva k hudbě: publikování videa s komerční hudbou bez licence vede k blokaci systémem `Content ID`; bezpečnou volbou jsou skladby `Creative Commons` (s uvedením autora u `CC BY`), knihovna `YouTube Audio Library` nebo licencovaná `Royalty-free` hudba.",
        "Nastavení závěrečného exportu: v dialogu `Export` / `Deliver` volíme kontejner `.mp4`, kodek `H.264` (maximální kompatibilita) nebo `H.265` (`4K`), rozlišení a `fps` shodné s časovou osou, datový tok (`VBR` či konstantní kvalitu `CRF`) a zvuk `AAC` (`48 kHz`, `192–320 kbps`).",
        "Hardwarová akcelerace a finální kontrola: renderování výrazně zrychlují dedikované enkodéry GPU (`NVIDIA NVENC`, `Intel QuickSync`, `AMD VCE`); hotový soubor vždy celý přehrajeme pro ověření synchronizace zvuku, správnosti titulků a konce bez černých mezer."
      ],
      priklady: [
        "Struktura titulkového souboru SRT: první položka v `titulky.srt` obsahuje číslo `1`, na dalším řádku časový úsek `00:00:02,500 --> 00:00:05,800` a maximálně dva krátké řádky textu po `42` znacích.",
        "Export pro web vs. e-mail: video pro `YouTube` exportujte v `1080p` / `4K` (`H.264`, `15–45 Mbps`), kdežto pro rychlou přílohu s limitem `25 MB` snižte datový tok na `2–4 Mbps` nebo pošlete odkaz přes `OneDrive`.",
        "Bezpečná podkresová hudba: z `YouTube Audio Library` stáhnete skladbu typu `Attribution Not Required`, vložíte ji na stopu `A2` a u pasáží s mluveným slovem ji ztišíte o `15 dB`."
      ]
    },
    {
      nadpis: "Závěr a osvědčené postupy produkce",
      minuty: 1,
      body: [
        "Syntéza celého workflow: kvalitní zpracování audia a videa vychází ze znalosti technických parametrů (vzorkovací frekvence, bitová hloubka, `fps`, kodek, kontejner), čistého zvuku a přehledného střihu na časové ose.",
        "Priorita srozumitelného zvuku: diváci daleko hůře snášejí šum, ozvěnu či přebuzený zvuk než nižší rozlišení obrazu – úprava hlasitosti a zřetelné titulky jsou vždy základem.",
        "Pořádek v souborech projektu: média, hudbu a grafiku uchovávejte v jedné složce projektu, aby se při přenosu neztratily odkazy (`Media Offline`), a projektové soubory pravidelně zálohujte.",
        "Právní a etická pravidla: dodržujte autorská práva k hudbě i cizím záběrům, souhlas osob se záznamem (`GDPR`) a transparentní označení synteticky upravených materiálů.",
        "Praktické uplatnění: ovládnutí nástrojů `Audacity`, `DaVinci Resolve`, `Shotcut` a `FFmpeg` dává pevný základ pro tvorbu výukových videí, podcastů, reportáží i prezentací projektů."
      ],
      priklady: [
        "Kontrolní seznam před exportem: ověřte shodné `fps` sekvence a exportu, špičky zvuku pod `0 dBFS`, správné časování titulků `.srt` a odříznutí prázdných zbytků na konci osy.",
        "Archivace hotové zakázky: po dokončení uložte finální `.mp4` master spolu se zdrojovými klipy, souborem projektu (`.drp`) a titulky `.srt` na samostatný zálohovací disk."
      ]
    }
  ],
  doplnujici: [
    "Jaký je přesný rozdíl mezi kodekem a kontejnerem a proč někdy soubor `.mp4` na starším počítači přesto nelze přehrát?",
    "Vysvětlete význam pojmů vzorkovací frekvence, bitová hloubka a bitrate u digitálního zvuku; proč se u videa používá `48 kHz` místo `44,1 kHz`?",
    "Jaký je rozdíl mezi transkódováním a remuxingem a kdy můžete v nástroji `FFmpeg` použít volbu `-c copy`?",
    "Popište rozdíl mezi klíčovými snímky komprese videa (`I/P/B-frame`) a klíčovými snímky animace (`Keyframes`) při střihu na časové ose.",
    "K čemu slouží v editaci videa `J-cut` a `L-cut`, proxy soubory a formát titulků `.srt`?",
    "Jaké zásady dodržíte při míchání hlasu a hudby na pozadí a jak zajistíte, aby hudba ve videu neporušila autorská práva?"
  ]
});

/* ============================ 20. Webový klient ============================ */
window.AS_QUESTIONS.push({
  id: 20,
  skupina: "Web & Média",
  nazev: "Webový klient – funkce klienta, nastavení, ovládání prohlížeče, záložky a jejich správa, historie, anonymní okno, doplňky, bezpečnostní politika,…",
  bloky: [
    {
      nadpis: "Úvod – podstata a architektura webového klienta",
      minuty: 1,
      body: [
        "Definice webového klienta: webový prohlížeč (`web browser`) je klientská aplikace v síťovém modelu `klient–server`, která komunikuje se servery protokolem `HTTP`/`HTTPS`, stahuje zdroje (`HTML`, `CSS`, `JavaScript`, obrázky, média) a vykresluje je do interaktivní podoby.",
        "Hlavní komponenty prohlížeče: tvoří jej uživatelské rozhraní (`UI`), síťový modul, vykreslovací jádro (`rendering engine`), JavaScriptový engine, grafická vrstva, lokální úložiště (`cookies`, `cache`) a ochranný `sandbox`.",
        "Přehled prohlížečů a jejich jader: jádro `Blink` (s JS enginem `V8`) pohání prohlížeče na základě Chromium (`Google Chrome`, `Microsoft Edge`, `Brave`, `Opera`, `Vivaldi`), jádro `Gecko` (engine `SpiderMonkey`) používá nezávislá `Mozilla Firefox` a jádro `WebKit` (`JavaScriptCore`) používá `Apple Safari`.",
        "Víceprocesová izolace (Sandbox): moderní prohlížeče spouštějí každou kartu (`tab`), doplněk i vykreslování v izolovaném procesu (`Site Isolation`), takže pád jedné stránky neshodí ostatní panely a skript z jedné domény nemůže číst paměť jiné karty.",
        "Význam webových standardů: díky standardům konsorcia `W3C` a `WHATWG` se moderní webové aplikace (`Google Dokumenty`, `Microsoft 365`, internetové bankovnictví) chovají jednotně napříč Windows, Linuxem, macOS i mobilními zařízeními."
      ],
      priklady: [
        "Srovnání jader v praxi: `Google Chrome` a `Microsoft Edge` sdílejí stejné jádro `Blink` a používají shodná rozšíření z `Chrome Web Store`, kdežto `Mozilla Firefox` tvoří důležitou nezávislou alternativu s jádrem `Gecko`.",
        "Inspekce procesů prohlížeče: otevřete-li vestavěného správce úloh prohlížeče zkratkou `Shift+Esc` (v Chrome/Edge), uvidíte samostatný proces pro každou otevřenou kartu, `GPU` i každé běžící rozšíření."
      ]
    },
    {
      nadpis: "Funkce webového klienta a komunikace se serverem",
      minuty: 2,
      body: [
        "Struktura webové adresy (URL): prohlížeč zpracovává adresu ve tvaru `schéma://doména:port/cesta?dotaz#kotva` (např. `https://www.skola.cz/rozvrh?trida=4A#pondeli`), kde schéma určuje protokol, doména server a kotva `#pondeli` konkrétní sekci na stránce.",
        "Průběh načtení stránky: po potvrzení `URL` prohlížeč přeloží doménu přes `DNS` na `IP` adresu, naváže spojení (`TCP` nebo `UDP/QUIC` u `HTTP/3`), u `HTTPS` ověří certifikát v `TLS` handshaku, pošle `HTTP` požadavek (`GET`/`POST`) a zpracuje stavový kód odpovědi (`200 OK`, `301/302` přesměrování, `404` nenalezeno, `500` chyba serveru).",
        "Vykreslení stránky (DOM a CSSOM): jádro převede kód `HTML` na strom prvků `DOM`, spojí jej se styly `CSSOM`, spočítá rozložení (`Layout`) a vykreslí pixely pomocí grafické karty; mezitím JavaScriptový engine provádí interaktivní skripty.",
        "Mezipaměť (Cache) a stahování: prohlížeč ukládá často používané obrázky, písma a skripty do lokální mezipaměti (`cache`), aby zrychlil další načítání a šetřil data; stažené soubory eviduje správce stahování (`Ctrl+J`) s antivirovou kontrolou.",
        "Vestavěné čtecí a mediální funkce: moderní prohlížeč nativně zobrazuje dokumenty `.pdf`, přehrává média `MP4`/`WebM`, překládá cizí weby, umí předčítat text a nabízí `Režim čtení` (`Reader View`) bez rušivých prvků.",
        "Vývojářské nástroje (DevTools): stiskem `F12` nebo `Ctrl+Shift+I` zpřístupní inspekci prvků `DOM`/`CSS`, záložku `Network` pro sledování požadavků a chyb `HTTP`, konzoli `JavaScriptu` i emulaci mobilního zobrazení."
      ],
      priklady: [
        "Vynucení čerstvé verze webu: pokud se po aktualizaci webu zobrazuje zastaralé rozvržení z `cache`, zkratka `Ctrl+Shift+R` (nebo `Ctrl+F5`) stáhne všechny soubory stránky znovu přímo ze serveru.",
        "Rychlá diagnostika přes DevTools: na nefunkčním formuláři stisknete `F12`, otevřete kartu `Network` a podle stavového kódu `404` nebo `500` ihned poznáte příčinu chyby."
      ]
    },
    {
      nadpis: "Ovládání prohlížeče, práce s kartami a zkratky",
      minuty: 2,
      body: [
        "Adresní řádek (Omnibox) a navigace: sjednocený adresní řádek slouží k zadání `URL`, vyhledávání přes výchozí vyhledávač i prohledávání vlastní historie a záložek; doplňují jej tlačítka `Zpět`, `Vpřed`, `Obnovit` a `Domů`.",
        "Organizace karet (Tabs): v jednom okně lze otevřít desítky karet, přetahovat je mezi okny, připnout stálé aplikace vlevo (`Připnout kartu`), ztlumit zvuk karty a sdružovat témata do barevných skupin (`Tab Groups`) či svislého panelu.",
        "Zkratky pro karty a okna: `Ctrl+T` otevře novou kartu, `Ctrl+W` (nebo kliknutí kolečkem myši) kartu zavře, `Ctrl+Shift+T` znovu otevře naposledy zavřenou kartu včetně její historie, `Ctrl+N` otevře nové okno a `Ctrl+Tab` či `Ctrl+1..8` přepíná karty.",
        "Zkratky pro pohyb a hledání: `Ctrl+L` (`F6` / `Alt+D`) označí celý adresní řádek, `Ctrl+F` vyhledá text přímo na otevřené stránce, `Ctrl+P` spustí tisk či uložení do `.pdf` a `F11` přepne režim celé obrazovky.",
        "Lupa a ergonomie čtení: kombinace `Ctrl++` a `Ctrl+-` (nebo `Ctrl` + kolečko myši) upraví měřítko pro danou doménu a `Ctrl+0` jej vrátí na `100 %`; mezerník posouvá dlouhou stránku o obrazovku dolů a `Home`/`End` skočí na začátek či konec.",
        "Otevírání odkazů na pozadí: kliknutí prostředním tlačítkem myši (kolečkem) nebo `Ctrl + klik` na odkaz otevře cílovou stránku v nové kartě na pozadí bez opuštění aktuálního textu."
      ],
      priklady: [
        "Obnova omylem zavřené karty: zavřete-li nechtěně kartu nebo celé okno s rozepsaným formulářem, zkratka `Ctrl+Shift+T` je ihned vrátí zpět (funguje i opakovaně pro dříve zavřené karty).",
        "Efektivní průchod výsledky hledání: po vyhledání termínu kliknete kolečkem myši postupně na tři nadějné odkazy, které se načtou na pozadí bez nutnosti vracet se tlačítkem `Zpět`."
      ]
    },
    {
      nadpis: "Nastavení prohlížeče, profily a synchronizace",
      minuty: 2,
      body: [
        "Základní parametry v Nastavení: upravujeme výchozí prohlížeč v OS, chování při spuštění (prázdná karta vs. obnova předchozí relace), výchozí vyhledávač v adresním řádku a umístění stažených souborů s doporučenou volbou `Vždy se zeptat, kam soubor uložit`.",
        "Vzhled, jazyk a přístupnost: volíme světlý či tmavý motiv, viditelnost lišty záložek a tlačítka `Domů`, výchozí velikost písma, preferované jazyky s automatickým překladem stránek i nástroje přístupnosti (živé titulky, navigace klávesnicí).",
        "Uživatelské profily: prohlížeče umožňují vytvořit oddělené profily (např. `Škola/Práce` a `Osobní`), kde má každý profil samostatné záložky, historii, `cookies`, uložená hesla i sadu rozšíření v odděleném okně.",
        "Cloudová synchronizace: přihlášením k účtu (`Google`, `Microsoft`, `Mozilla`) se záložky, hesla, historie i otevřené karty šifrovaně synchronizují mezi počítačem, notebookem a mobilem; u vybraných prohlížečů lze synchronizaci chránit vlastní šifrovací frází.",
        "Automatické vyplňování (Autofill): prohlížeč nabízí ukládání jmen, adres a platebních karet; ukládání karet má smysl jen na soukromém zařízení chráněném biometrií nebo `PIN`em, nikoli na sdíleném počítači.",
        "Správa výkonu a spotřeby: funkce `Úspora paměti` (`Memory Saver` / `Sleeping Tabs`) uspává neaktivní karty a uvolňuje `RAM`, zatímco `Hardwarová akcelerace` využívá `GPU` pro plynulejší video a animace."
      ],
      priklady: [
        "Oddělení školního a osobního účtu: vytvořením zvláštního profilu v `Edge` nebo `Chrome` pro školní `Microsoft 365` se vyhnete neustálému odhlašování a konfliktům mezi osobním a školním `OneDrive`.",
        "Kontrola nad stahovanými soubory: zapnutím volby `Vždy se zeptat` ihned zpozorujete pokus podvodné stránky stáhnout bez vašeho souhlasu podezřelý `.exe` soubor."
      ]
    },
    {
      nadpis: "Záložky, jejich správa a historie prohlížení",
      minuty: 2,
      body: [
        "Tvorba a organizace záložek: důležitou stránku uložíte zkratkou `Ctrl+D`, pojmenujete ji a zařadíte na lištu záložek (`Ctrl+Shift+B` přepíná zobrazení lišty) nebo do stromu složek (`Škola`, `Nástroje`, `Úřady`).",
        "Správce záložek: otevírá se zkratkou `Ctrl+Shift+O` (`Chrome`/`Edge`/`Firefox`) a slouží k přesouvání položek mezi složkami, přejmenování, vyhledávání podle názvu i `URL` a mazání nefunkčních či duplicitních odkazů.",
        "Export a import záložek (HTML): každý běžný prohlížeč umí kompletní strom záložek vyexportovat do jediného souboru `bookmarks.html` a zpět naimportovat do jiného programu – jde o nejspolehlivější lokální zálohu i způsob přechodu mezi `Chrome`, `Firefoxem` a `Edge` bez cloudu.",
        "Historie prohlížení: přehled navštívených stránek otevřete zkratkou `Ctrl+H`; uchovává časovou osu návštěv s možností fulltextového vyhledávání podle názvu či domény a přístupu k nedávno zavřeným kartám.",
        "Selektivní mazání dat (`Ctrl+Shift+Delete`): dialog umožňuje zvolit časový rozsah (poslední hodina, `24 hodin`, `7 dní`, vše) a přesné kategorie – smazání historie odstraní jen seznam navštívených adres, smazání `cookies` vás odhlásí z webů a vymazání `cache` uvolní místo a vynutí čerstvé stažení webu.",
        "Rozdíl mezi historií a mezipamětí: historie je čitelný deník navštívených `URL` pro uživatele a našeptávač, zatímco mezipaměť (`cache`) ukládá stažené soubory webů (obrázky, skripty) pro rychlejší opakované načítání."
      ],
      priklady: [
        "Přenos záložek z Chrome do Firefoxu: v Chrome otevřete Správce záložek (`Ctrl+Shift+O`), zvolíte `Exportovat záložky` do `zalozky.html` a ve Firefoxu jej načtete přes `Správa záložek → Importovat záložky z HTML`.",
        "Oprava zaseknutého přihlášení: při chybě relace na jednom portálu nemusíte mazat všechna data – klikněte na ikonu zámku či nastavení vedle `URL` a vymažte `cookies` pouze pro tuto jedinou doménu.",
        "Kompaktní lišta záložek: smažete-li u oblíbeného odkazu na liště záložek textový název, zůstane jen malá ikona webu (`favicon`), takže se na lištu vejde mnohonásobně více tlačítek."
      ]
    },
    {
      nadpis: "Anonymní okno, cookies a ochrana soukromí",
      minuty: 2.5,
      body: [
        "Princip anonymního okna: spouští se zkratkou `Ctrl+Shift+N` (`Chrome`, `Edge`, `Opera`) nebo `Ctrl+Shift+P` (`Firefox`) a otevře izolovanou dočasnou relaci bez přístupu k vašim stávajícím `cookies` a uloženým přihlášením.",
        "Co anonymní okno SKRÝVÁ: po zavření úplně všech anonymních oken prohlížeč smaže z lokálního počítače navštívenou historii, nově vytvořená `cookies`, dočasnou `cache` a data formulářů – chrání tak soukromí před dalšími uživateli téhož počítače a dovolí souběžně otevřít druhý účet téže služby.",
        "Co anonymní okno NESKRÝVÁ: anonymní režim neskrývá vaši `IP` adresu ani navštěvované weby před poskytovatelem internetu (`ISP`), správcem školní nebo firemní sítě, majitelem veřejné Wi-Fi ani před cílovým webovým serverem; v počítači rovněž zůstanou vámi stažené soubory a nově uložené záložky a režim nebrání `keyloggeru`.",
        "Cookies první a třetí strany: `first-party cookies` ukládá přímo navštívený web (přihlášení, nákupní košík, jazyk), kdežto `third-party cookies` pocházejí z reklamních a analytických skriptů sledujících uživatele napříč různými weby; moderní prohlížeče je proto blokují nebo omezují.",
        "Otisk prohlížeče (Browser Fingerprinting): i po vypnutí `cookies` dokážou některé skripty identifikovat zařízení kombinací parametrů (rozlišení displeje, písma, verze OS, vykreslování `Canvas`), proti čemuž prohlížeče nasazují ochranu `Enhanced Tracking Protection` či `Brave Shields`.",
        "Další lokální úložiště webů: vedle malých `cookies` (limit `4 KB`) využívají webové aplikace prostornější úložiště `localStorage`, `sessionStorage` a databázi `IndexedDB`, která umožňují chod offline aplikací a čistí se společně s daty webů."
      ],
      priklady: [
        "Přihlášení na cizím či školním PC: potřebujete-li zkontrolovat e-mail ve školní učebně, použijte anonymní okno (`Ctrl+Shift+N`), po práci se odhlaste a zavřete všechna anonymní okna – další student se k vašemu účtu nedostane, ale správce školní sítě navštívenou doménu v logu uvidí.",
        "Testování webu bez přihlášení: při tvorbě webu otevřete stránku v anonymním okně, abyste ji viděli očima nového návštěvníka bez starých `cookies` a mezipaměti.",
        "Kdy použít VPN či Tor: potřebujete-li skrýt navštěvované cíle před správcem veřejné hotelové Wi-Fi nebo `ISP`, anonymní okno nestačí – musíte šifrovat celý síťový provoz přes `VPN` nebo `Tor`."
      ]
    },
    {
      nadpis: "Doplňky prohlížeče a bezpečnostní politika",
      minuty: 2.5,
      body: [
        "Doplňky a rozšíření (Extensions): přidávají funkce pomocí standardizovaného `WebExtensions` API (`HTML`/`CSS`/`JS`), například blokátory reklam (`uBlock Origin`), správce hesel (`Bitwarden`), překladače a vývojářské nástroje; instalujte je pouze z oficiálních katalogů (`Chrome Web Store`, `addons.mozilla.org`, `Edge Add-ons`).",
        "Oprávnění rozšíření a bezpečnostní rizika: při instalaci doplněk často žádá rozsáhlá oprávnění (číst a měnit data na všech webech), což u podvodného nebo koupeného rozšíření umožňuje krádež hesel, relací či vkládání phishingu; pravidelně doplňky kontrolujte, nepotřebné odstraňte a v anonymním okně je nechte vypnuté.",
        "Specifikace Manifest V3 vs. V2: Google v prohlížečích Chromium přešel na `Manifest V3`, jenž zvyšuje bezpečnost omezením skriptů na pozadí a nahrazuje dynamické filtrování pravidly `declarativeNetRequest` (omezujícím některé blokátory), zatímco `Firefox` nadále podporuje i původní blokovací rozhraní `webRequest`.",
        "Zabezpečení přenosu (HTTPS / TLS): prohlížeč ověřuje identitu serveru digitálním certifikátem `X.509` od důvěryhodné certifikační autority (`CA`) a šifruje provoz protokolem `TLS 1.3`; při vypršelém nebo neplatném certifikátu zobrazí varování a v nastavení lze vynutit režim `Pouze HTTPS` (`HTTPS-Only`).",
        "Bezpečnost DNS a izolace původu: protokol `DNS over HTTPS` (`DoH`) šifruje DNS dotazy před odposlechem a podvržením na lokální síti; politika stejného původu `Same-Origin Policy` (`SOP`) a hlavička `CSP` pak brání cizím stránkám krást data z ostatních otevřených karet (obrana proti `XSS`).",
        "Ochrana před phishingem a oprávnění webů: integrované štíty (`Google Safe Browsing`, `Microsoft Defender SmartScreen`) blokují podvodné stránky a škodlivé soubory; v oprávněních webů uživatel omezuje přístup ke kameře, mikrofonu, poloze a vyskakovacím oznámením, která bývají zdrojem reklamního spamu.",
        "Správce hesel a Passkeys: prohlížeče hlídají uniklá hesla a podporují bezheslové přihlášení přes `Passkeys` (`WebAuthn`); na sdílených či méně zabezpečených stanicích je však vhodnější samostatný správce hesel (`Bitwarden`, `KeePassXC`) chráněný hlavním heslem."
      ],
      priklady: [
        "Bezpečnostní audit doplňků: zadejte do adresního řádku `chrome://extensions` (nebo `about:addons` ve Firefoxu), projděte seznam rozšíření a odeberte všechna neznámá či nevyužívaná rozšíření s přístupem ke všem stránkám.",
        "Zapnutí šifrovaného DNS (DoH): v nastavení zabezpečení aktivujte `Používat zabezpečený protokol DNS` s důvěryhodným resolverem (`Cloudflare` nebo `Quad9`), čímž utajíte doménové dotazy na veřejných Wi-Fi.",
        "Reakce na chybu certifikátu: zobrazí-li prohlížeč u banky varování `NET::ERR_CERT_AUTHORITY_INVALID`, nikdy varování neobcházejte – může jít o aktivní odposlech `Man-in-the-Middle` na nedůvěryhodné síti."
      ]
    },
    {
      nadpis: "Závěr a zásady bezpečného používání klienta",
      minuty: 1,
      body: [
        "Rovnováha pohodlí a soukromí: prohlížeč funguje jako každodenní brána ke studiu, práci i bankovnictví, proto vyžaduje promyšlenou správu profilů, hesel, oprávnění webů a pravidelnou údržbu.",
        "Kritická nutnost aktualizací: vzhledem k častému objevování zranitelností v renderovacím a JavaScriptovém jádru nikdy nevypínejte automatické aktualizace prohlížeče a po vyzvání jej včas restartujte.",
        "Znalost hranic anonymního okna: rozlišení mezi lokálním mazáním dat v prohlížeči a síťovým dohledem `ISP` či školní sítě brání falešnému pocitu soukromí.",
        "Střídmost v doplňcích a oprávněních: méně rozšíření znamená nižší spotřebu `RAM`, vyšší rychlost a menší riziko úniku dat; důsledné zamítání dotěrných oznámení udržuje prohlížeč přehledný.",
        "Moderní směr vývoje: podpora `WebAssembly`, offline aplikací `PWA`, šifrování `HTTP/3 + DoH`, blokování sledovacích `cookies` třetích stran a nástup `Passkeys` posouvají webové klienty k vyšší rychlosti i bezpečnosti."
      ],
      priklady: [
        "Kontrola verze prohlížeče: v nabídce `Nápověda → O aplikaci` (`chrome://settings/help`) ověříte aktuálnost bezpečnostních záplat a případnou aktualizaci ihned nainstalujete.",
        "Základní hygiena prohlížeče: zapnutý režim `HTTPS-Only` a `DoH`, blokování oznámení neznámých webů, jediný důvěryhodný blokátor reklam a jedinečná hesla v šifrovaném správci hesel."
      ]
    }
  ],
  doplnujici: [
    "Která vykreslovací jádra a JavaScriptové enginy pohánějí prohlížeče `Chrome`, `Edge`, `Firefox` a `Safari` a proč prohlížeče používají víceprocesovou izolaci (`sandbox`)?",
    "Co přesně anonymní okno (`Ctrl+Shift+N`) skryje a co naopak NESKRYJE před poskytovatelem internetu, správcem školní sítě nebo cílovým serverem?",
    "Jaký je rozdíl mezi historií prohlížení, `cookies` první a třetí strany a mezipamětí (`cache`) a co se stane při jejich selektivním vymazání?",
    "Jak zálohujete a přenesete kompletní strukturu záložek mezi dvěma různými prohlížeči (např. z `Chrome` do `Firefoxu`) bez použití cloudového účtu?",
    "Jaká bezpečnostní rizika představují prohlížečová rozšíření s širokými oprávněními a jaký je rozdíl mezi `Manifest V2` a `Manifest V3`?",
    "Vysvětlete roli technologií `HTTPS/TLS`, `DNS over HTTPS` (`DoH`), `Same-Origin Policy` a štítů `Safe Browsing` / `SmartScreen` v bezpečnostní politice prohlížeče."
  ]
});

/* ============================ 21. Zpracování informací ============================ */
window.AS_QUESTIONS.push({
  id: 21,
  skupina: "Web & Média",
  nazev: "Zpracování informací – nastavení, prostředí, struktura informací v programu, šablony, formátování, značky, odkazy, tabulky, spolupráce s Outlookem, sdílení souboru",
  bloky: [
    {
      nadpis: "Úvod – nástroje pro zpracování informací a Microsoft OneNote",
      minuty: 1,
      body: [
        "Význam správy informací: moderní studium a kancelářská práce produkují denně poznámky z porad, výstřižky z webu, naskenované dokumenty, úkoly a odkazy, které vyžadují systémové zpracování znalostí (`PKM`) a organizaci času (`PIM`).",
        "Microsoft OneNote jako hlavní nástroj: klíčovým programem pro sběr, třídění a zpracování volně strukturovaných podkladů je digitální zápisník `Microsoft OneNote` (součást `Microsoft 365` i zdarma pro Windows, macOS, web a mobily), jenž úzce spolupracuje s klientem `Microsoft Outlook`.",
        "Kontext moderních alternativ: vedle `OneNote` se pro týmové wiki a databáze často využívá webová platforma `Notion` a pro lokální soukromé poznámky v prostém Markdownu s propojeným grafem znalostí aplikace `Obsidian`.",
        "Specifika digitálního zápisníku OneNote: na rozdíl od lineárního editoru `MS Word` napodobuje `OneNote` volný papírový pořadač s neomezeným plátnem (`canvas`), automatickým ukládáním bez tlačítka Uložit a kombinací textu, rukopisu, tabulek, zvuku a souborů.",
        "Hlavní okruhy tématu: zvládnutí prostředí a nastavení programu, čtyřúrovňové hierarchie informací, šablon a formátování, systému značek a `OCR`, odkazů, tabulek, integrace s `Outlookem` i bezpečného sdílení."
      ],
      priklady: [
        "Rozdíl mezi Wordem a OneNotem: `MS Word` slouží k tvorbě pevně zalomeného dokumentu pro tisk nebo `PDF` (závěrečná práce, smlouva), kdežto `OneNote` slouží k průběžnému sběru přednášek, výstřižků, schůzek a podkladů na jedno vyhledatelné místo.",
        "Volba nástroje podle potřeb: firma na `Microsoft 365` využije `OneNote` s `Outlookem`, startup tvořící produktovou wiki zvolí `Notion` a vývojář budující lokální archiv sáhne po `Obsidianu`."
      ]
    },
    {
      nadpis: "Prostředí programu a nastavení Microsoft OneNote",
      minuty: 2,
      body: [
        "Rozložení pracovního okna: horní část tvoří pás karet (`Domů`, `Vložení`, `Kreslení`, `Historie`, `Revize`, `Zobrazení`), pod ním leží přepínač poznámkových bloků, karty či seznam oddílů, panel stránek a podstránek a uprostřed rozlehlé pracovní plátno.",
        "Textové kontejnery na plátně: na rozdíl od běžných textových editorů lze kliknout kamkoli na plochu stránky a psát; každý blok textu, obrázek nebo příloha tvoří samostatný pohyblivý kontejner (`Note Container`), který lze volně přesouvat, rozšiřovat a slučovat.",
        "Rychlá poznámka a výstřižky: i bez otevřeného hlavního okna lze zkratkou `Win+Shift+N` (případně `Ctrl+Shift+M` v aplikaci) otevřít malé plovoucí okno `Rychlá poznámka`, zapsat myšlenku nebo vložit výstřižek obrazovky, jenž se automaticky uloží do oddílu `Rychlé poznámky`.",
        "Nastavení ukládání a zálohování: v nabídce `Soubor → Možnosti → Uložit a zálohovat` spravujeme umístění mezipaměti, výchozí složku lokálních bloků a interval automatického zálohování (např. denně s uchováním záložních kopií proti nechtěnému smazání).",
        "Nastavení synchronizace a offline režimu: v sekci `Synchronizace` volíme automatické stahování všech příloh a obrázků předem (klíčové pro práci v terénu bez internetu) nebo úsporné stahování až při otevření.",
        "Nastavení vzhledu, jazyka a OCR: v `Možnosti → Obecné` a `Upřesnit` nastavujeme výchozí písmo a velikost (např. `Calibri 11 pt`), rozvržení karet oddílů (horizontálně vs. svisle vlevo), kontrolu pravopisu a povolení rozpoznávání textu z obrázků (`OCR`)."
      ],
      priklady: [
        "Rozvržení prvků na plátně: na jednu stránku vlevo zapíšete poznámky ze cvičení, napravo od nich vložíte naskenované zadání úlohy a pod ně přetáhnete referenční soubor `.pdf` jako přílohu.",
        "Prevence ztráty dat při práci offline: v `Soubor → Možnosti → Uložit a zálohovat` nastavte automatickou zálohu každé `1–2 dny` a před velkým zásahem klikněte na `Zálohovat nyní všechny poznámkové bloky`."
      ]
    },
    {
      nadpis: "Struktura informací – OneNote, Notion a Obsidian",
      minuty: 2.5,
      body: [
        "Čtyřúrovňová hierarchie v OneNote: nejvýše stojí Poznámkový blok (`Notebook`), který se dělí na barevné Oddíly (`Sections`, u rozsáhlých bloků sdružené do Skupin oddílů), uvnitř oddílů leží Stránky (`Pages`) a pod nimi lze odsadit Podstránky (`Subpages` až do 3 úrovní).",
        "Fyzické soubory a formáty OneNotu: při uložení na disku tvoří poznámkový blok složku, každý oddíl samostatný binární soubor `.one` a pořadí záložek soubor `.onetoc2`; pro export celého bloku do jednoho archivu slouží balíček `.onepkg` (cloudové bloky na `OneDrive` jsou spravovány jako webový objekt).",
        "Třídění a navigace ve struktuře: oddíly umožňují barevné odlišení podle předmětů či projektů, podstránky lze sbalit pod nadřazenou stránku a přesun stránek mezi oddíly probíhá jednoduchým přetažením myší.",
        "Struktura v programu Notion: `Notion` nahrazuje pevné složky stromem vnořených stránek složených z univerzálních bloků (`Blocks` – text, přepínač `Toggle`, tabulka, kód) a především relačními databázemi (`Databases`), kde každý řádek tabulky či karta kanbanu (`Board`) je současně samostatnou stránkou s vlastními vlastnostmi.",
        "Struktura v programu Obsidian: `Obsidian` ukládá poznámky lokálně do otevřených textových souborů Markdown (`.md`) uvnitř běžné složky (`Vault`) bez závislosti na cloudu; hlavní síť tvoří obousměrné odkazy mezi pojmy vizualizované v interaktivním grafu (`Graph View`).",
        "Metodika organizace PARA: napříč všemi nástroji se osvědčuje struktura `PARA` dělící obsah do čtyř kategorií – `Projects` (aktivní projekty s termínem), `Areas` (dlouhodobé oblasti), `Resources` (referenční podklady) a `Archive` (dokončené věci)."
      ],
      priklady: [
        "Návrh školního bloku v OneNote: založíte Poznámkový blok `Maturita`, v něm Skupinu oddílů `Aplikační software`, uvnitř oddíly `Word`, `Excel`, `PowerPoint`, `OneNote` a pod stránkou `21. Zpracování informací` odsazené podstránky `Šablony` a `Spolupráce s Outlookem`.",
        "Rozdíl v dohledávání: v `OneNote` listujete oddíly a podstránkami (nebo hledáte přes `Ctrl+E`), v `Notion` filtrujete záznamy v databázi podle štítku stavu a v `Obsidianu` procházíte provázané poznámky přes graf souvislostí."
      ]
    },
    {
      nadpis: "Šablony stránek a formátování obsahu",
      minuty: 2,
      body: [
        "Vestavěné šablony stránek: přes `Vložení → Šablony stránek` nabízí `OneNote` hotové předlohy pro přednášky, zápisy ze schůzek, projektové přehledy či dekorativní pozadí, čímž sjednocuje strukturu opakovaných záznamů.",
        "Tvorba vlastní a výchozí šablony: naformátovanou stránku s tabulkou, nadpisy a značkami úkolů lze uložit tlačítkem `Uložit aktuální stránku jako šablonu` a nastavit ji jako výchozí šablonu oddílu – každá nová stránka v oddílu pak automaticky převezme tuto osnovu.",
        "Formátování písma a odstavců: karta `Domů` nabízí úpravu písma, velikosti, řezu, zvýrazňovače, odrážek a číslování, zarovnání i sbalování vnořených podúrovní seznamů poklikáním na úchyt nadřazené položky.",
        "Konzistentní styly textu: podobně jako ve Wordu obsahuje `OneNote` předdefinované `Styly` (`Nadpis 1` až `Nadpis 6`, `Název stránky`, `Citace`, `Kód`) se zkratkami `Ctrl+Alt+1` až `6` pro jasnou vizuální hierarchii.",
        "Pozadí stránky a rukopis: na kartě `Zobrazení` lze nastavit barvu papíru, linky nebo čtverečkovanou mřížku pro náčrty; na kartě `Kreslení` pak psát stylusem, převádět rukopis na psaný text (`Rukopis na text`) či řešit matematické rovnice (`Rukopis na matematický zápis`).",
        "Kopírování formátu a vkládání: nástroj `Kopírovat formát` (`Ctrl+Shift+C` / `Ctrl+Shift+V`) přenese vzhled mezi odstavci, zatímco volba `Zachovat pouze text` při vkládání zabrání rozbití stylů po zkopírování z webu."
      ],
      priklady: [
        "Šablona pro zápisy z porad: vytvoříte stránku s tabulkou pro datum, přítomné, body agendy a sekci úkolů, uložíte ji jako šablonu `Porada` a nastavíte jako výchozí pro celý oddíl `Porady`.",
        "Sbalení obsáhlého seznamu: u víceúrovňových odrážek stačí dvakrát kliknout na šipku vlevo od nadřízeného bodu a všechny podřízené odrážky se přehledně sbalí."
      ]
    },
    {
      nadpis: "Značky (štítky), vyhledávání a technologie OCR",
      minuty: 2,
      body: [
        "Účel značek (Tags) v OneNote: značky sémanticky označují jednotlivé řádky a odstavce (úkol, důležitá definice, otázka ke zkoušce, telefon) bez ohledu na to, ve kterém oddílu nebo na jaké stránce leží.",
        "Standardní a vlastní značky: karta `Domů → Značky` nabízí zkratky `Ctrl+1` (`Úkol` se zaškrtávacím políčkem), `Ctrl+2` (`Důležité` – hvězdička), `Ctrl+3` (`Otázka`), `Ctrl+4` (`Zapamatovat na později`), `Definice` i možnost definovat vlastní značky s volbou ikony, barvy a zvýraznění.",
        "Souhrn značek (Najít značky): nástroj `Domů → Najít značky` vyhledá označené položky napříč oddílem, blokem či všemi otevřenými bloky (s filtrem `Zobrazit pouze nezaškrtnuté položky`) a tlačítkem `Vytvořit souhrnnou stránku` sestaví přehled s klikacími odkazy na originální místa.",
        "Fulltextové vyhledávání: zkratka `Ctrl+E` (napříč všemi poznámkovými bloky) a `Ctrl+F` (na aktuální stránce) prohledávají psaný text, názvy souborů, rukopisné zápisky i text uvnitř vložených obrázků a `PDF` výtisků.",
        "Vestavěné OCR (Optické rozpoznávání znaků): po vložení fotografie tabule, snímku obrazovky nebo výtisku `.pdf` (`Vložení → Výtisk souboru`) `OneNote` automaticky indexuje text na obrázku a přes pravé tlačítko `Kopírovat text z obrázku` dovolí text převést k další editaci.",
        "Štítky v Notion a Obsidianu: zatímco `OneNote` označuje konkrétní řádky uvnitř stránky, `Notion` přiděluje štítky (`Select`/`Multi-select`) záznamům v databázi a `Obsidian` využívá vnořené textové štítky (např. `#maturita/as`)."
      ],
      priklady: [
        "Opakování k maturitě přes Souhrn značek: při přípravě označujete klíčové definice značkou `Důležité` (`Ctrl+2`) a nejasnosti značkou `Otázka` (`Ctrl+3`); před zkouškou pomocí `Najít značky` během vteřiny vypíšete všechny otevřené nejasnosti.",
        "Získání textu z vyfoceného listu: vložíte do OneNotu fotografii tištěného zadání, kliknete pravým tlačítkem, zvolíte `Kopírovat text z obrázku` a rozpoznaný text vložíte (`Ctrl+V`) pod obrázek."
      ]
    },
    {
      nadpis: "Odkazy, propojené poznámky a tabulky",
      minuty: 2,
      body: [
        "Externí a interní odkazy: zkratkou `Ctrl+K` vložíte odkaz na web (`https://...`), e-mail či soubor; pravým tlačítkem na poznámkový blok, oddíl, stránku nebo konkrétní odstavec vyberete `Zkopírovat odkaz na stránku/odstavec` pro přesnou interní křížovou referenci.",
        "Rychlé odkazy v hranatých závorkách: zapsáním názvu do dvojitých hranatých závorek, například `[[Název stránky]]`, se text v `OneNote` (stejně jako v `Obsidianu` a `Notion`) promění v odkaz – neexistuje-li cílová stránka, program ji v aktuálním oddílu rovnou založí.",
        "Propojené poznámky (Linked Notes): v desktopovém `OneNote` lze přes `Zobrazení → Ukotvené poznámky` přichytit zápisník ke kraji obrazovky vedle `Wordu`, `PowerPointu` nebo prohlížeče, přičemž ke každému zapsanému odstavci se automaticky uloží živý odkaz na konkrétní snímek, stránku dokumentu či `URL` webu.",
        "Tvorba a úprava tabulek v OneNote: rychlou tabulku založíte při psaní stiskem klávesy `Tab` za slovem (další sloupec) a `Enter` (další řádek), případně z karty `Vložení → Tabulka`; kontextová karta `Tabulka` umí přidávat/mazat řádky a sloupce, stínovat buňky, skrýt ohraničení a řadit řádky (`A–Z`).",
        "Propojení s tabulkami Excelu: pro složité vzorce, podmíněné formátování a grafy, které prostá tabulka v `OneNote` nepodporuje, vložíte přes `Vložení → Tabulka → Existující/Nová tabulka Excelu` živý náhled sešitu přímo na stránku.",
        "Rychlé výpočty v textu: `OneNote` automaticky vypočítá jednoduché aritmetické výrazy přímo v textu nebo tabulce – po napsání výrazu s rovnítkem bez mezery (např. `125*4=` + `Mezerník` nebo `Enter`) ihned doplní výsledek `500`."
      ],
      priklady: [
        "Studium prezentace s Linked Notes: ukotvíte `OneNote` vedle `MS PowerPoint` a během prohlížení snímků si děláte výpisky – později kliknete na ikonu PowerPointu u odstavce a otevře se přesně ten snímek, ze kterého poznámka vznikla.",
        "Rychlá bodovací tabulka s výpočtem: napíšete `Úkol`, stisknete `Tab`, dopíšete `Body` a na řádku součtu zadáte `25+35+40=` + `Mezerník`, načež `OneNote` rovnou doplní `100`."
      ]
    },
    {
      nadpis: "Spolupráce s Outlookem a sdílení souboru",
      minuty: 2.5,
      body: [
        "Vložení podrobností schůzky z Outlooku: funkce `Domů → Podrobnosti schůzky` v desktopovém `OneNote` načte vybranou událost z kalendáře `Microsoft Outlook` a automaticky vloží název, datum, čas, místo, seznam účastníků a agendu pro rychlý zápis porady.",
        "Synchronizace úkolů s Outlookem: označením řádku značkou `Úkol Outlooku` (`Ctrl+Shift+1` Dnes, `Ctrl+Shift+2` Zítra, `Ctrl+Shift+3` Tento týden) vznikne v `Outlooku` a `Microsoft To Do` sledovaný úkol s připomenutím; odškrtnutí splnění se synchronizuje obousměrně.",
        "Výměna zpráv mezi aplikacemi: tlačítko `Domů → Odeslat stránku e-mailem` odešle zformátovaný zápis přímo přes `Outlook`, zatímco z přijatého e-mailu nebo pozvánky v `Outlooku` pošle tlačítko `OneNote` celou zprávu i s přílohami do vybraného oddílu zápisníku.",
        "Cloudové sdílení a práva přístupu: uložením bloku na `OneDrive`, `SharePoint` nebo do kanálu `Microsoft Teams` lze přes `Soubor → Sdílet` pozvat kolegy odkazem nebo e-mailem s oprávněním `Může upravovat` (spoluautorství) nebo `Může zobrazit` (pouze pro čtení).",
        "Souběžná úprava, historie a šifrování: více autorů může upravovat stejnou stránku současně s barevným vyznačením iniciál změn; karta `Historie` uchovává `Verze stránky` a `Koš poznámkového bloku` (`60` dní) a citlivý oddíl lze chránit heslem (`Ochránit tento oddíl heslem`, šifrování `AES`).",
        "Export pro uživatele mimo OneNote: stránku, oddíl nebo celý blok lze přes `Soubor → Exportovat` uložit do neměnného `.pdf`, dokumentu `.docx`, webového archivu `.mht` či balíčku `.onepkg`; práva cloudového sdílení se přitom v `OneNote` vždy udělují na celý poznámkový blok, nikoli na jediný oddíl."
      ],
      priklady: [
        "Kompletní workflow porady: před jednáním vložíte přes `Podrobnosti schůzky` údaje z `Outlooku`, při schůzce označíte svůj úkol zkratkou `Ctrl+Shift+2` (`Zítra`), po skončení odešlete zápis přes `Odeslat stránku e-mailem` a druhý den vás `Outlook` sám upozorní.",
        "Zamčení citlivých dat ve sdíleném bloku: sdílíte-li pracovní blok s týmem, ale potřebujete v něm soukromý oddíl s podklady, zvolte na záložce oddílu `Ochránit tento oddíl heslem` – po zamčení zůstane obsah zašifrovaný a nedostupný ani v historii verzí."
      ]
    },
    {
      nadpis: "Závěr a zásady efektivní správy informací",
      minuty: 1,
      body: [
        "Síla propojeného ekosystému: hlavní přednost `Microsoft OneNote` spočívá v těsné spolupráci s `Outlookem` (schůzky, e-maily, úkoly), `Excelem`, `Wordem` a cloudem `OneDrive` pro osobní i týmovou práci.",
        "Udržení pořádku v poznámkách: bez jasných pravidel se digitální zápisník snadno zahltí – pomáhá promyšlená hierarchie oddílů a podstránek, šablony stránek, pravidelný souhrn značek a třídění složky `Rychlé poznámky`.",
        "Bezpečnost a zálohování znalostí: rozlišujte práva sdílení (`Může zobrazit` vs. `Může upravovat`), bezpečně zálohujte hesla zašifrovaných oddílů (při zapomenutí nelze data obnovit!) a udržujte zálohy `.onepkg` nebo trezoru `Obsidianu`.",
        "Úspora času díky OCR a odkazům: vyhledávání v textu obrázků a `PDF`, propojení stránek zápisem v hranatých závorkách a `Propojené poznámky` zrychlují studium i řešení projektů.",
        "Výběr optimálního nástroje: orientace v nástrojích `OneNote`, `Outlook`, `Notion` a `Obsidian` dovolí pro každý soukromý, školní i firemní úkol zvolit nejvhodnější systém zpracování informací."
      ],
      priklady: [
        "Týdenní údržba poznámkového bloku: jednou týdně roztřiďte zápisky z oddílu `Rychlé poznámky`, projděte nezaškrtnuté `Úkoly` přes `Najít značky` a uzavřené projekty přesuňte do archivu.",
        "Odevzdání kompletního projektu: při ukončení předmětu exportujte přehled pro čtení do `.pdf` a pro další úpravy a zálohu uložte celý blok do samostatného balíčku `.onepkg`."
      ]
    }
  ],
  doplnujici: [
    "Popište přesnou čtyřúrovňovou hierarchii informací v `Microsoft OneNote` a vysvětlete, k čemu slouží soubory `.one`, `.onetoc2` a `.onepkg`.",
    "Jak funguje technologie `OCR` v `OneNote` při vložení naskenovaného obrázku nebo výtisku `PDF` a jak z ní text získáte k další úpravě?",
    "Vysvětlete rozdíl mezi běžným odkazem (`Ctrl+K`), odkazem pomocí hranatých závorek a režimem `Propojených poznámek` (`Linked Notes`) vedle Wordu či prohlížeče.",
    "Jakým způsobem spolupracuje `OneNote` s `Microsoft Outlookem` v oblasti kalendáře, e-mailů a synchronizace úkolů?",
    "Co umí v `OneNote` nástroj `Najít značky` a proč se u sdílených poznámkových bloků udělují práva na celý blok místo jediného oddílu?",
    "Porovnejte přístup ke struktuře a ukládání dat mezi nástroji `Microsoft OneNote`, `Notion` a `Obsidian`."
  ]
});

/* ============================ 22. MS PowerPoint I ============================ */
window.AS_QUESTIONS.push({
  id: 22,
  skupina: "PowerPoint",
  nazev: "MS PowerPoint – struktura a funkce programu, nastavení, pravidla a nástroje pro tvorbu prezentace, vytvoření snímku, šablony",
  bloky: [
    {
      nadpis: "Úvod – význam prezentací a prezentační programy",
      minuty: 1,
      body: [
        "Účel prezentačního softwaru: slouží k tvorbě vizuálního doprovodu mluveného projevu při přednáškách, obhajobách projektů a poradách; snímky mají publiku usnadnit pochopení klíčových bodů, schémat a dat, nikoli nahrazovat mluvčího.",
        "Postavení MS PowerPointu: `Microsoft PowerPoint` (přípona `.pptx`, součást `Microsoft 365` / `Office`) je nejrozšířenější prezentační program pro firmy a školy s podporou předloh, animací, týmové spolupráce i exportu videa.",
        "Přehled alternativních programů: bezplatnou desktopovou alternativou z balíku `LibreOffice` je `Impress` (formát `.odp`), v prohlížeči vynikají týmové `Google Prezentace` a v ekosystému Apple aplikace `Keynote`.",
        "Dramaturgická struktura prezentace: kvalitní vystoupení má úvod (upoutání pozornosti, název, autor, osnova), jádro (logicky navázané bloky s obrázky a daty) a závěr (shrnutí přínosů, doporučení a prostor pro dotazy).",
        "Promítaná prezentace vs. čtený podklad: pro živý projev patří na snímek minimum textu a velké písmo, kdežto pro čtený dokument rozesílaný e-mailem (`deck`) lze doplnit podrobnější vysvětlení v textu či poznámkách."
      ],
      priklady: [
        "Nejčastější chyba při obhajobě: student vloží na snímky celé odstavce z maturitní práce a čte je ze zdi zády ke komisi – správně má na snímku uvést jen 3–5 hesel nebo přehledné schéma.",
        "Výběr nástroje pro tým: pokud na jedné prezentaci pracují současně čtyři spolužáci z Windows, Linuxu i tabletu bez Office, je nejpraktičtější volbou `Google Prezentace` nebo webový `PowerPoint Online`."
      ]
    },
    {
      nadpis: "Struktura okna, pás karet a režimy zobrazení",
      minuty: 2,
      body: [
        "Hlavní prvky rozhraní: horní `Panel nástrojů Rychlý přístup` (`Uložit`, `Zpět`, `Od začátku`) doplňuje Pás karet (`Ribbon`) s kartami `Domů`, `Vložení`, `Kreslení`, `Návrh`, `Přechody`, `Animace`, `Prezentace`, `Nahrávání`, `Revize` a `Zobrazení` plus kontextové karty vybraných objektů.",
        "Pracovní oblasti okna: vlevo leží podokno miniatur snímků pro orientaci a změnu pořadí, uprostřed plocha aktivního snímku, dole rozbalitelné pole `Poznámky` pro tahák řečníka a na spodním okraji stavový řádek s přepínačem zobrazení a lupou.",
        "Normální zobrazení a Osnova: `Normální` (`Normal View`) je výchozí režim pro tvorbu obsahu a designu snímku; `Zobrazení osnovy` (`Outline View`) na kartě `Zobrazení` skryje grafiku a zobrazí čistý textový strom nadpisů a odrážek pro rychlou úpravu struktury.",
        "Řazení snímků (`Slide Sorter`): zobrazí miniatury všech snímků v přehledné mřížce; hodí se ke kontrole celkového rytmu, přetahování pořadí, zakládání oddílů (`Sections`), kontrole přechodů (hvězdička pod snímkem) a přehledu skrytých snímků.",
        "Poznámky, Čtení a Prezentace: `Poznámky` (`Notes Page`) upravuje tiskový vzhled stránky pro řečníka, `Zobrazení pro čtení` přehrává snímky v okně a `Prezentace` (`F5` od začátku, `Shift+F5` od aktuálního snímku) spouští projekci na celou obrazovku.",
        "Předlohová zobrazení (`Master Views`): karta `Zobrazení` zpřístupňuje tři globální režimy – `Předloha snímků` (`Slide Master`), `Předloha podkladů` (`Handout Master` pro tisk více snímků na list `A4`) a `Předloha poznámek` (`Notes Master`)."
      ],
      priklady: [
        "Příprava taháku v Poznámkách: pod snímek do podokna `Poznámky` zapíšete přesná čísla nebo přechodovou větu – publikum na projektoru poznámky neuvidí, ale vy je přečtete v `Režimu prezentujícího`.",
        "Kontrola sledu kapitol před odevzdáním: přepnutí do `Řazení snímků` okamžitě odhalí duplicitní rozvržení nebo chybějící přechod a umožní snadné přesunutí celých skupin snímků."
      ]
    },
    {
      nadpis: "Funkce programu a nastavení prezentace",
      minuty: 2,
      body: [
        "Funkce nabídky Soubor (Backstage): sdružuje zakládání ze šablon, ukládání na disk i na `OneDrive` (s verzováním a automatickým ukládáním `AutoSave`), sdílení, tisk podkladů, export do `.pdf`/`.mp4` i kontrolu přístupnosti a vlastností souboru.",
        "Nastavení v dialogu Možnosti: v `Soubor → Možnosti → Uložit` nastavujeme interval automatického obnovení (`AutoRecover`, např. `5 minut`) a pro přenos prezentace na cizí počítač zaškrtáváme `Vložit písma do souboru`, aby se vlastní font na cizím PC nenahradil a nerozbilo se zalomení.",
        "Pravopis, opravy a kroky zpět: v `Možnosti → Kontrola pravopisu` lze vypnout nechtěné automatické zmenšování písma při přetečení a upravit automatické opravy; v sekci `Upřesnit` můžeme zvýšit počet kroků zpět (`Undo` z `20` až na `150`) a spravovat hardwarovou akceleraci.",
        "Velikost snímku a poměr stran: na kartě `Návrh → Velikost snímku` je výchozím standardem pro současné projektory a monitory širokoúhlý formát `16:9` (`33,867 × 19,05 cm`), zatímco starší dataprojektory používaly `4:3` (`25,4 × 19,05 cm`).",
        "Vlastní rozměr a orientace: volba `Vlastní velikost snímku` dovolí zadat přesné rozměry v centimetrech i orientaci `Na výšku` či `Na šířku`, takže PowerPoint poslouží i pro plakáty `A3`/`A4`, infografiky nebo svislé informační panely.",
        "Přizpůsobení při změně poměru stran: při přepnutí existující prezentace ze `4:3` na `16:9` (či zpět) nabídne program volbu `Maximalizovat` (zvětší obsah s rizikem ořezu) nebo `Zajistit přizpůsobení` (zmenší objekty tak, aby zůstaly celé v plátně)."
      ],
      priklady: [
        "Ochrana písma při přenosu na školní PC: použijete-li stažené písmo z `Google Fonts`, zapněte `Soubor → Možnosti → Uložit → Vložit písma do souboru` (`Vložit všechny znaky`), aby se prezentace nezobrazila v náhradním `Arialu`.",
        "Návrh školního plakátu v PowerPointu: v `Návrh → Velikost snímku → Vlastní` nastavíte rozměr `29,7 × 42 cm` (`A3`) a orientaci `Na výšku`, sestavíte grafiku a exportujete do `.pdf`."
      ]
    },
    {
      nadpis: "Pravidla pro tvorbu kvalitní a čitelné prezentace",
      minuty: 2.5,
      body: [
        "Pravidlo 6×6 a stručnost textu: základní pomůcka čitelnosti doporučuje uvádět na snímku nejvýše zhruba `6` řádků (bodů) a maximálně `6` slov na jeden řádek – používáme výstižná hesla místo celých souvislých vět.",
        "Jedna myšlenka a prázdný prostor: každý snímek se věnuje jednomu hlavnímu sdělení; alespoň `25–35 %` plochy má tvořit volný prázdný prostor (`whitespace`) kolem okrajů i mezi prvky, aby snímek působil přehledně.",
        "Typografie a velikost písma: pro projekci jsou nejčitelnější bezpatková písma (`sans-serif`, např. `Aptos`, `Calibri`, `Segoe UI`, `Arial`); nadpis volíme `32–44 pt`, základní text min. `20–24 pt` (nikdy pod `18 pt`) a v celé prezentaci kombinujeme nejvýše dvě písma.",
        "Barvy a vysoký kontrast: do osvětlených učeben volíme tmavý text na světlém pozadí, do zatemněných sálů světlý text na tmavém pozadí; barevnou paletu omezíme na jednu hlavní neutrální barvu, jednu doplňkovou a jednu akcentní barvu pro zdůraznění.",
        "Vizuální myšlení místo stěn textu: dlouhé seznamy nahrazujeme schématy (`SmartArt`), jednoduchými grafy s vyznačenou hodnotou, ikonami či čistými fotografiemi bez vodoznaků a s dostatečným rozlišením.",
        "Česká typografie v prezentaci: neslabičné předložky a spojky (`k, s, v, z, o, u, i, a`) nesmí zůstat na konci řádku – svážeme je pevnou mezerou (`Ctrl+Shift+Mezerník`), používáme české uvozovky dole a nahoře, správnou pomlčku a mezeru před jednotkou (`24 °C`, `15 %`, ale `15%` přídavné jméno).",
        "Konzistence a přístupnost: dodržujeme jednotnou polohu nadpisů i styl odrážek napříč snímky a nepředáváme důležité rozdíly výhradně barvou (pro barvoslepé posluchače vždy doplníme popisek nebo tvar)."
      ],
      priklady: [
        "Úprava přehlceného snímku podle 6×6: místo celé věty o meziročním růstu firmy o čtvrtinu na dvanáct milionů korun zobrazíte jen velké číslo `12 mil. Kč` s krátkým podtitulem `+25 % meziročně (nový e-shop)`.",
        "Zajištění čitelnosti nad fotografií: modré písmo na tmavém pozadí či žlutý text na bílém plátně zaniknou; při psaní bílého nadpisu přes barevnou fotografii vložte pod text poloprůhledný tmavý obdélník (`Průhlednost 40–60 %`).",
        "Svázání osamocené předložky: zůstane-li na konci řádku samotné `v`, smažte za ním obyčejnou mezeru a vložte pevnou mezeru (`Ctrl+Shift+Mezerník`), čímž se předložka přesune s dalším slovem."
      ]
    },
    {
      nadpis: "Vytvoření snímku, rozložení a struktura obsahu",
      minuty: 2,
      body: [
        "Tvorba, duplikace a skrývání snímků: nový snímek vložíte přes `Domů → Nový snímek` nebo zkratkou `Ctrl+M`, vybraný snímek i s objekty zduplikujete zkratkou `Ctrl+D` a záložní snímek pro případné dotazy ponecháte v prezentaci skrytý volbou `Skrýt snímek`.",
        "Rozložení snímku (`Layout`) a zástupné symboly: předdefinovaná rozložení (`Úvodní snímek`, `Nadpis a obsah`, `Záhlaví oddílu`, `Dva obsahy`, `Porovnání`, `Pouze nadpis`, `Prázdný`) obsahují zástupné symboly (`Placeholders`) pro nadpis, text, obrázek, tabulku či graf.",
        "Výhody zástupných symbolů: text napsaný do zástupného symbolu místo ručně nakresleného textového pole se automaticky propisuje do `Zobrazení osnovy`, respektuje hromadné změny v `Předloze snímků`, podporuje čtečky obrazovky a reaguje na tlačítko `Obnovit` (`Reset`).",
        "Organizace snímků do oddílů (`Sections`): u delších prezentací (nad `15` snímků) vložíme v podokně miniatur přes `Přidat oddíl` kapitoly, které lze sbalit, hromadně přesouvat, samostatně tisknout i propojit s funkcí `Přiblížení oddílu` (`Zoom`).",
        "Import osnovy z MS Word: má-li dokument `.docx` strukturu nadpisů `Nadpis 1` (název snímku) a `Nadpis 2` (odrážky), příkaz `Nový snímek → Snímky z osnovy` z něj automaticky vygeneruje celou sadu snímků.",
        "Znovu použít snímky (`Reuse Slides`): funkce umožňuje načíst vybrané snímky z jiné prezentace s volbou, zda si zachovají původní design, nebo převezmou motiv aktuální prezentace."
      ],
      priklady: [
        "Záložní snímky pro komisi: za závěrečný snímek `Děkuji za pozornost` přidejte dva snímky s detailní tabulkou měření a označte je `Skrýt snímek` – při běžném průchodu se přeskočí, ale při dotazu na ně rovnou přejdete.",
        "Srovnání rozházeného snímku: pokud po vložení cizího obsahu nesedí poloha nadpisu či odrážek s ostatními snímky, tlačítko `Domů → Obnovit` (`Reset`) je okamžitě vrátí do přesné polohy podle rozložení."
      ]
    },
    {
      nadpis: "Nástroje pro přesnou kompozici a design",
      minuty: 2,
      body: [
        "Vodítka, mřížka a pravítko: zapnutí `Pravítka`, `Mřížky` a pohyblivých `Vodítek` (`Guides`) na kartě `Zobrazení` vymezí stálé okraje a osy napříč snímky; při pohybu objektů pak červená `Inteligentní vodítka` (`Smart Guides`) hlídají zarovnání a stejné mezery.",
        "Zarovnání a rozmístění objektů: nástroje `Domů → Uspořádat → Zarovnat` (např. `Zarovnat na střed`, `Zarovnat nahoru`, `Rozmístit vodorovně/svisle`) srovnají vybrané tvary a obrázky na pixel přesně bez odhadování od oka.",
        "Seskupování a práce s vrstvami: související prvky spojíte zkratkou `Ctrl+G` (`Seskupit`) pro společný přesun či animaci; pořadí vrstev (`Přenést blíž` / `Do pozadí`), viditelnost i názvy objektů ovládá `Podokno výběru` (`Selection Pane`).",
        "Kapátko (`Eyedropper`) a kopírování formátu: nástroj `Kapátko` v nabídce barev výplně a písma nabere přesný odstín přímo z loga či fotografie na snímku a okamžitě sjednotí barevnost grafů a prvků.",
        "Asistent Návrhář (`PowerPoint Designer`): integrovaný pomocník na kartě `Návrh` analyzuje vložený text a obrázky a jedním kliknutím nabídne profesionálně rozvržené varianty kompozice s ikonami.",
        "Kontrola přístupnosti a slučování tvarů: funkce `Revize → Zkontrolovat přístupnost` ověří kontrast, čtecí pořadí a `Alt Text` obrázků; `Formát tvaru → Sloučit tvary` (`Sjednocení`, `Odečtení`, `Průnik`) tvoří vlastní piktogramy i výřezy fotek."
      ],
      priklady: [
        "Zarovnání tří karet do linky: označíte tři informační boxy (`Shift + klik`), v nástrojích `Zarovnat` zvolíte `Zarovnat nahoru` a poté `Rozmístit vodorovně` pro naprosto shodné rozestupy.",
        "Vlastní výřez fotky do tvaru: přes fotografii položíte hvězdu či kruh, vyberete nejprve fotku, pak tvar a použijete `Formát tvaru → Sloučit tvary → Průnik`."
      ]
    },
    {
      nadpis: "Motivy, Předloha snímků (Slide Master) a šablony",
      minuty: 2.5,
      body: [
        "Motivy (`Themes`) a varianty: na kartě `Návrh` vybíráme motiv (`.thmx`), jenž určuje paletu barev, dvojici písem (pro nadpisy a tělo) a efekty tvarů; každou složku lze jemně upravit v sekci `Varianty` (`Barvy`, `Písma`, `Efekty`, `Styly pozadí`).",
        "Princip Předlohy snímků (`Slide Master`): v `Zobrazení → Předloha snímků` spravujeme globální šablonu prezentace – nahoře leží jediný hlavní snímek předlohy a pod ním všechna podřízená rozložení (`Nadpis a obsah`, `Dva obsahy` a další).",
        "Dědičnost změn v Předloze snímků: logo firmy, vodicí čára, jednotné písmo nadpisů a číslo snímku vložené na horní hlavní snímek předlohy se automaticky promítnou do celé prezentace; u vybraného rozložení (např. titulního) lze zaškrtnout `Skrýt grafiku pozadí`.",
        "Předloha podkladů a poznámek: `Předloha podkladů` definuje společné záhlaví, zápatí, datum a logo při tisku `2`, `4` či `6` snímků na jeden list `A4`; `Předloha poznámek` pak upravuje vzhled tištěných stránek se snímkem a textem pro řečníka.",
        "Rozdíl mezi `.pptx` a šablonou `.potx`: běžný soubor `.pptx` otevírá konkrétní hotovou prezentaci k přímé úpravě, kdežto šablona `.potx` slouží jako předloha – po poklepání vždy vytvoří novou nepojmenovanou prezentaci, takže původní vzor zůstane ochráněn před nechtěným přepsáním.",
        "Další přípony a uložení šablony: soubor `.ppsx` spouští prezentaci rovnou do projekce na celou obrazovku a formáty `.pptm` / `.potm` podporují automatizační makra `VBA`; vlastní firemní či školní šablonu uložíte přes `Uložit jako → Šablona aplikace PowerPoint (*.potx)`."
      ],
      priklady: [
        "Hromadné vložení loga a číslování: místo ručního vkládání loga na dvacet samostatných snímků otevřete `Předlohu snímků`, vložíte logo na nejvyšší hlavní snímek předlohy, zapnete `Vložení → Číslo snímku` a předlohu zavřete – logo bude uzamčeno všude na stejném místě.",
        "Vytvoření školní šablony: nastavíte firemní či školní barvy, širokoúhlý rozměr `16:9`, písma i loga v `Předloze snímků` a uložíte soubor jako `Sablona_Maturita.potx` pro opakované zakládání nových jednotných prezentací."
      ]
    },
    {
      nadpis: "Závěr a osvědčené postupy přípravy prezentace",
      minuty: 1,
      body: [
        "Souhra struktury, pravidel a nástrojů: přesvědčivá prezentace stojí na jasné osnově, ukázněném dodržení pravidla `6×6`, vysokém kontrastu barev a jednotném designu řízeném centrálně z `Předlohy snímků`.",
        "Důslednost v kompozici: používání zástupných polí rozložení, vodítek, nástrojů `Zarovnat` a `Podokna výběru` šetří čas, brání nechtěnému rozhození a zajišťuje čistý profesionální vzhled.",
        "Význam šablony `.potx`: vlastní šablona udržuje jednotnou vizuální identitu školy či firmy, zrychluje tvorbu nových projektů a chrání výchozí návrh před nechtěnou úpravou.",
        "Technická příprava na projekci: před vystoupením vždy zkontrolujte vložení písem do souboru, čitelnost z dálky podle osvětlení místnosti a připravenost poznámek přednášejícího.",
        "Přechod k interaktivitě: na pevný základ struktury a šablony navazuje vkládání multimédií, střídmých přechodů, funkčních animací, odkazů a spolehlivý export."
      ],
      priklady: [
        "Test čitelnosti ze dvou metrů: přepněte do `Řazení snímků` a poodstupte dva metry od obrazovky – pokud bez mhouření očí okamžitě přečtete nadpisy a klíčové body, uspějete i na projektoru v sále.",
        "Bezpečná záloha na cizí PC: prezentaci uložte jako upravitelnou `.pptx` s vloženými písmy a pro případ problémů s verzí kancelářského balíku mějte vedle i export v `.pdf`."
      ]
    }
  ],
  doplnujici: [
    "Jak zní pravidlo `6×6` při tvorbě prezentace, jakou minimální velikost písma zvolíte pro tělo textu a jak se liší volba barev do světlé učebny oproti zatemněnému sálu?",
    "Vysvětlete přesný rozdíl mezi zobrazením `Normální`, `Osnova`, `Řazení snímků` a `Předloha snímků` (`Slide Master`).",
    "Proč je lepší vkládat texty do zástupných symbolů rozložení (`Placeholders`) místo ručně nakreslených textových polí?",
    "Jaký je rozdíl mezi soubory `.pptx`, `.potx`, `.ppsx` a `.thmx` a k čemu každý z nich v praxi slouží?",
    "Jaká česká typografická pravidla hlídáte na snímcích a jak zabráníte tomu, aby se vámi zvolené písmo rozpadlo na školním počítači?",
    "K čemu slouží `Podokno výběru` (`Selection Pane`), `Vodítka` a funkce `Skrýt snímek` při přípravě na maturitní obhajobu?"
  ]
});

/* ============================ 23. MS PowerPoint II ============================ */
window.AS_QUESTIONS.push({
  id: 23,
  skupina: "PowerPoint",
  nazev: "MS PowerPoint – vkládání objektů, efekty, animace, parametry běhu prezentace, odkazy na snímky nebo webové stránky, export prezentace",
  bloky: [
    {
      nadpis: "Úvod – dynamika prezentace a funkční multimédia",
      minuty: 1,
      body: [
        "Role objektů a efektů v prezentaci: vhodně zvolené diagramy, tabulky, grafy, fotografie, video a postupně odkrývané animace mění statickou osnovu v přehledný vizuální příběh udržující pozornost publika.",
        "Funkčnost nad samoúčelnou efektností: každá animace, přechod či zvukový efekt musí mít jasný komunikační účel (např. postupné odkrývání kroků postupu), jinak posluchače rozptyluje.",
        "Možnosti nelineární navigace: moderní PowerPoint není jen lineární sled snímků – pomocí hypertextových odkazů, akčních tlačítek a funkce `Lupa` (`Zoom`) lze v prezentaci pružně skákat podle dotazů.",
        "Technická spolehlivost při promítání: vložená videa, obří fotografie a odkazy na externí soubory bývají nejčastější příčinou selhání na cizím PC, proto vyžadují kompresi a správné zabalení či export.",
        "Přehled výkladu: probereme vkládání a úpravy objektů, přechody včetně `Morfování`, kategorie a časování animací, hypertextové odkazy a akce, parametry běhu (včetně kiosku) i možnosti exportu."
      ],
      priklady: [
        "Postupné odkrývání složitého diagramu: místo zobrazení celého síťového schématu najednou odkrývejte animací `Zeslabit` jednotlivé vrstvy postupně tak, jak je vysvětlujete.",
        "Problém s velkými fotografiemi: prezentace s pěti nekomprimovanými 20Mpx snímky z mobilu má přes `100 MB` a na starším notebooku se seká – řešení přinese jediný klik na `Komprimovat obrázky`."
      ]
    },
    {
      nadpis: "Vkládání obrazových, datových a multimediálních objektů",
      minuty: 2.5,
      body: [
        "Obrázky a jejich úpravy: obrázky z disku nebo fotobanky lze ořezávat (`Oříznout na tvar`), zbavit pozadí (`Odebrat pozadí`), upravit jim průhlednost, doplnit `Alt Text` pro přístupnost a zásadně zmenšit soubor funkcí `Komprimovat obrázky` (`150 ppi` s odstraněním oříznutých částí).",
        "Tvary, vektorové ikony SVG a 3D modely: na kartě `Vložení` kreslíme tvary, vkládáme křivkové ikony `SVG` (libovolně přebarvené a ostré při jakémkoli zvětšení) i otočné `3D modely` (`.glb`/`.obj`), které lze na snímku natáčet.",
        "Diagramy SmartArt: slouží ke znázornění procesů, hierarchií a cyklů; textový seznam odrážek na snímku lze jediným klikem převést přes `Domů → Převést na obrázek SmartArt` a doladit barvami motivu.",
        "Tabulky a grafy v prezentaci: přehledné menší tabulky vložíte přes `Vložení → Tabulka`; číselné údaje z `MS Excelu` pak lze vložit jako `Graf` (sloupcový, spojnicový, výsečový) s živým propojením na data nebo postupnou animací datových řad.",
        "Rovnice, symboly a výřezy obrazovky: editor rovnic (`Vložení → Rovnice`) přehledně vysází matematické vzorce, `Symboly` doplní speciální znaky a nástroj `Snímek obrazovky → Výřez obrazovky` ihned vloží vybranou část otevřeného okna.",
        "Vkládání videa z disku i webu: na kartě `Vložení → Video` doporučujeme vložit soubor `.mp4` (`H.264`) z počítače přímo do souboru `.pptx` (funguje i bez internetu); na kartě `Přehrávání` pak lze nastavit `Střih videa`, spuštění (`Automaticky` vs. `Při kliknutí`) i `Přehrát na celé obrazovce`.",
        "Vkládání audia a hudby na pozadí: kromě záznamu mluveného komentáře lze vložit zvuk (`.mp3`/`.wav`) s předvolbou `Přehrávat na pozadí`, která zapne automatické spuštění, nepřerušené přehrávání přes snímky ve smyčce, skrytí ikony reproduktoru a `Zesílení / Zeslabení`."
      ],
      priklady: [
        "Zmenšení prezentace s fotkami: na kartě `Formát obrázku → Komprimovat obrázky` zrušte `Použít pouze pro tento obrázek`, zaškrtněte `Odstranit oříznuté oblasti` a vyberte `Web (150 ppi)` – velikost souboru často spadne z `80 MB` pod `6 MB`.",
        "Živé propojení tabulky z Excelu: po zkopírování tabulky z Excelu zvolte v PowerPointu `Vložit jinak → Použít cílový motiv a propojit data`, takže změna čísla v Excelu aktualizuje i snímek (při přesunu přenášejte oba soubory).",
        "Oříznutí videa bez střihového programu: na kartě `Přehrávání → Střih videa` zkrátíte dvouminutový záznam na dvacetisekundovou ukázku posunutím zelené a červené značky přímo v PowerPointu."
      ]
    },
    {
      nadpis: "Přechody mezi snímky a pokročilý přechod Morfování",
      minuty: 2,
      body: [
        "Podstata přechodu (`Transition`): přechod je vizuální efekt při přepnutí z jednoho snímku na následující (karta `Přechody`) – na rozdíl od animací objektů řídí výměnu celého snímku.",
        "Kategorie přechodů a střídmost: PowerPoint dělí přechody na `Jemné` (`Zeslabení`, `Posunutí`, `Stírání`), `Působivé` (`Rozpuštění`, `Otáčení`) a `Dynamický obsah`; v seriózní prezentaci volíme jeden sjednocený jemný přechod (`Zeslabení` či `Posunutí`) přes tlačítko `Použít u všech`.",
        "Pokročilý přechod Morfování (`Morph`): automaticky vypočítá plynulý přesun, změnu velikosti, otočení, barvy i 3D rotace společných prvků mezi dvěma po sobě jdoucími snímky, čímž umožňuje působivé přiblížení detailů a plynulé přeskupení obsahu.",
        "Morfování různých objektů přes název: chcete-li plynule proměnit jeden objekt v úplně jiný tvar či fotografii na dalším snímku, pojmenujte oba objekty v `Podokně výběru` shodným názvem začínajícím dvěma vykřičníky (např. `!!hlavni_prvek`).",
        "Parametry a délka přechodu: na kartě `Přechody` nastavujeme `Možnosti efektu` (směr pohybu), délku `Trvání` (krátkých `0,4–0,8 s` nezdržuje řečníka) a zvuk přechodu, který v praxi vypínáme.",
        "Časování přechodu na další snímek: ve skupině `Časování` volíme postup `Při kliknutí myší` (standard pro přednášku) nebo automatický posun `Po: MM:SS` (nezbytný pro informační obrazovky a export do videa)."
      ],
      priklady: [
        "Přiblížení mapy pomocí Morph: na první snímek vložíte mapu světa s označenou ČR, snímek zduplikujete (`Ctrl+D`), na druhém snímku mapu silně zvětšíte na oblast střední Evropy a zapnete přechod `Morfování`.",
        "Sjednocení tempa prezentace: vyberete přechod `Zeslabení` s časem `0,50 s` bez zvuku a stisknete `Použít u všech`, takže celá prezentace získá klidný rytmus."
      ]
    },
    {
      nadpis: "Animace objektů, kategorie a Podokno animací",
      minuty: 2,
      body: [
        "Čtyři kategorie animací: `Úvodní` / Vstup (`Entrance`, zelená) přivede skrytý objekt na snímek (`Ukázat`, `Zeslabit`, `Přílet`), `Zvýraznění` (žlutá) upoutá pozornost na zobrazený prvek (`Pulz`, `Zvětšení`, `Změna barvy`), `Závěrečné` / Ukončení (`Exit`, červená) objekt odstraní a `Cesty pohybu` jej posunou po dráze.",
        "Skládání více animací na jeden objekt: kliknutí do hlavní galerie efektů původní animaci přepíše; pro přidání druhého efektu (např. vstupu a následného odchodu) musíte vždy použít tlačítko `Přidat animaci` (`Add Animation`).",
        "Animace odrážek, grafů a SmartArt: u textového pole lze v `Možnostech efektu` zvolit spouštění `Podle odstavce` pro postupné odkrývání bodů, u grafů a `SmartArt` zase odkrývání po jednotlivých řadách či prvcích.",
        "Řízení v Podokně animací: zapnutí `Podokna animací` (`Animation Pane`) zobrazí očíslovaný seznam a časovou osu všech efektů na snímku, kde lze přetahovat pořadí a ladit přesné časování.",
        "Spouštění a časování animací: každý efekt může začít `Při kliknutí` (čeká na mluvčího), `S předchozí` (běží souběžně nebo ihned při příchodu na snímek) či `Po předchozí` (naváže po skončení předchozí akce), s nastavením `Trvání`, `Zpoždění` a `Opakování`.",
        "Spouštěče a kopírování efektů: funkce `Aktivační událost` (`Trigger → Při kliknutí na`) naváže spuštění animace na kliknutí na zvolené tlačítko (vhodné pro kvízy a interaktivní diagramy); nástroj `Kopírovat animaci` (`Animation Painter`) pak přenese nastavení na další objekt."
      ],
      priklady: [
        "Interaktivní kvíz přes Trigger: vložíte otázku a tlačítko `Zobrazit řešení`; textu odpovědi dáte zelenou animaci `Zeslabit` a nastavíte `Aktivační událost → Při kliknutí na: Tlačítko řešení`.",
        "Kombinace příchodu a odchodu šipky: vyberte první animaci `Přílet` z galerie, ale následnou červenou animaci `Zmizet` přidejte výhradně přes `Přidat animaci`, jinak se `Přílet` smaže."
      ]
    },
    {
      nadpis: "Odkazy na snímky, webové stránky, akce a Lupa",
      minuty: 2,
      body: [
        "Hypertextové odkazy (`Ctrl+K`): k libovolnému textu, tvaru nebo obrázku připojíte odkaz na webovou stránku (`https://...`), e-mail (`mailto:...`), externí soubor v počítači nebo na konkrétní snímek v téže prezentaci (`Místo v tomto dokumentu`).",
        "Přenositelnost externích odkazů: odkazujete-li na externí soubor (např. přílohu `.xlsx` či `.pdf`), uložte jej předem do stejné složky jako `.pptx`, aby vznikla relativní cesta, a na prezentaci přenášejte vždy celou složku.",
        "Akce a Akční tlačítka: na kartě `Vložení → Akce` lze nastavit příkaz pro `Kliknutí myší` i pouhé `Přejetí myší` (hover) – například skok na `Další`, `Předchozí`, `První`, `Poslední` či `Poslední zobrazený snímek` (návrat z odbočky), spuštění programu či přehrání zvuku.",
        "Nelineární prezentace s Lupou (Zoom): nástroj `Vložení → Lupa` nabízí `Souhrnné přiblížení` (interaktivní rozcestník kapitol), `Přiblížení oddílu` a `Přiblížení snímku`; po kliknutí prezentace plynule přiblíží vybranou část a po jejím konci se automaticky vrátí na přehled.",
        "Vlastní prezentace (`Custom Slide Show`): na kartě `Prezentace → Vlastní prezentace` definujete ze stejného zdrojového souboru více různě dlouhých verzí (např. „Zkrácená verze 5 min“ pro vedení vs. „Kompletní technická 15 min“) bez zbytečného duplikování a rozcházení snímků.",
        "Vzhled odkazů a tlačítek: textový hypertextový odkaz přebírá barvu a podtržení z barevné palety motivu, zatímco `Akční tlačítko` nebo neviditelný průhledný obdélník s přiřazenou akcí ponechají design snímku zcela čistý a nenaruší typografii."
      ],
      priklady: [
        "Navigační menu se zpětným návratem: na druhém snímku vytvoříte tři přehledná tlačítka s odkazy na snímky `5`, `10` a `15` a na konec každé větve umístíte akční tlačítko `Domů` vedoucí zpět na rozcestník.",
        "Ukázka webové aplikace při obhajobě: tlačítku `Otevřít živou ukázku` přiřadíte odkaz `https://...` – při kliknutí během promítání se otevře prohlížeč s projektem a po jeho zavření navážete plynule na původním snímku."
      ]
    },
    {
      nadpis: "Parametry běhu prezentace a Režim prezentujícího",
      minuty: 2.5,
      body: [
        "Základní klávesové zkratky při projekci: promítání od 1. snímku spustí `F5`, od aktuálního snímku `Shift+F5`, ukončí `Esc`; během řeči zčerná obrazovku klávesa `B` (nebo tečka) a zbělí klávesa `W` (nebo čárka), aby se pozornost vrátila k mluvčímu.",
        "Skoky a kreslení za běhu projekce: zadáním čísla snímku a stiskem `Enter` (`12 + Enter`) skočíte přímo na konkrétní snímek; `Ctrl+P` zapne kreslicí pero (`E` tahy smaže), `Ctrl+L` laserové ukazovátko a `Ctrl+H` skryje kurzor myši.",
        "Parametry v Nastavit prezentaci: dialog `Prezentace → Nastavit prezentaci` přepíná režimy – `Prohlíží lektor (celá obrazovka)` je standard pro živý přednes a `Prohlíží uživatel (okno)` spustí projekci v okně se posuvníky.",
        "Bezobslužný režim Kiosku: volba `Prohlíženo v kiosku (celá obrazovka)` je určena pro výlohy, veletrhy a školní informační displeje; zapne nekonečnou smyčku (`Opakovat až do stisku klávesy Esc`) a zablokuje posun snímků kliknutím mimo akční tlačítka.",
        "Režim prezentujícího (`Presenter View`): při připojení projektoru v režimu `Rozšířit` (nebo na jednom monitoru zkratkou `Alt+F5`) vidí publikum jen čistý snímek, kdežto lektor sleduje aktuální i následující snímek, poznámky řečníka, časomíru a laserové ukazovátko.",
        "Nácvik času a Trenér řečníka: nástroj `Vyzkoušet časování` (`Rehearse Timings`) měří dobu na každém snímku a umí ji uložit pro automatické přehrávání; moderní `Trenér řečníka` (`Speaker Coach`) navíc vyhodnocuje tempo mluvy a nadužívaná výplňková slova."
      ],
      priklady: [
        "Zapojení dvou monitorů u maturity: přepnete projektor pomocí `Win+P → Rozšířit`, zkontrolujete zaškrtnuté `Použít zobrazení prezentujícího` na kartě `Prezentace` a stisknete `F5` – komise vidí čisté snímky a vy máte pod kontrolou čas z `15` minut i poznámky.",
        "Školní informační obrazovka: nastavíte u snímků automatický přechod `Po: 00:08` sekund a v `Nastavit prezentaci` zvolíte `Prohlíženo v kiosku (celá obrazovka)`, takže se prezentace celý den sama opakuje."
      ]
    },
    {
      nadpis: "Export prezentace, kontrola a archivace",
      minuty: 2,
      body: [
        "Přímé promítání a otevřené formáty: kromě upravitelného `.pptx` lze soubor uložit jako `Prezentace aplikace PowerPoint (*.ppsx)`, jež se po spuštění otevře rovnou do projekce na celou obrazovku, případně v otevřeném formátu `OpenDocument (*.odp)` pro `LibreOffice Impress`.",
        "Export do PDF a XPS: přes `Soubor → Exportovat → Vytvořit PDF/XPS` vytvoříte neměnný dokument se zachovanými písmy a rozložením pro odevzdání či tisk; v `Možnostech` lze zvolit i tisk `Podkladů` (`2`, `3` s linkami na poznámky, `4`, `6` snímků na list).",
        "Export snímků jako obrázků: přes `Soubor → Uložit jako` lze zvolit formát `.png` (ostrý text a grafika) nebo `.jpg` a vyexportovat jeden snímek nebo všechny snímky najednou do samostatné složky.",
        "Export do videa a GIF: funkce `Soubor → Exportovat → Vytvořit video` vyrenderuje prezentaci včetně přechodů, animací, hudby i namluveného komentáře (`Nahrávání`) do souboru `.mp4` (nebo `.wmv`) až do rozlišení `Ultra HD 4K`; krátké smyčky lze uložit také jako `Animovaný GIF`.",
        "Balíček pro spolehlivý přenos: nástroj `Soubor → Exportovat → Zabalit prezentaci na disk CD → Kopírovat do složky` shromáždí do jedné složky samotné `.pptx`, všechny externě odkazované soubory a vložená písma, aby prezentace spolehlivě běžela na cizím PC.",
        "Předexportní kontrola dokumentu: v `Soubor → Informace → Zkontrolovat prezentaci` spustíte `Kontrolu dokumentu` (smaže skryté poznámky lektora, jméno autora a skryté snímky před odesláním mimo firmu), `Kontrolu přístupnosti` i `Kontrolu kompatibility`."
      ],
      priklady: [
        "Výukové video pro studenty: na kartě `Nahrávání` namluvíte výklad ke snímkům s použitím laserového ukazovátka a přes `Exportovat → Vytvořit video` vygenerujete `Full HD 1080p .mp4` nahrávku.",
        "Odstranění interních poznámek před předáním: před odesláním prezentace klientovi spusťte `Kontrolu dokumentu`, aby v souboru nezůstaly soukromé poznámky řečníka ani skryté záložní snímky s kalkulací."
      ]
    },
    {
      nadpis: "Závěr a technické zajištění vystoupení",
      minuty: 1,
      body: [
        "Spojení obsahu a efektů: pokročilé funkce jako `Morfování`, vrstvené animace, `SmartArt`, `Lupa` a `Režim prezentujícího` zvyšují přesvědčivost výkladu jen tehdy, slouží-li srozumitelnosti tématu.",
        "Disciplína při práci s multimédii: komprimujte fotografie (`150 ppi`), vkládejte videa v `.mp4` (`H.264`), využívejte přehledné spouštěče a sjednoťte přechody na jediný jemný efekt.",
        "Suverénní ovládání projekce: jisté používání kláves `F5`, `Alt+F5`, `B`, `W`, číselného skoku + `Enter` a poznámek přednášejícího eliminuje technické záseky před publikem.",
        "Cílená volba exportu: upravitelné předání jako `.pptx`, okamžité promítání v `.ppsx`, tisk a odevzdání v `.pdf`, samostudium ve videu `.mp4` a úplná archivace balíčkem `Zabalit prezentaci`.",
        "Zlaté pravidlo zálohy: finální soubor vždy předem vyzkoušejte na cílovém počítači včetně zvuku a webových odkazů a noste s sebou záložní kopii na USB i v cloudu."
      ],
      priklady: [
        "Rychlá zkouška v učebně před obhajobou: otevřete prezentaci z flash disku, spusťte `F5`, otestujte vložené video i kliknutí na hypertextový odkaz a mějte po ruce záložní `.pdf`.",
        "Trojí export jednoho projektu: komisi do archivu odevzdáte `.pdf`, spolužákům ke studiu `Full HD .mp4` s mluveným komentářem a na informační obrazovku školy nasadíte režim kiosku s `.ppsx`."
      ]
    }
  ],
  doplnujici: [
    "Jaký je rozdíl mezi přechodem snímku (`Transition`) a animací objektu (`Animation`) a jak funguje speciální přechod `Morfování` (`Morph`) včetně triku `!!nazev`?",
    "Vyjmenujte čtyři hlavní kategorie animací v PowerPointu a vysvětlete, proč při přidání druhé animace na stejný objekt musíte použít `Přidat animaci`.",
    "K čemu slouží `Akční tlačítka`, funkce `Lupa` (`Zoom`) a `Vlastní prezentace` (`Custom Slide Show`) a na co musíte dát pozor při odkazování na externí soubory?",
    "Jak se liší režim `Prohlíží lektor (celá obrazovka)` od režimu `Prohlíženo v kiosku` a co vše zobrazuje řečníkovi `Režim prezentujícího` (`Presenter View`)?",
    "Jaké klávesové zkratky použijete během promítání pro spuštění od aktuálního snímku, dočasné zčernání plátna, přímý skok na snímek č. 8 a aktivaci kreslicího pera?",
    "Porovnejte exportní formáty `.pptx`, `.ppsx`, `.pdf` a `.mp4` a popište postup zabalení prezentace včetně propojených médií pro bezproblémový přenos na jiný počítač."
  ]
});
