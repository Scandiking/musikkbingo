# Musikkbingo

Musikkbingo er en gratis nettside hvor du kan lage og skrive ut musikkbingo-ark til hele gjengen. Du trenger ikke laste ned noe, og det koster ingenting. Vi viser litt reklame for å dekke kostnadene — slå gjerne av reklameblokkeren din om du har en, det hjelper mye!

## Hva er musikkbingo?

Musikkbingo er en morsom variant av vanlig bingo, men i stedet for tall bruker man sanger. Hver spiller får et bingo-kort fylt med sangtitler. En spillvert spiller sangene, og spillerne krysser av når de hører en sang de har på kortet sitt. Første person som fyller en hel rad, kolonne eller diagonal roper «Bingo!» og vinner.

Det er enkelt, morsomt, og passer for alle aldre.

## Hvem er musikkbingo for?

Musikkbingo passer for alle som liker musikk — fra barn til voksne. Det er perfekt til:

- Bursdager og selskaper
- Fredagskos på jobben
- Familiemiddager og høytider
- Temafester (80-talls fest, 90-talls fest, osv.)
- Quiz-kvelder på puben
- Skoleaktiviteter og klassefester

## Hvordan bruker jeg siden?

1. Gå til nettsiden og velg en sangkategori (f.eks. «80-talls hits» eller «Landeplager»). Du kan kombinere flere kategorier eller legge inn dine egne sanger.
2. Velg hvor mange bingo-kort du vil ha — ett per spiller.
3. Klikk «Generer kort» og «Skriv ut».
4. Print ut kortene, del dem ut til spillerne, og start spillet!

Vil du ha mer kontroll? Du kan også fylle inn alle sangrutene manuelt.

---

## For utviklere

Musikkbingo er bygget med [Astro](https://astro.build) og React. Det er en statisk nettside uten backend — all logikk skjer i nettleseren.

### Kom i gang

Krever Node.js 22+.

```bash
npm install
npm run dev
```

Åpne `http://localhost:4321` i nettleseren.

### Bygge for produksjon

```bash
npm run build
npm run preview
```

### Prosjektstruktur

```
src/
├── components/       # React-komponenter (kortgenerator, kategorivalg, osv.)
├── data/categories/  # Sanglister per kategori (JSON)
├── layouts/          # Astro-layout med SEO og annonseskript
├── lib/              # Typedefinisjoner og kortgenerering
├── pages/            # Sider (/ og /om)
└── styles/           # Global CSS og print-stilark
```

### Legge til sangkategorier

Legg til en ny `.json`-fil i `src/data/categories/` med dette formatet:

```json
{
  "id": "min-kategori",
  "label": "Min kategori",
  "songs": [
    "Sangtittel — Artist",
    "En annen sang — En annen artist"
  ]
}
```

Importer og legg til i `src/lib/categories.ts`.

### Annonser

Erstatt `ca-pub-XXXXXXXXXXXXXXXX` i `src/components/AdUnit.tsx` og `src/layouts/BaseLayout.astro` med din AdSense-utgiver-ID. Husk å sette opp en CMP (samtykkeløsning) før du aktiverer personlig tilpassede annonser — dette er påkrevd under GDPR/norsk personvernlov.

### Distribusjon

Siden kan deployes gratis til [Cloudflare Pages](https://pages.cloudflare.com/) eller [Vercel](https://vercel.com). Koble til GitHub-repoet og sett byggekommandoen til `npm run build` med `dist/` som utmappe.
