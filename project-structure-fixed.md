# OBELISK - Правильна структура Next.js проекту

## Структура файлів:
\`\`\`
obelisk-landing/
├── app/                    # Next.js App Router
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Home page
│   ├── project/[id]/      # Dynamic routes
│   │   └── page.tsx
│   └── globals.css        # Global styles
├── components/            # React Components (в корені!)
│   ├── Header.tsx
│   ├── Hero.tsx
│   ├── Advantages.tsx
│   ├── Services.tsx
│   ├── Portfolio.tsx
│   ├── Reviews.tsx
│   ├── FAQ.tsx
│   ├── ContactForm.tsx
│   ├── Footer.tsx
│   ├── PricingOverview.tsx
│   ├── PricingDetails.tsx
│   └── ProjectPage.tsx
├── store/                 # Redux store
│   ├── index.ts
│   └── slices/
│       ├── uiSlice.ts
│       └── portfolioSlice.ts
├── types/                 # TypeScript types
│   └── index.ts
├── utils/                 # Utilities
│   └── emailjs.ts
├── lib/                   # Libraries and configs
│   └── utils.ts
├── public/               # Static files
│   ├── images/
│   └── favicon.ico
├── package.json
├── next.config.js
├── tailwind.config.js
├── tsconfig.json
└── .env.local
\`\`\`

## Видалити дублювання:
- ❌ Видалити папку `src/`
- ✅ Залишити тільки `components/` в корені
- ✅ Використовувати `@/components/` для імпортів
\`\`\`

Оновимо головну сторінку з правильними імпортами:
