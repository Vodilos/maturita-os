window.PRG_QUIZ = window.PRG_QUIZ || [];

/* ============================ 1. Jazyk C – struktura programu, komentáře, scanf, do-while ============================ */
window.PRG_QUIZ.push({
  qid: 1,
  items: [
    {
      id: "1-01",
      typ: "abcd",
      otazka: "Která dvojice hlavičkových souborů a vstupního bodu tvoří správný základ maturitního výpočetního programu v jazyce C?",
      moznosti: [
        "`#include <iostream>` a `void start()`",
        "`#include <stdio.h>`, `#include <math.h>` a `int main(void)` končící `return 0;`",
        "`#include <string.js>` a `function main()` bez středníků",
        "`#define stdio.h` a `main(int)` bez složených závorek"
      ],
      spravne: 1,
      vysvetleni: "Knihovna `<stdio.h>` zajišťuje `printf` a `scanf`, `<math.h>` dodává matematické funkce a konstantu `M_PI`. Spustitelný program v C vždy začíná funkcí `main` vracející `0` při úspěchu.",
      blok: 0
    },
    {
      id: "1-02",
      typ: "abcd",
      otazka: "Jaký problém způsobí pokus zakomentovat v jazyce C blok kódu, který už uvnitř obsahuje jiný blokový komentář `/* poznamka */`, pomocí vnějšího `/* ... */`?",
      moznosti: [
        "Vše proběhne v pořádku, C běžně podporuje libovolné vnoření `/* ... */`.",
        "Překladač nahradí vnitřní komentář za `//` automaticky.",
        "První nalezený znak `*/` uzavře vnější komentář předčasně a zbytek kódu vyvolá chybu kompilace.",
        "Program se přeloží, ale komentář se vypíše na obrazovku při spuštění."
      ],
      spravne: 2,
      vysvetleni: "Blokové komentáře `/* ... */` nelze v jazyce C vnořovat, protože kompilátor ukončí komentář na prvním výskytu `*/`. Pro dočasné vyřazení úseku s komentáři je proto bezpečnější `#if 0 ... #endif` nebo řádkové `//`.",
      blok: 1
    },
    {
      id: "1-03",
      typ: "pn",
      otazka: "Pro načtení hodnoty do proměnné typu `double` pomocí funkce `scanf` stačí uvést specifikátor `\"%f\"`, stejně jako ve funkci `printf`.",
      spravne: false,
      vysvetleni: "Ve funkci `scanf` musíte pro typ `double` vždy použít `%lf`, jinak funkce zapíše jen `4` bajty pro `float` a poškodí hodnotu proměnné. Specifikátor `%f` (resp. `%.2f`) pro `double` funguje pouze při výpisu v `printf`.",
      blok: 2
    },
    {
      id: "1-04",
      typ: "abcd",
      otazka: "Proč při načítání odpovědi `'a'` nebo `'n'` píšeme do formátovacího řetězce `scanf(\" %c\", &pokracovat)` mezeru před `%c`?",
      moznosti: [
        "Úvodní mezera přinutí `scanf` přeskočit všechny bílé znaky včetně zbylého znaku nového řádku `\\n` z předchozího vstupu.",
        "Bez mezery by proměnná `pokracovat` uložila ASCII kód čísla `0`.",
        "Mezera před `%c` automaticky převede malé písmeno `'a'` na velké `'A'`.",
        "Mezera je povinná pouze tehdy, když před `scanf` nepoužijeme `printf`."
      ],
      spravne: 0,
      vysvetleni: "Po zadání čísla a stisku `Enter` zůstává ve vstupním bufferu znak `\\n`, který by holé `%c` okamžitě načetlo místo uživatelovy odpovědi. Mezera v `\" %c\"` všechny bílé znaky bezpečně přeskočí.",
      blok: 2
    },
    {
      id: "1-05",
      typ: "karta",
      otazka: "Proč ve funkci `scanf(\"%lf\", &a)` musíme před proměnnou `a` psát operátor `&`, zatímco v `printf(\"%.2f\", a)` jej nepíšeme?",
      odpoved: "Funkce `scanf` potřebuje znát paměťovou adresu proměnné (ukazatel `&a`), aby do ní mohla zapsat načtenou hodnotu. Funkce `printf` hodnotu proměnné pouze čte, proto jí předáváme přímo hodnotu `a`.",
      blok: 2
    },
    {
      id: "1-06",
      typ: "abcd",
      otazka: "Jaké hodnoty vrací funkce `scanf(\"%lf\", &a)` při zadání platného čísla `5.5`, při zadání textu `ahoj` a při dosažení konce vstupního proudu?",
      moznosti: [
        "Vrací samotnou načtenou hodnotu `5.5`, jinak `NaN` nebo `null`.",
        "Vrací `true` při úspěchu, jinak `false`.",
        "Vrací počet znaků řetězce (`3` nebo `4`).",
        "Vrací počet úspěšně načtených položek (`1`), `0` při nečíselném textu `ahoj` a `EOF` (`-1`) při konci vstupu."
      ],
      spravne: 3,
      vysvetleni: "Návratová hodnota `scanf` udává počet správně převedených vstupů, proto test `scanf(\"%lf\", &a) != 1` spolehlivě odhalí chybný text i konec vstupu. Nikdy nevrací samotné načtené číslo.",
      blok: 3
    },
    {
      id: "1-07",
      typ: "abcd",
      otazka: "Co se stane ve validační smyčce `while (scanf(\"%lf\", &a) != 1)`, pokud po zadání textu `\"abc\"` nevyčistíte vstupní buffer `stdin`?",
      moznosti: [
        "Operační systém text automaticky smaže po prvním neúspěchu.",
        "Neplatný text zůstane stát na začátku fronty `stdin`, každé další `scanf` na něm okamžitě vrátí `0` a smyčka se zacyklí.",
        "`scanf` přeskočí písmena a načte nejbližší nulu.",
        "Program se sám ukončí s návratovým kódem `0`."
      ],
      spravne: 1,
      vysvetleni: "Když `scanf` narazí na písmeno místo číslice, nechá je ležet ve frontě `stdin` pro další pokus. Bez vyprázdnění zbytku řádku pomocí `getchar()` tak cyklus běží stále dokola bez čekání na uživatele.",
      blok: 3
    },
    {
      id: "1-08",
      typ: "pn",
      otazka: "Kvalitní kontrola rozměru v geometrickém programu v C musí ověřit jak návratovou hodnotu `scanf(...) != 1`, tak podmínku kladnosti `rozmer <= 0`.",
      spravne: true,
      vysvetleni: "Test `scanf(...) != 1` odhalí nečíselné znaky (např. písmena), kdežto kontrola `<= 0` odmítne matematicky nesmyslné záporné délky a nulu. Obě kontroly se vzájemně doplňují.",
      blok: 3
    },
    {
      id: "1-09",
      typ: "karta",
      otazka: "Jak bezpečně vyprázdníte zbytek chybného řádku ze vstupního bufferu `stdin`, aniž by se smyčka zacyklila při ukončení proudu (`EOF`)?",
      odpoved: "Přečtete znaky v cyklu až po konec řádku nebo konec vstupu: `int ch = getchar(); while (ch != '\\n' && ch != -1) { ch = getchar(); }` (případně `ch != EOF`). Kontrola `-1`/`EOF` zabrání zacyklení při prázdném vstupu.",
      blok: 3
    },
    {
      id: "1-10",
      typ: "abcd",
      otazka: "Čím se konstrukce `do { ... } while (podminka);` liší od cyklu `while (podminka) { ... }` po stránce běhu i syntaxe?",
      moznosti: [
        "Cyklus `do-while` proběhne vždy maximálně jednou a nesmí mít středník.",
        "Cyklus `while` vyžaduje středník za závorkou podmínky, zatímco `do-while` ne.",
        "Tělo `do-while` se vykoná vždy alespoň jednou před vyhodnocením podmínky a za `while (...);` je povinný středník.",
        "Mezi oběma cykly není žádný rozdíl v pořadí vyhodnocení podmínky."
      ],
      spravne: 2,
      vysvetleni: "Protože `do-while` testuje podmínku až na konci průchodu, tělo se spustí minimálně jednou (ideální pro výpočet s následným dotazem na opakování). Za uzavírací závorkou podmínky musí stát středník `;`.",
      blok: 4
    },
    {
      id: "1-11",
      typ: "pn",
      otazka: "Zápis podmínky `while (pokracovat = 'a');` porovná, zda uživatel zadal znak `'a'`, a při zadání `'n'` cyklus bezpečně ukončí.",
      spravne: false,
      vysvetleni: "Jedno rovnítko `=` je operátor přiřazení, který do proměnné vloží znak `'a'` (nenulová hodnota je vždy pravdivá) a způsobí nekonečný cyklus. Pro porovnání rovnosti musíte použít `==`.",
      blok: 4
    },
    {
      id: "1-12",
      typ: "abcd",
      otazka: "Jak zapíšete podmínku cyklu `do-while`, aby program zopakoval výpočet jak při zadání malého `'a'`, tak velkého `'A'`?",
      moznosti: [
        "`while (pokracovat == 'a' || pokracovat == 'A');`",
        "`while (pokracovat == 'a' && pokracovat == 'A');`",
        "`while (pokracovat == 'a' || 'A');`",
        "`while (pokracovat != 'n');`"
      ],
      spravne: 0,
      vysvetleni: "Logické NEBO (`||`) mezi dvěma úplnými porovnáními přijme oba znaky. Zápis `pokracovat == 'a' || 'A'` by byl chybný, protože nenulový znak `'A'` je sám o sobě vždy vyhodnocen jako `true`.",
      blok: 4
    },
    {
      id: "1-13",
      typ: "abcd",
      otazka: "Co se vypíše při testování vstupní posloupnosti `-5`, `1`, `4`, `n` u programu s výběrem menu `1–2` a kontrolou vstupu?",
      moznosti: [
        "Program ihned spočítá čtverec o straně `-5` s obvodem `-20.00`.",
        "Program okamžitě skončí s chybou při prvním čísle a další vstupy `1` a `4` nepřečte.",
        "Program přičte `-5 + 1` a spočítá čtverec o straně `4`.",
        "Pro `-5` vypíše chybovou hlášku o neplatné volbě, poté načte volbu `1` a stranu `4`, spočítá výsledek a na `'n'` se ukončí."
      ],
      spravne: 3,
      vysvetleni: "Validační smyčka nejprve odmítne `-5` s varováním bez provedení výpočtu a následně plynule zpracuje další platné tokeny `1` a `4`. Znak `'n'` pak korektně ukončí vnější cyklus `do-while`.",
      blok: 5
    },
    {
      id: "1-14",
      typ: "karta",
      otazka: "Jak před maturitní komisí obhájíte volbu cyklu `do-while` oproti `while` pro opakování celého výpočtového programu?",
      odpoved: "Uživatel chce program nejprve použít a teprve po zobrazení výsledku se rozhoduje, zda výpočet zopakuje. Cyklus `do-while` zaručí první průchod přirozeně bez umělé počáteční inicializace proměnné `pokracovat = 'a'`.",
      blok: 6
    }
  ]
});

/* ============================ 2. Jazyk C – rovinné útvary a trojúhelníková nerovnost ============================ */
window.PRG_QUIZ.push({
  qid: 2,
  items: [
    {
      id: "2-01",
      typ: "abcd",
      otazka: "Proč pro délky stran, poloměry i výsledné obvody a obsahy v jazyce C používáme typ `double` a konstantu `M_PI` místo `float` a `3.14`?",
      moznosti: [
        "Typ `double` má zhruba `15` platných číslic a `M_PI` poskytuje přesnou hodnotu `π`, takže nevznikají velké odchylky při větších rozměrech.",
        "Typ `float` neumí násobit záporná čísla a `3.14` v C nelze zkompilovat.",
        "`double` zabírá v paměti polovinu místa oproti `float` a nevyžaduje `<stdio.h>`.",
        "Funkce `printf` neumí vypsat proměnné typu `float`."
      ],
      spravne: 0,
      vysvetleni: "Zatímco `float` má přesnost jen asi `6–7` číslic a `3.14` zanáší chybu už na třetím místě, `double` s `M_PI` počítá přesně a zaokrouhlení provádíme až při výpisu `%.2f`.",
      blok: 0
    },
    {
      id: "2-02",
      typ: "abcd",
      otazka: "Jaký bude výsledek chybného výrazu `2.0 * a + b` pro obdélník se stranami `a = 5.0`, `b = 3.0` a jaký je správný vzorec obvodu?",
      moznosti: [
        "Vyjde `16.00`, závorky nejsou potřeba.",
        "Vyjde `11.00`, správný je `2.0 * a * b`.",
        "Vyjde `13.00`, protože násobení má přednost před sčítáním; správný vzorec je `2.0 * (a + b)` (`16.00`).",
        "Kompilátor nahlásí syntaktickou chybu priority operátorů."
      ],
      spravne: 2,
      vysvetleni: "Násobení `*` má v C vyšší prioritu než sčítání `+`, takže bez závorek se zdvojnásobí jen strana `a` (`10 + 3 = 13`). Správný obvod obdélníku vyžaduje závorky `2.0 * (a + b)`.",
      blok: 1
    },
    {
      id: "2-03",
      typ: "pn",
      otazka: "Pro druhou mocninu strany čtverce je v C přehlednější a efektivnější napsat `a * a` než volat obecnou funkci `pow(a, 2.0)`.",
      spravne: true,
      vysvetleni: "Násobení `a * a` je jediná rychlá instrukce bez režie volání funkce pro obecné reálné exponenty v `<math.h>`. U složitějších nebo neceločíselných mocnin pak naopak použijeme `pow()`.",
      blok: 1
    },
    {
      id: "2-04",
      typ: "abcd",
      otazka: "Která dvojice vzorců správně počítá obvod a obsah kruhu ze zadaného poloměru `r`?",
      moznosti: [
        "`O = M_PI * r * r` a `S = 2.0 * M_PI * r`",
        "`O = 2.0 * M_PI * r` a `S = M_PI * r * r`",
        "`O = M_PI * r` a `S = 2.0 * M_PI * r * r`",
        "`O = 4.0 * M_PI * r` a `S = M_PI * r`"
      ],
      spravne: 1,
      vysvetleni: "Obvod kruhu je `O = 2πr` (lineární závislost na `r`) a obsah kruhu je `S = πr²` (kvadratická závislost). Kdyby uživatel zadával průměr `d`, musíte nejprve spočítat `r = d / 2.0`.",
      blok: 2
    },
    {
      id: "2-05",
      typ: "karta",
      otazka: "Proč je při výpočtech kruhu a trojúhelníku chybou zaokrouhlit mezivýpočet na `2` desetinná místa dříve, než se spočítá konečný výsledek?",
      odpoved: "Zaokrouhlení mezivýsledku (např. poloobvodu `s` nebo konstanty `π` na `3.14`) vnáší do dalších mocnin a odmocnin zbytečnou kumulovanou chybu. Mezivýpočty uchováváme v plné přesnosti `double` a formátujeme až výstup pomocí `%.2f`.",
      blok: 2
    },
    {
      id: "2-06",
      typ: "abcd",
      otazka: "Jak zní úplná nutná a postačující podmínka existence obecného trojúhelníku ze tří kladných stran `a, b, c`?",
      moznosti: [
        "`a > 0 && b > 0 && c > 0`",
        "`a + b > c` (stačí otestovat první dvě strany)",
        "`a * a + b * b == c * c`",
        "`a + b > c && a + c > b && b + c > a`"
      ],
      spravne: 3,
      vysvetleni: "Součet každých dvou stran musí být ostře větší než zbývající třetí strana, jinak se strany nespojí nebo splynou v úsečku. Testovat pouze `a + b > c` by selhalo, pokud by nejdelší stranou byla `a` nebo `b`.",
      blok: 3
    },
    {
      id: "2-07",
      typ: "pn",
      otazka: "Strany o délkách `a = 1`, `b = 2`, `c = 3` tvoří platný trojúhelník s obvodem `6` a kladným obsahem, protože všechny tři hodnoty jsou větší než nula.",
      spravne: false,
      vysvetleni: "Pro hodnoty `1, 2, 3` neplatí ostrá nerovnost `1 + 2 > 3` (`3 > 3` je nepravda), takže jde o degenerovaný případ ležící v jedné přímce s obsahem `0`. Program musí takový vstup odmítnout.",
      blok: 3
    },
    {
      id: "2-08",
      typ: "abcd",
      otazka: "Co nastane, pokud zavoláte `sqrt(s * (s - a) * (s - b) * (s - c))` pro strany `2, 3, 10` bez předchozí kontroly trojúhelníkové nerovnosti?",
      moznosti: [
        "`sqrt()` spočítá obsah normálně jako kladné číslo.",
        "Výraz pod odmocninou bude záporný a funkce `sqrt()` vrátí neplatnou hodnotu `-nan` (`Not-a-Number`).",
        "Funkce `sqrt()` automaticky vrátí absolutní hodnotu obsahu.",
        "Program přepne výpočet automaticky na obvod obdélníku."
      ],
      spravne: 1,
      vysvetleni: "Pro `2, 3, 10` je poloobvod `s = 7.5`, takže součin obsahuje záporný člen `(7.5 - 10) = -2.5` a záporná odmocnina v reálných číslech vrací `NaN`. Trojúhelníková nerovnost tomu spolehlivě zabrání.",
      blok: 3
    },
    {
      id: "2-09",
      typ: "karta",
      otazka: "Napište postup výpočtu obvodu, poloobvodu a obsahu obecného trojúhelníku pomocí Heronova vzorce v jazyce C.",
      odpoved: "`double obvod = a + b + c; double s = obvod / 2.0; double obsah = sqrt(s * (s - a) * (s - b) * (s - c));` (vždy až po úspěšném ověření podmínky `a + b > c && a + c > b && b + c > a`).",
      blok: 3
    },
    {
      id: "2-10",
      typ: "abcd",
      otazka: "Jak nejlépe vyřešíte situaci v `case 4:` (trojúhelník), kdy uživatel zadá tři kladné strany `1, 2, 10`, které nesplňují trojúhelníkovou nerovnost?",
      moznosti: [
        "Načítání stran `a, b, c` uzavřete do vnitřního cyklu `while (!platny)`, který vypíše varování a umožní zadat strany znovu bez restartu menu.",
        "Zkrátíte nejdelší stranu `c` automaticky na `a + b - 1`.",
        "Vypíšete `Obsah = 0.00` a program okamžitě shodíte.",
        "Ignorujete stranu `c` a spočítáte čtverec ze strany `a`."
      ],
      spravne: 0,
      vysvetleni: "Vnitřní validační smyčka uvnitř `case 4:` dá uživateli jasnou zpětnou vazbu a dovolí mu opravit délky stran přímo na místě. Zároveň hlídá limit pokusů pro případ ukončení `stdin`.",
      blok: 4
    },
    {
      id: "2-11",
      typ: "abcd",
      otazka: "Proč při ručním překladu programu s funkcí `sqrt()` v Linuxu pomocí `gcc` přidáváme na konec příkazu přepínač `-lm`?",
      moznosti: [
        "Přepínač `-lm` zapíná barevný výpis `printf` v terminálu.",
        "Přepínač `-lm` zakazuje používání cyklu `do-while`.",
        "Připojí matematickou knihovnu `libm`, která obsahuje implementaci funkcí z `<math.h>` (např. `sqrt`, `pow`).",
        "Přepínač `-lm` automaticky nahradí všechna `int` za `double`."
      ],
      spravne: 2,
      vysvetleni: "Hlavičkový soubor `<math.h>` dodává pouze deklarace funkcí, samotný přeložený kód `sqrt` a `pow` leží v knihovně `libm`. Bez `-lm` na konci příkazu nahlásí linker chybu `undefined reference to 'sqrt'`.",
      blok: 5
    },
    {
      id: "2-12",
      typ: "pn",
      otazka: "Při ověřování rovnosti dvou reálných výsledků typu `double` v C (např. Pythagorovy věty `a*a + b*b == c*c`) je bezpečnější použít odchylku `fabs(...) < 1e-9` než ostré `==`.",
      spravne: true,
      vysvetleni: "Desetinná čísla v binární reprezentaci `IEEE 754` mohou nést drobné zaokrouhlovací nepřesnosti. Porovnání rozdílu v absolutní hodnotě (`fabs`) s malou tolerancí `epsilon` eliminuje falešné neshody.",
      blok: 5
    },
    {
      id: "2-13",
      typ: "abcd",
      otazka: "Jaký výstup musí program pro rovinné útvary vypsat pro volbu `4` (trojúhelník) a strany `a = 3`, `b = 4`, `c = 5`?",
      moznosti: [
        "`Obvod O = 12.00, Obsah S = 12.00`",
        "`Obvod O = 6.00, Obsah S = 3.00`",
        "`Chyba: neplati trojuhelnikova nerovnost!`",
        "`Obvod O = 12.00, Obsah S = 6.00`"
      ],
      spravne: 3,
      vysvetleni: "Trojice `3, 4, 5` splňuje trojúhelníkovou nerovnost (`3 + 4 > 5`), obvod je `12.00`, poloobvod `s = 6.0` a obsah `sqrt(6 * 3 * 2 * 1) = sqrt(36) = 6.00`.",
      blok: 5
    },
    {
      id: "2-14",
      typ: "karta",
      otazka: "Jak byste na požádání komise rychle doplnili do větve `case 2:` (obdélník) výpočet délky úhlopříčky `u`?",
      odpoved: "Po validaci stran `a` a `b` spočítáte `double uhlopricka = sqrt(a * a + b * b);` podle Pythagorovy věty (s využitím `<math.h>`) a hodnotu přidáte do výpisu `printf` s formátem `%.2f`.",
      blok: 6
    }
  ]
});

/* ============================ 3. Jazyk C – prostorová tělesa a switch-case ============================ */
window.PRG_QUIZ.push({
  qid: 3,
  items: [
    {
      id: "3-01",
      typ: "abcd",
      otazka: "Jaký je geometrický vztah mezi objemem válce a objemem kužele se shodným poloměrem podstavy `r` a výškou `v`?",
      moznosti: [
        "Objem kužele je dvojnásobný oproti válci.",
        "Objem kužele i válce je úplně stejný.",
        "Objem kužele tvoří přesně jednu třetinu objemu odpovídajícího válce (`V = 1/3 · S_p · v`).",
        "Objem kužele nezávisí na jeho výšce `v`."
      ],
      spravne: 2,
      vysvetleni: "Obecně platí, že hranoly a válce mají objem `V = S_p · v`, zatímco jehlany a kužele se stejnou podstavou a výškou mají třetinový objem `V = (1.0 / 3.0) · S_p · v`.",
      blok: 0
    },
    {
      id: "3-02",
      typ: "abcd",
      otazka: "Co se stane v konstrukci `switch (volba)`, pokud na konci větve `case 1:` zapomenete napsat příkaz `break;`?",
      moznosti: [
        "Řízení propadne (`fall-through`) do následující větve `case 2:` a provede i její příkazy bez ohledu na hodnotu `volba`.",
        "Kompilátor vždy odmítne program přeložit s fatální chybou.",
        "Program po provedení `case 1:` okamžitě skočí na `default:` a ukončí celý `main`.",
        "Hodnota `volba` se automaticky zvýší o `1`."
      ],
      spravne: 0,
      vysvetleni: "Příkaz `switch` funguje jako skok na návěští; bez `break;` pokračuje vykonávání plynule do dalších `case` větví. Úmyslné propadnutí používáme jen při sdílení stejné akce více hodnotami.",
      blok: 1
    },
    {
      id: "3-03",
      typ: "pn",
      otazka: "V jazyce C lze v příkazu `switch (nazev)` přímo porovnávat textové řetězce nebo reálná čísla `double`, například `case \"krychle\":`.",
      spravne: false,
      vysvetleni: "Řídicí výraz příkazu `switch` v C smí být pouze celočíselného typu (`int`, `char`, `enum`). Řetězce se v C porovnávají funkcí `strcmp()` v řetězci `if / else if`.",
      blok: 1
    },
    {
      id: "3-04",
      typ: "abcd",
      otazka: "Proč je dobré uzavírat tělo větví `case` do složených závorek `{ ... }` a k čemu slouží závěrečná větev `default:`?",
      moznosti: [
        "Složené závorky zrychlují násobení; `default:` slouží pro spuštění úklidu před `case 1:`.",
        "Bez `{ ... }` nelze v `case` zavolat `printf`; `default:` automaticky ukončí `do-while`.",
        "Složené závorky nahrazují `break;`; `default:` se spustí po každém `case`.",
        "Vlastní blok `{ ... }` dovoluje deklarovat lokální proměnné uvnitř `case` bez chyby překladu; `default:` odchytí jakoukoli neočekávanou hodnotu."
      ],
      spravne: 3,
      vysvetleni: "Norma C zakazuje uvést deklaraci proměnné bezprostředně za návěštím `case:`, proto ji obalujeme blokem `{ ... }`. Větev `default:` zajišťuje bezpečnou reakci na volbu mimo `1–6`.",
      blok: 1
    },
    {
      id: "3-05",
      typ: "karta",
      otazka: "Uveďte vzorce pro povrch `S` a objem `V` krychle (hrana `a`) a kvádru (hrany `a, b, c`) v zápisu jazyka C.",
      odpoved: "Krychle: `S = 6.0 * a * a`, `V = a * a * a`. Kvádr: `S = 2.0 * (a * b + b * c + a * c)`, `V = a * b * c`.",
      blok: 2
    },
    {
      id: "3-06",
      typ: "abcd",
      otazka: "Který pár vzorců správně počítá povrch `S` a objem `V` rotačního válce o poloměru podstavy `r` a výšce `v`?",
      moznosti: [
        "`S = M_PI * r * r + 2 * M_PI * r * v` a `V = (1.0 / 3.0) * M_PI * r * r * v`",
        "`S = 2.0 * M_PI * r * (r + v)` a `V = M_PI * r * r * v`",
        "`S = 2.0 * M_PI * r * v` a `V = 2.0 * M_PI * r * r * v`",
        "`S = 4.0 * M_PI * r * r` a `V = M_PI * r * v`"
      ],
      spravne: 1,
      vysvetleni: "Povrch válce tvoří dvě kruhové podstavy (`2πr²`) a obdélníkový plášť (`2πrv`), což po vytknutí dává `2πr(r + v)`. Objem válce je součin obsahu podstavy a výšky `πr²v`.",
      blok: 3
    },
    {
      id: "3-07",
      typ: "abcd",
      otazka: "Jak v jazyce C určíte délku tvořící přímky (strany) kužele `s` a jeho celkový povrch `S` ze zadaného poloměru `r` a výšky `v`?",
      moznosti: [
        "`s = sqrt(r * r + v * v);` a `S = M_PI * r * (r + s);`",
        "`s = r + v;` a `S = 2.0 * M_PI * r * s;`",
        "`s = sqrt(r + v);` a `S = M_PI * r * r + s;`",
        "`s = fabs(r - v);` a `S = M_PI * s * s;`"
      ],
      spravne: 0,
      vysvetleni: "Poloměr `r`, výška `v` a strana kužele `s` tvoří pravoúhlý trojúhelník s přeponou `s`, proto `s = sqrt(r*r + v*v)`. Povrch je pak součtem kruhové podstavy `πr²` a pláště `πrs`.",
      blok: 3
    },
    {
      id: "3-08",
      typ: "pn",
      otazka: "Výraz `(1 / 3) * M_PI * r * r * v` v jazyce C vždy vrátí nulu `0.00`, protože dělení dvou celých čísel `1 / 3` proběhne celočíselně a dá výsledek `0`.",
      spravne: true,
      vysvetleni: "V jazyce C rozhodují o typu dělení jeho operandy: dvě celá čísla `1` a `3` dají podíl `0` bez zbytku. Pro reálný zlomek musíte zapsat alespoň jedno číslo desetinně, tedy `1.0 / 3.0`.",
      blok: 3
    },
    {
      id: "3-09",
      typ: "abcd",
      otazka: "Jaké správné C výrazy počítají povrch `S` a objem `V` koule o poloměru `r`?",
      moznosti: [
        "`S = 2.0 * M_PI * r * r` a `V = (1.0 / 3.0) * M_PI * r * r * r`",
        "`S = 4.0 * M_PI * r` a `V = (4 / 3) * M_PI * r * r * r`",
        "`S = 4.0 * M_PI * r * r` a `V = (4.0 / 3.0) * M_PI * r * r * r`",
        "`S = M_PI * r * r * r` a `V = 4.0 * M_PI * r * r`"
      ],
      spravne: 2,
      vysvetleni: "Povrch koule je `4πr²` a objem `(4/3)πr³`. Použití `4 / 3` bez `.0` by dalo celé číslo `1` místo `1.3333...`, proto musíme psát `4.0 / 3.0`.",
      blok: 4
    },
    {
      id: "3-10",
      typ: "abcd",
      otazka: "Jak správně vypočítáte stěnovou výšku `vs` a povrch `S` pravidelného čtyřbokého jehlanu ze strany čtvercové podstavy `a` a tělesové výšky `v`?",
      moznosti: [
        "`vs = sqrt(a * a + v * v);` a `S = a * a + 4.0 * a * vs;`",
        "`vs = a / 2.0 + v;` a `S = a * a + a * vs;`",
        "`vs = v;` a `S = 2.0 * a * a + 2.0 * a * v;`",
        "`vs = sqrt((a / 2.0) * (a / 2.0) + v * v);` a `S = a * a + 2.0 * a * vs;`"
      ],
      spravne: 3,
      vysvetleni: "Vzdálenost od paty výšky ke středu hrany podstavy je `a / 2.0`, takže stěnová výška tvoří přeponu pravoúhlého trojúhelníku. Plášť tvoří `4` trojúhelníky o obsahu `a * vs / 2`, tedy dohromady `2 * a * vs`.",
      blok: 4
    },
    {
      id: "3-11",
      typ: "karta",
      otazka: "Jaké hodnoty stěnové výšky `vs`, povrchu `S` a objemu `V` vyjdou pro pravidelný čtyřboký jehlan se stranou `a = 6` a výškou `v = 4`?",
      odpoved: "Polovina strany je `a / 2 = 3`, tedy `vs = sqrt(3² + 4²) = 5.00`. Podstava má obsah `36`, plášť `2 * 6 * 5 = 60`, celkový povrch je `S = 96.00` a objem `V = (1.0 / 3.0) * 36 * 4 = 48.00`.",
      blok: 4
    },
    {
      id: "3-12",
      typ: "pn",
      otazka: "Vytvoření společné pomocné funkce `nactiKladnyRozmer()` pro kontrolu `scanf != 1` a `<= 0` odstraňuje duplikovaný kód napříč všemi šesti větvemi `switch`.",
      spravne: true,
      vysvetleni: "Místo opakování identické validační smyčky u každé z hran a poloměrů (`a, b, c, r, v`) stačí funkci napsat jednou a v každém `case` ji jen zavolat.",
      blok: 5
    },
    {
      id: "3-13",
      typ: "abcd",
      otazka: "Jaké výsledky vypíše program pro rotační kužel (`case 4`) se vstupy `r = 3` a `v = 4`?",
      moznosti: [
        "`s = 7.00, S = 94.25, V = 113.10`",
        "`s = 5.00, S = 75.40, V = 37.70`",
        "`s = 5.00, S = 28.27, V = 0.00`",
        "`s = 2.65, S = 53.20, V = 37.70`"
      ],
      spravne: 1,
      vysvetleni: "Strana kužele je `sqrt(9 + 16) = 5.00`, povrch `π * 3 * (3 + 5) = 24π ≈ 75.40` a objem `(1/3) * π * 9 * 4 = 12π ≈ 37.70`.",
      blok: 5
    },
    {
      id: "3-14",
      typ: "karta",
      otazka: "Proč je pro výběrové menu těles `1–6` konstrukce `switch-case` čitelnější než šest vnořených větví `if / else if`?",
      odpoved: "Příkaz `switch` na první pohled ukazuje rozvětvení jediné proměnné `volba` na diskrétní případy `case 1..6`, má jasnou záchytnou větev `default:` pro neplatné volby a přirozeně odděluje jednotlivá tělesa.",
      blok: 6
    }
  ]
});

/* ============================ 4. JavaScript – HTML formulář, select a dynamické vzorce ============================ */
window.PRG_QUIZ.push({
  qid: 4,
  items: [
    {
      id: "4-01",
      typ: "abcd",
      otazka: "Proč v obsluze události `submit` HTML formuláře pro JS kalkulačku voláme metodu `event.preventDefault()`?",
      moznosti: [
        "Zrychlí se tím výpočet konstanty `Math.PI` v prohlížeči.",
        "Zabrání se výchozímu odeslání formuláře a znovunačtení celé stránky, takže výsledek zůstane zobrazený v DOM.",
        "Vymaže všechny zadané hodnoty ze vstupních polí.",
        "Povolí odesílání dat pouze v případě prázdného vstupu."
      ],
      spravne: 1,
      vysvetleni: "Výchozí chování `<form>` při odeslání obnoví nebo přesměruje stránku a smaže stav JavaScriptu. Zavolání `event.preventDefault()` tento reload zastaví a umožní zobrazit výpočet dynamicky.",
      blok: 0
    },
    {
      id: "4-02",
      typ: "pn",
      otazka: "Shoda atributu `for` na prvku `<label for=\"inp-a\">` s atributem `id=\"inp-a\"` u `<input>` zlepší přístupnost pro čtečky obrazovky a při kliknutí na popisek automaticky aktivuje pole.",
      spravne: true,
      vysvetleni: "Sémantické propojení `for` a `id` je základní požadavek přístupnosti formulářů a zvyšuje pohodlí ovládání na desktopu i mobilu.",
      blok: 0
    },
    {
      id: "4-03",
      typ: "abcd",
      otazka: "Který HTML prvek slouží k vizuálnímu rozdělení položek v rozbalovacím seznamu `<select>` na skupiny `Rovinné útvary` a `Prostorová tělesa`?",
      moznosti: [
        "`<fieldset>`",
        "`<section>`",
        "`<div class=\"group\">`",
        "`<optgroup label=\"...\">`"
      ],
      spravne: 3,
      vysvetleni: "Značka `<optgroup label=\"...\">` uvnitř `<select>` vytváří neklikatelné tučné nadpisy kategorií, které přehledně člení desítku geometrických položek.",
      blok: 1
    },
    {
      id: "4-04",
      typ: "abcd",
      otazka: "Která vlastnost a událost v JavaScriptu slouží ke zjištění aktuální volby v prvku `<select>` a okamžité reakci na přepnutí uživatelem?",
      moznosti: [
        "`selectEl.value` a posluchač `selectEl.addEventListener('change', fn)`",
        "`selectEl.innerHTML` a posluchač `hover`",
        "`selectEl.placeholder` a posluchač `keydown`",
        "`selectEl.checked` a posluchač `resize`"
      ],
      spravne: 0,
      vysvetleni: "Vlastnost `.value` vrací hodnotu atributu `value` vybraného `<option>` a událost `'change'` se spustí ihned při výběru jiné položky.",
      blok: 1
    },
    {
      id: "4-05",
      typ: "karta",
      otazka: "Jakou výhodu má uložení konfigurace útvarů do objektu `const TVARY = { ctverec: {...}, kruh: {...} }` oproti dlouhému řetězci `if / else if`?",
      odpoved: "Umožňuje načíst pole vstupů, popisky i vzorce jediným přístupem `TVARY[select.value]` bez opakování DOM kódu. Přidání nového tělesa pak vyžaduje pouze doplnění jednoho záznamu do objektu a jedné `<option>`.",
      blok: 1
    },
    {
      id: "4-06",
      typ: "abcd",
      otazka: "Jakým způsobem nejlépe zařídíte, aby se po výběru `Kruh` zobrazilo pouze vstupní pole poloměru `r` a pole `a, b, c, v` byla skryta?",
      moznosti: [
        "Smazat nepoužívané `<input>` prvky z HTML natrvalo pomocí `.remove()`.",
        "Přidat všem nepoužívaným polím vlastnost `readonly`.",
        "Obalit každé pole do `<div>` a podle konfigurace vybraného útvaru přepínat CSS třídu `.hidden` (`display: none`) pomocí `.classList.toggle()`.",
        "Nastavit všem polím stejné `id` a měnit jen jejich `placeholder`."
      ],
      spravne: 2,
      vysvetleni: "Přepínání třídy `.hidden` na obalových `<div>` prvcích s popiskem `<label>` zachovává původní elementy v DOM pro případné další přepnutí na jiný útvar a nezabírá prázdné místo.",
      blok: 2
    },
    {
      id: "4-07",
      typ: "pn",
      otazka: "Při přepnutí výběru v `<select>` z trojúhelníku na čtverec by měl předchozí výsledek a případná chybová hláška zůstat viditelné, aby si je uživatel nemusel pamatovat.",
      spravne: false,
      vysvetleni: "Zobrazený starý výsledek jiného útvaru vedle prázdných nebo nově přepnutých polí působí matoucím dojmem. Událost `change` proto musí předchozí výsledek i chyby skrýt.",
      blok: 2
    },
    {
      id: "4-08",
      typ: "abcd",
      otazka: "Proč je při dynamickém vkládání přiložených vzorců nebo výsledku do DOM bezpečnější použít `.textContent` než skládat HTML řetězec do `.innerHTML`?",
      moznosti: [
        "`.textContent` automaticky spočítá matematický výraz.",
        "`.textContent` nevkládá HTML značky jako aktivní DOM a chrání aplikaci před zranitelností `XSS` při práci s textem.",
        "`.innerHTML` nefunguje uvnitř elementů `<div>` a `<ul>`.",
        "`.textContent` automaticky aplikuje tučné písmo a modrou barvu."
      ],
      spravne: 1,
      vysvetleni: "Vlastnost `.textContent` interpretuje řetězec čistě jako prostý text, takže se případné znaky `<` nebo `>` nikdy nespustí jako škodlivý skript (`XSS`) a prohlížeč jej vykreslí rychleji.",
      blok: 3
    },
    {
      id: "4-09",
      typ: "abcd",
      otazka: "Kdy musíte zavolat funkci `aktualizujRozhrani()`, aby uživatel viděl správná pole i přiložené vzorce už bezprostředně po otevření stránky?",
      moznosti: [
        "Stačí ji zavolat až po prvním kliknutí na tlačítko `Vypočítat`.",
        "Až po uplynutí `5` sekund pomocí `setTimeout`.",
        "Pouze při události `resize` okna prohlížeče.",
        "Hned při inicializaci stránky (po načtení DOM) a následně při každé události `change` na `<select>`."
      ],
      spravne: 3,
      vysvetleni: "Kdyby se aktualizace spouštěla pouze na událost `change`, byl by box vzorců po prvním načtení stránky prázdný a všechna pole by zůstala ve výchozím stavu. Proto se volá i při startu aplikace.",
      blok: 3
    },
    {
      id: "4-10",
      typ: "karta",
      otazka: "K čemu slouží atribut `aria-live=\"polite\"` na kontejneru přiložených vzorců a výsledků?",
      odpoved: "Označuje dynamicky měněnou oblast stránky pro asistenční technologie (čtečky obrazovky), které po přepnutí `<select>` nebo po výpočtu automaticky přečtou uživateli aktualizované vzorce či výsledek.",
      blok: 3
    },
    {
      id: "4-11",
      typ: "abcd",
      otazka: "Co se stane, pokud vložíte skript do `<head>` stránky bez posluchače `DOMContentLoaded` a přímo v něm zavoláte `document.getElementById('tvar').addEventListener(...)`?",
      moznosti: [
        "Prvek ještě neexistuje, `getElementById` vrátí `null` a skript spadne s chybou `TypeError`.",
        "Prohlížeč automaticky přesune `<script>` na konec `<body>`.",
        "Událost `change` se naváže na celý dokument `document`.",
        "Kód proběhne dvakrát bez chyby."
      ],
      spravne: 0,
      vysvetleni: "HTML parser zpracovává dokument shora dolů, takže při vykonávání skriptu v `<head>` ještě značky z `<body>` nejsou v DOM vytvořeny. Skript proto umisťujeme před `</body>` nebo čekáme na `DOMContentLoaded`.",
      blok: 4
    },
    {
      id: "4-12",
      typ: "pn",
      otazka: "Oddělení funkce pro překreslení formuláře (`aktualizujRozhrani`) od výpočetní funkce (`vypocitej`) udržuje kód přehledný a usnadňuje úpravy při obhajobě.",
      spravne: true,
      vysvetleni: "Každá funkce má jednu jasnou odpovědnost – změna vzhledu či vzorců při výběru nezasahuje do matematické validace a výpočtu.",
      blok: 4
    },
    {
      id: "4-13",
      typ: "abcd",
      otazka: "Kde v prohlížeči (`F12`) nejrychleji ověříte, že při přepínání všech položek `<select>` nevznikají žádné běhové chyby JavaScriptu a třída `.hidden` se správně aplikuje?",
      moznosti: [
        "V kartě `Network` podle velikosti souboru `favicon.ico`.",
        "V menu `Záložky` prohlížeče.",
        "V panelech `Console` (nulové červené chyby) a `Elements` (živá kontrola tříd na DOM prvcích).",
        "Pouze v nastavení tiskárny přes `Ctrl+P`."
      ],
      spravne: 2,
      vysvetleni: "Panel `Console` okamžitě vypíše každou neošetřenou výjimku typu `TypeError` a panel `Elements` zobrazuje aktuální stav tříd `.hidden` a atributů prvků v reálném čase.",
      blok: 5
    },
    {
      id: "4-14",
      typ: "karta",
      otazka: "Jaký je postup při přidání nového útvaru (např. koule) do formulářové aplikace s objektem `TVARY`?",
      odpoved: "Do prvku `<select>` v HTML přidáte jednu položku `<option value=\"koule\">Koule</option>` a do objektu `TVARY` v JS doplníte klíč `koule` s vlastnostmi `nazev`, `pole`, `popisky`, `vzorce` a výpočtem `spocitej`.",
      blok: 6
    }
  ]
});

/* ============================ 5. JavaScript – kontrola vstupů, ošetření hodnot, výpočet, komentáře ============================ */
window.PRG_QUIZ.push({
  qid: 5,
  items: [
    {
      id: "5-01",
      typ: "abcd",
      otazka: "Proč při kontrole uživatelských vstupů nestačí spolehnout se pouze na HTML5 atributy `<input type=\"number\" min=\"0\" required>`?",
      moznosti: [
        "Atribut `min=\"0\"` zakazuje i kladné desetinné hodnoty menší než `1`.",
        "Prohlížeče v `type=\"number\"` nepodporují záporné číslo `-5` v konzoli.",
        "Uživatel může atributy snadno upravit v `DevTools`, různě se chová česká desetinná čárka a při zadání textu vrací DOM prvek prázdný řetězec bez detailu chyby.",
        "`type=\"number\"` nefunguje ve formulářích se značkou `<select>`."
      ],
      spravne: 2,
      vysvetleni: "HTML5 atributy jsou užitečná nápověda, ale ne spolehlivá ochrana – při použití `<input type=\"text\" inputmode=\"decimal\">` a vlastní JS validace ošetříte čárku, prázdno, text i záporné hodnoty jednotně.",
      blok: 0
    },
    {
      id: "5-02",
      typ: "abcd",
      otazka: "Jaký je zásadní rozdíl mezi převodem řetězce `\"12abc\"` pomocí `Number(\"12abc\")` a pomocí `parseFloat(\"12abc\")`?",
      moznosti: [
        "`Number(\"12abc\")` vrátí `NaN` a chybu odhalí, kdežto `parseFloat(\"12abc\")` potichu odřízne písmena a vrátí číslo `12`.",
        "`parseFloat(\"12abc\")` vyhodí výjimku, kdežto `Number(\"12abc\")` vrátí `12`.",
        "Obě funkce vrátí přesně `12`.",
        "Obě funkce vrátí `0`."
      ],
      spravne: 0,
      vysvetleni: "Funkce `parseFloat` parsuje číslo zleva až po první nečíselný znak a zbytek ignoruje, takže překlep typu `12s` by prošel jako `12`. Přísný převod `Number()` odmítne celý řetězec jako `NaN`.",
      blok: 0
    },
    {
      id: "5-03",
      typ: "pn",
      otazka: "Volání `Number(\"   \")` nebo `Number(\"\")` vrátí v JavaScriptu hodnotu `NaN`, takže samostatná kontrola prázdného řetězce není před převodem potřeba.",
      spravne: false,
      vysvetleni: "Prázdný řetězec i řetězec ze samých mezer převede `Number()` na číslo `0` (`isNaN(\"\")` je `false`!). Proto musíme prázdnotu zkontrolovat explicitně podmínkou `raw === ''` ještě před převodem.",
      blok: 0
    },
    {
      id: "5-04",
      typ: "karta",
      otazka: "Proč před voláním `Number()` v české webové kalkulačce provádíme řetězení metod `.trim().replace(',', '.')`?",
      odpoved: "Metoda `.trim()` odstraní nechtěné mezery na začátku a na konci vstupu a `.replace(',', '.')` převede českou desetinnou čárku (např. `3,5`) na tečku (`3.5`), kterou vyžaduje JavaScript.",
      blok: 0
    },
    {
      id: "5-05",
      typ: "abcd",
      otazka: "Jaký je rozdíl mezi globální funkcí `isNaN(\"abc\")` a striktní metodou `Number.isNaN(\"abc\")`?",
      moznosti: [
        "Obě vrátí `false`, protože `\"abc\"` je textový řetězec.",
        "`isNaN(\"abc\")` nejprve převede argument na číslo a vrátí `true`, zatímco `Number.isNaN(\"abc\")` nekonvertuje a vrátí `false`.",
        "`Number.isNaN(\"abc\")` vyhodí chybu syntaxe.",
        "`isNaN(\"abc\")` vrátí `0`, kdežto `Number.isNaN` vrátí `NaN`."
      ],
      spravne: 1,
      vysvetleni: "Globální `isNaN()` zkouší převod přes `Number()`, zatímco `Number.isNaN(x)` vrací `true` výhradně tehdy, když už je `x` číselného typu a má hodnotu `NaN`. Správně proto nejprve převádíme `const num = Number(raw)`.",
      blok: 1
    },
    {
      id: "5-06",
      typ: "abcd",
      otazka: "Která kontrolní podmínka nad převedenou proměnnou `num = Number(raw)` spolehlivě odmítne `NaN` i přetečení na `Infinity` nebo `-Infinity`?",
      moznosti: [
        "`if (num === NaN)`",
        "`if (typeof num === 'undefined')`",
        "`if (num == null)`",
        "`if (Number.isNaN(num) || !Number.isFinite(num))`"
      ],
      spravne: 3,
      vysvetleni: "Hodnota `NaN` se v JS nerovná ani sama sobě (`NaN === NaN` je `false`), takže přímé porovnání nikdy nezabere. Funkce `Number.isFinite(num)` vrací `true` jen pro běžná konečná čísla.",
      blok: 1
    },
    {
      id: "5-07",
      typ: "pn",
      otazka: "Podmínka `if (num <= 0)` v geometrické validaci bezpečně odchytí jak záporné vstupy (např. `-5`), tak hraniční nulu (`0`).",
      spravne: true,
      vysvetleni: "Žádný rozměr rovinného útvaru ani prostorového tělesa nesmí být záporný ani nulový, proto ostré porovnání `<= 0` zamítne oba neplatné stavy.",
      blok: 2
    },
    {
      id: "5-08",
      typ: "abcd",
      otazka: "Co se vypíše na obrazovku, pokud v JS aplikaci spočítáte Heronův vzorec `Math.sqrt(s*(s-a)*(s-b)*(s-c))` pro `a = 1, b = 2, c = 10` bez kontroly trojúhelníkové nerovnosti?",
      moznosti: [
        "Výsledek obsahu vyjde `NaN`, protože argument `Math.sqrt` bude záporný.",
        "JavaScript automaticky převede záporné číslo na kladné.",
        "Prohlížeč vyhodí výjimku `MathError` a skript se zastaví.",
        "Výsledek vyjde vždy přesně `0.00`."
      ],
      spravne: 0,
      vysvetleni: "Na rozdíl od některých jazyků `Math.sqrt(-10)` v JavaScriptu nevyvolá výjimku, ale tiše vrátí `NaN`. Proto je kontrola trojúhelníkové nerovnosti před výpočtem povinná.",
      blok: 2
    },
    {
      id: "5-09",
      typ: "karta",
      otazka: "Co musíte udělat se starým výsledkovým boxem (`#vysledek-box`), když následující pokus uživatele o výpočet skončí chybou validace?",
      odpoved: "Musíte box předchozího výsledku okamžitě skrýt (přidáním `.hidden`) nebo vyčistit ještě před samotnou kontrolou vstupů, aby pod červeným chybovým hlášením nezůstal starý klamavý výsledek.",
      blok: 2
    },
    {
      id: "5-10",
      typ: "abcd",
      otazka: "Jaký datový typ vrací metoda `(28.2743).toFixed(2)` v JavaScriptu a nač si musíte dát pozor?",
      moznosti: [
        "Vrací zaokrouhlené číslo `number`, s nímž lze rovnou sčítat.",
        "Vrací textový řetězec `\"28.27\"` (`string`), takže s ní nelze přímo počítat jako s číslem (jinak `+` řetězí text).",
        "Vrací pole číslic `[28, 27]`.",
        "Vrací `NaN`, pokud číslo obsahuje více než dvě desetinná místa."
      ],
      spravne: 1,
      vysvetleni: "Metoda `.toFixed(n)` slouží k finálnímu formátování výpisu pro uživatele a vrací řetězec. Pokud potřebujete číslo zaokrouhlit pro další matematiku, použijte `Math.round((x + Number.EPSILON) * 100) / 100`.",
      blok: 3
    },
    {
      id: "5-11",
      typ: "pn",
      otazka: "V JavaScriptu musíte u vzorce objemu kužele psát `(1.0 / 3.0)` stejně jako v C, protože samotný zápis `(1 / 3)` v JS vyjde jako nula `0`.",
      spravne: false,
      vysvetleni: "JavaScript používá pro všechna čísla `64bitovou` plovoucí řádovou čárku (`IEEE 754`), nikoli celočíselné dělení. Výraz `1 / 3` proto v JS přímo vrací `0.3333333333333333`.",
      blok: 3
    },
    {
      id: "5-12",
      typ: "abcd",
      otazka: "K čemu slouží direktiva `'use strict';` a dokumentační komentáře `JSDoc` (`/** @param ... @returns ... */`) v JavaScript souboru?",
      moznosti: [
        "`'use strict';` zakazuje používat objekt `Math` a `JSDoc` se spouští jako test v prohlížeči.",
        "`'use strict';` zapíná českou desetinnou čárku a `JSDoc` zmenšuje velikost souboru.",
        "`'use strict';` odhaluje tiché chyby (např. nedeklarované globální proměnné) a `JSDoc` srozumitelně dokumentuje parametry a návratové typy funkcí.",
        "Obojí je pouze pro jazyk C a v JavaScriptu vyvolá syntaktickou chybu."
      ],
      spravne: 2,
      vysvetleni: "Přísný režim `'use strict';` zvyšuje bezpečnost kódu a předchází nechtěnému přepsání globálního prostoru. Komentáře `JSDoc` pak poskytují srozumitelnou dokumentaci funkcí jak editorům (`IDE`), tak maturitní komisi.",
      blok: 4
    },
    {
      id: "5-13",
      typ: "abcd",
      otazka: "Která testovací sada vstupů nejlépe prověří odolnost validátoru v JavaScriptu před odevzdáním aplikace?",
      moznosti: [
        "Pouze kladná celá čísla `1`, `2`, `10`.",
        "Pouze text `\"ahoj\"` bez testu záporných čísel.",
        "Pouze test změny barvy tlačítka v CSS.",
        "Kombinace `\"\"` (prázdno), `\"   \"` (mezery), `\"abc\"` (text), `\"12px\"` (částečné číslo), `\"-5\"`, `\"0\"` a `\"3,5\"` (česká čárka)."
      ],
      spravne: 3,
      vysvetleni: "Teprve pokrytím prázdných řetězců, smíšeného textu (`12px`), nuly, záporných hodnot a české čárky ověříte, že se nikde neobjeví `NaN`, `0` ani nesmyslný výpočet.",
      blok: 5
    },
    {
      id: "5-14",
      typ: "karta",
      otazka: "Vyjmenujte přesné pořadí čtyř kontrol uvnitř validační funkce `nactiKladneCislo(inputEl, nazev)` v JavaScriptu.",
      odpoved: "1) Ořezání mezer a převod čárky na tečku (`.trim().replace(',', '.')`), 2) test prázdného řetězce (`raw === ''`), 3) přísný převod `Number(raw)` a kontrola `isNaN(num) || !Number.isFinite(num)`, 4) kontrola kladnosti (`num <= 0`).",
      blok: 6
    }
  ]
});

/* ============================ 6. Modelové zadání 1 – kompletní řešení C + JavaScript ============================ */
window.PRG_QUIZ.push({
  qid: 6,
  items: [
    {
      id: "6-01",
      typ: "abcd",
      otazka: "Kterých `10` geometrických objektů pokrývá kompletní Modelové zadání 1 (`4` rovinné útvary a `6` prostorových těles)?",
      moznosti: [
        "2D: čtverec, obdélník, kruh, trojúhelník; 3D: krychle, kvádr, válec, kužel, koule, pravidelný čtyřboký jehlan.",
        "2D: čtverec, kosočtverec, elipsa, šestiúhelník; 3D: krychle, kvádr, hranol, dvanáctistěn.",
        "2D: pouze čtverec a kruh; 3D: pouze krychle, válec a koule.",
        "2D: lichoběžník, rovnoběžník, kruh, trojúhelník; 3D: krychle, válec, kužel, koule."
      ],
      spravne: 0,
      vysvetleni: "Modelové zadání 1 spojuje učivo rovinných útvarů (`O, S`) a prostorových těles (`S, V`) do jednotné konzolové aplikace v C i webové aplikace v JavaScriptu.",
      blok: 0
    },
    {
      id: "6-02",
      typ: "abcd",
      otazka: "Jak nejlépe zamezíte zbytečnému opisování stejné kontroly `scanf` napříč všemi `10` větvemi `switch-case` v souboru `main.c`?",
      moznosti: [
        "Odstraníte kontrolu vstupu z větví `5–10`.",
        "Všech `10` výpočtů vložíte do jediné funkce `printf`.",
        "Použijete příkaz `goto` ze všech větví zpět na začátek `main`.",
        "Vytvoříte jednu sdílenou pomocnou funkci `nactiKladnyRozmer()`, která ošetří `scanf != 1`, vyčistí buffer i hodnotu `<= 0`, a voláte ji z každé větve."
      ],
      spravne: 3,
      vysvetleni: "Samostatná funkce pro načtení kladného čísla zkracuje `main.c` o desítky řádků opakovaného kódu a zajišťuje identické chování při chybě u každého ze `10` útvarů a těles.",
      blok: 1
    },
    {
      id: "6-03",
      typ: "pn",
      otazka: "Pokud uživatel ve větvi trojúhelníku (`case 4`) v `main.c` zadá neplatné strany `1, 2, 10`, vnitřní smyčka umožní opravit zadání stran přímo v téže větvi bez nutnosti znovu volit útvar z hlavního menu.",
      spravne: true,
      vysvetleni: "Vnitřní smyčka kontrolující trojúhelníkovou nerovnost zvyšuje uživatelský komfort a šetří kroky, přičemž horní limit pokusů brání zacyklení při neinteraktivním testování.",
      blok: 2
    },
    {
      id: "6-04",
      typ: "abcd",
      otazka: "Jak vypadají správné výpočty pro kužel (`r, v`) a čtyřboký jehlan (`a, v`) v konzolové části `main.c`?",
      moznosti: [
        "Kužel: `V = (1 / 3) * M_PI * r * r * v`; Jehlan: `S = a * a + 4 * a * v`",
        "Kužel: `s = sqrt(r*r + v*v)`, `V = (1.0/3.0) * M_PI * r * r * v`; Jehlan: `vs = sqrt((a/2.0)*(a/2.0) + v*v)`, `S = a*a + 2.0*a*vs`",
        "Kužel: `s = r + v`, `S = M_PI * r * s`; Jehlan: `V = (1.0 / 2.0) * a * a * v`",
        "Kužel: `S = 2.0 * M_PI * r * v`; Jehlan: `vs = sqrt(a*a + v*v)`"
      ],
      spravne: 1,
      vysvetleni: "U obou špičatých těles musíme nejprve Pythagorovou větou spočítat šikmou stěnovou veličinu (`s` u kužele, `vs` u jehlanu) a pro objem použít reálný zlomek `1.0 / 3.0`.",
      blok: 2
    },
    {
      id: "6-05",
      typ: "karta",
      otazka: "Jaké tři soubory tvoří kompletní Modelové zadání 1 a jak spolupracují `index.html` se souborem `script.js`?",
      odpoved: "Projekt tvoří konzolový soubor `main.c` a dvojice webových souborů `index.html` + `script.js`. Na konci `<body>` v `index.html` je vložen tag `<script src=\"script.js\"></script>`, takže logika validace a výpočtů je čistě oddělena od HTML struktury.",
      blok: 3
    },
    {
      id: "6-06",
      typ: "abcd",
      otazka: "Co musí přesně souhlasit mezi prvkem `<select id=\"objekt\">` v `index.html` a konfigurační mapou `OBJEKTY` v `script.js`?",
      moznosti: [
        "Barva písma a šířka tlačítka v CSS.",
        "Počet komentářů v HTML a délka názvu souboru `main.c`.",
        "Hodnoty atributů `value` u všech `10` značek `<option>` musí přesně odpovídat názvům klíčů v objektu `OBJEKTY`.",
        "Pořadí funkcí v `script.js` musí odpovídat abecednímu pořadí v `<select>`."
      ],
      spravne: 2,
      vysvetleni: "Obsluha `OBJEKTY[select.value]` vyhledává konfiguraci útvaru přímo podle atributu `value` vybrané položky `<option>`, proto se klíče musí shodovat na znak přesně.",
      blok: 4
    },
    {
      id: "6-07",
      typ: "pn",
      otazka: "Po přepnutí výběru v `index.html` z koule (`1` parametr `r`) na kvádr (`3` parametry `a, b, c`) musí uživatel ručně obnovit stránku (`F5`), aby se zobrazila pole pro hrany `b` a `c`.",
      spravne: false,
      vysvetleni: "Posluchač události `'change'` na prvku `<select>` okamžitě přepne viditelnost obalových `<div>` prvků přes `.classList.toggle('hidden', ...)` i bez obnovení stránky.",
      blok: 4
    },
    {
      id: "6-08",
      typ: "abcd",
      otazka: "Co udělá funkce `nactiKladne()` v `script.js`, pokud uživatel zadá do pole rozměru text `\"3,5\"` vs. text `\"3,5abc\"`?",
      moznosti: [
        "`\"3,5\"` převede na platné číslo `3.5` po nahrazení čárky tečkou; `\"3,5abc\"` odmítne jako nečíselný vstup (`isNaN`) a zvýrazní pole červeně.",
        "Oba vstupy zahodí jako chybu, protože JavaScript zná pouze celá čísla.",
        "Oba vstupy převede na `3.5` pomocí funkce `parseFloat()`.",
        "`\"3,5\"` převede na `NaN` a `\"3,5abc\"` převede na `0`."
      ],
      spravne: 0,
      vysvetleni: "Normalizace `.trim().replace(',', '.')` vyhoví české čárce u `\"3,5\"`, kdežto následné přísné `Number()` označí `\"3.5abc\"` za `NaN` a zabrání částečnému načtení.",
      blok: 5
    },
    {
      id: "6-09",
      typ: "abcd",
      otazka: "Křížové ověření C vs. JS: jaké shodné výsledky musí vrátit jak `main.c` (volba `8`), tak `script.js` (výběr `Kužel`) pro vstupy `r = 3` a `v = 4`?",
      moznosti: [
        "`s = 5.00, S = 50.27, V = 113.10`",
        "`s = 5.00, S = 24.00, V = 12.00`",
        "`s = 5.00, S = 75.40, V = 37.70`",
        "`s = 7.00, S = 94.25, V = 37.70`"
      ],
      spravne: 2,
      vysvetleni: "Pomocná strana je `5.00`, povrch `π · 3 · (3 + 5) ≈ 75.40` a objem `(1/3) · π · 9 · 4 ≈ 37.70` – oba programy musí na `2` desetinná místa souhlasit.",
      blok: 6
    },
    {
      id: "6-10",
      typ: "karta",
      otazka: "Uveďte křížové kontrolní výsledky (na `2` desetinná místa) pro trojúhelník (`3, 4, 5`) a pravidelný čtyřboký jehlan (`a = 6, v = 4`), kterými ověříte shodu C a JS.",
      odpoved: "Trojúhelník (`3, 4, 5`): `O = 12.00`, `S = 6.00`. Čtyřboký jehlan (`a = 6, v = 4`): stěnová výška `vs = 5.00`, povrch `S = 96.00`, objem `V = 48.00`.",
      blok: 6
    },
    {
      id: "6-11",
      typ: "abcd",
      otazka: "Jak se musí zachovat jak `main.c`, tak `script.js`, když uživatel pro trojúhelník zadá strany `a = 2, b = 3, c = 10`?",
      moznosti: [
        "Spočítají pouze obvod `15.00` a místo obsahu vypíšou `NaN`.",
        "Oba programy zkontrolují trojúhelníkovou nerovnost ještě před výpočtem `sqrt` / `Math.sqrt` a vypíšou srozumitelné varování bez výpočtu.",
        "C program spadne, ale JS vypíše `0.00`.",
        "Oba programy prohodí strany a spočítají kvádr."
      ],
      spravne: 1,
      vysvetleni: "Trojice `2, 3, 10` porušuje trojúhelníkovou nerovnost (`2 + 3 <= 10`), proto oba validátory výpočet zastaví před odmocninou a oznámí důvod uživateli.",
      blok: 6
    },
    {
      id: "6-12",
      typ: "pn",
      otazka: "Zatímco v jazyce C dává zápis `1 / 3` nulu (`0`), v JavaScriptu dává tentýž zápis `1 / 3` přibližně `0.3333...`, protože všechna čísla v JS mají plovoucí desetinnou čárku.",
      spravne: true,
      vysvetleni: "Tento typový rozdíl je při srovnávání obou jazyků u maturitní obhajoby zásadní: v C musíte psát `1.0 / 3.0`, kdežto v JS je `number` vždy `64bitový` float (`IEEE 754`).",
      blok: 7
    },
    {
      id: "6-13",
      typ: "abcd",
      otazka: "Jaké dvojici mechanismů odpovídá ošetření nečíselného vstupu `\"abc\"` v jazyce C oproti JavaScriptu?",
      moznosti: [
        "C: `parseFloat` | JS: `getchar()`",
        "C: `Math.isnan()` | JS: `scanf(\"%lf\")`",
        "C: `if (volba == \"abc\")` | JS: `while (getchar())`",
        "C: test `scanf(...) != 1` s vyčištěním fronty `stdin` | JS: převod `Number()` s kontrolou `isNaN` / `!Number.isFinite`"
      ],
      spravne: 3,
      vysvetleni: "Konzolové C hlídá počet převedených položek ze `scanf` a čistí zbylé znaky z proudu, kdežto webový JS čte text z pole `<input>` a ověřuje výsledek číselného převodu.",
      blok: 7
    },
    {
      id: "6-14",
      typ: "karta",
      otazka: "Porovnejte před maturitní komisí řízení běhu obou aplikací: sekvenční cyklus `do-while` v C vs. událostmi řízené rozhraní v JavaScriptu.",
      odpoved: "Konzolový program v C řídí tok lineárně – uživatel je v cyklu `do-while` postupně dotazován přes `scanf`. Webová aplikace v JS je řízena událostmi (`change` na `<select>`, `submit` na `<form>`), takže uživatel může kdykoli měnit vstupy a přepínat útvary v libovolném pořadí.",
      blok: 7
    }
  ]
});
