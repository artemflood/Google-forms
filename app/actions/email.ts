"use server"

import emailjs from "emailjs-com"

interface ContactFormData {
  name: string
  phone: string
  message: string
  repairType: string
}

// Server-side environment variables (без NEXT_PUBLIC_)
const SERVICE_ID = process.env.EMAILJS_SERVICE_ID || ""
const TEMPLATE_ID = process.env.EMAILJS_TEMPLATE_ID || ""
const PUBLIC_KEY = process.env.EMAILJS_PUBLIC_KEY || ""

// Перевірка конфігурації на сервері
const isConfigured = SERVICE_ID && TEMPLATE_ID && PUBLIC_KEY

export async function sendEmailAction(formData: ContactFormData): Promise<{ success: boolean; message: string }> {
  if (!isConfigured) {
    console.error("EmailJS не налаштовано на сервері. Перевірте environment variables.")
    return {
      success: false,
      message: "Сервіс тимчасово недоступний. Спробуйте пізніше або зв'яжіться за телефоном +38 066 675 37 37.",
    }
  }

  try {
    // Ініціалізуємо EmailJS на сервері
    emailjs.init(PUBLIC_KEY)

    const templateParams = {
      from_name: formData.name,
      from_phone: formData.phone,
      repair_type: getRepairTypeLabel(formData.repairType),
      message: formData.message || "Без додаткових коментарів",
      to_email: "artemflood@gmail.com",
      reply_to: formData.phone,
      timestamp: new Date().toLocaleString("uk-UA", {
        timeZone: "Europe/Kiev",
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
        hour: "2-digit",
        minute: "2-digit",
      }),
    }

    console.log("Відправка email з сервера:", {
      service: SERVICE_ID,
      template: TEMPLATE_ID,
      name: templateParams.from_name,
      phone: templateParams.from_phone,
      repairType: templateParams.repair_type,
    })

    const response = await emailjs.send(SERVICE_ID, TEMPLATE_ID, templateParams, PUBLIC_KEY)

    console.log("Email успішно відправлено з сервера:", response)

    return {
      success: true,
      message: "Заявка успішно відправлена. Ми зв'яжемося з вами найближчим часом.",
    }
  } catch (error: any) {
    console.error("Помилка відправки email на сервері:", error)

    // Детальна обробка помилок
    let errorMessage = "Помилка відправки повідомлення. Спробуйте ще раз або зв'яжіться за телефоном +38 066 675 37 37."

    if (error?.status === 400) {
      errorMessage = "Невірні дані форми. Перевірте заповнення полів."
    } else if (error?.status === 401) {
      errorMessage = "Помилка авторизації сервісу. Зв'яжіться з адміністратором."
    } else if (error?.status === 404) {
      errorMessage = "Сервіс не знайдено. Перевірте налаштування."
    } else if (error?.status >= 500) {
      errorMessage = "Помилка сервера. Спробуйте пізніше."
    }

    return {
      success: false,
      message: errorMessage,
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
