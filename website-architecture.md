# FÁZE 2: Plánování a architektura webu

## Specifikace projektu

### Základní informace
- **Název**: DenziCare - Centrum kostní denzitometrie
- **Cílová skupina**: Primárně pacienti 40-70 let, sekundárně odkazující lékaři
- **Geografické zaměření**: Kraj Vysočina, ČR (s rozšířením na okolní kraje)
- **Typ ordinace**: Soukromá, moderní, s přátelským a osobním přístupem
- **Technologie**: Čistý HTML5/CSS3/vanilla JavaScript

### Positioning
"Moderní centrum kostní denzitometrie s lidským přístupem - kde se zdraví potkává s péčí"

## Kompletní sitemap

```
├── 🏠 Úvodní stránka (index.html)
│   ├── Hero sekce s hlavním sdělením
│   ├── Přehled služeb (3 hlavní bloky)
│   ├── Proč si vybrat nás (6 výhod)
│   ├── Online objednání (quick booking)
│   ├── Testimonials pacientů
│   └── Kontaktní informace
│
├── 🔬 O vyšetření (o-vysetreni.html)
│   ├── Co je kostní denzitometrie
│   ├── DEXA technologie (s vizualizací)
│   ├── Kdy je vyšetření doporučeno
│   ├── Průběh vyšetření (krok za krokem)
│   ├── Interpretace výsledků
│   ├── Bezpečnost a radiace
│   └── FAQ - Časté otázky
│
├── 👥 Pro pacienty (pro-pacienty.html)
│   ├── Příprava na vyšetření
│   ├── Co očekávat během návštěvy
│   ├── Po vyšetření - co dál
│   ├── Rizikové faktory osteoporózy
│   ├── Prevence a životní styl
│   ├── Formuláře ke stažení
│   └── Checklist před návštěvou
│
├── 🩺 Pro lékaře (pro-lekare.html)
│   ├── Informace pro odkazující lékaře
│   ├── Indikace k vyšetření
│   ├── Interpretační služby
│   ├── Referenční hodnoty
│   ├── Žádanka a formuláře
│   ├── Kontakt pro lékařské konzultace
│   └── Vzdělávací materiály
│
├── 💰 Ceník a úhrady (cenik.html)
│   ├── Ceník služeb
│   ├── Úhrady zdravotních pojišťoven
│   ├── Samoplátci
│   ├── Balíčky služeb
│   ├── Firemní programy
│   └── Způsoby platby
│
├── 📅 Objednání (objednani.html)
│   ├── Online kalendář
│   ├── Výběr typu vyšetření
│   ├── Osobní údaje
│   ├── Kontaktní preference
│   ├── Speciální požadavky
│   └── Potvrzení objednávky
│
├── 📝 Blog a články (blog.html)
│   ├── Zdraví kostí
│   ├── Výživa a suplementy
│   ├── Cvičení a pohyb
│   ├── Hormonální změny
│   ├── Prevence osteoporózy
│   ├── Novinky z oboru
│   └── [jednotlivé články: blog/clanek-nazev.html]
│
├── 🏥 O nás (o-nas.html)
│   ├── Naše vize a hodnoty
│   ├── Tým specialistů
│   ├── Historie a zkušenosti
│   ├── Technické vybavení
│   ├── Certifikace a akreditace
│   └── Fotogalerie ordinace
│
├── 📞 Kontakt (kontakt.html)
│   ├── Kontaktní údaje
│   ├── Adresa a mapa
│   ├── Ordinační hodiny
│   ├── Parkování
│   ├── Dopravní spojení
│   ├── Kontaktní formulář
│   └── Důležité telefony
│
└── 🔧 Technické stránky
    ├── Vyhledávání (search.html)
    ├── Sitemap (sitemap.html)
    ├── Ochrana údajů (gdpr.html)
    ├── Podmínky užití (podminky.html)
    └── 404 - Stránka nenalezena (404.html)
```

## Wireframes hlavních stránek

### 1. Úvodní stránka (Desktop)

```
┌─────────────────────────────────────────────────────────────┐
│ HEADER: Logo | Navigace | Telefon | Objednat se (CTA)       │
├─────────────────────────────────────────────────────────────┤
│ HERO SEKCE                                                  │
│ ┌─────────────────┐  ┌─────────────────────────────────────┐│
│ │                 │  │ H1: Moderní denzitometrie           ││
│ │   Obrázek       │  │     s lidským přístupem             ││
│ │   pacienta      │  │                                     ││
│ │                 │  │ Podtext: Rychle, přesně, pohodlně   ││
│ │                 │  │                                     ││
│ │                 │  │ [Objednat vyšetření] [Zjistit více] ││
│ └─────────────────┘  └─────────────────────────────────────┘│
├─────────────────────────────────────────────────────────────┤
│ SLUŽBY (3 sloupce)                                          │
│ ┌──────────┐ ┌──────────┐ ┌──────────┐                      │
│ │   🔬     │ │    👥    │ │    🩺    │                      │
│ │DEXA scan │ │Poradna   │ │Konzult.  │                      │
│ │          │ │          │ │          │                      │
│ └──────────┘ └──────────┘ └──────────┘                      │
├─────────────────────────────────────────────────────────────┤
│ PROČ SI VYBRAT NÁS (6 výhod v 2 řadách)                    │
│ ┌─────────┐┌─────────┐┌─────────┐                           │
│ │ Moderní ││ Rychle  ││ Zkušený │                           │
│ │vybavení ││termíny  ││ tým     │                           │
│ └─────────┘└─────────┘└─────────┘                           │
│ ┌─────────┐┌─────────┐┌─────────┐                           │
│ │Přátelské││ Online  ││Dostupné │                           │
│ │prostředí││objednání││ ceny    │                           │
│ └─────────┘└─────────┘└─────────┘                           │
├─────────────────────────────────────────────────────────────┤
│ RYCHLÉ OBJEDNÁNÍ                                            │
│ ┌─────────────────────────────────────────────────────────┐ │
│ │ Kalendář | Typ vyšetření | Kontakt | [Odeslat]          │ │
│ └─────────────────────────────────────────────────────────┘ │
├─────────────────────────────────────────────────────────────┤
│ TESTIMONIALS (slider, 3 viditelné)                         │
│ ┌─────────┐ ┌─────────┐ ┌─────────┐                         │
│ │"Text 1" │ │"Text 2" │ │"Text 3" │                         │
│ │- Jméno  │ │- Jméno  │ │- Jméno  │                         │
│ └─────────┘ └─────────┘ └─────────┘                         │
├─────────────────────────────────────────────────────────────┤
│ FOOTER: Kontakt | Odkazy | Sociální sítě | Mapa            │
└─────────────────────────────────────────────────────────────┘
```

### 2. O vyšetření (Desktop)

```
┌─────────────────────────────────────────────────────────────┐
│ HEADER + BREADCRUMB: Úvod > O vyšetření                    │
├─────────────────────────────────────────────────────────────┤
│ HERO + OBSAH                                                │
│ ┌─────────────────────────────────────────────────────────┐ │
│ │ H1: Kostní denzitometrie - co potřebujete vědět        │ │
│ │ Podnadpis: Bezpečné, rychlé a přesné vyšetření         │ │
│ └─────────────────────────────────────────────────────────┘ │
├─────────────────────────────────────────────────────────────┤
│ NAVIGACE SEKCE (sticky)                                     │
│ [Co je DEXA] [Průběh] [Výsledky] [Bezpečnost] [FAQ]       │
├─────────────────────────────────────────────────────────────┤
│ OBSAH (levý sloupec: 70%, pravý: 30%)                      │
│ ┌─────────────────────────┐ ┌─────────────────────────────┐ │
│ │ CO JE DEXA              │ │ RYCHLÉ AKCE                 │ │
│ │ • Technologie           │ │ [📅 Objednat se]            │ │
│ │ • Principy měření       │ │ [📞 Zavolat]                │ │
│ │ • Výhody metody         │ │ [📧 Napsat]                 │ │
│ │                         │ │                             │ │
│ │ PRŮBĚH VYŠETŘENÍ        │ │ SOUVISEJÍCÍ ČLÁNKY          │ │
│ │ 1. Příchod (obrázek)    │ │ • Příprava na vyšetření     │ │
│ │ 2. Vyšetření (obrázek)  │ │ • Osteoporóza u žen         │ │
│ │ 3. Výsledky (obrázek)   │ │ • Prevence                  │ │
│ │                         │ │                             │ │
│ │ INTERPRETACE VÝSLEDKŮ   │ │ STÁHNĚTE SI                 │ │
│ │ • T-score vysvětlení    │ │ [PDF] Příprava na vyšetření │ │
│ │ • Z-score význam        │ │ [PDF] Formulář objednávky   │ │
│ │ • Normální hodnoty      │ │                             │ │
│ └─────────────────────────┘ └─────────────────────────────┘ │
└─────────────────────────────────────────────────────────────┘
```

### 3. Objednání - Online kalendář (Desktop)

```
┌─────────────────────────────────────────────────────────────┐
│ HEADER + BREADCRUMB: Úvod > Objednání                      │
├─────────────────────────────────────────────────────────────┤
│ PROGRESS BAR                                                │
│ ●──────●──────●──────○ (Krok 3 ze 4)                      │
│ Služba  Termín  Údaje  Potvrzení                          │
├─────────────────────────────────────────────────────────────┤
│ OBSAH (2 sloupce)                                           │
│ ┌─────────────────────────┐ ┌─────────────────────────────┐ │
│ │ KALENDÁŘ                │ │ DETAIL OBJEDNÁVKY           │ │
│ │ ┌─────────────────────┐ │ │ ┌─────────────────────────┐ │ │
│ │ │  Říjen 2024         │ │ │ │ DEXA scan               │ │ │
│ │ │ Po Út St Čt Pá So Ne│ │ │ │ Celotělové vyšetření    │ │ │
│ │ │    1  2  3  4  5  6 │ │ │ │                         │ │ │
│ │ │ 7  8  9 10 11 12 13 │ │ │ │ Datum: 15.10.2024       │ │ │
│ │ │14 15 16 17 18 19 20 │ │ │ │ Čas: 14:30             │ │ │
│ │ │21 22 23 24 25 26 27 │ │ │ │                         │ │ │
│ │ │28 29 30 31          │ │ │ │ Cena: 1,200 Kč          │ │ │
│ │ └─────────────────────┘ │ │ │ Úhrada: Pojišťovna      │ │ │
│ │                         │ │ └─────────────────────────┘ │ │
│ │ DOSTUPNÉ ČASY           │ │                             │ │
│ │ [08:00] [08:30] [09:00] │ │ OSOBNÍ ÚDAJE                │ │
│ │ [09:30] [10:00] [....]  │ │ Jméno: [________]           │ │
│ │                         │ │ Příjmení: [________]        │ │
│ │ VYBRANÝ ČAS            │ │ Telefon: [________]          │ │
│ │ ┌─────────────────────┐ │ │ Email: [________]           │ │
│ │ │ 15.10.2024, 14:30   │ │ │                             │ │
│ │ │ [Změnit]            │ │ │ [✓] Souhlasím s GDPR        │ │
│ │ └─────────────────────┘ │ │                             │ │
│ └─────────────────────────┘ │ [Zpět] [Pokračovat]         │ │
│                             └─────────────────────────────┘ │
└─────────────────────────────────────────────────────────────┘
```

### 4. Blog/Články (Desktop)

```
┌─────────────────────────────────────────────────────────────┐
│ HEADER + BREADCRUMB: Úvod > Blog                           │
├─────────────────────────────────────────────────────────────┤
│ HERO SEKCE                                                  │
│ H1: Blog o zdraví kostí | H2: Praktické rady a novinky     │
├─────────────────────────────────────────────────────────────┤
│ OBSAH (hlavní: 70%, sidebar: 30%)                          │
│ ┌─────────────────────────┐ ┌─────────────────────────────┐ │
│ │ HLAVNÍ ČLÁNEK          │ │ SIDEBAR                     │ │
│ │ ┌─────────────────────┐ │ │ ┌─────────────────────────┐ │ │
│ │ │     Obrázek         │ │ │ │ HLEDAT ČLÁNKY           │ │ │
│ │ └─────────────────────┘ │ │ │ [Vyhledávací pole]      │ │ │
│ │ H2: Název článku        │ │ │                         │ │ │
│ │ Datum | Kategorie       │ │ │ KATEGORIE               │ │ │
│ │ Perex článku...         │ │ │ □ Výživa                │ │ │
│ │ [Číst dále]            │ │ │ □ Cvičení               │ │ │
│ │                         │ │ │ □ Prevence              │ │ │
│ │ DALŠÍ ČLÁNKY (grid 2x2) │ │ │ □ Diagnostika           │ │ │
│ │ ┌────────┐ ┌────────┐  │ │ │                         │ │ │
│ │ │Obrázek │ │Obrázek │  │ │ │ POPULÁRNÍ ČLÁNKY        │ │ │
│ │ │Název   │ │Název   │  │ │ │ 1. Vápník v potravě     │ │ │
│ │ │Datum   │ │Datum   │  │ │ │ 2. Cvičení po menopauze │ │ │
│ │ └────────┘ └────────┘  │ │ │ 3. DEXA vs. jiné metody │ │ │
│ │ ┌────────┐ ┌────────┐  │ │ │                         │ │ │
│ │ │Obrázek │ │Obrázek │  │ │ │ NEWSLETTER              │ │ │
│ │ │Název   │ │Název   │  │ │ │ Email: [________]       │ │ │
│ │ │Datum   │ │Datum   │  │ │ │ [Přihlásit se]          │ │ │
│ │ └────────┘ └────────┘  │ │ │                         │ │ │
│ │                         │ │ │ TAGY                    │ │ │
│ │ PAGINACE                │ │ │ #osteoporóza #vápník    │ │ │
│ │ [<] 1 2 3 ... 8 [>]    │ │ │ #cvičení #menopauza     │ │ │
│ └─────────────────────────┘ └─────────────────────────────┘ │
└─────────────────────────────────────────────────────────────┘
```

### 5. Mobilní verze - Úvodní stránka

```
┌─────────────────────┐
│ HEADER              │
│ ☰ Logo    📞 📧    │
├─────────────────────┤
│ HERO SEKCE          │
│ ┌─────────────────┐ │
│ │    Obrázek      │ │
│ └─────────────────┘ │
│ H1: Moderní         │
│     denzitometrie   │
│ Podtext...          │
│ [Objednat se]       │
│ [Zjistit více]      │
├─────────────────────┤
│ SLUŽBY (stack)      │
│ ┌─────────────────┐ │
│ │ 🔬 DEXA scan    │ │
│ │ Popis služby... │ │
│ │ [Více info]     │ │
│ └─────────────────┘ │
│ ┌─────────────────┐ │
│ │ 👥 Poradna      │ │
│ │ Popis služby... │ │
│ │ [Více info]     │ │
│ └─────────────────┘ │
├─────────────────────┤
│ PROČ NÁS (2x3)      │
│ ┌────────┐┌────────┐│
│ │Moderní ││Rychlé  ││
│ │vybavení││termíny ││
│ └────────┘└────────┘│
├─────────────────────┤
│ OBJEDNÁNÍ           │
│ [Vybrat termín]     │
│ [Zavolat]           │
├─────────────────────┤
│ TESTIMONIAL (slider)│
│ "Text recenze..."   │
│ - Jméno pacienta    │
│ ● ○ ○               │
├─────────────────────┤
│ FOOTER (collapse)   │
│ Kontakt | Mapa      │
└─────────────────────┘
```

## Content strategie

### Obsahová struktura

#### 1. **Informační architektura**
```
Základní informace (Must-have)
├── O denzitometrii (technické info)
├── Průběh vyšetření (step-by-step)
├── Příprava pacienta (checklist)
├── Ceník a úhrady (transparentní)
└── Kontakt a objednání (snadné)

Rozšířený obsah (Should-have)
├── Blog články (pravidelné)
├── FAQ (často kladené otázky)
├── Pro lékaře (specialized)
├── Testimonials (důvěryhodnost)
└── O ordinaci (personal touch)

Premium obsah (Could-have)
├── Interaktivní kalkulátory
├── Video content (průběh vyšetření)
├── Pacientský portál
├── Newsletter
└── Mobile app
```

#### 2. **Klíčová sdělení**

**Primary messages:**
- "Moderní denzitometrie s lidským přístupem"
- "Vaše zdraví kostí v dobrých rukou"
- "Rychle, přesně, pohodlně"

**Supporting messages:**
- Nejmodernější DEXA technologie
- Zkušený tým specialistů
- Online objednávkový systém
- Individuální přístup k pacientům
- Podpora od prevence po léčbu

#### 3. **Tone of Voice**

**Charakteristiky:**
- **Profesionální, ale přátelský** - ne sterilní
- **Srozumitelný** - bez zbytečné medicínské terminologie
- **Empatický** - chápeme obavy pacientů
- **Motivující** - pozitivní přístup ke zdraví
- **Důvěryhodný** - založený na faktech a zkušenostech

**Praktické příklady:**
- ❌ "Provedeme densitometrické vyšetření skeletu metodou DEXA"
- ✅ "Změříme hustotu vašich kostí pomocí moderního DEXA skeneru"

- ❌ "Indikace k vyšetření dle algoritmu"
- ✅ "Kdy je dobré si nechat změřit kosti?"

## SEO strategie

### Klíčová slova - Primary

**Lokální targeting (Kraj Vysočina):**
```
Primární KW (Volume: High, Competition: Medium)
├── "denzitometrie Jihlava" (lokální)
├── "DEXA vyšetření Vysočina" (regionální)
├── "kostní denzitometrie Třebíč" (města)
├── "osteoporóza vyšetření Havlíčkův Brod"
└── "soukromá denzitometrie Pelhřimov"

Sekundární KW (Volume: Medium, Competition: Low)
├── "vyšetření kostí Jihlava"
├── "hustota kostí měření"
├── "prevence osteoporózy"
├── "menopauza kosti"
└── "vápník kosti vyšetření"

Long-tail KW (Conversion-focused)
├── "kde se dá vyšetřit osteoporóza Jihlava"
├── "kolik stojí denzitometrie"
├── "příprava na DEXA vyšetření"
├── "nejlepší denzitometrie Vysočina"
└── "soukromý lékař kosti Jihlava"
```

### On-page SEO struktura

**URL struktura:**
```
/ (homepage)
/o-vysetreni/
/pro-pacienty/
/pro-lekare/
/cenik/
/objednani/
/blog/
/blog/nazev-clanku/
/kontakt/
/o-nas/
```

**Meta tagy template:**
```html
<title>[Služba] | [Lokace] | DenziCare - Centrum kostní denzitometrie</title>
<meta name="description" content="[Popis služby v 150-160 znacích s lokálním KW a CTA]">

Příklad:
<title>Kostní denzitometrie Jihlava | DEXA vyšetření | DenziCare</title>
<meta name="description" content="Moderní kostní denzitometrie v Jihlavě. DEXA vyšetření s okamžitými výsledky. Objednejte se online nebo volejte +420 567 123 456.">
```

**Structured Data (Schema.org):**
```json
{
  "@type": "MedicalBusiness",
  "name": "DenziCare - Centrum kostní denzitometrie",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Šimanov 118",
    "addressLocality": "Větrný Jeníkov",
    "postalCode": "58842",
    "addressCountry": "CZ"
  },
  "medicalSpecialty": "Bone Densitometry",
  "availableService": {
    "@type": "MedicalTest",
    "name": "DEXA Bone Density Scan"
  }
}
```

Tato architektura poskytuje pevný základ pro vytvoření moderního, uživatelsky přívětivého webu, který vyčnívá v konkurenčním prostředí kostní denzitometrie v České republice.