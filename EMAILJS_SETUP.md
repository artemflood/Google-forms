# Налаштування EmailJS для проекту OBELISK (Server-side)

## 📧 Покрокова інструкція

### 1. Реєстрація на EmailJS

1. Перейдіть на https://www.emailjs.com/
2. Натисніть "Sign Up" та створіть акаунт
3. Підтвердіть email адресу

### 2. Створення Email Service

1. В панелі EmailJS перейдіть до "Email Services"
2. Натисніть "Add New Service"
3. Оберіть ваш email провайдер (Gmail, Outlook, Yahoo, тощо)
4. Введіть ваші email credentials
5. Збережіть service (запам'ятайте Service ID, наприклад: `service_7ydglwu`)

### 3. Створення Email Template

1. Перейдіть до "Email Templates"
2. Натисніть "Create New Template"
3. Використайте наступний шаблон:

**Subject:** Нова заявка з сайту OBELISK - {{repair_type}}

**Content:**
\`\`\`
Нова заявка з сайту OBELISK

Дані клієнта:
- Ім'я: {{from_name}}
- Телефон: {{from_phone}}
- Тип ремонту: {{repair_type}}
- Час подачі заявки: {{timestamp}}

Повідомлення:
{{message}}

---
Відповісти клієнту: {{reply_to}}
Email для зв'язку: {{to_email}}
\`\`\`

4. Збережіть template (запам'ятайте Template ID)

### 4. Отримання Public Key

1. Перейдіть до "Account" → "General"
2. Знайдіть "Public Key"
3. Скопіюйте ключ

### 5. Налаштування проекту (Server-side)

Оновіть файл `.env.local` (БЕЗ NEXT_PUBLIC_ префіксів):

\`\`\`env
NEXT_PUBLIC_SITE_URL=http://localhost:3000

# EmailJS Configuration (Server-side only)
EMAILJS_SERVICE_ID=service_7ydglwu
EMAILJS_TEMPLATE_ID=template_xxxxxxx
EMAILJS_PUBLIC_KEY=xxxxxxxxxxxxxxx
\`\`\`

### 6. Деплой Environment Variables

При деплої на Vercel/Netlify додайте змінні в панелі управління:
- `EMAILJS_SERVICE_ID`
- `EMAILJS_TEMPLATE_ID`
- `EMAILJS_PUBLIC_KEY`

**НЕ додавайте NEXT_PUBLIC_ префікс!**

### 7. Тестування

1. Запустіть проект: `npm run dev`
2. Перейдіть до форми контактів
3. Заповніть та відправте тестову заявку
4. Перевірте консоль сервера на помилки
5. Перевірте вашу email скриньку

## 🔒 Безпека

### ✅ Переваги Server-side підходу:
- Ключі не експонуються в клієнтському коді
- Захист від зловмисного використання API
- Кращий контроль над відправкою листів
- Можливість додаткової валідації на сервері

### 🛡️ Рекомендації:
- Ніколи не використовуйте NEXT_PUBLIC_ для чутливих даних
- Регулярно оновлюйте ключі доступу
- Використовуйте App Passwords для Gmail
- Моніторьте використання API через панель EmailJS

## 🔧 Налаштування Gmail

Якщо використовуєте Gmail:

1. Увімкніть 2-факторну автентифікацію
2. Створіть App Password:
   - Google Account → Security → 2-Step Verification → App passwords
   - Оберіть "Mail" та "Other"
   - Введіть "EmailJS"
   - Використайте згенерований пароль в EmailJS

## 🛠️ Вирішення проблем

### Помилка 401 (Unauthorized)
- Перевірте правильність Service ID, Template ID та Public Key
- Переконайтеся що service активний в EmailJS

### Помилка 400 (Bad Request)
- Перевірте назви параметрів в template
- Переконайтеся що всі обов'язкові поля заповнені

### Помилка 404 (Not Found)
- Перевірте правильність Template ID
- Переконайтеся що template опублікований

### Листи не приходять
- Перевірте папку "Спам"
- Переконайтеся що email service налаштований правильно
- Перевірте ліміти EmailJS (100 листів/місяць на безкоштовному плані)

## 📊 Моніторинг

1. В панелі EmailJS перейдіть до "Logs"
2. Переглядайте статистику відправлених листів
3. Відстежуйте помилки та їх причини

## 💡 Поради

- Тестуйте форму регулярно
- Ведіть backup важливих заявок
- Налаштуйте сповіщення про нові заявки
- Використовуйте зрозумілі назви для templates
- Моніторьте використання API квот
\`\`\`

```typescriptreact file="utils/emailjs.ts" isDeleted="true"
...deleted...
