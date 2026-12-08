window.QUESTIONS = window.QUESTIONS || [];

/* ===================== 16. Windows 11 ===================== */
window.QUESTIONS.push({
  id: 16,
  skupina: "Windows",
  nazev: "Windows 11. Nástroje OS, místní zásady zabezpečení, optimalizace jednotek a další.",
  bloky: [
    {
      nadpis: "Úvod – charakteristika a edice Windows 11",
      minuty: 1,
      body: [
        "Charakteristika a jádro systému: Windows 11 je proprietární desktopový operační systém společnosti Microsoft vydaný 5. října 2021, postavený na hybridním jádře Windows NT (`ntoskrnl.exe`), vrstvě `HAL` a souborovém systému `NTFS` s tabulkou oddílů `GPT`.",
        "Uživatelské rozhraní a novinky: přináší design Fluent se zaoblenými rohy, centrovanou nabídku Start i hlavní panel, rozložení oken `Snap Layouts`, virtuální plochy, přepracované `Nastavení` (`Win + I`), moderní `Windows Terminal` a asistenta `Copilot` integrovaného přímo v hlavním panelu.",
        "Životní cyklus a verze v roce 2026: po ukončení podpory Windows 10 dne 14. října 2025 (a spotřebitelského programu ESU v říjnu 2026) je Windows 11 hlavní platformou s ročními aktualizacemi funkcí (`24H2`, `25H2` a nejnovější `26H2` ze září 2026, build `26300`; samostatná větev `26H1` vyšla pro nové čipy ARM64) a měsíčními kumulativními záplatami každé druhé úterý.",
        "Edice operačního systému: `Home` pro domácnosti, `Pro` pro firmy a pokročilé uživatele (přidává `BitLocker`, `Hyper-V`, hostování vzdálené plochy `RDP`, připojení do domény Active Directory a editory `secpol.msc` / `gpedit.msc`), dále `Enterprise`, `Education` a `Pro for Workstations` s podporou `ReFS`.",
        "Minimální hardwarové požadavky: vyžaduje 64bitový procesor (`x64` nebo `ARM64`, 32bitová verze neexistuje) s taktem od 1 GHz a alespoň 2 jádry z podporovaného seznamu, 4 GB RAM, 64 GB úložiště, firmware `UEFI` se zapnutým `Secure Boot`, kryptografický čip `TPM 2.0`, grafiku s `DirectX 12` / `WDDM 2.x` a displej nad 9 palců (pro funkce `Copilot+ PC` navíc neurální jednotku `NPU` nad 40 TOPS)."
      ],
      priklady: [
        "Kontrola verze a sestavení OS: stiskněte `Win + R` a spusťte `winver` (zobrazí edici, např. Windows 11 Pro, verzi `26H2` a sestavení `26300`), případně v terminálu zadejte `systeminfo | findstr /B /C:\"OS\"`.",
        "Ověření podpory hardwaru a TPM: spusťte `tpm.msc` pro zjištění specifikace čipu `TPM 2.0` a `msinfo32` pro ověření položek „Režim BIOSu“ (`UEFI`) a „Stav zabezpečeného spuštění“ (`Zapnuto`)."
      ]
    },
    {
      nadpis: "Složka Nástroje systému Windows a GUI správa",
      minuty: 2,
      body: [
        "Složka Nástroje systému Windows: nahrazuje starší složku `Nástroje pro správu` z Windows 10 a sjednocuje přes dvacet administrátorských utilit; otevřete ji přes Start → Všechny aplikace → `Nástroje systému Windows`, v Ovládacích panelech nebo příkazem `shell:Administrative Tools`.",
        "Nastavení vs. Ovládací panely: moderní aplikace `Nastavení` (`Win + I`) přebírá správu displeje, aktualizací, aplikací, účtů i úložiště, zatímco klasické `Ovládací panely` (`control`) stále zůstávají pro pokročilé vlastnosti síťových adaptérů, napájení a systémové aplety; rychlý přístup k nástrojům poskytuje nabídka `Win + X`.",
        "Správce úloh (`Task Manager`): spouští se zkratkou `Ctrl + Shift + Esc` a na kartách Procesy, Výkon, Historie aplikací, Spouštěné aplikace, Uživatelé, Podrobnosti a Služby zobrazuje reálné vytížení CPU, RAM, disku, sítě, GPU i `NPU`, umožňuje nastavit režim efektivity a ukončit zamrzlé procesy.",
        "Správa počítače (`compmgmt.msc`): sdružená konzola `MMC` (*Microsoft Management Console*), která pod jedním rozhraním nabízí `Plánovač úloh` (`taskschd.msc` pro automatické spouštění skriptů podle času či události), `Prohlížeč událostí`, `Sdílené složky` (`fsmgmt.msc`), `Místní uživatele a skupiny` (`lusrmgr.msc`, jen Pro+), `Správce zařízení` (`devmgmt.msc`) a `Správu disků` (`diskmgmt.msc`).",
        "Správa služeb (`services.msc`): řídí procesy běžící na pozadí bez přihlášení uživatele; u každé služby lze měnit stav, typ spouštění (`Automaticky`, `Automaticky (zpožděné spuštění)`, `Ručně`, `Zakázáno`), účet (`LocalSystem`, `NetworkService`), závislosti a akci automatického restartu po selhání.",
        "Prohlížeč událostí (`eventvwr.msc`): shromažďuje záznamy v protokolech `Aplikace`, `Zabezpečení`, `Systém` a `Instalace` s úrovněmi Informace, Upozornění, Chyba a Kritická; podle čísla události správce rychle odhalí příčinu pádu (např. ID `41` Kernel-Power při ztrátě napájení nebo ID `4625` při chybném přihlášení).",
        "Registr a diagnostické nástroje: `regedit.exe` upravuje hierarchickou databázi konfigurace (`HKLM`, `HKCU`, `HKCR`, `HKU`, `HKCC`), `resmon.exe` detailně sleduje I/O operace a otevřené porty, `perfmon.msc` měří čítače výkonu v čase, `msconfig` řídí diagnostický start, `mdsched.exe` otestuje RAM po restartu a zastaralý `psr.exe` nahrazuje nahrávání v aplikaci `Výstřižky`."
      ],
      priklady: [
        "Rychlé otevření složky nástrojů správce: stiskněte `Win + X` pro kontextovou nabídku správce nebo do `Win + R` napište `shell:Administrative Tools` pro otevření celé složky `Nástroje systému Windows`.",
        "Filtrování kritických chyb v Prohlížeči událostí: otevřete `eventvwr.msc` → Protokoly systému Windows → Systém → vpravo zvolte Filtrovat aktuální protokol a zaškrtněte `Kritická` a `Chyba`.",
        "Nastavení zotavení služby po pádu: v `services.msc` vyberte službu `Windows Update` (`wuauserv`), na kartě `Zotavení` nastavte při prvním selhání akci `Restartovat službu`."
      ]
    },
    {
      nadpis: "Příkazové a diagnostické nástroje OS",
      minuty: 3,
      body: [
        "Windows Terminal a PowerShell: výchozí `Windows Terminal` (`wt.exe`) spojuje do záložek klasický `cmd.exe`, moderní `PowerShell` (pracuje s objekty přes rutiny jako `Get-Service`, `Get-Process` a `Get-WinEvent`) i shell `WSL`; pro servisní zásahy se spouští jako správce (`Ctrl + Shift + Enter` v nabídce Start).",
        "Kontrola systémových souborů (`sfc`): příkaz `sfc /scannow` (*System File Checker*) ověří digitální podpisy a integritu chráněných souborů OS a poškozené soubory automaticky nahradí neporušenou kopií z mezipaměti `%SystemRoot%\\WinSxS`.",
        "Nástroj `DISM` pro opravu obrazu OS: pokud je poškozené samotné úložiště komponent `WinSxS`, nástroj `sfc` nepomůže; tehdy správce použije `DISM /Online /Cleanup-Image /CheckHealth` nebo `/ScanHealth` ke kontrole a `/RestoreHealth` ke stažení zdravých souborů z Windows Update (nebo z lokálního zdroje `install.wim`).",
        "Kontrola souborového systému (`chkdsk`): příkaz `chkdsk C: /f /r /x` kontroluje integritu metadat `NTFS` (hlavní tabulku souborů `MFT`), opravuje logické chyby a ztracené clustery (`/f`), s parametrem `/r` testuje povrch na vadné sektory a u uzamčeného systémového oddílu naplánuje kontrolu před startem OS.",
        "Robustní kopírování a zálohování (`robocopy`): nahrazuje zastaralé `copy` a `xcopy`; zvládá zrcadlení adresářů (`/MIR`), vícevláknové přenosy (`/MT:16`), přerušitelné kopírování po síti (`/Z`), opakování při výpadku (`/R:3 /W:5`), zachování časových značek i NTFS oprávnění (`/COPYALL`) a podrobné logování (`/LOG:cesta`).",
        "Síťová a procesní diagnostika v CLI: příkazy `ipconfig /all` (IP adresy, brána, DNS, MAC), `ping` a `tracert` (dosažitelnost a trasa), `nslookup` (DNS dotazy), `netstat -ano` (otevřené porty a PID procesů), `netsh wlan show profiles` (Wi-Fi profily), `tasklist` a `taskkill /PID ... /F`.",
        "Správa balíčků, zavaděče a ovladačů: vestavěný správce balíčků `winget` instaluje a hromadně aktualizuje programy (`winget upgrade --all`), `bcdedit /enum` zobrazuje záznamy zavaděče `BCD`, `pnputil /enum-drivers` vypisuje nainstalované ovladače a `powercfg /batteryreport` generuje HTML zprávu o opotřebení baterie."
      ],
      priklady: [
        "Dvoukroková oprava poškozeného systému: v terminálu správce spusťte `DISM /Online /Cleanup-Image /RestoreHealth` a po dokončení ihned `sfc /scannow`; detailní log se ukládá do `%WinDir%\\Logs\\CBS\\CBS.log`.",
        "Kontrola datového a systémového disku: `chkdsk D: /f /r` okamžitě opraví připojený datový oddíl, kdežto `chkdsk C: /f` naplánuje opravu systémového disku před dalším startem Windows.",
        "Zrcadlová záloha složky pomocí `robocopy`: `robocopy \"C:\\Users\\Student\\Dokumenty\" \"E:\\Zaloha\\Dokumenty\" /MIR /MT:8 /R:2 /W:5 /LOG:C:\\zaloha.log` zrcadlí data 8 vlákny a vytváří přehledný protokol.",
        "Diagnostika procesů a přímý restart do UEFI: zjistěte PID příkazem `tasklist | findstr chrome`, ukončete zatuhlý proces přes `taskkill /IM chrome.exe /F` a do nastavení firmware přejděte příkazem `shutdown /r /fw /t 0`."
      ]
    },
    {
      nadpis: "Místní zásady zabezpečení (secpol.msc)",
      minuty: 3,
      body: [
        "Účel a dostupnost konzoly `secpol.msc`: Místní zásady zabezpečení jsou specializovaný modul `MMC` zaměřený na bezpečnostní větev `Editoru místních zásad skupiny` (`gpedit.msc`); v edicích `Pro`, `Enterprise` a `Education` řídí bezpečnost jednoho počítače, v edici `Home` obě konzoly chybí.",
        "Priorita zásad v doméně (model LSDOU): na samostatném PC platí místní zásady z `secpol.msc`, ale v doméně Active Directory se uplatňuje pořadí Local → Site → Domain → Organizational Unit, takže doménové objekty `GPO` přepisují místní nastavení; změny ihned vynutí `gpupdate /force` a výsledek ověří `gpresult /r`.",
        "Zásady účtů – Zásady hesel: řídí povinné parametry hesel lokálních účtů, konkrétně `Vynutit historii hesel` (brání opakování posledních 5–24 hesel), `Maximální a minimální stáří hesla`, `Minimální délku hesla` (doporučeno alespoň 12 znaků), `Požadavek složitosti hesla` (kombinace znakových sad) a zákaz reverzibilního šifrování.",
        "Zásady účtů – Zásady uzamčení účtu: chrání proti hádání hesel (`brute force`) třemi provázanými hodnotami: `Prahová hodnota uzamčení účtu` (např. 5 chybných pokusů), `Doba uzamčení účtu` (např. 15 minut nebo do odemčení správcem) a `Vynulovat čítač uzamčení účtu po` (časové okno počítadla chyb).",
        "Místní zásady – Zásady auditu: zapínají protokolování úspěšných i neúspěšných bezpečnostních akcí (přihlašování, správa účtů, změny zásad, přístup k objektům) do protokolu `Zabezpečení` v `eventvwr.msc`; pro jemnější řízení slouží podvětev `Konfigurace rozšířených zásad auditu`.",
        "Místní zásady – Přiřazení uživatelských práv: přesně vymezuje systémová privilegia jednotlivým účtům a skupinám, například kdo smí provést místní přihlášení, přihlášení přes Vzdálenou plochu (`RDP`), vypnout systém, změnit systémový čas nebo zálohovat soubory mimo standardní NTFS práva.",
        "Místní zásady – Možnosti zabezpečení: sdružují desítky kritických přepínačů v registru, například přejmenování či zákaz vestavěného účtu `Administrator` a `Guest`, skrytí jména posledního přihlášeného uživatele, chování výzev `UAC` pro správce či zákaz ukládání slabého `LM` hashe hesel.",
        "Pokročilé bezpečnostní větve v `secpol.msc`: obsahují dále `Bránu Windows Defender Firewall s pokročilým zabezpečením` (`wf.msc`), `Zásady správce seznamu sítí`, `Zásady veřejných klíčů` (šifrování `EFS` a certifikáty), `Zásady omezení softwaru` a `AppLocker` (`Zásady řízení aplikací` pro povolení jen podepsaných aplikací) a `Zásady zabezpečení IP` (`IPsec`); šablony lze exportovat nástrojem `secedit`."
      ],
      priklady: [
        "Nastavení politiky hesel a uzamčení účtu: v `secpol.msc` → `Zásady účtů` → `Zásady hesel` nastavte `Minimální délka hesla` na `12` znaků a složitost na `Povoleno`; v `Zásady uzamčení účtu` nastavte práh `5` neúspěšných pokusů a dobu uzamčení `15` minut.",
        "Vynucení zásad a audit z příkazové řádky: příkaz `gpupdate /force` okamžitě aplikuje změněné zásady a `gpresult /h C:\\report.html` vygeneruje kompletní HTML přehled výsledných zásad počítače i uživatele.",
        "Export a záloha lokální politiky přes `secedit`: příkaz `secedit /export /cfg C:\\zaloha_secpol.inf` uloží aktuální místní zásady zabezpečení do textového souboru pro rychlé nasazení na další stanici."
      ]
    },
    {
      nadpis: "Optimalizace jednotek a správa úložiště",
      minuty: 2.5,
      body: [
        "Nástroj Optimalizovat jednotky (`dfrgui.exe`): ve Windows 11 nahradil dřívější pojem Defragmentace disku; automaticky běží na pozadí podle týdenního plánu v době nečinnosti a podle rozpoznaného typu média volí rozdílnou strategii údržby.",
        "Defragmentace pevných disků (`HDD`): plotnový disk ukládá data na magnetické stopy a čtecí hlava se k nim mechanicky přesouvá; pokud je soubor rozdělen do mnoha nesouvislých fragmentů, roste doba vystavení (`seek time`) a klesá rychlost, proto `defrag` soubory sloučí do souvislých bloků (vyžaduje min. 15 % volného místa).",
        "Příkaz `TRIM` (`Retrim`) na jednotkách `SSD` a `NVMe`: SSD má elektronický přímý přístup bez mechanických hlav a fragmentace mu při čtení nevadí, zatímco zbytečné přepisování buněk by snižovalo životnost pamětí NAND; systém proto SSD nedefragmentuje, ale příkazem `TRIM` oznamuje řadiči neplatné stránky po smazání dat, aby je interní `Garbage Collection` předem vymazal a udržel rychlý zápis.",
        "Uvolnění místa a údržba kapacity: klasické `Vyčištění disku` (`cleanmgr.exe` včetně odstranění starých aktualizací Windows Update) doplňuje v `Nastavení → Systém → Úložiště` automatické `Inteligentní úložiště` (`Storage Sense`), které pravidelně maže dočasné soubory a staré položky Koše.",
        "Rozdělení disku a souborové systémy: moderní `UEFI` počítače využívají tabulku `GPT` (překonává limit 2 TB u staršího `MBR` a dovoluje až 128 primárních oddílů) a svazky `NTFS` (oprávnění `ACL`, žurnálování, stínové kopie `VSS`, kvóty a šifrování `EFS`), pro flash disky `exFAT` či `FAT32` (limit 4 GB na soubor, nutný pro oddíl EFI) a v Pro for Workstations odolný `ReFS`.",
        "Kondice disku a správa úložiště: pro spolehlivost a dlouhou životnost SSD je vhodné ponechat alespoň 10–15 % volné kapacity pro vyrovnávání opotřebení (`wear leveling` a *over-provisioning*), sledovat atributy `S.M.A.R.T.` (teplota, zbývající životnost TBW) a u vícero disků lze využít softwarové pole v `Prostorech úložiště` (*Storage Spaces*).",
        "Stínové kopie a správa oddílů (`VSS`, `diskmgmt.msc`): služba stínových kopií svazku (`VSS`) vytváří snímky předchozích verzí souborů pro obnovu při nechtěném přepsání a zálohování běžících dat; `Správa disků` (`diskmgmt.msc`) nebo konzolový `diskpart` slouží ke zmenšování, rozšiřování, formátování a změně písmen jednotek."
      ],
      priklady: [
        "Příkazy `defrag` v terminálu správce: `defrag C: /A /U` pouze analyzuje stav jednotky, `defrag C: /O /V` provede optimální akci podle typu média (defragmentaci na HDD, retrim na SSD) a `defrag C: /L` vynutí přímo příkaz `TRIM`.",
        "Kontrola plánu optimalizace v GUI: otevřete `Win + R` → `dfrgui`, zkontrolujte sloupec `Typ média` (`Jednotka SSD` nebo `Jednotka pevného disku`) a tlačítkem `Změnit nastavení` nastavte pravidelný týdenní plán.",
        "Kontrola zdraví disků v PowerShellu: příkaz `Get-PhysicalDisk | Select FriendlyName, MediaType, HealthStatus, OperationalStatus` ověří, zda systém správně rozpoznal `SSD`/`HDD` a zda hlásí stav `Healthy`.",
        "Správa oddílů pomocí `diskpart`: po zadání `diskpart` → `list disk` → `select disk 1` → `list partition` zobrazí správce přesné rozložení svazků včetně skrytého oddílu `EFI` a oddílu pro obnovení `WinRE`."
      ]
    },
    {
      nadpis: "Další funkce – zabezpečení, zálohování a virtualizace",
      minuty: 2.5,
      body: [
        "Zabezpečení Windows (`Windows Security`): integrovaný `Microsoft Defender Antivirus` chrání v reálném čase, `SmartScreen` filtruje škodlivé weby a aplikace, `Řízený přístup ke složkám` brání ransomwaru v zašifrování dokumentů, `UAC` odděluje běžnou práci od práv správce a `VBS` / `Integrita paměti` (`HVCI`) izoluje citlivé procesy jádra v hypervizoru.",
        "Šifrování disku a Windows Hello: `BitLocker` (od edice Pro výše) šifruje celý svazek algoritmem AES-128/256 s uložením klíče v `TPM 2.0` a zálohou obnovovacího hesla do účtu Microsoft či AD (edice Home nabízí automatické `Šifrování zařízení`); `Windows Hello` nahrazuje hesla lokálním PINem vázaným na TPM, otiskem prstu, rozpoznáním obličeje nebo přístupovými klíči `Passkeys`.",
        "Aktualizace, obnova a prostředí `WinRE`: `Windows Update` dodává měsíční záplaty i roční aktualizace, `Body obnovení systému` (`rstrui.exe`) vracejí ovladače a registr před problémovou změnu, `Obnovit tento počítač` přeinstaluje Windows se zachováním či smazáním souborů a prostředí `WinRE` (*Windows Recovery Environment*) nabízí `Spouštěcí opravu`, `Nouzový režim` (`F4`/`F5`), odinstalaci poslední aktualizace i terminál.",
        "Zálohování a pravidlo 3-2-1: pro uživatelská data slouží `Historie souborů` na externí disk a `Zálohování Windows` do OneDrive; spolehlivá ochrana dodržuje pravidlo `3-2-1` (3 kopie dat, na 2 různých typech médií, z toho 1 mimo budovu nebo v offline úložišti chráněném před zašifrováním ransomwarem).",
        "Vestavěná virtualizace (`Hyper-V`, `Sandbox`, `WSL2`): v edici Pro a vyšší lze zapnout hypervizor typu 1 `Hyper-V` pro běh virtuálních strojů, jednorázový `Windows Sandbox` pro bezpečné testování neznámých souborů v čisté izolované relaci a `WSL2` (*Subsystém Windows pro Linux*) provozující plnohodnotné linuxové jádro přímo pod Windows.",
        "Správa účtů a vzdálený přístup: podpora místních účtů, účtu Microsoft i firemního `Microsoft Entra ID` (dříve Azure AD), standardní uživatel vs. správce, `Rodinná bezpečnost` (časové limity a filtry obsahu), síťové sdílení přes `SMB`, `Vzdálená plocha` (`RDP`, TCP port `3389` v Pro+) a `Rychlý pomocník` (`Quick Assist`) pro vzdálenou pomoc.",
        "Soukromí, napájení a řešení potíží: `Nastavení → Soukromí a zabezpečení` řídí přístup aplikací ke kameře, mikrofonu, poloze a telemetrii; aplikace `Získat pomoc` (*Get Help*) spouští automatické poradce při potížích se sítí či zvukem a režimy napájení (`Nejlepší úspora energie`, `Vyvážený`, `Nejlepší výkon`) vyvažují výdrž baterie a takt procesoru."
      ],
      priklady: [
        "Správa a záloha klíče BitLockeru: příkaz `manage-bde -status` zobrazí stav šifrování svazků a `manage-bde -protectors -get C:` vypíše ID i 48místný obnovovací klíč pro případ zásahu do hardwaru.",
        "Vstup do záchranného prostředí `WinRE`: podržte klávesu `Shift` při kliknutí na Start → Napájení → Restartovat (nebo příkazem `shutdown /r /o /t 0`) a zvolte `Odstranit potíže → Upřesnit možnosti`.",
        "Instalace `WSL2` a testovacího prostředí: v terminálu správce zadejte `wsl --install` pro spuštění Ubuntu pod Windows a v `Zapnout nebo vypnout funkce systému Windows` můžete aktivovat `Windows Sandbox` a `Hyper-V`."
      ]
    },
    {
      nadpis: "Závěr",
      minuty: 1,
      body: [
        "Shrnutí architektury a bezpečnosti: Windows 11 je současný hlavní desktopový systém Microsoftu (s verzí `26H2` z roku 2026), který oproti Windows 10 staví na povinné hardwarové ochraně pomocí `TPM 2.0`, `Secure Boot` a virtualizačního zabezpečení `VBS`.",
        "Přehled systémových nástrojů: správce má ve složce `Nástroje systému Windows` i přes `Win + R` k dispozici kompletní sadu konzolí (`compmgmt.msc`, `eventvwr.msc`, `services.msc`, `diskmgmt.msc`, `regedit`), které se v praxi efektivně doplňují s `Windows Terminal` a PowerShellem.",
        "Diagnostika a oprava z příkazové řádky: kombinace příkazů `DISM /Online /Cleanup-Image /RestoreHealth`, `sfc /scannow`, `chkdsk` a `robocopy` spolu s analýzou protokolů v `Prohlížeči událostí` řeší většinu systémových poruch bez nutnosti přeinstalace.",
        "Vynucení zásad zabezpečení: v edicích Pro a vyšších dovoluje `secpol.msc` (a v doméně centrální `GPO`) detailně nastavit politiku hesel, uzamčení účtu proti útokům, audit přihlášení, uživatelská práva i omezení aplikací přes `AppLocker`.",
        "Preventivní údržba a zálohování: správná optimalizace úložišť podle typu disku (defragmentace u `HDD`, `TRIM` u `SSD`), dostatek volného místa, šifrování `BitLocker` a dodržování pravidla `3-2-1` jsou základem bezpečného a rychlého počítače."
      ],
      priklady: []
    }
  ],
  doplnujici: [
    "Jaký je technický rozdíl mezi defragmentací HDD a příkazem TRIM u SSD a proč by klasická defragmentace disku SSD škodila?",
    "V jakém pořadí a proč použijete příkazy `DISM /Online /Cleanup-Image /RestoreHealth`, `sfc /scannow` a `chkdsk C: /f /r` při opravě poškozených Windows 11?",
    "Které hlavní větve najdete v konzoli `secpol.msc`, proč v edici Home chybí a jak se místní zásady chovají po připojení počítače do domény Active Directory?",
    "Jak přesně nastavíte obranu proti hádání hesel (`brute force`) a jak následně v `eventvwr.msc` dohledáte neúspěšné pokusy o přihlášení?",
    "Čím se liší standardní `BitLocker` od `Šifrování zařízení`, jakou roli v něm hraje čip `TPM 2.0` a co se stane při výměně základní desky bez obnovovacího klíče?",
    "Jaké klíčové nástroje obsahuje složka `Nástroje systému Windows` a k čemu v praxi využijete `robocopy`, `services.msc` a prostředí `WinRE`?"
  ]
});

/* ===================== 17. Linux – charakteristika, historie, distribuce, instalace ===================== */
window.QUESTIONS.push({
  id: 17,
  skupina: "Linux",
  nazev: "Linux. Charakteristika, historie, distribuce, instalace, uživatelské prostředí, režim příkazového řádku.",
  bloky: [
    {
      nadpis: "Úvod – co je Linux a kde všude běží",
      minuty: 1,
      body: [
        "Vymezení pojmu Linux: v úzkém slova smyslu je Linux pouze jádro operačního systému (`kernel`), kdežto kompletní použitelný systém tvoří až distribuce – tedy jádro Linux spojené s nástroji projektu GNU (`glibc`, `coreutils`, `Bash`), správcem balíčků, zavaděčem a případně grafickým prostředím.",
        "Svobodný a otevřený software: většina jádra i základních nástrojů je šířena pod licencí `GNU GPL v2`, což zaručuje svobodu software spouštět, studovat jeho zdrojový kód, upravovat ho a dále šířit včetně povinnosti zachovat otevřenost odvozených verzí (`copyleft`).",
        "Rozšíření v praxi a infrastruktuře: Linux naprosto dominuje na webových a cloudových serverech, běží na všech 500 nejvýkonnějších superpočítačích světa (`TOP500`), v síťových prvcích, chytrých televizích, automobilech, zařízeních IoT i na většině smartphonů prostřednictvím systému Android.",
        "Pozice na desktopu a u vývojářů: na osobních počítačích má menší podíl než Windows či macOS, ale u programátorů, správců sítí a v kyberbezpečnosti je klíčovým pracovním prostředím (nativně nebo přes `WSL2` a kontejnery).",
        "Osnova vystoupení: nejprve vysvětlím technickou charakteristiku, standard `POSIX` a historii vzniku, poté hlavní rodiny distribucí, postup instalace s rozdělením disku, moderní grafické prostředí (`Wayland` vs. `X11`) a práci v příkazovém řádku."
      ],
      priklady: [
        "Zjištění verze jádra a distribuce z terminálu: příkaz `uname -a` vypíše verzi linuxového jádra (např. `7.0` nebo `6.12`) i architekturu (`x86_64`/`aarch64`), zatímco `cat /etc/os-release` zobrazí přesný název a verzi distribuce.",
        "Ukázka skladby GNU/Linuxu: jádro `vmlinuz` řídí hardware, knihovna `glibc` a nástroje GNU (`ls`, `cp`, `gcc`) poskytují základní prostředí a nad nimi běží správce `systemd`, grafika nebo serverové služby."
      ]
    },
    {
      nadpis: "Charakteristika systému, POSIX a filozofie Unixu",
      minuty: 2,
      body: [
        "Monolitické modulární jádro: linuxové jádro je monolitické (správa procesů, paměti, VFS, sítě i ovladače běží v jednom privilegovaném prostoru jádra pro maximální rychlost), ale díky zaváděným jaderným modulům (`.ko`) jej lze za běhu rozšiřovat bez restartu.",
        "Víceúlohový a víceuživatelský provoz: jádro využívá preemptivní multitasking (plánovač přiděluje procesoru časová kvanta více úlohám současně) a striktní oddělení uživatelů pomocí `UID`/`GID` a izolovaných adresních prostorů paměti.",
        "Standard `POSIX` (`IEEE Std 1003`): rodina norem definující jednotné systémové rozhraní, chování shellu a základních nástrojů napříč unixovými systémy; díky shodě s POSIX a standardem `FHS` (*Filesystem Hierarchy Standard*) lze programy snadno přenášet mezi Linuxem, BSD a macOS.",
        "Filozofie Unixu v praxi: staví na třech principech – „všechno je soubor“ (i disky v `/dev`, stav procesů v `/proc` nebo síťové sokety), malé jednoúčelové nástroje propojitelné rourami (`|`) a veškerá konfigurace uložená v čitelných textových souborech v `/etc`.",
        "Podpora architektur a výkon: Linux běží od jednodeskových počítačů po mainframy na procesorech `x86-64`, `ARM64` (`AArch64`), `RISC-V` (`riscv64` nově plně podporovaná např. v Debianu 13), `POWER` i `IBM Z`; díky absenci zbytečného balastu má nízké paměťové nároky.",
        "Výhody a slabiny systému: silnými stránkami jsou vysoká stabilita, bezpečnost (rychlé záplaty, oprávnění, absence registrů, minimum desktopového malwaru), nulová licenční cena a možnost plné automatizace; slabinou bývá roztříštěnost distribucí, chybějící nativní verze některých proprietárních programů (Adobe, CAD) a vyšší počáteční náročnost učení."
      ],
      priklady: [
        "Princip „všechno je soubor“: aktuální údaje o procesoru a paměti si lze přečíst jako obyčejný text pomocí `cat /proc/cpuinfo` nebo `cat /proc/meminfo`, aniž by bylo nutné volat speciální binární API.",
        "Komerční model kolem svobodné licence: jádro i kód jsou pod `GPL v2` zdarma, přesto firmy jako Red Hat (IBM), Canonical nebo SUSE generují miliardové tržby prodejem garantované podnikové podpory, certifikací a cloudových služeb."
      ]
    },
    {
      nadpis: "Historie vzniku Unixu, GNU a jádra Linux",
      minuty: 2.5,
      body: [
        "Vznik Unixu (1969): Ken Thompson a Dennis Ritchie vytvořili v AT&T Bell Labs jednoduchý přenositelný operační systém `Unix`, brzy přepsaný do jazyka `C`; v 80. letech se však Unix rozštěpil na drahé proprietární varianty a otevřená akademická větev `BSD` čelila soudním sporům.",
        "Projekt `GNU` a licence `GPL` (1983–1985): Richard Stallman založil v roce 1983 projekt GNU (*GNU's Not Unix*) s cílem vytvořit plně svobodný systém kompatibilní s Unixem a v roce 1985 organizaci `Free Software Foundation` (`FSF`); vznikl překladač `GCC`, editor `Emacs`, `Bash` i základní utility, ale vlastní jádro `GNU Hurd` se zpožďovalo.",
        "Výukový `Minix` a Linus Torvalds (1987–1991): profesor Andrew Tanenbaum napsal v roce 1987 malý výukový systém `Minix`; finský student Helsinské univerzity Linus Torvalds byl omezený jeho licencí, a tak 25. srpna 1991 v diskusní skupině `comp.os.minix` oznámil vývoj vlastního svobodného jádra pro procesory `Intel 80386` („jen jako koníček“).",
        "První verze a licence GPL (1991–1994): v září 1991 vyšel Linux `0.01`, v roce 1992 přijal Torvalds licenci `GNU GPL v2`, čímž umožnil spojit jádro Linux s nástroji GNU do kompletního OS; stabilní verze `1.0` vyšla v březnu 1994 a maskotem projektu se stal tučňák `Tux`.",
        "Rozvoj distribucí a ekosystému (1993–2017): v roce 1993 vznikly `Slackware` a `Debian`, 1995 `Red Hat`, 1996 `KDE` a 1997 `GNOME`, 2002 `Arch Linux`, 2003 `Fedora`, 2004 `Ubuntu` (Mark Shuttleworth / Canonical), 2005 vytvořil Torvalds verzovací systém `Git`, 2007 vyšel `Android` s upraveným linuxovým jádrem a od roku 2017 používá Linux 100 % superpočítačů `TOP500`.",
        "Současný vývoj jádra (2025–2026): jádro spravují tisíce vývojářů z firem jako Intel, AMD, Red Hat, Google či Meta pod vedením Torvaldse; po řadě `6.x` (včetně dlouhodobě podporované `6.12 LTS` použité v Debianu 13 a Androidu 16) vyšla v dubnu 2026 zásadní verze `Linux 7.0` s podporou ovladačů v paměťově bezpečném jazyce `Rust`."
      ],
      priklady: [
        "Historické oznámení z 25. srpna 1991: „Hello everybody out there using minix – I'm doing a (free) operating system (just a hobby, won't be big and professional like gnu) for 386(486) AT clones…“ – z koníčku jednoho studenta vznikl páteřní systém internetu.",
        "Propojení Linuxu a Gitu: když se v roce 2005 zkomplikovala licence nástroje BitKeeper pro správu kódu jádra, napsal Linus Torvalds za pár týdnů distribuovaný systém `Git`, který dnes ovládá téměř celý softwarový vývoj."
      ]
    },
    {
      nadpis: "Linuxové distribuce a vydávací cykly",
      minuty: 2.5,
      body: [
        "Co tvoří distribuci: každá distribuce kombinuje vlastní kompilaci jádra Linux, systémové knihovny a `systemd`, správce balíčků s centrálními repozitáři, grafický či textový instalátor a přednastavené desktopové prostředí nebo serverový profil.",
        "Větev Debian (balíčky `.deb`, správce `apt`): komunitní `Debian` (založen 1993, aktuálně `Debian 13 Trixie` ze srpna 2025 s jádrem `6.12 LTS`) proslul extrémní stabilitou; z něj vychází `Ubuntu` (Canonical, pololetní vydání i `LTS` verze každé dva roky s 5letou podporou – např. `24.04 LTS` a `Ubuntu 26.04 LTS Resolute Raccoon` z dubna 2026 s jádrem `7.0`), přívětivý `Linux Mint` a `Raspberry Pi OS`.",
        "Větev Red Hat (balíčky `.rpm`, správce `dnf`/`dnf5`): komerční a certifikovaný `Red Hat Enterprise Linux` (`RHEL 10`), z nějž vychází bezplatné binárně kompatibilní klony `AlmaLinux` a `Rocky Linux` (náhrada po změně CentOS na CentOS Stream); předvojem inovací pro RHEL je komunitní `Fedora` (vydávána zhruba po 6 měsících, v roce 2026 verze `44` a `45` s `DNF5`).",
        "Větev Arch a openSUSE: `Arch Linux` (`pacman` + komunitní `AUR`) staví na minimalismu a principu „udělej si sám“ (odvozeniny `Manjaro` a `EndeavourOS` přidávají snadný instalátor); německý `openSUSE` (`zypper`, nástroj `YaST`, snímky Btrfs) existuje jak ve stabilní verzi `Leap`, tak v průběžné `Tumbleweed`.",
        "Specializované distribuce: `Alpine Linux` (velikost jen desítky MB, knihovna `musl` a `BusyBox`, správce `apk`) vládne Docker kontejnerům, `Kali Linux` slouží pro penetrační testování a etický hacking, `Tails` běží živě z USB přes síť Tor pro anonymitu a `Gentoo` (`emerge`) kompiluje balíčky přímo na míru ze zdrojových kódů.",
        "Vydávací cykly (`Release models`): rozlišujeme pevný cyklus s krátkou podporou (Fedora ~13 měsíců), dlouhodobou podporu `LTS` (Ubuntu LTS 5 let / s Ubuntu Pro 10+ let, Debian 5 let) pro servery a `rolling release` (Arch, openSUSE Tumbleweed), kde systém dostává nejnovější software průběžně bez skokových reinstalací.",
        "Jak vybrat vhodnou distribuci: začátečníkům na desktopu vyhovuje `Linux Mint` nebo `Ubuntu`, vývojářům toužícím po čerstvých balíčcích `Fedora`, pro produkční servery `Debian Stable`, `Ubuntu Server LTS` či `AlmaLinux`/`Rocky Linux` a na starý hardware lehké varianty `Xubuntu`, `Lubuntu` či `antiX`."
      ],
      priklady: [
        "Porovnání instalace napříč rodinami: `sudo apt install nginx` (Debian/Ubuntu), `sudo dnf install nginx` (Fedora/RHEL), `sudo pacman -S nginx` (Arch) a `sudo zypper install nginx` (openSUSE).",
        "Specifika moderního `Ubuntu 26.04 LTS` (2026): přináší jádro `7.0`, výchozí `GNOME 50` čistě na `Waylandu`, paměťově bezpečný `sudo-rs` v Rustu a volitelné plné šifrování disku vázané na `TPM`.",
        "Srovnání životního cyklu: zatímco `Debian 13` upřednostní odladěné verze balíčků na roky dopředu, na `Arch Linuxu` získáte nové jádro i prohlížeč krátce po vydání, ale musíte sledovat oznámení před `pacman -Syu`."
      ]
    },
    {
      nadpis: "Příprava a instalace systému, rozdělení disku a GRUB",
      minuty: 2.5,
      body: [
        "Stažení a ověření obrazu ISO: instalační obraz se stahuje z oficiálního webu distribuce a před použitím je nutné zkontrolovat integritu pomocí kontrolního součtu (`sha256sum`) a případně PGP podpisu, aby nedošlo k instalaci poškozeného či podvrženého souboru.",
        "Vytvoření zaváděcího Live USB: obraz se zapíše na USB flash disk pomocí nástrojů `Rufus`, `balenaEtcher`, `Ventoy` (umí více ISO na jednom disku) nebo příkazu `dd` v Linuxu; v nastavení `UEFI`/`BIOS` pak zapneme boot z USB (`Secure Boot` je u hlavních distribucí podporován díky podepsanému zavaděči `shim`).",
        "Režim Live a grafický instalátor: téměř všechny desktopové distribuce nejprve nastartují v režimu `Live` do operační paměti, kde si lze ověřit funkčnost Wi-Fi, grafiky i zvuku bez zásahu do disku, a poté spustí instalátor (`Ubuntu Desktop Installer`, `Anaconda` ve Fedoře, `Calamares` či textově-grafický `Debian Installer`) pro volbu jazyka, klávesnice, časového pásma a uživatelského účtu.",
        "Rozdělení disku a souborové systémy: lze zvolit automatické rozdělení nebo ruční schéma s oddílem `EFI System Partition` (`FAT32`, cca 512 MB–1 GB v `/boot/efi` pro UEFI), kořenovým oddílem `/` (výchozí žurnálovaný `ext4`, ve Fedoře `btrfs` se snímky, na serverech `xfs`), volitelným odděleným `/home` (snadná reinstalace bez ztráty dat) a odkládacím prostorem `swap` (oddíl, `swapfile` nebo komprimovaný `zram` v RAM).",
        "Pokročilé možnosti úložiště (`LUKS` a `LVM`): při instalaci na notebook se doporučuje zapnout celodiskové šifrování `LUKS` (`dm-crypt`) chránící data při krádeži a na serverech logické svazky `LVM` (*Logical Volume Manager*), které umožňují pružně zvětšovat a zmenšovat oddíly či vytvářet snapshoty.",
        "Dual boot a zavaděč `GRUB2`: instalace vedle Windows vyžaduje zmenšení NTFS oddílu ve Správě disků Windows a vypnutí Rychlého spuštění (jinak Windows oddíl uzamknou); linuxový zavaděč `GRUB2` (konfigurace v `/etc/default/grub`, moderně také `systemd-boot`) pak při každém startu zobrazí nabídku pro výběr OS či staršího jádra.",
        "Alternativy k instalaci a první kroky: pro bezpečné vyzkoušení či studium slouží virtuální stroje (`VirtualBox`, `VMware`, nativní `KVM`/`QEMU`) nebo `WSL2` pod Windows; po ostré instalaci se ihned provede aktualizace balíčků (`apt update && apt upgrade`), doinstalují se proprietární ovladače/kodeky a zapne firewall."
      ],
      priklady: [
        "Ověření staženého ISO a zápis přes `dd`: `sha256sum -c SHA256SUMS 2>&1 | grep OK` ověří pravost obrazu a `sudo dd if=ubuntu-26.04-desktop-amd64.iso of=/dev/sdX bs=4M status=progress oflag=sync` jej zapíše na USB klíčenku zjištěnou příkazem `lsblk`.",
        "Schéma oddílů pro 512GB NVMe SSD (`GPT` + `UEFI`): `/dev/nvme0n1p1` (512 MB `FAT32`, přípojný bod `/boot/efi`), `/dev/nvme0n1p2` (60 GB `ext4` pro `/`), `/dev/nvme0n1p3` (zbytek disku `ext4` pro `/home`) a 4–8 GB `swapfile` nebo `zram`.",
        "Úprava prodlevy v zavaděči `GRUB2`: v souboru `/etc/default/grub` nastavte `GRUB_TIMEOUT=5` a `GRUB_DEFAULT=saved`, následně změnu zapište do `/boot/grub/grub.cfg` příkazem `sudo update-grub` (ve Fedoře `sudo grub2-mkconfig -o /boot/grub2/grub.cfg`)."
      ]
    },
    {
      nadpis: "Grafické uživatelské prostředí – X11, Wayland a desktopy",
      minuty: 2,
      body: [
        "Architektura grafického zásobníku: na rozdíl od Windows není grafické rozhraní pevně svázáno s jádrem; skládá se ze zobrazovacího serveru/protokolu (`Wayland` nebo starší `X11`), správce oken / kompozitoru (`Mutter`, `KWin`), správce přihlášení (`Display Manager`) a samotného desktopového prostředí s aplikacemi.",
        "Přechod z `X11` na `Wayland`: zastaralý protokol `X11` (`X.Org`) z roku 1987 umožňoval každé aplikaci číst stisky kláves i obsah cizích oken, což představovalo bezpečnostní riziko a znesnadňovalo škálování více monitorů; moderní `Wayland` (s vrstvou `XWayland` pro zpětnou kompatibilitu starších aplikací) okna izoluje, odstraňuje trhání obrazu a v letech 2025–2026 se stal výhradní platformou v `GNOME 50`, Ubuntu 26.04 i Fedoře Workstation.",
        "Správce displeje (`Display Manager`): zajišťuje grafickou přihlašovací obrazovku a výběr sezení (např. volba mezi GNOME, Plasma či X11/Wayland); nejběžnější jsou `GDM` (pro GNOME), `SDDM` (pro KDE Plasma) a lehký `LightDM` (Xfce, Cinnamon).",
        "Hlavní desktopová prostředí (`DE`): `GNOME` (výchozí v Ubuntu, Fedoře a Debianu – čisté rozhraní s přehledem Činností a gesty touchpadu), `KDE Plasma 6` (velmi přizpůsobitelná, klasická lišta podobná Windows), `Cinnamon` (známý z Linux Mintu), `Xfce` a `MATE` (úsporné klasické desktopy) a ultra lehké `LXQt` pro starší stroje.",
        "Spiny, příchutě a přizpůsobitelnost: distribuce často nabízejí stejný systémový základ s různým prostředím (např. `Ubuntu`, `Kubuntu`, `Xubuntu` nebo `Fedora Workstation` vs. `Fedora KDE`); vzhled lze měnit pomocí GTK/Qt motivů, ikon a rozšíření (`GNOME Extensions`), nebo nahradit dlaždicovým správcem oken (`Sway`, `Hyprland`, `i3`).",
        "Aplikační výbava pro uživatele: moderní desktop nabízí kancelářský balík `LibreOffice`, prohlížeče `Firefox` a `Chromium`, grafiku `GIMP`, `Inkscape` a `Krita`, přehrávač `VLC`, videoeditor `Kdenlive`, vývojové `VS Code` a pro hraní her klienta `Steam` s vrstvou `Proton` (překlad DirectX na Vulkan)."
      ],
      priklady: [
        "Zjištění grafického sezení a přepnutí konzolí: příkaz `echo $XDG_SESSION_TYPE` vypíše `wayland` nebo `x11`; pokud zamrzne grafika, zkratka `Ctrl + Alt + F3` přepne do textové konzole `tty3` a `Ctrl + Alt + F1` nebo `F2` vrátí zpět do grafického rozhraní.",
        "Doplnění druhého desktopového prostředí: příkaz `sudo apt install kde-plasma-desktop` nebo `sudo apt install xfce4` doinstaluje další prostředí, které si pak zvolíte kliknutím na ikonu ozubeného kola na přihlašovací obrazovce.",
        "Seznam běžících XWayland oken pod Waylandem: příkaz `xlsclients` vypíše aplikace, které dosud neběží nativně na Waylandu a využívají kompatibilní server `XWayland`."
      ]
    },
    {
      nadpis: "Režim příkazového řádku (CLI), roury a filtry",
      minuty: 2,
      body: [
        "Terminál, textová konzole a shell: grafický emulátor terminálu (`Ctrl + Alt + T`) i textová konzole (`TTY`) předávají textové příkazy interpretu zvanému `shell` – výchozí bývá `Bash` (*Bourne Again SHell*), alternativou jsou `Zsh` nebo `Fish`; prompt `uzivatel@stroj:~$` končí znakem `$` pro běžného uživatele a `#` pro správce `root`.",
        "Skladba příkazu a citlivost na velikost: příkazy mají strukturu `příkaz [krátké/dlouhé volby] [argumenty]` (např. `ls -la /etc`), přičemž Linux striktně rozlišuje velká a malá písmena; k rychlé nápovědě slouží vestavěné manuály `man příkaz`, `příkaz --help` nebo databáze `tldr`.",
        "Základní navigační a informační příkazy: `pwd` (aktuální cesta), `cd` (změna adresáře), `ls` (výpis obsahu), `cat` a `less` (zobrazení souboru), `echo`, `date`, `whoami`, `history`, `clear` a `sudo` pro jednorázové povýšení práv správce.",
        "Produktivní prvky shellu: automatické doplňování cest a příkazů klávesou `Tab` (dvojité `Tab` vypíše možnosti), vyhledávání v historii příkazů šipkami či zkratkou `Ctrl + R`, přerušení běžícího příkazu `Ctrl + C`, zástupné znaky (`*`, `?`, `[a-z]`) a proměnné prostředí (`$PATH`, `$HOME`, `$USER`).",
        "Standardní proudy a přesměrování: každý proces má `stdin` (0 – vstup), `stdout` (1 – běžný výstup) a `stderr` (2 – chyby); operátor `>` výstup přesměruje a přepíše soubor, `>>` jej připojí na konec, `2>` zachytí chyby, `&>` spojí oba proudy a `<` načte vstup ze souboru.",
        "Roury (`|`) a řetězení příkazů: svislítko `|` propojí `stdout` jednoho příkazu přímo do `stdin` dalšího (např. přes `tee` pro současný zápis na obrazovku i do souboru); logické operátory `&&` (spustí další příkaz jen při úspěchu), `||` (jen při selhání) a `;` (bez ohledu na výsledek) řídí tok příkazů.",
        "Mocné textové filtry a automatizace: `grep` hledá regulární výrazy v řádcích, `sed` nahrazuje řetězce v proudu, `awk` zpracovává text po sloupcích, `sort` a `uniq -c` třídí a sčítají četnost, `wc -l` počítá řádky; spojení do skriptů `.sh` se záhlavím `#!/bin/bash` a plánování přes `cron` šetří správci hodiny ruční práce."
      ],
      priklady: [
        "Analýza logů pomocí rour a filtrů: `grep \"Failed password\" /var/log/auth.log | awk '{print $(NF-3)}' | sort | uniq -c | sort -nr | head -n 5` najde pět nejčastějších IP adres útočících na SSH.",
        "Přesměrování výstupu i chyb a příkaz `tee`: `find /etc -name \"*.conf\" 2>/dev/null | tee seznam_konfiguraci.txt | wc -l` potlačí chyby oprávnění do `/dev/null`, uloží seznam do souboru a rovnou vypíše počet nalezených položek.",
        "Nahrazení textu pomocí `sed` a uložení: `sed -i.bak 's/^#Port 22/Port 2222/' /etc/ssh/sshd_config` vytvoří zálohu `.bak` a upraví řádek s portem přímo v souboru.",
        "Minimální shellový skript (`zaloha.sh`): začíná řádkem `#!/bin/bash`, používá proměnné (`CIL=\"/mnt/zaloha\"`) a podmínku `if`, po nastavení `chmod +x zaloha.sh` se spouští jako `./zaloha.sh`."
      ]
    },
    {
      nadpis: "Závěr",
      minuty: 0.5,
      body: [
        "Shrnutí podstaty systému: Linux spojuje výkonné modulární jádro s otevřenou filozofií Unixu, normou `POSIX`, licencí `GNU GPL v2` a jednotným textovým rozhraním, což mu zajistilo klíčovou roli na serverech, v cloudu i superpočítačích.",
        "Historická kontinuita: od zrodu Unixu (1969) a projektu GNU (1983) přes prohlášení Linuse Torvaldse (1991) vyrostl v nejúspěšnější kolaborativní softwarový projekt světa směřující k řadě jader `7.0`.",
        "Rozmanitost distribucí: rodiny Debian/Ubuntu, Red Hat/Fedora, Arch a openSUSE nabízejí uživatelům volbu mezi maximální stabilitou (`LTS`) a neustálou aktuálností (`rolling release`).",
        "Instalace a moderní desktop: díky `Live USB`, instalátorům se šifrováním `LUKS` a přechodu hlavních prostředí `GNOME` a `KDE Plasma` na moderní `Wayland` je přechod na linuxový desktop snadný i pro začátečníky.",
        "Síla příkazového řádku: pro administraci a automatizaci zůstává nepostradatelný shell (`Bash`/`Zsh`) s rourami, přesměrováním proudů a nástroji `grep`, `awk` a `sed`."
      ],
      priklady: []
    }
  ],
  doplnujici: [
    "Jaký je přesný rozdíl mezi jádrem Linux, systémem GNU/Linux a linuxovou distribucí a co v praxi znamená licence `GNU GPL v2`?",
    "Porovnejte tři hlavní rodiny distribucí (`Debian`/`Ubuntu`, `Red Hat`/`Fedora`, `Arch Linux`) z hlediska formátu balíčků, správce a vydávacího cyklu (`LTS` vs. `rolling release`).",
    "Jaké oddíly vytvoříte při ruční instalaci na disk s tabulkou `GPT` a firmwarem `UEFI` a jakou funkci plní `ESP`, `swap` (případně `zram`) a `LUKS`?",
    "Vysvětlete hlavní rozdíly mezi protokoly `X11` a `Wayland` (bezpečnost, výkon, `XWayland`) a proč od roku 2026 distribuce s GNOME `X11` opouštějí.",
    "Popište funkci standardních proudů `stdin`, `stdout` a `stderr` a vysvětlete rozdíl mezi operátory `>`, `>>`, `2>`, `|` a `&&` v shellu Bash.",
    "Jak vytvoříte zaručeně nepoškozený instalační Live USB disk pod Linuxem a jak bezpečně vyřešíte `dual boot` vedle již nainstalovaných Windows 11?"
  ]
});

/* ===================== 18. Linux – správa souborů, software, nastavení ===================== */
window.QUESTIONS.push({
  id: 18,
  skupina: "Linux",
  nazev: "Linux. Správa souborů, instalace a odstranění softwaru, uživatelská a systémová nastavení.",
  bloky: [
    {
      nadpis: "Úvod – tři pilíře správy Linuxu",
      minuty: 1,
      body: [
        "Základní filozofie administrace: každodenní správa linuxové stanice i serveru stojí na třech pilířích – práci v jednotném stromu souborů s přesnými oprávněními, centrální správě balíčků z ověřených repozitářů a konfiguraci uživatelů i služeb prostřednictvím textových souborů a `systemd`.",
        "Grafické nástroje vs. příkazový řádek: téměř každou úlohu lze na desktopu naklikat (správce souborů `Soubory`/`Dolphin`, `GNOME Software`, `Nastavení`), avšak příkazový řádek je řádově rychlejší, přesnější, opakovatelný ve skriptech a na serverech přes `SSH` jedinou možností.",
        "Princip nejmenších oprávnění: na rozdíl od neuvážené práce pod účtem správce pracuje uživatel běžně pod standardním účtem a oprávnění `root` si propůjčuje jen na konkrétní příkazy pomocí `sudo`, čímž snižuje riziko lidské chyby i šíření škodlivého kódu.",
        "Přenositelnost znalostí napříč distribucemi: zatímco správa souborů, práv (`chmod`/`chown`), uživatelů (`/etc/passwd`) a služeb (`systemctl`) je napříč distribucemi prakticky shodná, balíčkovací nástroje se liší podle rodiny systému.",
        "Rozsah výkladu: konkrétní postupy ukáži především na rodině Debian/Ubuntu (`apt`) a porovnám je s Fedorou/RHEL (`dnf`/`dnf5`) a Arch Linuxem (`pacman`)."
      ],
      priklady: [
        "Vzdálená správa bez grafiky: správce se připojí příkazem `ssh admin@192.168.10.20` a pomocí `apt`, `systemctl`, `nano` a `journalctl` obslouží celý server stejně rychle jako lokálně.",
        "Bezpečná správa přes `sudo`: příkaz `sudo systemctl restart nginx` provede jen jediný administrativní úkon, zapíše jej do bezpečnostního logu a chrání systém před náhodným smazáním v trvalém root shellu."
      ]
    },
    {
      nadpis: "Souborový systém, standard FHS a připojování disků",
      minuty: 2.5,
      body: [
        "Jednotný kořenový strom (`/`): Linux nezná písmena jednotek (`C:`, `D:`); celý systém tvoří jeden strom začínající kořenem `/`, do kterého se další diskové oddíly, USB klíčenky i síťová úložiště připojují (`mount`), oddělovačem cest je `/` a názvy striktně rozlišují malá a velká písmena.",
        "Standard `FHS` – systém a konfigurace: adresář `/etc` uchovává veškerou konfiguraci systému, `/usr` obsahuje uživatelské programy, knihovny a dokumentaci (dnes jsou `/bin` a `/sbin` symbolickými odkazy do `/usr/bin` a `/usr/sbin`), `/opt` slouží pro volitelný software třetích stran, `/srv` pro data síťových služeb a `/boot` nese jádro a zavaděč.",
        "Standard `FHS` – data a virtuální stromy: `/home` sdružuje domovské složky uživatelů a `/root` patří správci; `/var` ukládá proměnná data a protokoly (`/var/log`), `/tmp` dočasné soubory (často v RAM jako `tmpfs`), `/dev` uzly zařízení, `/run` běhová data od startu (`PID` soubory a sockety), `/mnt` vs. `/media` připojená média a virtuální `/proc` a `/sys` zpřístupňují přímo stav procesů a hardwaru v jádře.",
        "Absolutní a relativní cesty: absolutní cesta začíná kořenem (např. `/etc/ssh/sshd_config`), zatímco relativní vychází z aktuálního adresáře pomocí symbolů `.` (aktuální adresář), `..` (nadřazený adresář) a `~` (domovský adresář přihlášeného uživatele).",
        "Souborové systémy v Linuxu: výchozím lokálním standardem je spolehlivý žurnálovaný `ext4`, na výkonných serverech se používá `XFS`, moderní `Btrfs` přidává kopírování při zápisu (`CoW`), podsvazky a snímky (`snapshots`); z cizích systémů podporuje `FAT32`/`exFAT`, `NTFS` (nativně v jádře `ntfs3`) a síťové `NFS` či `SMB`.",
        "Připojování svazků (`mount`, `umount`, `fstab`): ručně připojíte oddíl příkazem `mount`, odpojíte přes `umount` (až po opuštění složky, jinak hlásí `target is busy`) a trvalé automatické připojení při startu se zapisuje do `/etc/fstab` pomocí unikátního `UUID` zjištěného příkazem `blkid`.",
        "Typy souborů a i-uzly (`inode`): první znak ve výpisu `ls -l` rozlišuje běžný soubor (`-`), adresář (`d`), symbolický odkaz (`l`), blokové zařízení (`b`), znakové zařízení (`c`), rouru (`p`) a soket (`s`); metadata souboru i odkazy na datové bloky nese `inode` (jeho vyčerpání lze ověřit přes `df -i`)."
      ],
      priklady: [
        "Přehled disků, místa a i-uzlů: `lsblk -f` vypíše oddíly, souborové systémy i `UUID`; `df -h` ukáže volné místo, `df -i` obsazení i-uzlů (důležité u milionů malých souborů) a `du -sh ~/Stažené` spočítá velikost složky.",
        "Trvalé připojení datového disku v `/etc/fstab`: zjištěný `UUID` z `sudo blkid /dev/sdb1` zapíšete jako řádek `UUID=a1b2c3d4-...  /mnt/data  ext4  defaults,noatime  0  2` a otestujete bez restartu příkazem `sudo mount -a`.",
        "Čtení virtuálních souborů v `/proc` a `/sys`: příkaz `cat /proc/uptime` ukáže dobu běhu systému v sekundách a `cat /sys/class/thermal/thermal_zone0/temp` vypíše aktuální teplotu čidla v tisícinách stupně Celsia."
      ]
    },
    {
      nadpis: "Práce se soubory, oprávnění, umask a ACL",
      minuty: 3,
      body: [
        "Základní manipulace se soubory: výpis a pohyb zajišťují `pwd`, `cd`, `ls -lah` (`-a` skryté soubory začínající tečkou, `-h` lidsky čitelné jednotky), tvorbu `mkdir -p` (včetně chybějících rodičů) a `touch`, kopírování `cp -a` (zachová atributy a rekurzi), přesun a přejmenování `mv`.",
        "Mazání a pevné vs. symbolické odkazy: `rm -r` maže adresáře a `rm -f` bez ptaní (v CLI neexistuje Koš – `rm -rf` je nevratné!); příkaz `ln cil odkaz` vytváří pevný odkaz (`hard link` sdílející stejný `inode` na jednom svazku), zatímco `ln -s cil odkaz` vytváří symbolický odkaz (`symlink` fungující i na adresáře a napříč disky).",
        "Vyhledávání, metadata a archivace: obsah čtou `cat`, `less`, `head` a `tail -f` (živé sledování logu), detaily i-uzlu a časů (`atime`/`mtime`/`ctime`) vypisuje `stat`, soubory hledá `find` (s `xargs` pro hromadné akce) a text `grep -rn`; zálohy tvoří `tar` s kompresí `gzip` (`tar -czf`), `xz` či `zstd`.",
        "Základní model oprávnění (`rwx`): každý objekt vlastní uživatel (`u`) a skupina (`g`), zbytek tvoří ostatní (`o`); práva mají váhy čtení `r = 4`, zápis `w = 2` a spuštění `x = 1`, přičemž u adresáře znamená `r` výpis jmen, `w` tvorbu a mazání položek uvnitř a `x` právo do adresáře vstoupit.",
        "Změna práv a vlastnictví (`chmod`, `chown`): `chmod` mění oprávnění osmičkově (např. `chmod 750 skript.sh` dá vlastníkovi `rwx`, skupině `r-x` a ostatním nic) nebo symbolicky (`chmod u+x,go-w soubor`), zatímco `sudo chown uzivatel:skupina -R slozka` změní vlastníka a skupinu.",
        "Výchozí maska práv (`umask`): určuje bity, které se odeberou při vytvoření nového souboru (základ `666` bez práva spuštění) nebo adresáře (`777`); při běžném `umask 022` vznikají soubory s právy `644` (`rw-r--r--`) a adresáře `755` (`rwxr-xr-x`), u `umask 002` může zapisovat i skupina (`664`/`775`).",
        "Speciální bity `SUID`, `SGID` a `Sticky bit`: `SUID` (`4000`, např. na `/usr/bin/passwd`) spustí program s právy jeho vlastníka (roota), `SGID` (`2000`) na adresáři zajistí dědění skupiny u nově vzniklých souborů a `Sticky bit` (`1000`, výpis `drwxrwxrwt` na `/tmp`) dovolí uživateli smazat ve sdílené složce jen vlastní soubory.",
        "Rozšířená práva `POSIX ACL`: pokud nestačí jeden vlastník a jedna skupina, umožňují přístupové seznamy `ACL` (`setfacl`, `getfacl`) přidělit konkrétní oprávnění dalším jednotlivým uživatelům nebo více skupinám najednou (včetně výchozích děděných pravidel `d:`)."
      ],
      priklady: [
        "Práce se soubory a hledání velkých záloh: `mkdir -p ~/projekt/{src,doc} && touch ~/projekt/src/main.c` vytvoří strukturu jedním příkazem; `find /var/log -name \"*.log\" -size +50M -mtime -7` najde velké logy změněné v posledním týdnu.",
        "Archivace a rozbalení pomocí `tar`: `tar -czvf zaloha_etc.tar.gz /etc` sbalí a zkomprimuje konfiguraci a `tar -xzvf zaloha_etc.tar.gz -C /tmp/obnova` ji bezpečně rozbalí do zvoleného adresáře.",
        "Nastavení práv a speciálních bitů: `chmod 2770 /srv/tym && sudo chown :vyvoj /srv/tym` vytvoří sdílený týmový adresář se `SGID` bitem, kde všechny nové soubory automaticky zdědí skupinu `vyvoj`.",
        "Přidělení individuálních práv přes `POSIX ACL`: `setfacl -m u:jana:rw /srv/projekt/plan.txt` přidá uživatelce `jana` čtení i zápis bez změny vlastníka či skupiny souboru; kontrola se provede příkazem `getfacl`."
      ]
    },
    {
      nadpis: "Instalace a odstranění softwaru – apt, dnf, pacman, Flatpak",
      minuty: 3,
      body: [
        "Princip repozitářů a správců balíčků: na rozdíl od stahování instalátorů `.exe` z webu instaluje Linux software z centrálních repozitářů ověřených kryptografickým podpisem `GPG`; správce balíčků automaticky vyřeší všechny sdílené knihovny a závislosti i jednotné aktualizace.",
        "Správa `.deb` balíčků v Debianu a Ubuntu (`apt`): `apt update` stáhne aktuální indexy z `/etc/apt/sources.list.d/` (nově formát `.sources`), `apt upgrade` aktualizuje systém, `apt install` instaluje program, `apt remove` ho smaže se zachováním konfigurace, `apt purge` smaže i konfiguraci, `apt autoremove` uklidí osiřelé závislosti a `apt-mark hold` zablokuje aktualizaci vybraného balíčku; lokální `.deb` řeší `dpkg -i`.",
        "Správa `.rpm` balíčků ve Fedoře a RHEL (`dnf` / `dnf5`): moderní `dnf` (od Fedory 41 rychlá přepsaná verze `dnf5` v C++) nabízí příkazy `dnf install`, `dnf upgrade`, `dnf remove`, `dnf search` a historii transakcí (`dnf history undo`), přičemž na nízkoúrovňové dotazy slouží `rpm -qa` nebo `rpm -qi`.",
        "Správci `pacman` (Arch) a `zypper` (openSUSE): `pacman` vyniká rychlostí a stručnými přepínači (`-S` instalace, `-Syu` kompletní aktualizace systému, `-Rns` čisté odebrání včetně závislostí a záloh), přičemž chybějící programy uživatelé sestavují z komunitního repozitáře `AUR` pomocí pomocníků jako `yay` nebo `paru`.",
        "Univerzální balíčky (`Flatpak`, `Snap`, `AppImage`): přinášejí vlastní knihovny a běží v izolovaném sandboxu nezávisle na distribuci; `Flatpak` (katalog `Flathub`, práva přes XDG Portals a správce `Flatseal` povolující přístup jen ke zvoleným složkám) je populární na desktopech, `Snap` (`snapd` od Canonicalu) automaticky aktualizuje desktop i servery a `AppImage` je jediný spustitelný soubor bez instalace.",
        "Výhody a nevýhody univerzálních formátů: zaručují nejnovější verze aplikací i na stabilních distribucích a izolují oprávnění, ale zabírají více místa na disku a pomaleji startují než nativní `.deb`/`.rpm` balíčky sdílející systémové knihovny.",
        "Grafická centra softwaru a držení verzí: běžní uživatelé mohou software instalovat i klikáním v `GNOME Software`, `KDE Discover` nebo pokročilém `Synapticu`; pokročilí správci v terminálu kontrolují dostupné verze a priority repozitářů příkazem `apt-cache policy balicek` a přidávají osobní zdroje v Ubuntu přes `PPA` nebo do `/etc/apt/sources.list.d/`.",
        "Kompilace ze zdrojových kódů a hygiena úložiště: pokud balíček neexistuje, kompiluje se ze zdrojového archivu (`./configure && make && sudo make install` nebo přes `cmake`/`meson`); po aktualizacích je vhodné čistit starou mezipaměť (`apt clean`, `dnf clean all`, `paccache -r`) a nikdy nespouštět neověřené skripty z internetu přímo jako `root`."
      ],
      priklady: [
        "Kompletní cyklus v Debianu/Ubuntu: `sudo apt update && sudo apt install -y htop vlc` aktualizuje index a nainstaluje nástroje; čisté odebrání provede `sudo apt purge vlc && sudo apt autoremove --purge`.",
        "Správa balíčků ve Fedoře (`dnf5`) a Archu (`pacman`): ve Fedoře `sudo dnf upgrade --refresh && sudo dnf install gimp`, v Archu vždy celý systém příkazem `sudo pacman -Syu firefox` (nikdy dílčí aktualizaci `-Sy balicek`).",
        "Použití `Flatpak`, `Snap` a `AppImage`: `flatpak install flathub org.videolan.VLC`, `sudo snap install code --classic`, a pro spuštění `AppImage` stačí přidat právo `chmod +x Obsidian.AppImage && ./Obsidian.AppImage`.",
        "Diagnostika původu souboru v systému: na Debianu zjistí majitele binárky `dpkg -S /usr/bin/ssh`, ve Fedoře `rpm -qf /usr/bin/ssh` a v Archu `pacman -Qo /usr/bin/ssh`."
      ]
    },
    {
      nadpis: "Správa uživatelů a uživatelská nastavení",
      minuty: 2.5,
      body: [
        "Databáze účtů (`passwd`, `shadow`, `group`): soubor `/etc/passwd` je čitelný všem a ukládá přihlašovací jméno, `UID`, primární `GID`, domovský adresář a shell; samotné zašifrované otisky hesel (`yescrypt`/`SHA-512`) i zásady expirace chrání `/etc/shadow`, který smí číst jen `root` (`UID 0`), zatímco skupiny definuje `/etc/group`.",
        "Běžné vs. systémové účty: běžní uživatelé začínají na `UID 1000` výše, kdežto systémové účty s `UID < 1000` (např. `www-data`, `postgres`) oddělují oprávnění jednotlivých služeb a mají jako shell nastaveno `/usr/sbin/nologin`, takže se přes ně nelze interaktivně přihlásit.",
        "Správa účtů v terminálu: nový účet vytvoří interaktivní `adduser` nebo univerzální `useradd -m -s /bin/bash jmeno` (kopírující výchozí soubory ze šablony `/etc/skel`), vlastnosti mění `usermod` (přidání do skupiny bez smazání stávajících přes `usermod -aG`), výchozí shell změní `chsh`, účet maže `userdel -r` a stav ověřují `id`, `groups` a `who`.",
        "Přepínání uživatelů (`su`) vs. `sudo`: příkaz `su -` přepne celý shell na jiného uživatele (vyžaduje heslo cílového účtu, tedy roota), zatímco `sudo` spustí vybraný příkaz s právy správce po zadání vlastního hesla uživatele dle pravidel v `/etc/sudoers` – tento soubor se vždy edituje bezpečně přes `visudo` se syntaktickou kontrolou.",
        "Uživatelská konfigurace v `dotfiles`: osobní nastavení aplikací i shellu sídlí přímo v domovském adresáři uživatele ve skrytých souborech a složkách (`~/.bashrc`, `~/.profile`, `~/.gitconfig`, `~/.ssh/` a standardu `~/.config/` podle XDG), což umožňuje jejich snadné verzování a přenos na nový počítač.",
        "Zabezpečení účtů a modulární autentizace `PAM`: zásuvný systém `PAM` (*Pluggable Authentication Modules*, `/etc/pam.d/`) řídí požadavky na sílu hesel, zamykání po neúspěšných pokusech (`pam_faillock`), časovou platnost hesel (`chage -l` a nastavení expirace) i zamčení účtu příkazem `passwd -l`."
      ],
      priklady: [
        "Vytvoření uživatele a udělení práv `sudo`: `sudo useradd -m -s /bin/bash karel && sudo passwd karel && sudo usermod -aG sudo,docker karel` (na Fedoře/Archu místo skupiny `sudo` použijte skupinu `wheel`).",
        "Bezpečné omezení příkazu v `visudo`: přidáním řádku `petr ALL=(ALL) NOPASSWD: /usr/bin/systemctl restart nginx` dovolíte uživateli `petr` restartovat výhradně webový server bez znalosti hesla správce.",
        "Přizpůsobení shellu v `~/.bashrc`: přidání řádků `alias ll='ls -lah --color=auto'` a `export EDITOR=nano` do `~/.bashrc` s následným načtením `source ~/.bashrc` okamžitě upraví prostředí přihlášeného uživatele."
      ]
    },
    {
      nadpis: "Systémová nastavení, systemd, služby a procesy",
      minuty: 2,
      body: [
        "Systémová konfigurace v `/etc` a `hostnamectl`: globální nastavení systému leží v `/etc` (`/etc/hostname`, `/etc/hosts`, `/etc/fstab`, `/etc/ssh/sshd_config`), přičemž správce využívá i sjednocené nástroje `hostnamectl` (jméno stroje), `timedatectl` (časová zóna a `NTP` synchronizace) a `localectl` (jazyk a klávesnice).",
        "Iniciační systém `systemd` (`PID 1`): je prvním procesem spuštěným jádrem, paralelně startuje systém i démony a organizuje konfiguraci do deklarativních jednotek (`units`) v `/usr/lib/systemd/system/` a vlastních úprav v `/etc/systemd/system/` typu `.service`, `.socket`, `.timer`, `.mount` a `.target` (např. `multi-user.target` či `graphical.target`).",
        "Řízení služeb pomocí `systemctl`: základní životní cyklus démonů ovládají příkazy `systemctl start`, `stop`, `restart`, `reload` (znovunačtení konfigurace bez výpadku), `enable --now` (povolení po startu i okamžité spuštění), `disable`, `status`, `mask`, `daemon-reload` (po úpravě souboru `.service`) a `systemctl edit` (bezpečný drop-in přepis).",
        "Systémové protokoly (`journalctl` a `/var/log`): binární deník `systemd-journald` se filtruje příkazem `journalctl` podle služby (`-u`), aktuálního startu (`-b`), času (`--since \"1 hour ago\"`) nebo priority (`-p err`), přičemž selhavší jednotky po startu rychle odhalí `systemctl --failed`; mnoho distribucí paralelně udržuje textové logy v `/var/log/syslog` či `/var/log/messages`.",
        "Řízení procesů a zátěže: aktivní procesy sledují `ps aux`, `top` a přehlednější `htop`/`btop`, prioritu CPU upravuje `nice`/`renice` a procesy se ukončují signály (`kill -15` / `SIGTERM` slušně požádá o ukončení, `kill -9` / `SIGKILL` proces okamžitě sestřelí); běh na pozadí řídí `&`, `jobs`, `bg`, `fg`, `nohup` a terminálový multiplexer `tmux`.",
        "Plánování úloh (`cron` vs. `systemd` timery): periodické úlohy uživatelů i správce definuje tabulka `crontab -e` pěti časovými poli (minuta, hodina, den, měsíc, den v týdnu), případně moderní dvojice jednotek `.timer` + `.service` schopná dohnat zmeškaný běh po vypnutí PC (`Persistent=true`).",
        "Zálohování, monitoring a napájení: pravidelnou údržbu tvoří kontrola RAM (`free -h`) i zátěže (`uptime`), přenos rozdílových záloh (`rsync -avh --delete`), snímky systému (`Timeshift` / `Snapper` na Btrfs) a korektní vypnutí či restart příkazy `systemctl poweroff`, `shutdown -h +10` a `reboot`."
      ],
      priklady: [
        "Správa a diagnostika služby přes `systemd`: `sudo systemctl enable --now ssh && systemctl status ssh` službu trvale zapne; pokud spadne, příkaz `journalctl -u ssh -b -p err` vypíše konkrétní chyby od posledního startu.",
        "Zápis pravidelné zálohy v `crontab -e`: řádek `30 2 * * * rsync -a --delete /home/jan/Dokumenty/ /mnt/zaloha/dokumenty/` spustí každý den ve 2:30 rozdílovou synchronizaci složky.",
        "Ukončení zaseknutého procesu podle jména i PID: `ps aux | grep firefox` vypíše PID procesu, načež `kill -15 <PID>` (nebo `pkill -f firefox`) proces korektně ukončí bez ztráty dat jiných programů.",
        "Kontrola selhavších jednotek a historie bootu: `systemctl --failed` vypíše nefunkční služby a `systemd-analyze blame` odhalí, která služba nejvíce zdržuje start operačního systému."
      ]
    },
    {
      nadpis: "Závěr",
      minuty: 1,
      body: [
        "Jednota stromu a standardů: pochopení kořenového stromu `/` a standardu `FHS` (`/etc`, `/var`, `/home`, `/proc`, `/sys`, `/run`) dává správci okamžitou orientaci v každé linuxové distribuci bez ohledu na její grafickou nadstavbu.",
        "Oprávnění jako základ bezpečnosti: kombinace vlastnictví (`chown`), klasických práv (`chmod` + `umask`), speciálních bitů (`SUID`/`SGID`/`Sticky`) a případných `POSIX ACL` chrání data před chybami uživatelů i útoky.",
        "Čistá správa softwaru: používání oficiálních repozitářů (`apt`, `dnf5`, `pacman`) a v odůvodněných případech izolovaných balíčků (`Flatpak`, `Snap`, `AppImage`) zajišťuje bezpečné aktualizace bez konfliktů knihoven.",
        "Kontrola nad uživateli a službami: bezpečné používání `sudo` přes `visudo`, přehled v souborech `/etc/passwd` a `/etc/shadow` a jednotné řízení démonů i logů přes `systemctl` a `journalctl` umožňují spolehlivý provoz stanic i serverů.",
        "Samostatnost správce v praxi: s nástroji `man`, `--help`, `find`, `rsync` a systematickou kontrolou logů dokáže správce vyřešit drtivou většinu problémů rychle přímo z příkazové řádky."
      ],
      priklady: []
    }
  ],
  doplnujici: [
    "Co přesně nastaví příkaz `chmod 2750 /srv/projekt`, jak se zobrazí ve výpisu `ls -ld` a jaký vliv má výchozí `umask 022` na nové soubory a adresáře?",
    "Vysvětlete rozdíl mezi příkazy `apt remove`, `apt purge`, `apt autoremove` a `dpkg -i` a porovnejte nativní `.deb`/`.rpm` balíčky s formáty `Flatpak`, `Snap` a `AppImage`.",
    "K čemu slouží soubory `/etc/passwd`, `/etc/shadow` a `/etc/group`, proč jsou otisky hesel uloženy odděleně a proč systémové účty používají `/usr/sbin/nologin`?",
    "Jak vytvoříte pevný (`hard`) a symbolický (`symlink`) odkaz, jak se oba zachovají po smazání původního cílového souboru a proč pevný odkaz nefunguje napříč různými oddíly?",
    "Jak pomocí `systemd` zajistíte, aby se nově nainstalovaná služba spouštěla automaticky po startu systému, a jak pomocí `systemctl` a `journalctl` zjistíte, proč selhala?",
    "Jaký je rozdíl mezi soubory v `/proc`, `/sys` a `/var/log` a jak v souboru `/etc/fstab` bezpečně připojíte nový datový oddíl pomocí jeho `UUID`?"
  ]
});

/* ===================== 19. Linux – hardware, ovladače, sítě, asistenční technologie ===================== */
window.QUESTIONS.push({
  id: 19,
  skupina: "Linux",
  nazev: "Linux. Hardware a ovladače, sítě, asistenční technologie.",
  bloky: [
    {
      nadpis: "Úvod – Linux jako univerzální platforma pro hardware i sítě",
      minuty: 1,
      body: [
        "Široká podpora hardwaru: Linux podporuje nepřeberné množství zařízení od jednodeskových počítačů `Raspberry Pi` a routerů přes moderní notebooky až po víceprocesorové servery a superpočítače na architekturách `x86-64`, `ARM64` i `RISC-V`.",
        "Ovladače přímo v jádře: na rozdíl od Windows, kde se většina ovladačů stahuje od výrobců dodatečně, je drtivá většina otevřených ovladačů integrována přímo v linuxovém jádře, takže tiskárny, síťové karty či disky fungují okamžitě po instalaci (`Plug and Play`).",
        "Síťová dominance systému: linuxový síťový zásobník `TCP/IP` a jaderný firewall `netfilter` tvoří páteř internetu, cloudové infrastruktury, kontejnerových sítí i podnikových bran.",
        "Přístupnost pro všechny uživatele: vedle serverů a sítí nabízí Linux i sadu svobodných asistenčních technologií pro uživatele se zrakovým, sluchovým, motorickým nebo kognitivním omezením.",
        "Struktura odpovědi: proberu správu jaderných modulů a ovladačů včetně `udev`, nástroje pro zjišťování hardwaru, konfiguraci a diagnostiku sítí, síťové služby se zabezpečením a nakonec asistenční technologie i evropskou legislativu přístupnosti."
      ],
      priklady: [
        "Prvotní ověření hardwaru a sítě na novém stroji: příkaz `uname -r && ip -br a` během vteřiny ukáže přesnou verzi běžícího jádra i aktivní síťová rozhraní s přiřazenými IP adresami.",
        "Ukázka přímé podpory v jádře: čipsety grafických karet `AMD` (`amdgpu`) a `Intel` (`i915`/`xe`), většina síťových karet Intel i `NVMe` disků nepotřebuje po instalaci žádný externí instalátor výrobce."
      ]
    },
    {
      nadpis: "Hardware, jaderné moduly, udev a periferie",
      minuty: 3,
      body: [
        "Jaderné moduly (`.ko`) a události `udev`: většina ovladačů v Linuxu se kompiluje jako dynamicky zaváděné moduly v `/lib/modules/$(uname -r)/`; po připojení zařízení jádro vyšle událost a démon `udev` podle pravidel v `/etc/udev/rules.d/` (např. shoda podle `ATTRS{idVendor}`) vytvoří uzel nebo symbolický odkaz v `/dev` a zavede modul, přičemž klíčové ovladače disků a šifrování pro start jsou zabalené v `initramfs` (`update-initramfs`/`dracut`).",
        "Práce s moduly v CLI: načtené moduly vypisuje `lsmod`, podrobnosti včetně parametrů ukazuje `modinfo nazev`, `modprobe` modul načte včetně jeho závislostí (a `modprobe -r` jej bezpečně odebere), přičemž problémový ovladač lze zakázat zápisem `blacklist` do `/etc/modprobe.d/*.conf`.",
        "Binární firmware (`linux-firmware`): moderní Wi-Fi karty, GPU a Bluetooth adaptéry vyžadují pro běh vlastního mikrokódu nesvobodné binární soubory uložené v `/lib/firmware` z balíku `linux-firmware` (Debian jej od verze 12 standardně zahrnuje v repozitáři `non-free-firmware`).",
        "Otevřené vs. proprietární ovladače a `DKMS`: otevřené ovladače (`amdgpu`, Intel, komunitní `Mesa`) se aktualizují přímo s jádrem a podporují `Wayland` bez komplikací; u karet `NVIDIA` nabízí otevřený `nouveau` jen základní výkon, takže pro hry a výpočty CUDA se instaluje proprietární ovladač `nvidia` (přes `ubuntu-drivers` nebo repozitář `RPM Fusion`), přičemž systém `DKMS` jej automaticky překompiluje při každé aktualizaci jádra.",
        "Multimédia, tisk a Bluetooth: moderní zvuk i směrování videa sjednotil `PipeWire` (nahradil starší `PulseAudio` i `JACK` nad jadernou vrstvou `ALSA`; monitoring přes `pw-top` a `pavucontrol`), tisk zajišťuje `CUPS` s bezovladačovým protokolem `IPP Everywhere` (webová správa na portu `631`), skenery obsluhuje `SANE` a Bluetooth vrstva `BlueZ` (`bluetoothctl`).",
        "Připojování USB disků a `Hotplug`: v desktopových prostředích připojuje USB flash disky a externí SSD automaticky služba `udisks2` do `/media/$USER/`, zatímco na serverech se připojují ručně nebo pomocí pravidel `autofs` či `udev` s předem nastaveným typem souborového systému (`exFAT`, `ext4`, `ntfs3`).",
        "Napájení a správa spotřeby: na noteboocích řídí profily výkonu a úspory démon `power-profiles-daemon` (případně detailní nástroj `TLP`), přičemž jádro aktivně řídí frekvence procesoru (`scaling_governor`) a uspávání sběrnic PCIe/USB.",
        "Diagnostika selhání ovladače: při nefunkčním hardwaru správce čte zprávy jádra příkazem `dmesg -T` nebo `journalctl -k`, zjistí `PCI`/`USB` identifikátor (`vendor:product ID`) a zkontroluje řádek `Kernel driver in use`."
      ],
      priklady: [
        "Zjištění ovladače grafiky a restart Wi-Fi: `lspci -nnk | grep -A3 -E \"VGA|3D\"` zobrazí ID karty i používaný modul (`amdgpu` nebo `nvidia`); zlobivou Wi-Fi kartu Intel restartuje `sudo modprobe -r iwlwifi && sudo modprobe iwlwifi`.",
        "Instalace doporučených ovladačů v Ubuntu: `ubuntu-drivers devices` vypíše dostupné verze a `sudo ubuntu-drivers autoinstall` nainstaluje ověřený balík včetně `DKMS`, aby se modul po upgradu jádra sám přeložil.",
        "Kontrola chyb firmwaru a USB v logu jádra: `sudo dmesg -T | grep -iE \"firmware|error|usb\"` zobrazí s čitelným časem přesné chyby při inicializaci hardwaru či chybějící soubory v `/lib/firmware`.",
        "Webová správa tiskáren přes `CUPS`: po spuštění služby `cups` otevřete v prohlížeči lokální adresu `http://localhost:631`, případně v terminálu použijte `lpstat -p` pro výpis tiskových front."
      ]
    },
    {
      nadpis: "Zjišťování informací o hardwaru a diagnostika",
      minuty: 2,
      body: [
        "Virtuální souborové systémy `/proc` a `/sys`: všechny konzolové i grafické nástroje čerpají surová data přímo z virtuálních souborů jádra, jako jsou `/proc/cpuinfo` (parametry CPU a instrukce), `/proc/meminfo` (RAM), `/proc/interrupts` (přerušení IRQ), `/proc/mounts` a strom zařízení `/sys/class/` či `/sys/bus/`.",
        "Procesor a operační paměť (`lscpu`, `free`): `lscpu` přehledně shrne architekturu, počet jader/vláken, velikosti mezipamětí L1/L2/L3 i hardwarovou virtualizaci (`VT-x`/`AMD-V`), `free -h` ukáže obsazení RAM včetně vyrovnávací paměti (`buff/cache`) a `swap`, a `lsmem` vypíše rozložení paměťových bloků.",
        "Sběrnice PCI/PCIe a USB (`lspci`, `lsusb`): `lspci -nnk` vypíše všechna zařízení na sběrnici PCI/PCIe (grafika, NVMe řadič, síťová karta) včetně hexadecimálního ID a aktivního modulu; `lsusb` (a detailní `lsusb -v` či stromové `lsusb -t`) identifikuje připojená USB zařízení, jejich rychlost (`480M`, `5000M`, `10000M`) a odběr proudu.",
        "Disky, oddíly a výkon úložiště (`lsblk`, `fdisk`): `lsblk -f` ukáže stromové propojení fyzických disků (`sda`, `nvme0n1`), oddílů, souborových systémů, `UUID` a přípojných bodů, `sudo fdisk -l` vypíše typ tabulky oddílů (`gpt`/`dos`) a velikosti sektorů, `nvme list` spravuje NVMe disky a `hdparm -tT` změří rychlost sekvenčního čtení.",
        "Souhrnné inventáře (`lshw`, `inxi`, `dmidecode`): `sudo lshw -short` nebo přehledný `inxi -Fxz` vygenerují kompletní technický profil počítače vhodný pro servisní protokol; `sudo dmidecode` vyčte přímo tabulky `SMBIOS`/`DMI` (verzi BIOSu, sériové číslo základní desky, osazené paměťové sloty `DIMM`).",
        "Monitoring zdraví, I/O a teplot (`smartctl`): kondici disků HDD/SSD ověřuje `smartctl -a` z balíku `smartmontools` (nebo `nvme smart-log`), teploty a otáčky ventilátorů čte `sensors` (`lm-sensors`), zatížení diskového I/O měří `iostat` či `iotop` a míru opotřebení baterie notebooku zjistí `upower -i`."
      ],
      priklady: [
        "Identifikace USB zařízení a NVMe disků: `lsusb` vypíše např. `ID 046d:c52b Logitech, Inc. Unifying Receiver` (podle ID dohledáte podporu jádra) a `lsblk -d -o NAME,MODEL,SIZE,TRAN` přehledně ukáže fyzické disky a sběrnici.",
        "Kontrola zdraví disku a teplot: `sudo smartctl -H /dev/nvme0n1` ověří celkový stav (`PASSED`), zatímco `sensors` vypíše aktuální teploty jednotlivých jader procesoru a senzorů základní desky.",
        "Zjištění kapacity a rychlosti RAM ze SMBIOS: `sudo dmidecode -t memory | grep -E \"Size:|Speed:|Type:\"` ukáže přesnou rychlost (`DDR5`), velikost i volné sloty na desce bez otevírání skříně.",
        "Sledování I/O zátěže disků v reálném čase: příkaz `iostat -xz 2` (z balíku `sysstat`) každé dvě sekundy ukáže propustnost, počet operací za sekundu (`IOPS`) i procento vytížení jednotlivých blokových zařízení."
      ]
    },
    {
      nadpis: "Sítě – konfigurace rozhraní, iproute2 a diagnostika",
      minuty: 3,
      body: [
        "Síťoví správci v Linuxu: na desktopech a noteboocích spravuje drátové připojení, Wi-Fi i VPN démon `NetworkManager` (CLI `nmcli`, textové rozhraní `nmtui`, profily v `/etc/NetworkManager/system-connections/`); na serverech Ubuntu používá deklarativní YAML konfiguraci `netplan` (`/etc/netplan/*.yaml`) nad `systemd-networkd` a tradiční Debian zná `/etc/network/interfaces`.",
        "Pojmenování síťových rozhraní: místo nepředvídatelného `eth0`/`wlan0` používá `systemd`/`udev` stabilní předvídatelné názvy odvozené ze sběrnice a portu, například `enp3s0` (drátový Ethernet), `wlp2s0` (bezdrátová Wi-Fi), `lo` (místní smyčka `127.0.0.1`) či `tun0`/`wg0` (tunely VPN).",
        "Sada `iproute2` místo zastaralých nástrojů: moderní příkaz `ip` plně nahradil zastaralé `ifconfig`, `route` a `arp`; konkrétně `ip addr show` (`ip a`) spravuje IPv4/IPv6 adresy, `ip -s link` zapíná či vypíná rozhraní a ukazuje MAC adresu i zahozené pakety, `ip route` (`ip r`) zobrazuje směrovací tabulku a `ip neigh` tabulku sousedů.",
        "Překlad jmen (`DNS`) a síťová identita: o překlad domén rozhoduje lokální `/etc/hosts` a dále `/etc/resolv.conf`, který dnes často dynamicky spravuje služba `systemd-resolved` (`resolvectl status`); název hostitele nastavuje `hostnamectl`.",
        "Nástroje diagnostiky (`ss`, `ping`, `dig`, `tcpdump`): `ss -tulpen` nahradil `netstat` pro rychlý výpis naslouchajících TCP/UDP portů s PID procesů, `ping` ověřuje dostupnost (ICMP), `traceroute` a `mtr` odhalí ztrátu paketů po cestě, `dig` testuje DNS záznamy, `curl -I` / `wget` ověřují HTTP komunikaci a `tcpdump` či `Wireshark` zachytávají surové pakety.",
        "Postup hledání chyby podle modelu TCP/IP: správce postupuje systematicky odspodu – 1. kontrola fyzického linku a stavu rozhraní (`ip link`), 2. ověření přidělené IP adresy a masky (`ip a`), 3. test brány (`ping <brána>`), 4. test průchodnosti do internetu podle IP (`ping 1.1.1.1`), 5. ověření překladu jmen DNS (`dig seznam.cz`).",
        "Wi-Fi, VPN, VLAN a virtuální rozhraní: bezdrátové sítě s šifrováním `WPA2`/`WPA3` se konfigurují přes `nmcli`, pro šifrované tunely se prosadil rychlý jaderný `WireGuard` vedle `OpenVPN`, a pro virtualizaci či oddělení provozu vytváří Linux virtuální přepínače (`bridge`), páry `veth` a tagované sítě `VLAN` (`802.1Q`)."
      ],
      priklady: [
        "Nastavení statické IP přes `nmcli`: `sudo nmcli con mod \"Wired connection 1\" ipv4.method manual ipv4.addresses 192.168.1.50/24 ipv4.gateway 192.168.1.1 ipv4.dns \"1.1.1.1 9.9.9.9\" && sudo nmcli con up \"Wired connection 1\"`.",
        "Konfigurace serveru v `netplan` (`/etc/netplan/`): v YAML souboru nastavíte `dhcp4: false`, `addresses: [10.0.0.10/24]`, bránu v `routes` a bezpečně otestujete příkazem `sudo netplan try` (vrátí změnu při ztrátě spojení) před `sudo netplan apply`.",
        "Kontrola portů a zachytávání provozu: `sudo ss -tulpn` vypíše všechny naslouchající služby i jejich porty (např. `22` pro `sshd`), zatímco `sudo tcpdump -i enp3s0 port 53 -n` sleduje v reálném čase odchozí DNS dotazy.",
        "Připojení k Wi-Fi z terminálu přes `nmcli`: `nmcli device wifi list` vyhledá dostupné sítě a `sudo nmcli device wifi connect \"SkolniWiFi\" password \"tajneheslo\"` uloží profil a připojí se."
      ]
    },
    {
      nadpis: "Síťové služby a zabezpečení sítě (SSH, ufw, nftables)",
      minuty: 2.5,
      body: [
        "Vzdálená správa a přenos souborů přes `OpenSSH`: šifrovaný protokol na portu `22` nahradil nezabezpečený Telnet a FTP; konfiguruje se v `/etc/ssh/sshd_config`, přihlášení se zabezpečuje asymetrickými klíči (`ssh-keygen -t ed25519`, veřejný klíč v `~/.ssh/authorized_keys`) a pro kopírování dat slouží `scp`, `sftp` a rozdílový `rsync`.",
        "Sdílení souborů a základní serverové služby: pro spolupráci se stanicemi Windows nasazuje Linux balík `Samba` (protokol `SMB`, `/etc/samba/smb.conf`, uživatelé přes `smbpasswd`, test konfigurace `testparm`), mezi unixovými stroji rychlé `NFS` (`/etc/exports`) a na serverech dominují webové servery `nginx` a `Apache` či DNS `BIND` / `Unbound`.",
        "Jaderný firewall `netfilter` a moderní `nftables`: filtrování paketů i překlad adres (`NAT`) provádí přímo subsystém jádra `netfilter`; historické nástroje `iptables` a `ip6tables` dnes nahradil jednotný a výkonnější `nftables` (konfigurace v `/etc/nftables.conf`, příkaz `nft list ruleset`).",
        "Přívětivé nadstavby `UFW` a `firewalld`: aby správce nemusel psát surová pravidla `nftables`, používá na Ubuntu a Debianu jednoduchý `UFW` (*Uncomplicated Firewall*, výchozí stav vypnutý – po nastavení pravidel je nutno ho zapnout), zatímco Fedora a RHEL využívají zónový `firewalld` (`firewall-cmd`).",
        "Zabezpečení (`hardening`) síťových služeb: správce povoluje pouze nezbytné porty (`default deny incoming`), v SSH zakazuje přímé přihlášení uživatele `root` (`PermitRootLogin no`) i heslo ve prospěch klíčů (`PasswordAuthentication no`), nasazuje `fail2ban` proti útokům hrubou silou a ověřuje otevřené služby skenerem `nmap -sV`.",
        "VPN, TLS certifikáty a šifrování provozu: pro zabezpečené spojení poboček či vzdálenou práci na veřejných sítích se na Linuxu snadno provozuje `WireGuard` (`wg-quick up wg0`) s minimální režií v jádře, zatímco webové služby chrání automatizované certifikáty `Let's Encrypt` (`certbot`) protokolem `HTTPS`/`TLS 1.3`.",
        "Povinné řízení přístupu (`AppArmor` vs. `SELinux`): nad rámec standardních práv `rwx` omezuje případně napadenou službu druhá vrstva kontroly v jádře – v Ubuntu a Debianu profilový `AppArmor` (pravidla podle cest k souborům, příkaz `aa-status`), ve Fedoře a RHEL kontextový `SELinux` (štítky objektů ve výpisu `ls -Z`, stav přes `getenforce`)."
      ],
      priklady: [
        "Základní konfigurace firewallu pomocí `UFW`: `sudo ufw default deny incoming && sudo ufw default allow outgoing && sudo ufw allow 22/tcp && sudo ufw allow http && sudo ufw enable && sudo ufw status verbose`.",
        "Práce s `firewalld` a `nftables`: `sudo firewall-cmd --permanent --add-service=https && sudo firewall-cmd --reload` trvale povolí HTTPS na Fedoře, zatímco `sudo nft list ruleset` zobrazí aktivní tabulky a řetězce přímo v jádře.",
        "SSH klíče a bezpečný přenos přes `rsync`: `ssh-keygen -t ed25519 && ssh-copy-id admin@192.168.1.10` nasadí klíč a `rsync -avz -e ssh ./web/ admin@192.168.1.10:/var/www/html/` synchronizuje web.",
        "Ověření aktivní ochrany před hrubou silou (`fail2ban`): příkaz `sudo fail2ban-client status sshd` vypíše počet aktuálně zablokovaných IP adres, které překročily limit chybných pokusů o přihlášení přes SSH."
      ]
    },
    {
      nadpis: "Asistenční technologie a legislativa přístupnosti",
      minuty: 2.5,
      body: [
        "Architektura přístupnosti (`AT-SPI2`): aplikace v Linuxu zpřístupňují svou sémantickou strukturu (tlačítka, role, popisky, hodnoty polí) asistenčním nástrojům přes sběrnici `AT-SPI2` a protokol `D-Bus`, na niž jsou napojeny grafické knihovny GTK, Qt i webové prohlížeče; v GNOME se funkce zapínají v `Nastavení → Zpřístupnění`.",
        "Kompenzace zrakového postižení (`Orca`, `BRLTTY`, lupa): klíčovou čtečkou obrazovky je svobodná `Orca` (zapnutí zkratkou `Alt + Super + S` v GNOME, má klávesové rozvržení pro desktop s numerickým blokem i notebook bez něj s modifikátorem `Caps Lock`, hlasový výstup přes démon `Speech Dispatcher` se syntezátory `espeak-ng` nebo českým `RHVoice`); hmatový výstup na braillský řádek zajišťuje `BRLTTY`, pro slabozraké slouží lupa (`Zoom`), vysoký kontrast, velké písmo a filtry barev.",
        "Kompenzace sluchového postižení: systém nahrazuje zvuková upozornění vizuálním blikáním okna či celé obrazovky (`Visual Alerts`), sloučí stereo zvuk do jednoho kanálu (`Mono Audio`) pro uživatele slyšící na jedno ucho a v přehrávačích i prohlížečích podporuje živé titulky.",
        "Kompenzace motorického postižení: klávesnice nabízí `Přilnavé klávesy` (postupný stisk `Ctrl`/`Alt`/`Shift` jedním prstem), `Pomalé klávesy` (ignorují nechtěné letmé dotyky), `Odskakující klávesy` (potlačí nechtěné dvojstisky) a `Klávesy myši` (ovládání kurzoru numerickým blokem); pro psaní bez fyzické klávesnice slouží virtuální klávesnice (`Onboard`, GNOME OSK), automatické kliknutí po prodlevě (`Dwell Click`), ovládání externím spínačem i lokální hlasové diktování (`Whisper`, `Vosk`).",
        "Kognitivní podpora a uživatelský komfort: čitelnost zlepšují speciální bezpatková písma pro dyslektiky (např. `OpenDyslexic`), omezení animací rozhraní (`Reduce Animation`), zjednodušené motivy a režim Nerušit skrývající rušivá oznámení.",
        "Standardy a legislativa (`WCAG` a `EAA`): vývoj webů a aplikací se řídí mezinárodními pravidly `WCAG 2.2` (vnímavost, plná ovladatelnost klávesnicí bez myši, kontrast textu alespoň 4,5:1, srozumitelnost a textové alternativy obrázků); v Evropské unii vstoupil 28. června 2025 v plnou účinnost `Evropský akt o přístupnosti` (`EAA`), jenž ukládá povinnou bezbariérovost OS, bankovních aplikací, e-shopů i samoobslužných platebních terminálů.",
        "Srovnání s komerční konkurencí v praxi: Linux má výhodu bezplatné dostupnosti čtečky `Orca` přímo v živých instalátorech i čistě textového terminálu vhodného pro braillské řádky, nicméně pro komplexní kancelářskou práci zůstávají mezi nevidomými rozšířenější specializované čtečky pro Windows (`NVDA` a komerční `JAWS`)."
      ],
      priklady: [
        "Instalace a spuštění podpory pro nevidomé: `sudo apt install orca espeak-ng brltty` doinstaluje čtečku i braillský démon, načež `orca &` (nebo klávesy `Alt + Super + S` v GNOME) okamžitě aktivuje hlasový výstup.",
        "Test hlasové syntézy přes `Speech Dispatcher`: příkaz `spd-say -l cs \"Systém je připraven\"` v terminálu okamžitě otestuje funkčnost českého hlasového výstupu před spuštěním čtečky `Orca`.",
        "Zapnutí přístupnosti z příkazové řádky přes `gsettings`: `gsettings set org.gnome.desktop.a11y.applications screen-reader-enabled true` a `gsettings set org.gnome.desktop.a11y.keyboard stickykeys-enable true` aktivují čtečku i přilnavé klávesy automatizovaně ve skriptu.",
        "Práce v konzoli s braillským řádkem (`BRLTTY`): protože textové programy jako `mutt`, `lynx` nebo `vim` nemají složité grafické prvky, braillský řádek je vykresluje na 40 či 80 znakových buňkách bez ztráty kontextu."
      ]
    },
    {
      nadpis: "Závěr",
      minuty: 1,
      body: [
        "Modulární správa hardwaru: Linux obsahuje většinu ovladačů přímo v jádře jako moduly `.ko`, přičemž dynamickou detekci obstarává `udev`, správu modulů `modprobe` a aktualizaci externích ovladačů (např. NVIDIA) systém `DKMS`.",
        "Rychlá diagnostika z příkazového řádku: z dat v `/proc` a `/sys` dokáže správce během chvíle ověřit přesný stav hardwaru nástroji `lscpu`, `lspci`, `lsusb`, `lsblk`, `smartctl` a `dmesg`.",
        "Moderní síťování a diagnostika: konfigurace sítí se opírá o `NetworkManager` (`nmcli`) a `netplan`, diagnostika pak postupuje po síťových vrstvách od `ip link` a `ip a` přes `ping` a `ss -tulpen` až k `dig` a `tcpdump`.",
        "Bezpečnost sítě ve výchozím nastavení: základem je komunikace přes `OpenSSH` s klíči `ed25519`, filtrování paketů pomocí `nftables` (`ufw`/`firewalld`) a ochrana služeb nadstavbami `AppArmor` či `SELinux`.",
        "Význam asistenčních technologií: rozhraní `AT-SPI2` se čtečkou `Orca`, `BRLTTY` a motorickými pomůckami naplňuje v éře `Evropského aktu o přístupnosti` právo na rovné využívání informačních technologií pro všechny uživatele."
      ],
      priklady: []
    }
  ],
  doplnujici: [
    "Co je jaderný modul (`.ko`), jakou roli při připojení USB zařízení hraje démon `udev` a jakým způsobem zajistíte, aby se problematický ovladač po startu nenačetl?",
    "Jak poznáte, jaký ovladač aktuálně obsluhuje grafickou kartu nebo Wi-Fi adaptér, a jak funguje automatický překlad proprietárního modulu pomocí `DKMS`?",
    "Popište krok za krokem diagnostiku situace, kdy v Linuxu nefunguje internet, s využitím příkazů `ip link`, `ip a`, `ip r`, `ping`, `ss` a `dig`.",
    "Jaký je rozdíl mezi konfigurací sítě přes `NetworkManager` (`nmcli`), `netplan` a `/etc/network/interfaces` a jak se v Linuxu nahrazovaly zastaralé příkazy `ifconfig` a `netstat`?",
    "Čím se liší jaderný firewall `nftables` od staršího `iptables` a jak v praxi nastavíte bezpečný SSH přístup na server pomocí klíčů `ed25519` a nástroje `ufw`?",
    "Jaké konkrétní asistenční technologie nabízí Linux pro uživatele se zrakovým, sluchovým a motorickým postižením a jak souvisí s rozhraním `AT-SPI2` a zákonem `EAA`?"
  ]
});

/* ===================== 20. Operační systém pro mobilní zařízení ===================== */
window.QUESTIONS.push({
  id: 20,
  skupina: "Mobil",
  nazev: "Operační systém pro mobilní zařízení. Historie, ovládání, nastavení, aplikace.",
  bloky: [
    {
      nadpis: "Úvod – charakteristika mobilních OS, ARM a SoC",
      minuty: 1,
      body: [
        "Specifika mobilního operačního systému: řídí hardware chytrého telefonu či tabletu za zcela jiných podmínek než desktopový OS – musí šetřit baterii, bránit přehřívání bez ventilátoru, obsluhovat desítky senzorů, udržovat stálé bezdrátové připojení a reagovat plynule na dotykové ovládání.",
        "Architektura `ARM64` (`AArch64`) a koncept `SoC`: mobilní zařízení opustila energeticky náročnou architekturu x86 ve prospěch instrukční sady `ARM` (RISC); celý výpočetní systém je integrován na jediném čipu `SoC` (*System on a Chip*), který spojuje výkonná i úsporná jádra CPU (`big.LITTLE`), GPU, jednotku `NPU` pro lokální AI, modem `5G`, obrazový procesor `ISP` i paměťový řadič.",
        "Bezpečnostní a paměťový subsystém: čipy používají rychlou energeticky úspornou paměť `LPDDR5X`, flash úložiště `UFS` nebo `NVMe` a vyhrazený hardwarový bezpečnostní čip (`Titan M2` v Pixelech, `Knox Vault`, `Secure Enclave` v iPhonech) pro uložení biometrických dat a šifrovacích klíčů.",
        "Rozložení sil na trhu (duopol): světovému trhu mobilních OS dnes prakticky vládnou dvě platformy – otevřenější `Android` od Googlu s podílem okolo 70 % a uzavřený `iOS` od Applu s téměř celým zbytkem trhu (v České republice drží Android zhruba tři čtvrtiny uživatelů).",
        "Osnova vystoupení: projdu historii od prvních komunikátorů až po verze `Android 17` a `iOS 27` z roku 2026, porovnám architekturu Androidu a iOS, vysvětlím dotykové ovládání, systémová nastavení, distribuci aplikací včetně `DMA` a na závěr bezpečnost i podnikovou správu `MDM`."
      ],
      priklady: [
        "Zjištění přesné verze OS a jádra v telefonu: na Androidu v `Nastavení → Informace o telefonu → Informace o softwaru` zjistíte verzi Androidu, úroveň bezpečnostní záplaty i verzi linuxového jádra; na iPhonu totéž ukáže `Nastavení → Obecné → Informace`.",
        "Příklad moderního `SoC`: čip `Apple A19/A20` nebo `Qualcomm Snapdragon 8 Elite` kombinuje na ploše nehtu CPU, GPU, neurální koprocesor `NPU` (desítky TOPS pro zpracování řeči a fotek bez cloudu), 5G modem a šifrovací koprocesor."
      ]
    },
    {
      nadpis: "Historie mobilních systémů a aktuální verze (2026)",
      minuty: 2.5,
      body: [
        "První komunikátory a éra PDA (1994–2006): za první smartphone se považuje `IBM Simon` (1994) s dotykovým displejem a stylusem; následovala kapesní `PDA` s `Palm OS` (1996), legendární komunikátor `Nokia 9000` (1996), systémy `Psion EPOC` → `Symbian OS` (dlouho lídr trhu tlačítkových telefonů Nokia), `Windows CE` / `Windows Mobile` a firemní `BlackBerry OS` se šifrovaným push e-mailem a QWERTY klávesnicí.",
        "Zlomový rok 2007 a nástup `iOS`: Steve Jobs představil v lednu 2007 první `iPhone` s kapacitním multidotykovým displejem ovládaným prsty bez stylusu a fyzické klávesnice; systém původně nazvaný `iPhone OS` se v roce 2010 přejmenoval na `iOS` a v červenci 2008 spustil obchod `App Store`.",
        "Zrod a vzestup `Androidu` (2003–2015): firmu Android Inc. založil Andy Rubin v roce 2003, v roce 2005 ji koupil `Google` a roku 2007 vytvořil konsorcium `Open Handset Alliance`; první telefon `HTC Dream` (`T-Mobile G1`) s `Androidem 1.0` vyšel v říjnu 2008, `Android Market` se roku 2012 přejmenoval na `Google Play` a systém získal výrazný design `Material Design` (Android 5) i oprávnění za běhu (Android 6).",
        "Vývoj verzí Androidu až po současnost (2026): do verze `9 Pie` nesly veřejná jména podle sladkostí (`Cupcake` až `Pie`), od roku 2019 přešel Google k číslům (`Android 10`–`15`); `Android 16` (*Baklava*, jádro Linux `6.12`) vyšel v červnu 2025 a nejnovější `Android 17` (*Cinnamon Bun*) byl vydán v červnu 2026 s důrazem na rychlejší multitasking a umělou inteligenci.",
        "Číslování `iOS` podle kalendářního roku (2025–2026): po verzi `iOS 18` (2024) Apple na konferenci WWDC 2025 sjednotil pojmenování všech svých systémů (`iOS`, `iPadOS`, `macOS`, `watchOS`) podle nadcházejícího roku – na podzim 2025 vyšel `iOS 26` s velkou vizuální obměnou a 14. září 2026 aktuální `iOS 27` zaměřený na novou generaci `Apple Intelligence` a konverzační `Siri AI`.",
        "Ústup tradičních rivalů a okrajové alternativy: `Symbian` i `Nokia` ztratily trh kolem let 2012–2013, `Windows Phone` / `Windows 10 Mobile` Microsoft ukončil v roce 2019 a `BlackBerry OS` skončil v roce 2022; vedle duopolu dnes existuje `HarmonyOS` (Huawei po amerických sankcích), `KaiOS` pro tlačítkové telefony, bezpečnostní `GrapheneOS` a mobilní Linux (`postmarketOS`, `Sailfish OS`)."
      ],
      priklady: [
        "Časová osa milníků: `1994` IBM Simon → `2007` iPhone a iPhone OS → `2008` App Store a HTC Dream (Android 1.0) → `2015` Android 6 (oprávnění za běhu) → `2024` iOS 17.4 (EU DMA) → `2025` Android 16 a iOS 26 → `2026` Android 17 a iOS 27.",
        "Zásadní změny na iPhonu v EU a v názvosloví: od `iOS 17.4` (březen 2024) musel Apple v EU povolit alternativní obchody aplikací a od roku 2025 přeskočil číslování z `iOS 18` rovnou na `iOS 26` a `iOS 27`."
      ]
    },
    {
      nadpis: "Architektura a srovnání Android × iOS",
      minuty: 2,
      body: [
        "Vrstvená architektura `Androidu`: základ tvoří upravené jádro `Linux`, nad ním leží vrstva abstrakce hardwaru `HAL` oddělená od systému díky iniciativě `Project Treble` (2017) pro snazší aktualizace, běhové prostředí `ART` (*Android Runtime* kombinující AOT a JIT kompilaci bajtkódu) a aplikační framework pro jazyky `Kotlin` a `Java`.",
        "Otevřený základ `AOSP` vs. služby Googlu (`GMS`): jádro i základ `AOSP` (*Android Open Source Project*, licence Apache 2.0) může kdokoli zdarma upravit, proto výrobci přidávají vlastní grafické nadstavby (`One UI` u Samsungu, `HyperOS` u Xiaomi, `OxygenOS`), zatímco obchod Google Play a Mapy jsou součástí licencovaného balíku `GMS`.",
        "Architektura systému `iOS`: uzavřený proprietární systém postavený na hybridním jádře `XNU` (základ `Darwin` sdílený s `macOS`), grafickém rozhraní `Metal` a aplikacích psaných nativně v jazyce `Swift` (dříve `Objective-C`); běží výhradně na hardwaru navrženém samotným Applem.",
        "Dopad architektury na výkon a aktualizace: těsné propojení čipů Apple Silicon a iOS zaručuje vysokou efektivitu při menší kapacitě RAM a jednotné vydání aktualizací `OTA` (*Over-The-Air*) pro všechny podporované iPhony v jeden den (obvykle 6–7 let podpory); u Androidu délka podpory závisí na výrobci (Google Pixel a vlajkový Samsung až 7 let, levné modely 2–3 roky), ale modularizace `Project Mainline` umožňuje Googlu aktualizovat kritické části přímo přes Google Play.",
        "Ekosystém odvozených platforem: obě rodiny pohánějí i další chytrá zařízení – chytré hodinky (`Wear OS` vs. `watchOS`), automobilové systémy (`Android Auto` vs. `Apple CarPlay`) a televizní platformy (`Android TV` / `Google TV` vs. `tvOS`).",
        "Shrnutí hlavních rozdílů pro praxi: `Android` vítězí výběrem hardwaru v každé cenové kategorii, volností úprav (vlastní spouštěče, správce souborů, USB mass storage) a otevřeností instalací; `iOS` vyniká jednotností prostředí, dlouhou zůstatkovou hodnotou, přísnou kontrolou soukromí a provázaností s Macy a iPady."
      ],
      priklady: [
        "Rozdíl `AOSP` a `GMS` na příkladu Huawei: telefony Huawei nadále používají otevřený základ Androidu (nebo vlastní systém HarmonyOS), ale bez americké licence `GMS` nemají obchod Google Play ani Gmail a nahrazují je sadou `HMS` a `AppGallery`.",
        "Fragmentace vs. jednota aktualizací: když Apple 14. září 2026 vydal `iOS 27`, během týdnů na něj přešla většina kompatibilních iPhonů od řady 11 výše, zatímco u Androidu každý výrobce nejprve aktualizuje svou nadstavbu (např. Samsung `One UI 9`)."
      ]
    },
    {
      nadpis: "Ovládání, gesta, senzory a přístupnost",
      minuty: 2,
      body: [
        "Kapacitní multidotykový displej a gesta: obrazovka rozpoznává více prstů současně a ovládá se sadou intuitivních gest – klepnutí (`tap`), dvojité klepnutí, dlouhé podržení (`long press`) pro kontextové menu, posouvání (`swipe`/`scroll`) a roztažení či sevření dvěma prsty (`pinch-to-zoom`).",
        "Systémová navigace: moderní `Android` i `iOS` staví na celoobrazovkových gestech (přejetí od spodního okraje domů, podržení v polovině obrazovky pro přepínač aplikací, přejetí z bočního okraje krok zpět – na Androidu lze stále přepnout na klasická tři tlačítka `Zpět`, `Domů`, `Přehled`).",
        "Domovská obrazovka, oznámení a widgety: pracovní plocha sdružuje ikony, složky a interaktivní `widgety`; tažením shora se vysouvá centrum oznámení a panel `Rychlá nastavení` (Android) nebo `Ovládací centrum` (iOS, kde výřez displeje doplňuje živý panel `Dynamic Island`).",
        "Displej, haptika a sada senzorů: adaptivní `LTPO` displeje mění obnovovací frekvenci (`1–120 Hz`) pro plynulost i úsporu, lineární motorky zajišťují přesnou haptickou odezvu a akcelerometr, gyroskop, magnetometr (kompas), barometr, čidlo přiblížení (zhasne displej u ucha) i senzor jasu umožňují navigaci, krokoměr i automatické otáčení.",
        "Multitasking, klávesnice a hlasoví asistenti: Android podporuje rozdělenou obrazovku pro dvě aplikace, plovoucí okna a oba systémy umí obraz v obraze (`PiP`); virtuální klávesnice nabízejí psaní tažením (`swipe typing`), predikci a hlasové diktování napojené na asistenty `Gemini` / `Google Asistent` a `Siri`.",
        "Přístupnost v kapse (`TalkBack` a `VoiceOver`): oba mobilní systémy mají špičkovou vestavěnou podporu pro handicapované přímo v základním nastavení – hlasové čtečky `TalkBack` (Android) a `VoiceOver` (iOS) se speciálními dotykovými gesty, zvětšení lupy, živé titulky, naslouchátka přes Bluetooth i ovládání externím spínačem."
      ],
      priklady: [
        "Snímek obrazovky a vynucený restart: na Androidu `Napájení + Snížení hlasitosti`, na iPhonu s Face ID `Boční tlačítko + Zvýšení hlasitosti`; při úplném zatuhnutí iPhonu funguje rychlé stisknutí Zvýšení hlasitosti, Snížení hlasitosti a dlouhé držení Bočního tlačitka.",
        "Rychlá gesta pro produktivitu: přejetí prstem vodorovně po spodní navigační liště okamžitě přepíná mezi naposledy použitými aplikacemi bez nutnosti otevírat celý přepínač."
      ]
    },
    {
      nadpis: "Nastavení systému, připojení, baterie a zálohování",
      minuty: 2.5,
      body: [
        "Bezdrátová připojení a mobilní sítě: v nastavení se spravuje `Wi-Fi` (`6E`/`7`), mobilní data (`5G`, `VoLTE`/`VoWiFi` hovory přes Wi-Fi/LTE, datový limit, `APN` operátora, roaming), moderní virtuální `eSIM` vedle fyzické SIM, `Bluetooth`, `režim Letadlo`, `NFC` pro bezkontaktní platby (`Google Peněženka`, `Apple Pay`) a sdílení internetu (`hotspot` a USB tethering).",
        "Síťové soukromí (`VPN` a privátní `DNS`): oba systémy umožňují nastavit šifrované připojení `VPN` a v Androidu lze přímo v nastavení sítě zapnout `Soukromý DNS` (`DNS-over-TLS`, např. `dns.quad9.net`) pro ochranu před odposlechem dotazů na veřejné Wi-Fi.",
        "Zobrazení, zvuk a režimy soustředění: uživatel reguluje jas, tmavý režim šetřící energii na `OLED` panelech, velikost písma, frekvenci displeje a profily `Nerušit` / `Soustředění` (iOS) potlačující vybrané notifikace v práci, ve škole nebo během spánku.",
        "Správa baterie a optimalizace životnosti: mobilní OS přísně omezuje běh aplikací na pozadí (režim `Doze` na Androidu uspává síť i úlohy při nečinnosti), ukazuje graf spotřeby podle aplikací a nabízí `Adaptivní nabíjení` či limit nabití na `80 %` pro zpomalení chemického stárnutí akumulátoru.",
        "Účty, zálohování a přenos na nový telefon: systém je svázán s účtem `Google` nebo `Apple Účet` (`iCloud`), kam automaticky zálohuje kontakty, fotky, zprávy, nastavení i data aplikací (`Google One` / `iCloud`); při výměně zařízení přenesou data bezdrátové průvodce nebo propojení kabelem `USB-C`.",
        "Zámek aktivace a vyhledání ztraceného telefonu: s účtem je spjatá funkce `Najít moje zařízení` (*Find My Device* / Apple *Najít*) pro prozvonění, lokalizaci i vzdálené vymazání a ochrana proti krádeži `FRP` (*Factory Reset Protection*) či `Zámek aktivace` – po neautorizovaném továrním resetu bez původního hesla telefon nelze aktivovat.",
        "Pokročilé možnosti a digitální rovnováha: na Androidu se sedminásobným klepnutím na `Číslo sestavení` odemknou `Možnosti pro vývojáře` (včetně `Ladění USB` pro komunikaci s `ADB`); rodiče i uživatelé mají k dispozici `Digitální pohodu` a `Čas u obrazovky` pro limity aplikací a rodičovskou kontrolu."
      ],
      priklady: [
        "Zapnutí soukromého DNS na Androidu: `Nastavení → Síť a internet → Soukromý DNS → Název hostitele poskytovatele → one.one.one.one` šifruje DNS dotazy systému bez instalace aplikace.",
        "Postup před prodejem nebo reklamací telefonu: nejprve ověřte aktuální zálohu v cloudu, poté se ručně odhlaste z účtu Google/Apple (tím vypnete zámek aktivace `FRP` / `Najít`) a teprve pak spusťte `Obnovení továrního nastavení`.",
        "Povolení nástrojů pro vývojáře (`ADB`): v `Nastavení → O telefonu` 7× klepněte na `Číslo sestavení`, zadejte PIN zámku a v nové nabídce `Možnosti pro vývojáře` zapněte `Ladění USB` pro přenos souborů či logování (`adb logcat`) z PC."
      ]
    },
    {
      nadpis: "Aplikace, obchody, APK/AAB/IPA a sandbox",
      minuty: 2.5,
      body: [
        "Oficiální obchody a kontrola škodlivého kódu: hlavními zdroji jsou `Google Play` (automatický skener `Google Play Protect` prověřující aplikace v cloudu i lokálně) a `App Store` s přísným předběžným schvalováním (`App Review`), doplněné obchody výrobců (`Samsung Galaxy Store`, `Huawei AppGallery`) či katalogem otevřeného softwaru `F-Droid`.",
        "Instalační formáty (`APK`, `AAB`, `IPA`): Android historicky používá balíky `APK`, avšak na Google Play se dnes nahrává modulární `AAB` (*Android App Bundle*), z něhož obchod vygeneruje pro konkrétní telefon jen potřebnou architekturu a rozlišení (menší stahování); iOS využívá formát `IPA`.",
        "Sideloading a dopad zákona `DMA` v EU: Android vždy dovoloval instalovat `APK` mimo obchod po udělení výjimky konkrétnímu zdroji (`Instalovat neznámé aplikace`), zatímco iOS byl přísně uzavřen do vydání `iOS 17.4` (2024), kdy evropský `Zákon o digitálních trzích` (`DMA`) donutil Apple povolit v EU alternativní obchody (`AltStore PAL`, `Epic Games Store`) a instalaci z webu vývojářů pod podmínkou Apple `notarizace` (kontroly podpisu a malwaru).",
        "Vývoj aplikací a progresivní web (`PWA`): nativní aplikace pro Android vznikají v `Android Studiu` (jazyk `Kotlin`, rozhraní `Jetpack Compose`), pro iOS v `Xcode` na macOS (`Swift`, `SwiftUI`), přičemž pro obě platformy najednou se používají multiplatformní frameworky `Flutter` a `React Native` nebo webové `PWA` instalovatelné z prohlížeče.",
        "Izolace v `sandboxu`: z bezpečnostních důvodů běží každá mobilní aplikace ve vlastním izolovaném pískovišti – na Androidu dostane vlastní linuxové `UID` a soukromý datový adresář, na iOS vlastní kontejner – takže bez výslovného souhlasu nemůže číst soubory ani hesla jiné aplikace.",
        "Systém oprávnění a soukromí: citlivé zdroje (poloha, fotoaparát, mikrofon, kontakty, soubory, oznámení) vyžadují výslovné potvrzení uživatele za běhu (od Androidu 6 a v iOS), přičemž lze povolit přístup `Jen při používání aplikace`, `Pouze tentokrát` nebo sdílet jen `přibližnou polohu`; aktivní kameru a mikrofon hlásí barevný indikátor v rohu displeje.",
        "Správa aplikací a modely zpoplatnění: v nastavení lze u aplikací vymazat mezipaměť (`cache`), smazat data, zakázat běh na pozadí nebo aplikaci odinstalovat; obchodní modely zahrnují placené aplikace, freemium s nákupy v aplikaci, předplatné a reklamy (poplatek obchodu bývá 15–30 %)."
      ],
      priklady: [
        "Bezpečné omezení citlivých oprávnění: v `Nastavení → Aplikace → vybraná aplikace → Oprávnění` přepněte u sociálních sítí či her `Poloha` na `Pouze přibližná` a `Mikrofon` na `Vždy se zeptat`.",
        "Rozdíl `APK` vs. `AAB` v praxi: univerzální `APK` obsahuje knihovny pro ARMv7, ARM64 i grafiku všech rozlišení (např. 120 MB), zatímco distribuce z `AAB` pošle konkrétnímu telefonu jen jeho část (např. 45 MB).",
        "Ukázka EU DMA v praxi na iPhonu: uživatel žijící v ČR (EU) si může na iOS 26/27 nainstalovat z webu alternativní obchod `AltStore PAL` a skrze něj instalovat i aplikace, které by pravidla App Store dříve nepovolila (např. emulátor `UTM`)."
      ]
    },
    {
      nadpis: "Bezpečnost, biometrika, MDM a rizika",
      minuty: 1.5,
      body: [
        "Šifrování a autentizace (`FBE`, biometrika, `Passkeys`): moderní Android i iOS mají povinně zapnuté souborové šifrování `FBE` (*File-Based Encryption*), které odemyká klíče vázané na zámek obrazovky (silný PIN/heslo, otisk prstu či 3D sken obličeje `Face ID`); klasická hesla k webům postupně nahrazují bezheslové přístupové klíče `Passkeys` chráněné biometrikou.",
        "Nejčastější hrozby pro uživatele: hlavní riziko představuje malware v neoficiálních `APK` souborech z internetu (podle analýz výrazně častější než v Google Play), podvodné SMS (`smishing` typu „nedoručený balík“ či falešné bankovnictví), `phishing` přes QR kódy, šmírovací `stalkerware` a neaktualizované telefony bez záplat.",
        "Obrana v každodenním provozu: zásadní je stahovat aplikace z oficiálních obchodů, instalovat měsíční bezpečnostní aktualizace, chránit účty dvoufázovým ověřením (`2FA` – autentizační aplikace místo SMS), sledovat oprávnění a nezapojovat se do nešifrovaných veřejných Wi-Fi bez VPN.",
        "Rizika zásahů do systému (`Root` a `Jailbreak`): získání plných práv `root` na Androidu nebo prolomení omezení iOS (`jailbreak`) sice odemyká systémové úpravy, ale vypíná ochranu sandboxu i ověřování integrity (`Play Integrity`), ruší záruku a blokuje bankovní aplikace i mobilní platby.",
        "Podniková správa zařízení (`MDM`): firmy a školy nasazují nástroje `MDM` (*Mobile Device Management* – např. Microsoft Intune, Jamf), které pomocí `Android Enterprise` nebo `Apple Business/School Manager` oddělují šifrovaný pracovní profil od soukromých dat a při odchodu zaměstnance či ztrátě telefonu na dálku vymažou jen firemní kontejner.",
        "Zálohování a obnova po incidentu: při napadení nebo ztrátě zařízení chrání uživatele kombinace vzdáleného vymazání přes `Najít`, okamžité změny hesel k hlavnímu účtu Google/Apple a následného obnovení dat z pravidelné zálohy."
      ],
      priklady: [
        "Odlišení podvodného `smishingu` v praxi: přijde-li SMS s neznámým zkráceným odkazem na „doplatek cla“ nebo „zablokovaný bankovní účet“, na odkaz neklikejte, neinstalujte žádné nabízené `.apk` „pro sledování zásilky“ a stav ověřte přímo v oficiální aplikaci banky či přepravce.",
        "Pracovní profil v `Android Enterprise`: firemní aplikace (Outlook, Teams) dostanou ikonku s malým kufříkem, používají samostatné úložiště i klávesnici bez možnosti kopírovat firemní dokumenty do soukromého WhatsAppu."
      ]
    },
    {
      nadpis: "Závěr",
      minuty: 1,
      body: [
        "Evoluce a duopol platforem: mobilní OS ušly cestu od jednoúčelových `PDA` a `Symbianu` přes přelomový `iPhone` (2007) a první `Android` (2008) až po aktuální verze `Android 17` a `iOS 27` (2026) postavené na úsporných čipech `ARM64` `SoC`.",
        "Dvě rozdílné filozofie: `Android` sází na otevřený základ `AOSP`, jádro Linux a širokou nabídku výrobců, zatímco `iOS` staví na uzavřené integraci hardwaru Apple, jádře `XNU` a jednotných dlouhodobých aktualizacích.",
        "Jednotné ovládání a ergonomie: intuitivní multidotyková gesta, widgety, notifikační panely, hlasoví asistenti i vestavěné čtečky `TalkBack` a `VoiceOver` zpřístupňují chytré telefony téměř každému.",
        "Ekonomika a bezpečnost aplikací: izolace v `sandboxu`, oprávnění udělovaná za běhu a distribuce přes ověřené obchody (`Google Play`, `App Store`, v EU nově regulované `DMA`) minimalizují dopady případného chybného kódu.",
        "Zásady bezpečného používání: základním návykem každého uživatele by měly být pravidelné aktualizace systému, silný zámek obrazovky s biometrikou, kontrola oprávnění aplikací, zálohování a obezřetnost před sideloadingem i podvodnými zprávami."
      ],
      priklady: []
    }
  ],
  doplnujici: [
    "Proč mobilní zařízení používají architekturu `ARM64` a čipy typu `SoC` místo klasických desktopových procesorů x86 a jaké hlavní jednotky v moderním SoC najdeme?",
    "Porovnejte `Android` a `iOS` z hlediska jádra (`Linux` + `ART` vs. `XNU`), otevřenosti zdrojového kódu (`AOSP` + `GMS`), délky aktualizací a nadstaveb výrobců.",
    "Co je `sandbox` aplikací, jak se vyvinula oprávnění aplikací od verze Android 6 a jak funguje `File-Based Encryption` (`FBE`)?",
    "Vysvětlete rozdíl mezi formáty `APK`, `AAB` (*Android App Bundle*) a `IPA` a popište, jak nařízení `DMA` v EU od roku 2024 změnilo `sideloading` na iOS.",
    "Co znamenají pojmy `root` (Android) a `jailbreak` (iOS), jaké technické mechanismy obcházejí a proč kvůli nim přestávají fungovat bankovní aplikace?",
    "Jak bezpečně připravíte telefon před prodejem jinému majiteli (záloha, odhlášení účtu, `FRP` / `Zámek aktivace`) a jak ve firmách funguje oddělený pracovní profil přes `MDM`?"
  ]
});
