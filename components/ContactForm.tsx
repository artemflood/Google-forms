"use client"

import type React from "react"
import { useState, useRef } from "react"
import { Phone, Mail, MapPin, AlertCircle, CheckCircle } from "lucide-react"
import { sendEmailAction } from "@/app/actions/email"

interface ContactFormData {
  name: string
  phone: string
  message: string
  repairType: string
}

const ContactForm: React.FC = () => {
  const [formData, setFormData] = useState<ContactFormData>({
    name: "",
    phone: "",
    message: "",
    repairType: "basic",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle")
  const [statusMessage, setStatusMessage] = useState<string>("")
  const [errors, setErrors] = useState<Partial<ContactFormData>>({})
  const formRef = useRef<HTMLFormElement>(null)

  const repairTypes = [
    { value: "basic", label: "Базовий ремонт (550$/м²)" },
    { value: "standard", label: "Стандартний ремонт (850$/м²)" },
    { value: "premium", label: "Преміум ремонт (1300-1500$/м²)" },
    { value: "design", label: "Дизайн-проєкт" },
    { value: "consultation", label: "Консультація" },
  ]

  const validateForm = (): boolean => {
    const newErrors: Partial<ContactFormData> = {}

    if (!formData.name.trim()) {
      newErrors.name = "Ім'я є обов'язковим полем"
    } else if (formData.name.trim().length < 2) {
      newErrors.name = "Ім'я повинно містити принаймні 2 символи"
    }

    if (!formData.phone.trim()) {
      newErrors.phone = "Номер телефону є обов'язковим полем"
    } else if (!/^\+?[\d\s\-()]{10,}$/.test(formData.phone.trim())) {
      newErrors.phone = "Введіть коректний номер телефону"
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))

    if (errors[name as keyof ContactFormData]) {
      setErrors((prev) => ({
        ...prev,
        [name]: undefined,
      }))
    }

    if (submitStatus !== "idle") {
      setSubmitStatus("idle")
      setStatusMessage("")
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateForm()) {
      const firstErrorField = Object.keys(errors)[0]
      const errorElement = formRef.current?.querySelector(`[name="${firstErrorField}"]`) as HTMLElement
      errorElement?.focus()
      return
    }

    setIsSubmitting(true)
    setSubmitStatus("idle")
    setStatusMessage("")

    try {
      // Використовуємо Server Action
      const result = await sendEmailAction(formData)

      if (result.success) {
        setSubmitStatus("success")
        setStatusMessage(result.message)
        setFormData({
          name: "",
          phone: "",
          message: "",
          repairType: "basic",
        })
        announceToScreenReader(result.message, "polite")
      } else {
        setSubmitStatus("error")
        setStatusMessage(result.message)
        announceToScreenReader(result.message, "assertive")
      }
    } catch (error: any) {
      setSubmitStatus("error")
      setStatusMessage("Виникла непередбачена помилка. Спробуйте ще раз або зв'яжіться за телефоном.")
      announceToScreenReader("Виникла непередбачена помилка", "assertive")
    } finally {
      setIsSubmitting(false)
    }
  }

  const announceToScreenReader = (message: string, priority: "polite" | "assertive" = "polite") => {
    const announcement = document.createElement("div")
    announcement.setAttribute("aria-live", priority)
    announcement.setAttribute("aria-atomic", "true")
    announcement.className = "sr-only"
    announcement.textContent = message
    document.body.appendChild(announcement)
    setTimeout(() => document.body.removeChild(announcement), 1000)
  }

  return (
    <section id="contact" className="py-16 lg:py-24 bg-gray-900" aria-labelledby="contact-title">
      <div className="container mx-auto">
        <h2 id="contact-title" className="text-3xl lg:text-5xl font-bold text-white mb-12 text-left">
          Залишити заявку
        </h2>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div>
            <form
              ref={formRef}
              onSubmit={handleSubmit}
              className="space-y-6"
              noValidate
              aria-label="Форма для замовлення консультації"
            >
              <div>
                <label htmlFor="name" className="block text-white font-medium mb-2">
                  Ім'я{" "}
                  <span className="text-red-400" aria-label="обов'язкове поле">
                    *
                  </span>
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                  aria-required="true"
                  aria-invalid={errors.name ? "true" : "false"}
                  aria-describedby={errors.name ? "name-error" : undefined}
                  className={`w-full px-4 py-3 bg-black border rounded-lg text-white placeholder-gray-400 transition-colors focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-gray-900 ${
                    errors.name ? "border-red-500" : "border-gray-700 focus:border-white"
                  }`}
                  placeholder="Введіть ваше ім'я"
                />
                {errors.name && (
                  <p
                    id="name-error"
                    className="mt-2 text-red-400 text-sm flex items-center"
                    role="alert"
                    aria-live="polite"
                  >
                    <AlertCircle className="w-4 h-4 mr-1" aria-hidden="true" />
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="phone" className="block text-white font-medium mb-2">
                  Номер телефону{" "}
                  <span className="text-red-400" aria-label="обов'язкове поле">
                    *
                  </span>
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  required
                  aria-required="true"
                  aria-invalid={errors.phone ? "true" : "false"}
                  aria-describedby={errors.phone ? "phone-error" : "phone-help"}
                  className={`w-full px-4 py-3 bg-black border rounded-lg text-white placeholder-gray-400 transition-colors focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-gray-900 ${
                    errors.phone ? "border-red-500" : "border-gray-700 focus:border-white"
                  }`}
                  placeholder="+380 XX XXX XX XX"
                />
                {!errors.phone && (
                  <p id="phone-help" className="mt-1 text-gray-400 text-sm">
                    Формат: +380 XX XXX XX XX або 067 123 45 67
                  </p>
                )}
                {errors.phone && (
                  <p
                    id="phone-error"
                    className="mt-2 text-red-400 text-sm flex items-center"
                    role="alert"
                    aria-live="polite"
                  >
                    <AlertCircle className="w-4 h-4 mr-1" aria-hidden="true" />
                    {errors.phone}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="repairType" className="block text-white font-medium mb-2">
                  Тип ремонту
                </label>
                <select
                  id="repairType"
                  name="repairType"
                  value={formData.repairType}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 bg-black border border-gray-700 rounded-lg text-white focus:border-white focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-gray-900 transition-colors"
                  aria-describedby="repair-type-help"
                >
                  {repairTypes.map((type) => (
                    <option key={type.value} value={type.value}>
                      {type.label}
                    </option>
                  ))}
                </select>
                <p id="repair-type-help" className="mt-1 text-gray-400 text-sm">
                  Оберіть тип ремонту, який вас цікавить
                </p>
              </div>

              <div>
                <label htmlFor="message" className="block text-white font-medium mb-2">
                  Повідомлення
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  rows={4}
                  className="max-h-32 min-h-32 w-full overflow-y-auto px-4 py-3 bg-black border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:border-white focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-gray-900 transition-colors resize-vertical"
                  placeholder="Розкажіть детальніше про ваш проєкт..."
                  aria-describedby="message-help"
                />
                <p id="message-help" className="mt-1 text-gray-400 text-sm">
                  Опишіть ваші побажання та особливості проекту (необов'язково)
                </p>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full px-8 py-4 bg-white text-black font-semibold rounded-lg hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed transition-colors text-lg focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-gray-900 flex items-center justify-center"
                aria-describedby="submit-help"
              >
                {isSubmitting ? (
                  <>
                    <div
                      className="animate-spin rounded-full h-5 w-5 border-b-2 border-black mr-2"
                      aria-hidden="true"
                    ></div>
                    <span>Відправляємо...</span>
                    <span className="sr-only">Форма відправляється, будь ласка, зачекайте</span>
                  </>
                ) : (
                  "Замовити консультацію"
                )}
              </button>
              <p id="submit-help" className="text-gray-400 text-sm">
                Натисніть для відправки заявки. Ми зв'яжемося з вами протягом години.
              </p>

              {submitStatus === "success" && (
                <div
                  className="p-4 bg-green-900/50 border border-green-700 rounded-lg flex items-start"
                  role="alert"
                  aria-live="polite"
                >
                  <CheckCircle className="w-5 h-5 text-green-400 mr-3 mt-0.5 flex-shrink-0" aria-hidden="true" />
                  <div>
                    <p className="text-green-300 font-medium">Успіх!</p>
                    <p className="text-green-300 text-sm mt-1">{statusMessage}</p>
                  </div>
                </div>
              )}

              {submitStatus === "error" && (
                <div
                  className="p-4 bg-red-900/50 border border-red-700 rounded-lg flex items-start"
                  role="alert"
                  aria-live="assertive"
                >
                  <AlertCircle className="w-5 h-5 text-red-400 mr-3 mt-0.5 flex-shrink-0" aria-hidden="true" />
                  <div>
                    <p className="text-red-300 font-medium">Помилка!</p>
                    <p className="text-red-300 text-sm mt-1">{statusMessage}</p>
                  </div>
                </div>
              )}
            </form>
          </div>
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-bold text-white mb-6">Контактна інформація</h3>
              <address className="space-y-4 not-italic">
                <div className="flex items-start space-x-4">
                  <Phone className="w-6 h-6 text-white mt-1 flex-shrink-0" aria-hidden="true" />
                  <div>
                    <p className="text-white font-medium">Телефон</p>
                    <a
                      href="tel:+380666753737"
                      className="text-gray-300 hover:text-white transition-colors focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-gray-900 rounded-sm"
                      aria-label="Зателефонувати за номером +38 066 675 37 37"
                    >
                      +38 066 675 37 37
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <Mail className="w-6 h-6 text-white mt-1 flex-shrink-0" aria-hidden="true" />
                  <div>
                    <p className="text-white font-medium">Email</p>
                    <a
                      href="mailto:ceo.romankovalchyn@gmail.com"
                      className="text-gray-300 hover:text-white transition-colors focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-gray-900 rounded-sm"
                      aria-label="Написати листа на ceo.romankovalchyn@gmail.com"
                    >
                      ceo.romankovalchyn@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <MapPin className="w-6 h-6 text-white mt-1 flex-shrink-0" aria-hidden="true" />
                  <div>
                    <p className="text-white font-medium">Адреса</p>
                    <p className="text-gray-300">Львів, вул. Свенціцького 13/10</p>
                  </div>
                </div>
              </address>
            </div>

            <div className="bg-black/50 p-6 rounded-lg border border-gray-800">
              <h3 className="text-xl font-bold text-white mb-4">Режим роботи</h3>
              <div className="space-y-2 text-gray-300">
                <p className="flex justify-between">
                  <span>Понеділок - П'ятниця:</span>
                  <time>9:00 - 18:00</time>
                </p>
                <p className="flex justify-between">
                  <span>Субота:</span>
                  <time>10:00 - 16:00</time>
                </p>
                <p className="flex justify-between">
                  <span>Неділя:</span>
                  <span>вихідний</span>
                </p>
              </div>
            </div>

            <div className="bg-gray-800/50 p-6 rounded-lg border border-gray-700">
              <h3 className="text-xl font-bold text-white mb-4">Безкоштовна консультація</h3>
              <p className="text-gray-300 leading-relaxed">
                Наш спеціаліст безкоштовно приїде на об'єкт, проведе заміри, розрахує вартість робіт та надасть
                професійні рекомендації.
              </p>
              <div className="mt-4 flex items-center text-green-400">
                <CheckCircle className="w-5 h-5 mr-2" aria-hidden="true" />
                <span className="text-sm font-medium">Виїзд протягом 24 годин</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ContactForm
