# OBELISK - Очищена структура проекту (БЕЗ ДУБЛЮВАННЯ!)

## ✅ Правильна структура:
\`\`\`
obelisk-landing/
├── app/                    # Next.js App Router
│   ├── layout.tsx         
│   ├── page.tsx           
│   ├── project/[id]/page.tsx
│   └── globals.css        
├── components/            # ✅ ТІЛЬКИ ЦЯ ПАПКА!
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
├── store/                 # ✅ В корені (не в src/)
│   ├── index.ts
│   └── slices/
├── types/                 # ✅ В корені
│   └── index.ts
├── utils/                 # ✅ В корені
│   └── emailjs.ts
├── lib/                   # ✅ В корені
│   └── utils.ts
└── public/               # ✅ Статичні файли

## ❌ ВИДАЛЕНО:
- src/ папка повністю
- Всі дублювання компонентів
- Конфліктуючі імпорти
\`\`\`

Оновимо store в корені:
