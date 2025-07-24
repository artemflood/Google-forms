"use server"

import emailjs from "emailjs-com"

// Використовуємо оновлений тип
export interface ContactFormData {
  fullName: string
  phone: string
  premiseType: string
  otherPremiseType?: string
  buildingType: string
  needsDemolition: string
  demolitionDetails?: string
  hasDesignProject: string
  startDate: string
  endDate: string
  additionalComment: string
  priorities: string[]
}

// Server-side environment variables (без NEXT_PUBLIC_)
const SERVICE_ID = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || ""
const TEMPLATE_ID = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID || ""
const PUBLIC_KEY = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || ""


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
      from_name: formData.fullName,
      from_phone: formData.phone,
      premise_type: getPremiseTypeLabel(formData.premiseType, formData.otherPremiseType),
      building_type: getBuildingTypeLabel(formData.buildingType),
      demolition_info: getDemolitionInfo(formData.needsDemolition, formData.demolitionDetails),
      design_project: getDesignProjectLabel(formData.hasDesignProject),
      priorities: getPrioritiesLabel(formData.priorities), // Додаємо нове поле
      start_date: formData.startDate || "Не вказано",
      end_date: formData.endDate || "Не вказано",
      additional_comment: formData.additionalComment || "Без додаткових коментарів",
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
      premiseType: templateParams.premise_type,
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


const getPremiseTypeLabel = (premiseType: string, otherType?: string): string => {
  const types: Record<string, string> = {
    apartment: "Квартира",
    apartments: "Апартаменти",
    house: "Приватний будинок",
    commercial: "Комерційне приміщення",
    other: `Інше: ${otherType || "не вказано"}`,
  }
  return types[premiseType] || premiseType
}

const getBuildingTypeLabel = (buildingType: string): string => {
  const types: Record<string, string> = {
    new: "Новобудова",
    old: "Старий житловий фонд",
  }
  return types[buildingType] || buildingType
}

const getDemolitionInfo = (needsDemolition: string, details?: string): string => {
  if (needsDemolition === "yes") {
    return `Так${details ? `: ${details}` : ""}`
  }
  return "Ні"
}

const getDesignProjectLabel = (hasDesignProject: string): string => {
  const labels: Record<string, string> = {
    yes: "Так",
    no: "Ні",
    inProgress: "У процесі розробки",
  }
  return labels[hasDesignProject] || hasDesignProject
}

const getPrioritiesLabel = (priorities: string[]): string => {
  const priorityLabels: Record<string, string> = {
    speed: "Швидкість виконання ремонту",
    price: "Ціна виконання ремонту",
    quality: "Висока якість виконання робіт",
  }

  return priorities.map((p) => priorityLabels[p] || p).join(", ") || "Не вказано"
}