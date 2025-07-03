# Інструкції для запуску проекту OBELISK

## 🚀 Швидкий старт

1. **Встановіть Node.js** (версія 18 або новіша)
   \`\`\`bash
   node --version  # Перевірте версію
   \`\`\`

2. **Клонуйте проект та встановіть залежності:**
   \`\`\`bash
   cd obelisk-landing
   npm install
   \`\`\`

3. **Запустіть проект:**
   \`\`\`bash
   npm run dev
   \`\`\`

4. **Відкрийте браузер:**
   Проект буде доступний за адресою: http://localhost:3000

## 🛠️ Доступні команди

\`\`\`bash
# Розробка
npm run dev              # Запуск dev сервера
npm run build           # Збірка для продакшену
npm run preview         # Перегляд збірки

# Якість коду
npm run lint            # Перевірка коду
npm run lint:fix        # Виправлення помилок
npm run format          # Форматування коду
npm run format:check    # Перевірка форматування

# Accessibility
npm run accessibility-audit  # Аудит доступності
\`\`\`

## 📧 Налаштування EmailJS

1. Зареєструйтеся на https://www.emailjs.com/
2. Створіть новий сервіс (Gmail/Outlook)
3. Створіть email шаблон
4. Оновіть файл `src/utils/emailjs.ts`:

\`\`\`typescript
const SERVICE_ID = "your_service_id"
const TEMPLATE_ID = "your_template_id"  
const PUBLIC_KEY = "your_public_key"
\`\`\`

## 🔧 Вирішення проблем

### Помилка з PostCSS
Якщо виникає помилка з PostCSS, переконайтеся що файл `postcss.config.js` використовує CommonJS синтаксис:

\`\`\`javascript
module.exports = {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
}
\`\`\`

### Помилка з TypeScript
Переконайтеся що всі файли мають правильні розширення:
- `.tsx` для React компонентів
- `.ts` для TypeScript файлів
- `.js` для JavaScript файлів

### Помилка з Vite
Очистіть кеш та перезапустіть:
\`\`\`bash
rm -rf node_modules
rm package-lock.json
npm install
npm run dev
\`\`\`

## ♿ Тестування Accessibility

\`\`\`bash
# Автоматичне тестування
npm run accessibility-audit

# Ручне тестування
# 1. Навігація тільки клавіатурою (Tab, Enter, Space, Escape)
# 2. Тестування з screen reader
# 3. Перевірка контрастності
# 4. Збільшення до 200%
\`\`\`

## 🚀 Деплой

### Vercel
\`\`\`bash
npm install -g vercel
vercel
\`\`\`

### Netlify
\`\`\`bash
npm run build
# Завантажте папку dist на Netlify
\`\`\`

### GitHub Pages
\`\`\`bash
npm run build
# Налаштуйте GitHub Actions для деплою з папки dist
