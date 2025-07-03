# Інструкції для запуску Next.js проекту OBELISK

## 🚀 Швидкий старт

1. **Встановіть Node.js** (версія 18 або новіша)
   \`\`\`bash
   node --version  # Перевірте версію
   \`\`\`

2. **Встановіть залежності:**
   \`\`\`bash
   npm install
   \`\`\`

3. **Налаштуйте environment variables:**
   Створіть файл `.env.local` в корені проекту:
   \`\`\`env
   NEXT_PUBLIC_SITE_URL=http://localhost:3000
   
   # EmailJS Configuration (Server-side only)
   EMAILJS_SERVICE_ID=your_service_id
   EMAILJS_TEMPLATE_ID=your_template_id
   EMAILJS_PUBLIC_KEY=your_public_key
   \`\`\`

4. **Запустіть проект:**
   \`\`\`bash
   npm run dev
   \`\`\`

5. **Відкрийте браузер:**
   Проект буде доступний за адресою: http://localhost:3000

## 🛠️ Доступні команди

\`\`\`bash
# Розробка
npm run dev              # Запуск dev сервера
npm run build           # Збірка для продакшену
npm run start           # Запуск продакшн сервера

# Якість коду
npm run lint            # Перевірка коду
npm run lint:fix        # Виправлення помилок
npm run format          # Форматування коду
npm run type-check      # Перевірка TypeScript

# Accessibility
npm run accessibility-audit  # Аудит доступності
\`\`\`

## 📧 Налаштування EmailJS

1. Зареєструйтеся на https://www.emailjs.com/
2. Створіть новий сервіс (Gmail/Outlook)
3. Створіть email шаблон з параметрами:
   - `{{from_name}}` - ім'я відправника
   - `{{from_phone}}` - телефон
   - `{{repair_type}}` - тип ремонту
   - `{{message}}` - повідомлення
   - `{{to_email}}` - email отримувача

4. Оновіть `.env.local` (БЕЗ NEXT_PUBLIC_ префіксів):
   \`\`\`env
   EMAILJS_SERVICE_ID=service_xxxxxxx
   EMAILJS_TEMPLATE_ID=template_xxxxxxx
   EMAILJS_PUBLIC_KEY=xxxxxxxxxxxxxxx
   \`\`\`

## 🔒 Безпека

- ✅ EmailJS ключі тепер на сервері (Server Actions)
- ✅ Чутливі дані не експонуються в клієнтському коді
- ✅ Environment variables без NEXT_PUBLIC_ префіксу
- ✅ Безпечна обробка форм через Server Actions

## 🚀 Деплой

### Vercel (рекомендовано)
\`\`\`bash
npm install -g vercel
vercel
\`\`\`

**Важливо:** При деплої на Vercel додайте environment variables в панелі управління:
- `EMAILJS_SERVICE_ID`
- `EMAILJS_TEMPLATE_ID` 
- `EMAILJS_PUBLIC_KEY`

### Netlify
\`\`\`bash
npm run build
npm run export  # Для статичного експорту
\`\`\`

## ♿ Accessibility Features

Проект включає:
- ✅ WCAG 2.1 AA compliance
- ✅ Screen reader підтримка
- ✅ Клавіатурна навігація
- ✅ Skip links
- ✅ Focus management
- ✅ ARIA attributes
- ✅ Semantic HTML
- ✅ Color contrast 4.5:1+

## 🔧 Вирішення проблем

### Помилка з metadataBase
Переконайтеся що `NEXT_PUBLIC_SITE_URL` встановлено в `.env.local`

### Помилка з EmailJS
Перевірте що всі EmailJS змінні встановлені БЕЗ NEXT_PUBLIC_ префіксу

### Помилка з PostCSS
Файл `postcss.config.js` повинен використовувати CommonJS синтаксис
