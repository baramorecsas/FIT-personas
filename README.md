# FIT Personas - UX Research Hub

Interaktivní repozitář pro vizualizaci persona a UX výzkumného obsahu. Vytvořeno s React, Tailwind CSS a Motion animacemi.

## 🚀 Jak spustit

### Instalace dependencies
```bash
npm install
```

### Development server
```bash
npm run dev
```

Navštivte `http://localhost:5173` v prohlížeči.

### Build pro produkci
```bash
npm run build
```

## 📋 Struktura projektu

```
src/
├── components/
│   ├── PersonaDetailCard.tsx    # Detailní karta jedné osoby
│   └── PersonaAvatar.tsx        # Avatar komponenta
├── data/
│   └── personas.ts              # Definice personas
├── types.ts                     # TypeScript typy
├── App.tsx                      # Hlavní komponenta
└── index.css                    # Globální styly + Tailwind
```

## 👤 Persona struktura

Každá persona obsahuje:
- Základní údaje (jméno, role, věk, lokace)
- Bio a motivace
- Chování a myšlení
- Časové momenty pro interakci
- Implikace (co dělat/nedělat)
- Finanční realitu

## 📝 Přidání nové personas

1. Přidejte novou osobu do `src/data/personas.ts`
2. Definujte avatar v `src/components/PersonaAvatar.tsx`
3. Aktualizujte počet osôb v hlavičce

## 🎨 Barvy

Každá persona má definovanou barevnou paletu:
- `primary` - hlavní barva
- `lightBg` - světlé pozadí
- `border` - barva borderu
- `badge` - barva badgů
- `gradient` - gradientní barvy
- `avatarBg` - barva pozadí avataru

## 📦 Technologie

- **React 18** - UI framework
- **TypeScript** - typová bezpečnost
- **Tailwind CSS** - utility-first CSS
- **Motion** - animace
- **Lucide React** - ikony
- **Vite** - build tool

## 📄 Licence

Interní dokument - Nešířit
