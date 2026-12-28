# Vector Space Dynamics (`vsd-web`)

Standalone Next.js 15 App Router project structurally migrated from `homepage-migration`. Contains the homepage and 11 interior routes with existing layouts, styles, animations, dependencies, and behaviour preserved unchanged.

## Directory Structure

```text
vsd-web/
├── public/
│   ├── media/                  # Responsive WebP image sets & preserved JPG originals
│   ├── fonts/                  # Local Material Symbols WOFF2 fonts
│   └── icons/                  # Social SVG icons & project placeholder SVG
├── src/
│   ├── app/                    # App Router entrypoints (layout, page, [...slug])
│   ├── components/
│   │   ├── layout/             # nav.tsx, footer.tsx
│   │   ├── sections/           # page-view.tsx, sections.tsx, services-showcase.tsx
│   │   ├── ui/                 # ui.tsx, logo.tsx, site-assets.tsx
│   │   ├── animations/         # page-transition.tsx/.css, research-reveal.tsx
│   │   ├── effects/            # grainient.jsx, grainient.css
│   │   └── forms/              # forms.tsx
│   ├── content/                # Editable copy, media registry, metadata, site/nav data, pages/
│   ├── styles/                 # globals.css, tokens.css
│   └── types/                  # types.ts
├── scripts/                    # Verification & optional asset-fetch scripts
├── tests/
│   └── fixtures/               # Preserved Phase 1 Relume verification fixtures
├── docs/
│   └── ASSET-PROVENANCE.md
├── .gitignore
├── next.config.ts
├── package.json
├── package-lock.json
└── tsconfig.json
```

## Run Locally

```powershell
npm run dev
```

Verify types and production build:

```powershell
npm run typecheck
npm run build
```

Optional structural checks (requires Chrome):

```powershell
npm run check:home-structure
npm run check:routes
```

Generated reports write to `artifacts/` (excluded by `.gitignore`).
