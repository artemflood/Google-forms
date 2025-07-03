# OBELISK - Структура проекту на Vite + React + Redux

## Структура файлів:
\`\`\`
obelisk-landing/
├── public/
│   ├── images/
│   │   ├── projects/
│   │   └── icons/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Header/
│   │   │   ├── Header.tsx
│   │   │   └── Header.module.css
│   │   ├── Hero/
│   │   │   ├── Hero.tsx
│   │   │   └── Hero.module.css
│   │   ├── Pricing/
│   │   │   ├── PricingOverview.tsx
│   │   │   ├── PricingDetails.tsx
│   │   │   └── Carousel.tsx
│   │   ├── Advantages/
│   │   │   └── Advantages.tsx
│   │   ├── Services/
│   │   │   └── Services.tsx
│   │   ├── Portfolio/
│   │   │   ├── Portfolio.tsx
│   │   │   └── ProjectModal.tsx
│   │   ├── Reviews/
│   │   │   └── Reviews.tsx
│   │   ├── FAQ/
│   │   │   └── FAQ.tsx
│   │   ├── ContactForm/
│   │   │   └── ContactForm.tsx
│   │   └── Footer/
│   │       └── Footer.tsx
│   ├── pages/
│   │   ├── HomePage.tsx
│   │   └── ProjectPage.tsx
│   ├── store/
│   │   ├── index.ts
│   │   ├── slices/
│   │   │   ├── uiSlice.ts
│   │   │   └── portfolioSlice.ts
│   ├── types/
│   │   └── index.ts
│   ├── utils/
│   │   └── emailjs.ts
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── package.json
├── vite.config.ts
├── tailwind.config.js
├── tsconfig.json
├── .eslintrc.js
└── .prettierrc
\`\`\`

## Команди для створення проекту:

```bash
npm create vite@latest obelisk-landing -- --template react-ts
cd obelisk-landing
npm install @reduxjs/toolkit react-redux emailjs-com
npm install -D tailwindcss postcss autoprefixer @types/node
npm install -D eslint @typescript-eslint/eslint-plugin @typescript-eslint/parser
npm install -D prettier eslint-config-prettier eslint-plugin-prettier
npx tailwindcss init -p
