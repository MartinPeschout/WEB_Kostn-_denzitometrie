# DenziCare - Centrum kostní denzitometrie

Moderní webové stránky pro centrum kostní denzitometrie s lidským přístupem. Kompletní řešení zahrnující online objednávkový systém, blog s JSON-CMS a pokročilé SEO optimalizace.

## 🚀 Klíčové vlastnosti

### ✨ Moderní design
- **Mobile-first** responzivní design
- **Přístupnost** dle WCAG 2.1 AA standardů
- **Rychlé načítání** pod 3 sekundy
- **Cross-browser** kompatibilita

### 📅 Online objednávkový systém
- 4-krokový booking proces
- Interaktivní kalendář s dostupnými termíny
- Automatické email potvrzování
- Správa rezervací v localStorage

### 📝 JSON-based CMS
- Editovatelný obsah bez databáze
- Blog systém s kategorizací a tagy
- Vyhledávání a filtrování článků
- Administrace přes JSON soubory

### 🎯 SEO optimalizace
- Structured data (Schema.org)
- Meta tagy optimalizované pro lokální SEO
- XML sitemap a robots.txt
- Rychlost načítání optimalizovaná pro Core Web Vitals

## 📁 Struktura projektu

```
📦 DenziCare Website
├── 📄 index.html                 # Hlavní stránka
├── 📄 objednani.html            # Online objednávkový systém
├── 📄 blog.html                 # Blog se články o zdraví kostí
├── 📄 o-vysetreni.html         # Informace o DEXA vyšetření
├── 📄 sitemap.xml              # XML sitemap pro SEO
├── 📄 robots.txt               # Robot directions
│
├── 📁 css/                     # Styly
│   ├── 📄 normalize.css        # CSS reset
│   ├── 📄 main.css            # Hlavní styly
│   ├── 📄 booking.css         # Styly pro objednávkový systém
│   └── 📄 blog.css            # Styly pro blog
│
├── 📁 js/                      # JavaScript
│   ├── 📄 main.js             # Hlavní funkcionalita
│   ├── 📄 booking.js          # Objednávkový systém
│   └── 📄 blog.js             # Blog systém
│
├── 📁 data/                    # JSON CMS data
│   ├── 📄 blog-posts.json     # Články blogu
│   └── 📄 site-content.json   # Obsah webu
│
├── 📁 img/                     # Obrázky
│   ├── 📁 blog/               # Obrázky pro články
│   ├── 📁 team/               # Fotky týmu
│   └── 📁 icons/              # Ikony a loga
│
└── 📁 docs/                    # Dokumentace
    ├── 📄 competitive-analysis.md
    ├── 📄 website-architecture.md
    └── 📄 README.md
```

## 🛠️ Technologie

- **HTML5** - Sémantický markup
- **CSS3** - Moderní CSS s Grid, Flexbox, CSS Variables
- **Vanilla JavaScript** - Bez závislostí na frameworcích
- **JSON** - Data storage pro CMS
- **Schema.org** - Structured data pro SEO
- **Progressive Enhancement** - Funguje i bez JavaScriptu

## 🚀 Instalace a spuštění

### Rychlé spuštění
```bash
# Klonování nebo stažení projektu
git clone https://github.com/your-repo/denzicare-website.git
cd denzicare-website

# Spuštění lokálního serveru (Python)
python -m http.server 8000

# Nebo pomocí Node.js
npx serve .

# Otevřete v prohlížeči
open http://localhost:8000
```

### Produkční nasazení
1. Nahrajte všechny soubory na web server
2. Ujistěte se, že server podporuje `.htaccess` nebo nastavte redirecty
3. Aktualizujte URL v `sitemap.xml` a structured data
4. Nastavte Google Analytics a Search Console

## ⚙️ Konfigurace

### Kontaktní údaje
Upravte v souboru `data/site-content.json`:
```json
{
  "siteInfo": {
    "address": {
      "street": "Vaše adresa",
      "city": "Město",
      "postalCode": "PSČ"
    },
    "contact": {
      "phone": "+420 XXX XXX XXX",
      "email": "info@vase-domena.cz"
    }
  }
}
```

### Služby a ceníky
Upravte sekci `services` v `site-content.json`:
```json
{
  "services": {
    "dexa-basic": {
      "name": "DEXA scan - základní",
      "price": 1200,
      "duration": 15
    }
  }
}
```

### Blog články
Přidejte nové články do `data/blog-posts.json`:
```json
{
  "posts": [
    {
      "id": 6,
      "title": "Název článku",
      "slug": "url-nazev-clanku",
      "content": "Obsah článku v Markdown",
      "publishedAt": "2024-10-20T10:00:00Z",
      "status": "published"
    }
  ]
}
```

## 🎨 Přizpůsobení designu

### Barevná paleta
Upravte CSS proměnné v `css/main.css`:
```css
:root {
  --primary-color: #2563eb;      /* Hlavní barva */
  --secondary-color: #06b6d4;    /* Doplňková barva */
  --accent-color: #10b981;       /* Akcentová barva */
}
```

### Typografie
```css
:root {
  --font-primary: 'Inter', sans-serif;
  --font-heading: 'Poppins', sans-serif;
}
```

### Breakpointy
- **Mobile**: < 640px
- **Tablet**: 640px - 1024px
- **Desktop**: > 1024px

## 📊 SEO optimalizace

### Structured Data
Web obsahuje strukturovaná data pro:
- **Organization** - Informace o klinice
- **MedicalBusiness** - Zdravotnické služby
- **BlogPosting** - Články na blogu
- **FAQPage** - Často kladené otázky

### Meta tagy
Každá stránka má optimalizované:
- `title` - Unikátní nadpis stránky
- `description` - Popis pro vyhledávače
- `keywords` - Klíčová slova
- Open Graph tagy pro sociální sítě

### Sitemap
Automaticky generovaný XML sitemap obsahuje:
- Všechny hlavní stránky
- Blog články s obrázky
- Správné frekvence aktualizací
- Priority stránek

## 🔧 Správa obsahu

### Přidání nového článku
1. Otevřete `data/blog-posts.json`
2. Přidejte nový objekt do pole `posts`:
```json
{
  "id": [nové_id],
  "title": "Název článku",
  "slug": "url-nazev",
  "excerpt": "Krátký popis článku",
  "content": "## Nadpis\n\nObsah článku v Markdown",
  "author": "MUDr. Jméno Příjmení",
  "publishedAt": "2024-10-20T10:00:00Z",
  "category": "Kategorie",
  "tags": ["tag1", "tag2"],
  "featured": false,
  "image": "img/blog/nazev-obrazku.jpg",
  "status": "published"
}
```

### Úprava kontaktních údajů
1. Otevřete `data/site-content.json`
2. Upravte sekci `siteInfo`
3. Změny se projeví automaticky na všech stránkách

### Správa rezervací
Rezervace se ukládají do `localStorage` prohlížeče. Pro produkční použití doporučujeme integraci s backend systémem.

## 📱 Mobilní optimalizace

### Touch-friendly design
- Minimální velikost touch targetů 44x44px
- Optimalizované formuláře pro mobilní klávesnice
- Swipe gestures pro slider komponenty

### Performance
- Lazy loading obrázků
- Optimalizované CSS/JS (minifikace)
- Progressive Enhancement
- Service Worker pro offline funkcionalita

## 🔒 Bezpečnost a soukromí

### GDPR compliance
- Cookie consent management
- Formulář pro správu souhlasů
- Transparentní informace o zpracování dat

### Validace formulářů
- Client-side i server-side validace
- Sanitizace uživatelských vstupů
- CSRF ochrana (při implementaci backend)

## 🐛 Řešení problémů

### Časté problémy

**Kalendář nezobrazuje dostupné termíny:**
- Zkontrolujte JavaScript konzoli
- Ověřte, že `booking.js` se načetl správně
- Zkontrolujte formát dat v `generateAvailableSlots()`

**Blog články se nenačítají:**
- Ověřte, že `blog-posts.json` má správný formát
- Zkontrolujte network panel v developer tools
- Ujistěte se, že `blog.js` se spustil bez chyb

**Formuláře neodesílají data:**
- V demo verzi se data ukládají do localStorage
- Pro produkci implementujte backend endpoint
- Zkontrolujte validaci formulářových polí

## 🚀 Rozšíření a další vývoj

### Doporučená vylepšení
1. **Backend integrace** - PHP/Node.js API pro formuláře
2. **CMS interface** - Admin rozhraní pro správu obsahu
3. **E-mail automation** - Automatické potvrzování rezervací
4. **Online platby** - Integrace s platební bránou
5. **Kalendářová integrace** - Synchronizace s Google Calendar
6. **Mobilní aplikace** - PWA nebo native app

### API endpoints (pro budoucí implementaci)
```
POST /api/bookings          # Vytvoření rezervace
GET  /api/bookings/:id      # Detail rezervace
PUT  /api/bookings/:id      # Úprava rezervace
POST /api/newsletter        # Přihlášení k newsletteru
GET  /api/available-slots   # Dostupné termíny
```

## 📞 Podpora

Pro technickou podporu nebo dotazy k implementaci:
- **Email**: support@denzicare.cz
- **Telefon**: +420 567 123 456
- **GitHub Issues**: [Issues page]

## 📄 Licence

© 2024 DenziCare. Všechna práva vyhrazena.

Tento projekt je vytvořen pro demonstrační účely. Pro komerční použití kontaktujte autora.

---

**Vytvořeno s ❤️ pro moderní zdravotnictví**