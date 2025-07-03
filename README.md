# OBELISK - Лендінг для компанії з ремонту квартир

Професійний лендінг для компанії OBELISK, яка займається ремонтами квартир під ключ у Львові.

## 🚀 Технології

- **React 18** - UI бібліотека
- **TypeScript** - типізація
- **Vite** - збірник та dev сервер
- **Redux Toolkit** - управління станом
- **React Router** - роутинг
- **Tailwind CSS** - стилізація
- **EmailJS** - відправка форм
- **ESLint + Prettier** - якість коду
- **Lucide React** - іконки

## ♿ Accessibility (Доступність)

Проект повністю відповідає стандартам **WCAG 2.1 AA** та включає:

### 🎯 Основні функції доступності:
- ✅ **Семантична HTML розмітка** - правильне використання заголовків, списків, форм
- ✅ **ARIA атрибути** - aria-label, aria-describedby, aria-expanded, role
- ✅ **Управління фокусом** - логічний порядок табуляції, видимі індикатори фокусу
- ✅ **Skip Links** - швидка навігація до основного контенту
- ✅ **Screen Reader підтримка** - анонсування змін, live regions
- ✅ **Клавіатурна навігація** - повна функціональність без миші
- ✅ **Контрастність кольорів** - мінімум 4.5:1 для тексту
- ✅ **Адаптивний дизайн** - підтримка збільшення до 200%
- ✅ **Валідація форм** - зрозумілі повідомлення про помилки

### 🔧 Технічні особливості:
- **Reduced Motion** - підтримка prefers-reduced-motion
- **High Contrast** - підтримка prefers-contrast
- **Focus Management** - автоматичне управління фокусом
- **Error Handling** - доступні повідомлення про помилки
- **Form Labels** - всі поля мають відповідні мітки
- **Alternative Text** - alt текст для всіх зображень

### 🧪 Тестування доступності:
\`\`\`bash
# Встановіть axe-core для тестування
npm install -D @axe-core/react

# Запустіть аудит доступності
npm run accessibility-audit
\`\`\`

### 📱 Підтримувані технології:
- **Screen Readers**: NVDA, JAWS, VoiceOver, TalkBack
- **Клавіатурна навігація**: Tab, Shift+Tab, Enter, Space, Escape, Arrow keys
- **Збільшення**: до 200% без втрати функціональності
- **Голосове управління**: Dragon NaturallySpeaking, Voice Control

## 📦 Встановлення

1. **Клонуйте репозиторій:**
\`\`\`bash
git clone <repository-url>
cd obelisk-landing
\`\`\`

2. **Встановіть залежності:**
\`\`\`bash
npm install
\`\`\`

3. **Налаштуйте EmailJS:**
   - Зареєструйтеся на [EmailJS](https://www.emailjs.com/)
   - Створіть сервіс та шаблон
   - Замініть конфігурацію в `src/utils/emailjs.ts`:
   \`\`\`typescript
   const SERVICE_ID = 'your_service_id'
   const TEMPLATE_ID = 'your_template_id'  
   const PUBLIC_KEY = 'your_public_key'
   \`\`\`

4. **Запустіть проект:**
\`\`\`bash
npm run dev
\`\`\`

Проект буде доступний за адресою: http://localhost:3000

## 🛠️ Команди

- `npm run dev` - запуск dev сервера
- `npm run build` - збірка для продакшену
- `npm run preview` - перегляд збірки
- `npm run lint` - перевірка коду
- `npm run lint:fix` - виправлення помилок
- `npm run format` - форматування коду
- `npm run format:check` - перевірка форматування

## 📁 Структура проекту

\`\`\`
src/
├── components/          # React компоненти
│   ├── SkipLinks.tsx   # Швидка навігація
│   ├── Header.tsx      # Хедер з навігацією
│   ├── Hero.tsx        # Головна секція
│   ├── Advantages.tsx  # Переваги компанії
│   ├── Services.tsx    # Послуги
│   ├── FAQ.tsx         # Часті питання
│   └── ContactForm.tsx # Контактна форма
├── pages/              # Сторінки
│   ├── HomePage.tsx    # Головна сторінка
│   └── ProjectPage.tsx # Сторінка проекту
├── store/              # Redux store
│   ├── index.ts        # Конфігурація store
│   └── slices/         # Redux slices
├── types/              # TypeScript типи
├── hooks/              # Custom hooks
│   └── useAccessibility.ts # Accessibility хуки
├── utils/              # Утиліти
│   └── emailjs.ts      # EmailJS конфігурація
├── App.tsx             # Головний компонент
├── main.tsx            # Точка входу
└── index.css           # Глобальні стилі
\`\`\`

## 🎨 Особливості

- ✅ Повністю адаптивний дизайн
- ✅ SEO оптимізація з мета-тегами та структурованими даними
- ✅ **WCAG 2.1 AA Accessibility** - повна підтримка доступності
- ✅ TypeScript типізація для всіх компонентів
- ✅ Redux для управління станом
- ✅ EmailJS інтеграція для форм
- ✅ Плавна прокрутка між секціями
- ✅ Мобільне меню з focus trap
- ✅ Карусель зображень з клавіатурною навігацією
- ✅ FAQ з розкривними відповідями
- ✅ Валідація форм з доступними повідомленнями про помилки
- ✅ Skip links для швидкої навігації
- ✅ Screen reader підтримка з live regions
- ✅ Підтримка prefers-reduced-motion та prefers-contrast

## ♿ Accessibility Checklist

### ✅ Клавіатурна навігація
- Tab/Shift+Tab для навігації
- Enter/Space для активації кнопок
- Escape для закриття модальних вікон
- Arrow keys для навігації в каруселях

### ✅ Screen Reader підтримка
- Семантичні HTML елементи (header, main, nav, section)
- ARIA labels та descriptions
- Live regions для динамічного контенту
- Правильна структура заголовків (h1-h6)

### ✅ Візуальна доступність
- Контрастність тексту мінімум 4.5:1
- Видимі індикатори фокусу
- Підтримка збільшення до 200%
- Альтернативний текст для зображень

### ✅ Форми
- Мітки для всіх полів форми
- Валідація з доступними повідомленнями
- Групування пов'язаних полів
- Інструкції та підказки

## 📧 Налаштування EmailJS

1. Створіть акаунт на [EmailJS](https://www.emailjs.com/)
2. Додайте email сервіс (Gmail, Outlook, тощо)
3. Створіть email шаблон з параметрами:
   - `{{from_name}}` - ім'я відправника
   - `{{from_phone}}` - телефон
   - `{{repair_type}}` - тип ремонту
   - `{{message}}` - повідомлення
   - `{{to_email}}` - email отримувача (artemflood@gmail.com)

4. Оновіть конфігурацію в `src/utils/emailjs.ts`

## 🚀 Деплой

Проект готовий для деплою на:
- Vercel
- Netlify
- GitHub Pages
- Будь-який статичний хостинг

\`\`\`bash
npm run build
\`\`\`

## 🧪 Тестування Accessibility

Для тестування доступності рекомендуємо:

1. **Автоматичне тестування:**
   - axe-core DevTools
   - Lighthouse Accessibility audit
   - WAVE Web Accessibility Evaluator

2. **Ручне тестування:**
   - Навігація тільки клавіатурою
   - Тестування з screen reader (NVDA, VoiceOver)
   - Перевірка контрастності кольорів
   - Тестування з збільшенням 200%

3. **Команди для тестування:**
\`\`\`bash
# Lighthouse audit
npx lighthouse http://localhost:3000 --only=accessibility

# axe-core тестування (додайте в package.json)
npm run test:a11y
\`\`\`

## 📱 Підтримувані браузери

- Chrome (останні 2 версії)
- Firefox (останні 2 версії)
- Safari (останні 2 версії)
- Edge (останні 2 версії)
- Мобільні браузери (iOS Safari, Chrome Mobile)

## 🤝 Розробка

Для розробки використовуйте:
- ESLint для перевірки коду
- Prettier для форматування
- TypeScript для типізації
- Conventional Commits для коммітів
- Accessibility guidelines (WCAG 2.1 AA)

## 📄 Ліцензія

MIT License

---

**Важливо:** Цей проект створений з особливою увагою до доступності та відповідає стандартам WCAG 2.1 AA. Всі компоненти протестовані з screen readers та клавіатурною навігацією.
# obelisk_landing
