/* Přehled klíčových příkazů, konfiguračních souborů a cest pro předmět OS (záložka Příkazy). */
window.OS_COMMANDS = [
  /* ============================ Windows CMD (16) ============================ */
  {
    id: 'cmd-sfc-scannow',
    cat: 'Windows CMD',
    qid: 16,
    cmd: 'sfc /scannow',
    desc: 'Zkontroluje integritu chráněných systémových souborů Windows a poškozené soubory opraví z úložiště WinSxS.',
    note: 'Spouštějte v terminálu správce; při poškození samotné mezipaměti WinSxS nejprve použijte DISM /Online /Cleanup-Image /RestoreHealth.'
  },
  {
    id: 'cmd-dism-restorehealth',
    cat: 'Windows CMD',
    qid: 13,
    cmd: 'DISM /Online /Cleanup-Image /RestoreHealth',
    desc: 'Opraví poškozené úložiště systémových komponent WinSxS v běžících Windows pomocí služby Windows Update.',
    note: 'Pro pouhou rychlou kontrolu bez stahování slouží /CheckHealth nebo důkladnější /ScanHealth.'
  },
  {
    id: 'cmd-chkdsk-f',
    cat: 'Windows CMD',
    qid: 2,
    cmd: 'chkdsk C: /f',
    desc: 'Zkontroluje souborový systém NTFS včetně tabulky MFT a opraví logické chyby na jednotce C:.',
    note: 'Přepínač /r navíc vyhledá a označí vadné sektory; u uzamčeného svazku naplánuje kontrolu před startem.'
  },
  {
    id: 'cmd-robocopy-mir',
    cat: 'Windows CMD',
    qid: 5,
    cmd: 'robocopy C:\\Data E:\\Zaloha /MIR /R:2 /W:5',
    desc: 'Zrcadlí obsah složky včetně podadresářů se dvěma pokusy o opakování a pětisekundovou prodlevou.',
    note: 'Pozor: přepínač /MIR smaže v cíli soubory odstraněné ze zdroje; /MT:8 zapne vícevláknový přenos.'
  },
  {
    id: 'cmd-diskpart',
    cat: 'Windows CMD',
    qid: 12,
    cmd: 'diskpart',
    desc: 'Spustí interaktivní konzolový nástroj pro správu disků, tabulek oddílů MBR a GPT i jednotlivých svazků.',
    note: 'Základní sled příkazů: list disk, select disk N, clean, convert gpt, create partition primary, format fs=ntfs quick.'
  },
  {
    id: 'cmd-mbr2gpt',
    cat: 'Windows CMD',
    qid: 12,
    cmd: 'mbr2gpt /convert /allowFullOS',
    desc: 'Převede systémový disk z tabulky oddílů MBR na GPT bez ztráty dat přímo z běžících Windows.',
    note: 'Před převodem ověřte splnění podmínek příkazem mbr2gpt /validate /allowFullOS; nutné pro UEFI a Secure Boot.'
  },
  {
    id: 'cmd-defrag-o',
    cat: 'Windows CMD',
    qid: 16,
    cmd: 'defrag C: /O /V',
    desc: 'Provede optimalizaci jednotky C: podle typu média (defragmentace HDD, TRIM na SSD) s podrobným výpisem.',
    note: 'Přepínač /A provede pouze analýzu a /L vynutí příkaz TRIM na SSD; defragmentace HDD vyžaduje aspoň 15 % volného místa.'
  },
  {
    id: 'cmd-manage-bde-status',
    cat: 'Windows CMD',
    qid: 10,
    cmd: 'manage-bde -status',
    desc: 'Vypíše stav šifrování BitLocker na všech jednotkách, použitý algoritmus a metody ochrany klíče.',
    note: 'Identifikátor a 48místné obnovovací heslo zobrazí příkaz manage-bde -protectors -get C: v terminálu správce.'
  },
  {
    id: 'cmd-ipconfig-all',
    cat: 'Windows CMD',
    qid: 15,
    cmd: 'ipconfig /all',
    desc: 'Zobrazí kompletní síťovou konfiguraci všech adaptérů včetně IP adresy, masky, brány, DNS, DHCP a MAC adresy.',
    note: 'K obnovení DHCP adresy slouží /release a /renew; mezipaměť DNS vymaže ipconfig /flushdns.'
  },
  {
    id: 'cmd-tracert',
    cat: 'Windows CMD',
    qid: 15,
    cmd: 'tracert 8.8.8.8',
    desc: 'Sleduje trasu paketů po jednotlivých směrovačích (hopech) k cílové adrese a měří jejich odezvu.',
    note: 'Využívá ICMP Echo s postupně rostoucím TTL; pro dlouhodobé měření ztrát paketů slouží pathping.'
  },
  {
    id: 'cmd-netstat-ano',
    cat: 'Windows CMD',
    qid: 15,
    cmd: 'netstat -ano',
    desc: 'Vypíše aktivní síťová spojení i naslouchající porty (-a), číselné adresy (-n) a PID vlastnícího procesu (-o).',
    note: 'Podle vypsaného PID v posledním sloupci snadno dohledáte konkrétní proces v tasklist nebo ve Správci úloh.'
  },
  {
    id: 'cmd-nslookup',
    cat: 'Windows CMD',
    qid: 15,
    cmd: 'nslookup seznam.cz',
    desc: 'Dotáže se nakonfigurovaného DNS serveru na překlad doménového jména na IP adresu.',
    note: 'Volitelný druhý argument určí jiný DNS server pro ověření, například nslookup seznam.cz 1.1.1.1.'
  },
  {
    id: 'cmd-netsh-wlan',
    cat: 'Windows CMD',
    qid: 15,
    cmd: 'netsh wlan show profiles',
    desc: 'Zobrazí seznam uložených bezdrátových profilů Wi-Fi v počítači.',
    note: 'Uložené heslo zobrazí netsh wlan show profile name="NazevSite" key=clear; síťový zásobník opraví netsh winsock reset.'
  },
  {
    id: 'cmd-taskkill-im',
    cat: 'Windows CMD',
    qid: 1,
    cmd: 'taskkill /IM notepad.exe /F',
    desc: 'Vynuceně (/F) ukončí běžící proces podle názvu spustitelného souboru (/IM).',
    note: 'Seznam běžících procesů a jejich PID vypíše tasklist; ukončení podle čísla procesu používá parametr /PID.'
  },
  {
    id: 'cmd-systeminfo',
    cat: 'Windows CMD',
    qid: 14,
    cmd: 'systeminfo',
    desc: 'Vypíše souhrnné údaje o verzi a sestavení OS, čase startu, procesoru, RAM, záplatách a síťových kartách.',
    note: 'Zkrácený grafický přehled s edicí a číslem sestavení (např. 26H2) zobrazí příkaz winver.'
  },
  {
    id: 'cmd-winget-upgrade',
    cat: 'Windows CMD',
    qid: 8,
    cmd: 'winget upgrade --all',
    desc: 'Hromadně aktualizuje nainstalované aplikace v systému pomocí vestavěného správce balíčků Windows.',
    note: 'Vyhledání nového programu provede winget search nazev, instalaci pak winget install ID.'
  },

  /* ============================ PowerShell (16) ============================ */
  {
    id: 'ps-get-process',
    cat: 'PowerShell',
    qid: 16,
    cmd: 'Get-Process',
    desc: 'Vrátí objekty všech běžících procesů včetně názvu, PID, spotřeby času CPU a operační paměti.',
    note: 'Zamrzlý proces lze ukončit rutinou Stop-Process -Name notepad -Force nebo podle čísla parametrem -Id.'
  },
  {
    id: 'ps-get-service',
    cat: 'PowerShell',
    qid: 16,
    cmd: 'Get-Service',
    desc: 'Vypíše všechny systémové služby Windows a jejich aktuální stav (Running nebo Stopped).',
    note: 'Konkrétní službu lze vybrat přímo názvem, například Get-Service wuauserv.'
  },
  {
    id: 'ps-get-childitem',
    cat: 'PowerShell',
    qid: 1,
    cmd: 'Get-ChildItem',
    desc: 'Vypíše soubory a podsložky v adresáři nebo klíče ve větvích registru (objektová obdoba dir a ls).',
    note: 'Parametr -Recurse prohledá podsložky a -Force zobrazí i skryté a systémové položky.'
  },
  {
    id: 'ps-restart-service',
    cat: 'PowerShell',
    qid: 14,
    cmd: 'Restart-Service -Name Spooler',
    desc: 'Zastaví a znovu spustí zadanou službu Windows (zde službu zařazování tisku Print Spooler).',
    note: 'Typ spouštění služby mění rutina Set-Service -Name Spooler -StartupType Automatic.'
  },
  {
    id: 'ps-get-winevent',
    cat: 'PowerShell',
    qid: 14,
    cmd: "Get-WinEvent -FilterHashtable @{LogName='Security'; ID=4625} -MaxEvents 5",
    desc: 'Vyhledá v bezpečnostním protokolu událostí posledních pět záznamů s ID 4625 (neúspěšné přihlášení).',
    note: 'Moderní náhrada za starší Get-EventLog; podporuje rychlé filtrování v tabulce FilterHashtable.'
  },
  {
    id: 'ps-get-ciminstance',
    cat: 'PowerShell',
    qid: 14,
    cmd: 'Get-CimInstance Win32_BIOS',
    desc: 'Načte podrobné hardwarové údaje o firmwaru BIOS/UEFI a sériovém čísle desky přes rozhraní CIM.',
    note: 'Nahrazuje zastaralý nástroj wmic; užitečné jsou také třídy Win32_Processor a Win32_OperatingSystem.'
  },
  {
    id: 'ps-get-computerinfo',
    cat: 'PowerShell',
    qid: 14,
    cmd: 'Get-ComputerInfo',
    desc: 'Vypíše ucelený souhrn vlastností operačního systému, hardwaru, BIOSu a nainstalovaných aktualizací.',
    note: 'Objektový výstup lze snadno převést do souborů JSON nebo CSV pro technickou dokumentaci.'
  },
  {
    id: 'ps-get-physicaldisk',
    cat: 'PowerShell',
    qid: 16,
    cmd: 'Get-PhysicalDisk',
    desc: 'Zobrazí fyzické disky v počítači včetně typu média (SSD nebo HDD), velikosti a stavu zdraví.',
    note: 'Sloupec HealthStatus Healthy a správný MediaType ověřují správnou detekci SSD pro příkaz TRIM.'
  },
  {
    id: 'ps-get-disk',
    cat: 'PowerShell',
    qid: 12,
    cmd: 'Get-Disk',
    desc: 'Vypíše přehled logických disků, velikostí, stavu online a použité tabulky oddílů (GPT nebo MBR).',
    note: 'Navazující rutina Get-Partition zobrazí konkrétní oddíly včetně skrytého oddílu EFI a WinRE.'
  },
  {
    id: 'ps-get-netadapter',
    cat: 'PowerShell',
    qid: 15,
    cmd: 'Get-NetAdapter',
    desc: 'Zobrazí seznam síťových adaptérů, jejich stav připojení (Up), rychlost linky a MAC adresu.',
    note: 'Získaný index rozhraní ifIndex lze využít v dalších síťových rutinách modulu NetTCPIP.'
  },
  {
    id: 'ps-get-netipaddress',
    cat: 'PowerShell',
    qid: 15,
    cmd: 'Get-NetIPAddress',
    desc: 'Vypíše přiřazené IPv4 a IPv6 adresy všech rozhraní včetně délky masky (PrefixLength).',
    note: 'Otevřená spojení a naslouchající porty v PowerShellu přehledně vypisuje Get-NetTCPConnection.'
  },
  {
    id: 'ps-test-netconnection',
    cat: 'PowerShell',
    qid: 15,
    cmd: 'Test-NetConnection 192.168.1.10 -Port 3389',
    desc: 'Otestuje dostupnost hostitele (ICMP ping) i prostupnost konkrétního TCP portu (zde RDP 3389).',
    note: 'Výsledek TcpTestSucceeded True potvrzuje, že cílová služba naslouchá a není blokována firewallem.'
  },
  {
    id: 'ps-resolve-dnsname',
    cat: 'PowerShell',
    qid: 15,
    cmd: 'Resolve-DnsName seznam.cz',
    desc: 'Provede DNS překlad doménového jména na záznamy A/AAAA přímo jako objekt PowerShellu.',
    note: 'Přepínačem -Type MX nebo -Server 1.1.1.1 lze dotazovat konkrétní DNS záznamy a servery.'
  },
  {
    id: 'ps-get-localuser',
    cat: 'PowerShell',
    qid: 9,
    cmd: 'Get-LocalUser',
    desc: 'Vypíše lokální uživatelské účty v systému Windows včetně stavu povolení účtu.',
    note: 'Pro vytváření účtů a přidávání do skupin slouží rutiny New-LocalUser a Add-LocalGroupMember.'
  },
  {
    id: 'ps-get-itemproperty',
    cat: 'PowerShell',
    qid: 4,
    cmd: 'Get-ItemProperty "HKLM:\\SOFTWARE\\Microsoft\\Windows NT\\CurrentVersion"',
    desc: 'Přečte hodnoty klíče v registru Windows (zde edici, verzi a číslo sestavení systému).',
    note: 'PowerShell přistupuje k registrům jako k diskům (HKLM:, HKCU:); hodnoty upravuje rutina Set-ItemProperty.'
  },
  {
    id: 'ps-get-mpcomputerstatus',
    cat: 'PowerShell',
    qid: 10,
    cmd: 'Get-MpComputerStatus',
    desc: 'Zobrazí stav ochrany Microsoft Defender Antivirus, stáří virových definic a aktivní štíty.',
    note: 'Rychlou antivirovou kontrolu z PowerShellu spustí rutina Start-MpScan -ScanType QuickScan.'
  },

  /* ============================ Linux Bash (16) ============================ */
  {
    id: 'bash-ls-lah',
    cat: 'Linux Bash',
    qid: 18,
    cmd: 'ls -lah',
    desc: 'Vypíše obsah adresáře v podrobném formátu (-l) včetně skrytých souborů (-a) a čitelných velikostí (-h).',
    note: 'První znak řádku určuje typ položky (- soubor, d adresář, l odkaz), následuje 9 znaků práv rwx.'
  },
  {
    id: 'bash-chmod-750',
    cat: 'Linux Bash',
    qid: 18,
    cmd: 'chmod 750 skript.sh',
    desc: 'Nastaví přístupová práva v osmičkovém tvaru: vlastník rwx (7), skupina r-x (5), ostatní bez práv (0).',
    note: 'Váhy práv jsou r=4, w=2, x=1; symbolický zápis pro přidání spuštění vlastníkovi je chmod u+x skript.sh.'
  },
  {
    id: 'bash-chown',
    cat: 'Linux Bash',
    qid: 18,
    cmd: 'sudo chown uzivatel:skupina -R slozka',
    desc: 'Rekurzivně (-R) změní vlastníka i vlastnící skupinu adresáře a všech položek uvnitř.',
    note: 'Pro změnu samotné skupiny lze použít zkrácený zápis sudo chown :skupina slozka.'
  },
  {
    id: 'bash-systemctl-status',
    cat: 'Linux Bash',
    qid: 18,
    cmd: 'systemctl status ssh',
    desc: 'Zobrazí aktuální stav systemd služby, její hlavní PID, využití paměti a poslední řádky logu.',
    note: 'Další akce jsou start, stop, restart, reload a enable --now (zapne okamžitě i automaticky po startu).'
  },
  {
    id: 'bash-journalctl',
    cat: 'Linux Bash',
    qid: 18,
    cmd: 'journalctl -u ssh -b -p err',
    desc: 'Zobrazí chybové záznamy (-p err) služby ssh (-u) v deníku systemd-journald od posledního startu (-b).',
    note: 'Bez parametru -u vypíše systémové chyby všech jednotek; služby, které selhaly, odhalí systemctl --failed.'
  },
  {
    id: 'bash-ps-aux',
    cat: 'Linux Bash',
    qid: 18,
    cmd: 'ps aux',
    desc: 'Vypíše snímek všech běžících procesů všech uživatelů včetně PID, zátěže CPU a paměti.',
    note: 'Korektní ukončení procesu zajistí kill -15 PID (SIGTERM), vynucené sestřelení pak kill -9 PID (SIGKILL).'
  },
  {
    id: 'bash-grep-rn',
    cat: 'Linux Bash',
    qid: 18,
    cmd: 'grep -rn "Port" /etc/ssh',
    desc: 'Rekurzivně (-r) vyhledá textový vzor v souborech zadané složky a vypíše čísla řádků (-n).',
    note: 'Přepínač -i ignoruje velikost písmen a -E zapíná rozšířené regulární výrazy.'
  },
  {
    id: 'bash-find',
    cat: 'Linux Bash',
    qid: 18,
    cmd: 'find /var/log -name "*.log" -mtime -7',
    desc: 'Vyhledá v adresářovém stromu soubory vyhovující masce jména změněné za posledních 7 dní.',
    note: 'Užitečný parametr -size +50M vyhledá velké soubory; k potlačení chyb oprávnění slouží přesměrování stderr.'
  },
  {
    id: 'bash-tar-czvf',
    cat: 'Linux Bash',
    qid: 18,
    cmd: 'tar -czvf zaloha.tar.gz /etc',
    desc: 'Vytvoří (-c) komprimovaný archiv gzip (-z) z adresáře /etc s výpisem zpracovaných souborů (-v).',
    note: 'Pro rozbalení archivu do cílové složky slouží příkaz tar -xzvf zaloha.tar.gz -C /tmp/obnova.'
  },
  {
    id: 'bash-rsync',
    cat: 'Linux Bash',
    qid: 5,
    cmd: 'rsync -avh --delete /home/student/ /mnt/zaloha/',
    desc: 'Rychle synchronizuje složky se zachováním práv (-a) a smazáním položek odstraněných ze zdroje (--delete).',
    note: 'Pozor na koncové lomítko u zdrojové složky; funguje i bezpečně po síti přes SSH.'
  },
  {
    id: 'bash-apt-update',
    cat: 'Linux Bash',
    qid: 17,
    cmd: 'sudo apt update && sudo apt upgrade',
    desc: 'Stáhne aktuální seznamy balíčků z repozitářů a následně aktualizuje nainstalovaný software (Debian/Ubuntu).',
    note: 'Instalace probíhá přes apt install, úplné odstranění včetně konfiguračních souborů zajišťuje apt purge.'
  },
  {
    id: 'bash-df-h',
    cat: 'Linux Bash',
    qid: 2,
    cmd: 'df -h',
    desc: 'Vypíše obsazení a volné místo na všech připojených souborových systémech v čitelných jednotkách.',
    note: 'Přepínač df -i ukáže obsazení i-uzlů (inodes); velikost konkrétní složky zjistí du -sh slozka.'
  },
  {
    id: 'bash-lsblk-f',
    cat: 'Linux Bash',
    qid: 19,
    cmd: 'lsblk -f',
    desc: 'Zobrazí strom blokových zařízení a oddílů včetně souborového systému, UUID a přípojných bodů.',
    note: 'Podrobnosti o formátu oddílů a UUID pro zápis do /etc/fstab poskytuje také příkaz sudo blkid.'
  },
  {
    id: 'bash-fstab',
    cat: 'Linux Bash',
    qid: 2,
    cmd: '/etc/fstab',
    desc: 'Konfigurační soubor definující automatické připojování lokálních i síťových oddílů při startu Linuxu.',
    note: 'Oddíly se připojují přes UUID; správnost upraveného souboru otestujete bez restartu příkazem sudo mount -a.'
  },
  {
    id: 'bash-ip-addr',
    cat: 'Linux Bash',
    qid: 19,
    cmd: 'ip addr',
    desc: 'Moderní nástroj z balíku iproute2 pro výpis síťových rozhraní, MAC adres a přiřazených IP adres.',
    note: 'Nahradil zastaralý ifconfig; směrovací tabulku zobrazuje ip route a sousedy v síti ip neigh.'
  },
  {
    id: 'bash-ss-tulpen',
    cat: 'Linux Bash',
    qid: 19,
    cmd: 'sudo ss -tulpen',
    desc: 'Vypíše naslouchající (-l) TCP (-t) a UDP (-u) porty s číselným zápisem (-n) a vlastnícím procesem (-p).',
    note: 'Nahrazuje zastaralý netstat; přepínač -e přidává rozšířené informace o vlastníku a soketu.'
  },

  /* ============================ MS-DOS (16) ============================ */
  {
    id: 'dos-config-sys',
    cat: 'MS-DOS',
    qid: 3,
    cmd: 'C:\\CONFIG.SYS',
    desc: 'Hlavní konfigurační soubor MS-DOSu zpracovávaný jádrem před startem shellu; zavádí ovladače a limity systému.',
    note: 'Obsahuje direktivy typu DEVICE=, FILES=40, BUFFERS=20, LASTDRIVE=Z a případně sekce bootovacího [MENU].'
  },
  {
    id: 'dos-autoexec-bat',
    cat: 'MS-DOS',
    qid: 3,
    cmd: 'C:\\AUTOEXEC.BAT',
    desc: 'Dávkový soubor spouštěný automaticky po načtení COMMAND.COM pro nastavení prostředí a rezidentních nástrojů.',
    note: 'Typicky začíná @ECHO OFF, nastavuje PATH, PROMPT, proměnné SET a zavádí myš či klávesnici.'
  },
  {
    id: 'dos-himem-sys',
    cat: 'MS-DOS',
    qid: 3,
    cmd: 'DEVICE=C:\\DOS\\HIMEM.SYS',
    desc: 'Direktiva v CONFIG.SYS aktivující správce rozšířené paměti XMS nad 1 MiB a vysokou paměť HMA.',
    note: 'Nezbytný předpoklad pro uvolnění konvenční paměti i pro spuštění grafické nadstavby Windows 3.x.'
  },
  {
    id: 'dos-emm386-noems',
    cat: 'MS-DOS',
    qid: 3,
    cmd: 'DEVICE=C:\\DOS\\EMM386.EXE NOEMS',
    desc: 'Direktiva v CONFIG.SYS zpřístupňující bloky horní paměti UMB (640 KiB až 1 MiB) pro ovladače a TSR.',
    note: 'Parametr NOEMS uvolní více UMB bez emulace EMS; starší hry vyžadující expandovanou paměť používají RAM.'
  },
  {
    id: 'dos-high-umb',
    cat: 'MS-DOS',
    qid: 3,
    cmd: 'DOS=HIGH,UMB',
    desc: 'Direktiva v CONFIG.SYS přesouvající část jádra DOSu do vysoké paměti HMA a povolující bloky UMB.',
    note: 'Po jejím zapnutí lze zavádět ovladače v CONFIG.SYS pomocí DEVICEHIGH= a programy v AUTOEXEC.BAT přes LH.'
  },
  {
    id: 'dos-lh-mouse',
    cat: 'MS-DOS',
    qid: 3,
    cmd: 'LH C:\\DOS\\MOUSE.COM',
    desc: 'Příkaz LOADHIGH (LH) zavede rezidentní program (TSR) do horní paměti UMB místo konvenční paměti.',
    note: 'Šetří cenný prostor pod 640 KiB; stejně se zavádějí i DOSKEY, SMARTDRV.EXE nebo MSCDEX.EXE.'
  },
  {
    id: 'dos-path',
    cat: 'MS-DOS',
    qid: 3,
    cmd: 'PATH C:\\DOS;C:\\NC',
    desc: 'Nastaví seznam složek oddělených středníkem, ve kterých interpret hledá spustitelné programy.',
    note: 'Pokud příkaz není v aktuálním adresáři ani v PATH, systém vypíše chybu Bad command or file name.'
  },
  {
    id: 'dos-prompt',
    cat: 'MS-DOS',
    qid: 3,
    cmd: 'PROMPT $P$G',
    desc: 'Nastaví podobu příkazové výzvy tak, aby zobrazovala aktuální cestu ($P) a znak větší než ($G).',
    note: 'Výsledkem je známá výzva typu C:\\DOS a znak větší než místo strohého C bez cesty.'
  },
  {
    id: 'dos-country',
    cat: 'MS-DOS',
    qid: 3,
    cmd: 'COUNTRY=042,852,C:\\DOS\\COUNTRY.SYS',
    desc: 'Direktiva v CONFIG.SYS nastavující národní formáty data a času (042/420) a kódovou stránku 852.',
    note: 'Pro českou klávesnici a zobrazení v konzoli se v AUTOEXEC.BAT doplňuje MODE CON a KEYB CZ.'
  },
  {
    id: 'dos-dir-pw',
    cat: 'MS-DOS',
    qid: 3,
    cmd: 'DIR /P /W',
    desc: 'Vnitřní příkaz vypisující obsah adresáře po jednotlivých obrazovkách (/P) nebo ve sloupcích (/W).',
    note: 'Skryté soubory zobrazí /A:H; další vnitřní příkazy jsou CD, MD, RD, COPY, DEL, TYPE a CLS.'
  },
  {
    id: 'dos-attrib',
    cat: 'MS-DOS',
    qid: 3,
    cmd: 'ATTRIB +R +H C:\\AUTOEXEC.BAT',
    desc: 'Vnější příkaz nastavující atributy souboru: jen pro čtení (+R), skrytý (+H), systémový (+S) a archiv (+A).',
    note: 'Znak mínus atribut odebere (např. ATTRIB -R umožní smazání souboru při chybě Access denied).'
  },
  {
    id: 'dos-xcopy',
    cat: 'MS-DOS',
    qid: 3,
    cmd: 'XCOPY C:\\PROJEKT A:\\ZALOHA /S /E /Y',
    desc: 'Zkopíruje celé větve adresářů včetně podsložek (/S), prázdných složek (/E) a bez dotazu na přepsání (/Y).',
    note: 'Na rozdíl od vnitřního příkazu COPY umí XCOPY kopírovat celý strom adresářů najednou.'
  },
  {
    id: 'dos-mem-cp',
    cat: 'MS-DOS',
    qid: 3,
    cmd: 'MEM /C /P',
    desc: 'Zobrazí rozložení konvenční, horní (UMB) i rozšířené (XMS) paměti po programech (/C) a stránkách (/P).',
    note: 'Slouží ke kontrole, zda se podařilo uvolnit dostatek konvenční paměti pod 640 KiB (cíl bývá přes 600 KiB).'
  },
  {
    id: 'dos-format-s',
    cat: 'MS-DOS',
    qid: 3,
    cmd: 'FORMAT A: /S',
    desc: 'Naformátuje disketu nebo oddíl a přepínačem /S na ni rovnou uloží spouštěcí systémové soubory DOSu.',
    note: 'Rychlé formátování bez kontroly povrchu zajistí /Q; bez /S vytvoří jen prázdný datový svazek.'
  },
  {
    id: 'dos-sys-a',
    cat: 'MS-DOS',
    qid: 3,
    cmd: 'SYS A:',
    desc: 'Přenese zaváděcí soubory IO.SYS, MSDOS.SYS a COMMAND.COM na disk bez ztráty stávajících dat.',
    note: 'Opraví nespustitelné médium hlásící chybu Non-system disk nebo Missing operating system.'
  },
  {
    id: 'dos-fdisk',
    cat: 'MS-DOS',
    qid: 3,
    cmd: 'FDISK',
    desc: 'Interaktivní nástroj MS-DOSu pro vytváření, mazání a označování aktivního oddílu v tabulce MBR.',
    note: 'Nově vytvořený oddíl je před použitím nutné naformátovat příkazem FORMAT.'
  },

  /* ============================ Registry & Boot (16) ============================ */
  {
    id: 'reg-regedit',
    cat: 'Registry & Boot',
    qid: 4,
    cmd: 'regedit.exe',
    desc: 'Spustí grafický Editor registru Windows pro prohlížení a úpravu klíčů, hodnot a export souborů .reg.',
    note: 'Změny se ukládají okamžitě; před úpravou kritických větví vždy exportujte zálohu a vytvořte bod obnovení.'
  },
  {
    id: 'reg-hklm-services',
    cat: 'Registry & Boot',
    qid: 4,
    cmd: 'HKLM\\SYSTEM\\CurrentControlSet\\Services',
    desc: 'Větev registru uchovávající konfiguraci všech systémových služeb a jaderných ovladačů Windows.',
    note: 'Hodnota Start určuje způsob spuštění ovladače či služby (např. při bootu, automaticky nebo zakázáno).'
  },
  {
    id: 'reg-hkcu-run',
    cat: 'Registry & Boot',
    qid: 4,
    cmd: 'HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\Run',
    desc: 'Klíč registru obsahující programy spouštěné automaticky při přihlášení aktuálního uživatele.',
    note: 'Obdoba pod HKLM platí pro všechny uživatele; hodnotu lze vypsat i nástrojem reg query.'
  },
  {
    id: 'reg-hklm-wow64',
    cat: 'Registry & Boot',
    qid: 4,
    cmd: 'HKLM\\SOFTWARE\\WOW6432Node',
    desc: 'Přesměrovaná větev registru na 64bitových Windows pro nastavení 32bitových aplikací bez kolizí.',
    note: 'Odděluje cesty a knihovny starších 32bitových programů od nativních 64bitových aplikací.'
  },
  {
    id: 'reg-config-dir',
    cat: 'Registry & Boot',
    qid: 4,
    cmd: 'C:\\Windows\\System32\\config\\',
    desc: 'Systémová složka obsahující fyzické binární soubory větví registru (SYSTEM, SOFTWARE, SAM, SECURITY).',
    note: 'Osobní nastavení každého uživatele (větev HKCU) je uloženo v souboru NTUSER.DAT v jeho profilu.'
  },
  {
    id: 'reg-query',
    cat: 'Registry & Boot',
    qid: 4,
    cmd: 'reg query HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\Run',
    desc: 'Vypíše z příkazové řádky podklíče a hodnoty zadaného klíče v registru Windows.',
    note: 'Nástroj reg podporuje dále příkazy add, delete, export a import pro dávkovou správu.'
  },
  {
    id: 'reg-add-longpaths',
    cat: 'Registry & Boot',
    qid: 4,
    cmd: 'reg add HKLM\\SYSTEM\\CurrentControlSet\\Control\\FileSystem /v LongPathsEnabled /t REG_DWORD /d 1 /f',
    desc: 'Zapíše hodnotu typu REG_DWORD do registru z příkazové řádky (zde povolení cest delších než 260 znaků).',
    note: 'Přepínač /v určuje název hodnoty, /t datový typ, /d data a /f přepíše bez potvrzení.'
  },
  {
    id: 'reg-export',
    cat: 'Registry & Boot',
    qid: 4,
    cmd: 'reg export HKCU\\Software\\MojeApp C:\\zaloha.reg',
    desc: 'Uloží vybranou větev registru do čitelného textového souboru .reg pro zálohu nebo přenos nastavení.',
    note: 'Opakem je příkaz reg import C:\\zaloha.reg nebo dvojklik na soubor .reg v Průzkumníku.'
  },
  {
    id: 'boot-bcdedit-enum',
    cat: 'Registry & Boot',
    qid: 16,
    cmd: 'bcdedit /enum',
    desc: 'Zobrazí záznamy zavaděče Windows v databázi BCD (Boot Configuration Data).',
    note: 'Parametr /enum firmware vypíše položky UEFI NVRAM; /set {current} safeboot minimal zapne nouzový režim.'
  },
  {
    id: 'boot-bcdboot',
    cat: 'Registry & Boot',
    qid: 10,
    cmd: 'bcdboot C:\\Windows',
    desc: 'Vytvoří nebo opraví spouštěcí soubory zavaděče Windows a úložiště BCD na systémovém oddílu ESP.',
    note: 'Používá se v prostředí WinRE při poškozeném startu Windows nebo při nastavování dual-bootu.'
  },
  {
    id: 'boot-reagentc-info',
    cat: 'Registry & Boot',
    qid: 11,
    cmd: 'reagentc /info',
    desc: 'Zobrazí stav a přesné umístění záchranného prostředí Windows Recovery Environment (WinRE).',
    note: 'Příkaz reagentc /enable prostředí zapne a reagentc /boottore naplánuje spuštění WinRE při příštím startu.'
  },
  {
    id: 'boot-msconfig',
    cat: 'Registry & Boot',
    qid: 11,
    cmd: 'msconfig',
    desc: 'Spustí nástroj Konfigurace systému pro nastavení diagnostického startu, nouzového režimu a boot menu.',
    note: 'Na kartě Zavádění lze nastavit Bezpečné spuštění (Safe Boot) nebo časový limit výběru operačního systému.'
  },
  {
    id: 'boot-shutdown-fw',
    cat: 'Registry & Boot',
    qid: 4,
    cmd: 'shutdown /r /fw /t 0',
    desc: 'Okamžitě restartuje počítač přímo do rozhraní nastavení firmwaru UEFI Setup.',
    note: 'Varianta shutdown /r /o /t 0 otevře při restartu nabídku možností obnovení prostředí WinRE.'
  },
  {
    id: 'boot-efibootmgr',
    cat: 'Registry & Boot',
    qid: 4,
    cmd: 'efibootmgr -v',
    desc: 'Vypíše z Linuxu podrobné bootovací položky uložené v paměti NVRAM firmwaru UEFI včetně cest k .efi.',
    note: 'Přítomnost adresáře /sys/firmware/efi potvrzuje, že systém běží v režimu UEFI místo staršího BIOSu.'
  },
  {
    id: 'boot-etc-default-grub',
    cat: 'Registry & Boot',
    qid: 17,
    cmd: '/etc/default/grub',
    desc: 'Hlavní textový konfigurační soubor linuxového zavaděče GRUB2 (prodleva nabídky, výchozí položka).',
    note: 'Po úpravě je nutné vygenerovat výsledný /boot/grub/grub.cfg příkazem sudo update-grub.'
  },
  {
    id: 'boot-grub-install',
    cat: 'Registry & Boot',
    qid: 17,
    cmd: 'grub-install --target=x86_64-efi --efi-directory=/boot/efi',
    desc: 'Nainstaluje nebo opraví zavaděč GRUB2 na oddíl ESP v systému s firmwarem UEFI.',
    note: 'U staršího BIOSu s tabulkou MBR se zadává přímo celý disk, například sudo grub-install /dev/sda.'
  }
];
