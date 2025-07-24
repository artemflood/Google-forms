/*
import emailjs from "emailjs-com"
import type { ContactFormData } from "@/types"

// Конфігурація EmailJS з environment variables
const SERVICE_ID = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || "service_7ydglwu"
const TEMPLATE_ID = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID || ""
const PUBLIC_KEY = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || ""

// Перевірка конфігурації
const isConfigured = SERVICE_ID && TEMPLATE_ID && PUBLIC_KEY

export const sendEmail = async (formData: ContactFormData): Promise<void> => {
  if (!isConfigured) {
    console.error("EmailJS не налаштовано. Перевірте environment variables.")
    throw new Error("Сервіс тимчасово недоступний. Спробуйте пізніше або зв'яжіться за телефоном.")
  }

  try {
    // Ініціалізуємо EmailJS перед відправкою
    emailjs.init(PUBLIC_KEY)

    const templateParams = {
      from_name: formData.name,
      from_phone: formData.phone,
      repair_type: getRepairTypeLabel(formData.repairType),
      message: formData.message || "Без додаткових коментарів",
      to_email: "artemflood@gmail.com",
      reply_to: formData.phone, // Для зручності відповіді
      timestamp: new Date().toLocaleString("uk-UA", {
        timeZone: "Europe/Kiev",
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
        hour: "2-digit",
        minute: "2-digit",
      }),
    }

    console.log("Відправка email з параметрами:", {
      service: SERVICE_ID,
      template: TEMPLATE_ID,
      name: templateParams.from_name,
      phone: templateParams.from_phone,
      repairType: templateParams.repair_type,
    })

    const response = await emailjs.send(SERVICE_ID, TEMPLATE_ID, templateParams, PUBLIC_KEY)

    console.log("Email успішно відправлено:", response)
    return response
  } catch (error: any) {
    console.error("Помилка відправки email:", error)

    // Детальна обробка помилок
    if (error?.status === 400) {
      throw new Error("Невірні дані форми. Перевірте заповнення полів.")
    } else if (error?.status === 401) {
      throw new Error("Помилка авторизації сервісу. Зв'яжіться з адміністратором.")
    } else if (error?.status === 404) {
      throw new Error("Сервіс не знайдено. Перевірте налаштування.")
    } else if (error?.status >= 500) {
      throw new Error("Помилка сервера. Спробуйте пізніше.")
    } else {
      throw new Error("Помилка відправки повідомлення. Спробуйте ще раз або зв'яжіться за телефоном.")
    }
  }
}

// Функція для отримання читабельної назви типу ремонту
const getRepairTypeLabel = (repairType: string): string => {
  const repairTypes: Record<string, string> = {
    basic: "Базовий ремонт (550$/м²)",
    standard: "Стандартний ремонт (850$/м²)",
    premium: "Преміум ремонт (1300-1500$/м²)",
    design: "Дизайн-проєкт",
    consultation: "Консультація",
  }

  return repairTypes[repairType] || repairType
}

// Функція для тестування конфігурації
export const testEmailJSConfig = (): boolean => {
  console.log("Перевірка конфігурації EmailJS:")
  console.log("SERVICE_ID:", SERVICE_ID ? "✅ Встановлено" : "❌ Відсутній")
  console.log("TEMPLATE_ID:", TEMPLATE_ID ? "✅ Встановлено" : "❌ Відсутній")
  console.log("PUBLIC_KEY:", PUBLIC_KEY ? "✅ Встановлено" : "❌ Відсутній")

  return isConfigured
}

// Ініціалізація EmailJS (викликається автоматично)
if (typeof window !== "undefined" && isConfigured) {
  emailjs.init(PUBLIC_KEY)
}
*/
