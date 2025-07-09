"use client"

import type React from "react"
import { useState, useRef } from "react"
import { Phone, Mail, MapPin, AlertCircle, CheckCircle, Calendar, FileText, ChevronDown } from "lucide-react"
import { ContactFormData, sendEmailAction } from '@/app/actions/email'



const ContactForm: React.FC = () => {
  const [formData, setFormData] = useState<ContactFormData>({
    fullName: "",
    phone: "+380",
    premiseType: "",
    otherPremiseType: "",
    buildingType: "",
    needsDemolition: "",
    demolitionDetails: "",
    hasDesignProject: "",
    startDate: "",
    endDate: "",
    additionalComment: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle")
  const [statusMessage, setStatusMessage] = useState<string>("")
  const [errors, setErrors] = useState<Partial<ContactFormData>>({})
  const formRef = useRef<HTMLFormElement>(null)

  const premiseTypes = [
    { value: "", label: "Оберіть тип приміщення" },
    { value: "apartment", label: "Квартира" },
    { value: "apartments", label: "Апартаменти" },
    { value: "house", label: "Приватний будинок" },
    { value: "commercial", label: "Комерційне приміщення" },
    { value: "other", label: "Інше" },
  ]

  const buildingTypes = [
    { value: "", label: "Оберіть характеристику будівлі" },
    { value: "new", label: "Новобудова" },
    { value: "old", label: "Старий житловий фонд" },
  ]

  const demolitionOptions = [
    { value: "", label: "Оберіть варіант" },
    { value: "no", label: "Ні" },
    { value: "yes", label: "Так" },
  ]

  const designProjectOptions = [
    { value: "", label: "Оберіть варіант" },
    { value: "yes", label: "Так" },
    { value: "no", label: "Ні" },
    { value: "inProgress", label: "У процесі розробки" },
  ]

  const validateForm = (): boolean => {
    const newErrors: Partial<ContactFormData> = {}

    if (!formData.fullName.trim()) {
      newErrors.fullName = "ПІБ або назва організації є обов'язковим полем"
    } else if (formData.fullName.trim().length < 2) {
      newErrors.fullName = "ПІБ повинно містити принаймні 2 символи"
    }

    if (!formData.phone.trim() || formData.phone === "+380") {
      newErrors.phone = "Номер телефону є обов'язковим полем"
    } else if (!/^\+380\d{9}$/.test(formData.phone.trim())) {
      newErrors.phone = "Введіть коректний номер телефону у форматі +380XXXXXXXXX"
    }

    if (!formData.premiseType) {
      newErrors.premiseType = "Оберіть тип приміщення"
    }

    if (formData.premiseType === "other" && !formData.otherPremiseType?.trim()) {
      newErrors.otherPremiseType = "Вкажіть тип приміщення"
    }

    if (!formData.buildingType) {
      newErrors.buildingType = "Оберіть характеристику будівлі"
    }

    if (!formData.needsDemolition) {
      newErrors.needsDemolition = "Вкажіть чи потрібен демонтаж"
    }

    if (formData.needsDemolition === "yes" && !formData.demolitionDetails?.trim()) {
      newErrors.demolitionDetails = "Вкажіть що саме потрібно демонтувати"
    }

    if (!formData.hasDesignProject) {
      newErrors.hasDesignProject = "Вкажіть чи є дизайн-проєкт"
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target

    // Спеціальна обробка для телефону
    if (name === "phone") {
      let phoneValue = value
      if (!phoneValue.startsWith("+380")) {
        phoneValue = "+380" + phoneValue.replace(/^\+?380?/, "")
      }
      // Обмежуємо довжину до +380XXXXXXXXX
      /*if (phoneValue.length > 13) {
        phoneValue = phoneValue.slice(0, 13)
      }*/
      setFormData((prev) => ({ ...prev, [name]: phoneValue }))
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }))
    }

    // Очищуємо пов'язані поля
    if (name === "premiseType" && value !== "other") {
      setFormData((prev) => ({ ...prev, otherPremiseType: "" }))
    }
    if (name === "needsDemolition" && value !== "yes") {
      setFormData((prev) => ({ ...prev, demolitionDetails: "" }))
    }

    if (errors[name as keyof ContactFormData]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }))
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
      const result = await sendEmailAction(formData)

      if (result.success) {
        setSubmitStatus("success")
        setStatusMessage(result.message)
        setFormData({
          fullName: "",
          phone: "+380",
          premiseType: "",
          otherPremiseType: "",
          buildingType: "",
          needsDemolition: "",
          demolitionDetails: "",
          hasDesignProject: "",
          startDate: "",
          endDate: "",
          additionalComment: "",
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

  // Функція для отримання мінімальної дати (сьогодні)
  const getTodayDate = () => {
    const today = new Date()
    return today.toISOString().split("T")[0]
  }

  return (
    <section id="contact" className="py-16 lg:py-24 bg-gradient-to-b from-[#111216] via-[#181b20] to-[#1e2126]" aria-labelledby="contact-title">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center mb-4">
            <FileText className="w-8 h-8 text-white mr-3" />
            <h2 id="contact-title" className="text-3xl lg:text-4xl font-semibold text-white">
            Залишити заявку
            </h2>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div>
            <form
              ref={formRef}
              onSubmit={handleSubmit}
              className="space-y-8"
              noValidate
              aria-label="Форма попереднього замовлення ремонту"
            >
              {/* 1. ПІБ або назва організації */}
              <div>
                <label htmlFor="fullName" className="block text-white font-medium mb-3 text-lg">
                  1. ПІБ або назва організації: <span className="text-red-400">*</span>
                </label>
                <input
                  type="text"
                  id="fullName"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleInputChange}
                  required
                  aria-required="true"
                  aria-invalid={errors.fullName ? "true" : "false"}
                  aria-describedby={errors.fullName ? "fullName-error" : undefined}
                  className={`w-full px-4 py-3 bg-black border rounded-lg text-white placeholder-gray-400 transition-colors focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-gray-900 ${
                    errors.fullName ? "border-red-500" : "border-gray-700 focus:border-white"
                  }`}
                  placeholder="Введіть ваше ПІБ або назву організації"
                />
                {errors.fullName && (
                  <p
                    id="fullName-error"
                    className="mt-2 text-red-400 text-sm flex items-center"
                    role="alert"
                    aria-live="polite"
                  >
                    <AlertCircle className="w-4 h-4 mr-1" aria-hidden="true" />
                    {errors.fullName}
                  </p>
                )}
              </div>

              {/* 2. Контактний номер телефону */}
              <div>
                <label htmlFor="phone" className="block text-white font-medium mb-3 text-lg">
                  2. Контактний номер телефону: <span className="text-red-400">*</span>
                </label>
                <div className="relative">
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
                    placeholder="+380…"
                  />
                </div>
                {!errors.phone && (
                  <p id="phone-help" className="mt-1 text-gray-400 text-sm">
                    +380953181292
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

              {/* 3. Тип приміщення */}
              <div>
                <label htmlFor="premiseType" className="block text-white font-medium mb-3 text-lg">
                  3. Тип приміщення: <span className="text-red-400">*</span>
                </label>
                <div className="relative">
                  <select
                    id="premiseType"
                    name="premiseType"
                    value={formData.premiseType}
                    onChange={handleInputChange}
                    required
                    aria-required="true"
                    aria-invalid={errors.premiseType ? "true" : "false"}
                    aria-describedby={errors.premiseType ? "premiseType-error" : undefined}
                    className={`w-full px-4 py-3 bg-black border rounded-lg text-white appearance-none cursor-pointer transition-colors focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-gray-900 ${
                      errors.premiseType ? "border-red-500" : "border-gray-700 focus:border-white"
                    } ${!formData.premiseType ? "text-gray-400" : "text-white"}`}
                  >
                    {premiseTypes.map((type) => (
                      <option key={type.value} value={type.value} disabled={type.value === ""}>
                        {type.label}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
                </div>
                {formData.premiseType === "other" && (
                  <div className="mt-3">
                    <input
                      type="text"
                      name="otherPremiseType"
                      value={formData.otherPremiseType || ""}
                      onChange={handleInputChange}
                      placeholder="Вкажіть тип приміщення"
                      className={`w-full px-4 py-3 bg-black border rounded-lg text-white placeholder-gray-400 transition-colors focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-gray-900 ${
                        errors.otherPremiseType ? "border-red-500" : "border-gray-700 focus:border-white"
                      }`}
                    />
                  </div>
                )}
                {errors.premiseType && (
                  <p
                    id="premiseType-error"
                    className="mt-2 text-red-400 text-sm flex items-center"
                    role="alert"
                    aria-live="polite"
                  >
                    <AlertCircle className="w-4 h-4 mr-1" aria-hidden="true" />
                    {errors.premiseType}
                  </p>
                )}
                {errors.otherPremiseType && (
                  <p className="mt-2 text-red-400 text-sm flex items-center" role="alert" aria-live="polite">
                    <AlertCircle className="w-4 h-4 mr-1" aria-hidden="true" />
                    {errors.otherPremiseType}
                  </p>
                )}
              </div>

              {/* 4. Характеристика будівлі */}
              <div>
                <label htmlFor="buildingType" className="block text-white font-medium mb-3 text-lg">
                  4. Характеристика будівлі: <span className="text-red-400">*</span>
                </label>
                <div className="relative">
                  <select
                    id="buildingType"
                    name="buildingType"
                    value={formData.buildingType}
                    onChange={handleInputChange}
                    required
                    aria-required="true"
                    aria-invalid={errors.buildingType ? "true" : "false"}
                    aria-describedby={errors.buildingType ? "buildingType-error" : undefined}
                    className={`w-full px-4 py-3 bg-black border rounded-lg text-white appearance-none cursor-pointer transition-colors focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-gray-900 ${
                      errors.buildingType ? "border-red-500" : "border-gray-700 focus:border-white"
                    } ${!formData.buildingType ? "text-gray-400" : "text-white"}`}
                  >
                    {buildingTypes.map((type) => (
                      <option key={type.value} value={type.value} disabled={type.value === ""}>
                        {type.label}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
                </div>
                {errors.buildingType && (
                  <p
                    id="buildingType-error"
                    className="mt-2 text-red-400 text-sm flex items-center"
                    role="alert"
                    aria-live="polite"
                  >
                    <AlertCircle className="w-4 h-4 mr-1" aria-hidden="true" />
                    {errors.buildingType}
                  </p>
                )}
              </div>

              {/* 5. Демонтаж */}
              <div>
                <label htmlFor="needsDemolition" className="block text-white font-medium mb-3 text-lg">
                  5. Чи потрібен демонтаж у приміщенні? <span className="text-red-400">*</span>
                </label>
                <div className="relative">
                  <select
                    id="needsDemolition"
                    name="needsDemolition"
                    value={formData.needsDemolition}
                    onChange={handleInputChange}
                    required
                    aria-required="true"
                    aria-invalid={errors.needsDemolition ? "true" : "false"}
                    aria-describedby={errors.needsDemolition ? "needsDemolition-error" : undefined}
                    className={`w-full px-4 py-3 bg-black border rounded-lg text-white appearance-none cursor-pointer transition-colors focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-gray-900 ${
                      errors.needsDemolition ? "border-red-500" : "border-gray-700 focus:border-white"
                    } ${!formData.needsDemolition ? "text-gray-400" : "text-white"}`}
                  >
                    {demolitionOptions.map((option) => (
                      <option key={option.value} value={option.value} disabled={option.value === ""}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
                </div>
                {formData.needsDemolition === "yes" && (
                  <div className="mt-3">
                    <textarea
                      name="demolitionDetails"
                      value={formData.demolitionDetails || ""}
                      onChange={handleInputChange}
                      rows={3}
                      placeholder="Вкажіть, що саме потрібно демонтувати (стіни, підлога, сантехніка, електрика тощо)..."
                      className={`w-full px-4 py-3 max-h-24 min-h-24 bg-black border rounded-lg text-white placeholder-gray-400 transition-colors focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-gray-900 resize-vertical ${
                        errors.demolitionDetails ? "border-red-500" : "border-gray-700 focus:border-white"
                      }`}
                    />
                  </div>
                )}
                {errors.needsDemolition && (
                  <p
                    id="needsDemolition-error"
                    className="mt-2 text-red-400 text-sm flex items-center"
                    role="alert"
                    aria-live="polite"
                  >
                    <AlertCircle className="w-4 h-4 mr-1" aria-hidden="true" />
                    {errors.needsDemolition}
                  </p>
                )}
                {errors.demolitionDetails && (
                  <p className="mt-2 text-red-400 text-sm flex items-center" role="alert" aria-live="polite">
                    <AlertCircle className="w-4 h-4 mr-1" aria-hidden="true" />
                    {errors.demolitionDetails}
                  </p>
                )}
              </div>

              {/* 6. Дизайн-проєкт */}
              <div>
                <label htmlFor="hasDesignProject" className="block text-white font-medium mb-3 text-lg">
                  6. Чи є у вас розроблений дизайн-проєкт? <span className="text-red-400">*</span>
                </label>
                <div className="relative">
                  <select
                    id="hasDesignProject"
                    name="hasDesignProject"
                    value={formData.hasDesignProject}
                    onChange={handleInputChange}
                    required
                    aria-required="true"
                    aria-invalid={errors.hasDesignProject ? "true" : "false"}
                    aria-describedby={errors.hasDesignProject ? "hasDesignProject-error" : undefined}
                    className={`w-full px-4 py-3 bg-black border rounded-lg text-white appearance-none cursor-pointer transition-colors focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-gray-900 ${
                      errors.hasDesignProject ? "border-red-500" : "border-gray-700 focus:border-white"
                    } ${!formData.hasDesignProject ? "text-gray-400" : "text-white"}`}
                  >
                    {designProjectOptions.map((option) => (
                      <option key={option.value} value={option.value} disabled={option.value === ""}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
                </div>
                {errors.hasDesignProject && (
                  <p
                    id="hasDesignProject-error"
                    className="mt-2 text-red-400 text-sm flex items-center"
                    role="alert"
                    aria-live="polite"
                  >
                    <AlertCircle className="w-4 h-4 mr-1" aria-hidden="true" />
                    {errors.hasDesignProject}
                  </p>
                )}
              </div>

              {/* 7. Терміни з календариками */}
              <div>
                <div className="block text-white font-medium mb-4 text-lg">
                  7. Бажані терміни початку та завершення ремонту:
                </div>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="startDate" className="block text-gray-300 mb-3 font-medium">
                      Початок:
                    </label>
                    <div className="relative">
                      <input
                        type="date"
                        id="startDate"
                        name="startDate"
                        value={formData.startDate}
                        onChange={handleInputChange}
                        min={getTodayDate()}
                        className="w-full px-4 py-3 bg-black border border-gray-700 rounded-lg text-white focus:border-white focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-gray-900 transition-colors cursor-pointer [&::-webkit-calendar-picker-indicator]:invert [&::-webkit-calendar-picker-indicator]:cursor-pointer"
                        placeholder="_ / _ / 20_"
                      />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="endDate" className="block text-gray-300 mb-3 font-medium">
                    Завершення:
                    </label>
                    <div className="relative">
                      <input
                        type="date"
                        id="endDate"
                        name="endDate"
                        value={formData.endDate}
                        onChange={handleInputChange}
                        min={formData.startDate || getTodayDate()}
                        className="w-full px-4 py-3 bg-black border border-gray-700 rounded-lg text-white focus:border-white focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-gray-900 transition-colors cursor-pointer [&::-webkit-calendar-picker-indicator]:invert [&::-webkit-calendar-picker-indicator]:cursor-pointer"
                        placeholder="_ / _ / 20___"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* 8. Додатковий коментар */}
              <div>
                <label htmlFor="additionalComment" className="block text-white font-medium mb-3 text-lg">
                  8. Додатковий коментар
                </label>
                <textarea
                  id="additionalComment"
                  name="additionalComment"
                  value={formData.additionalComment}
                  onChange={handleInputChange}
                  rows={4}
                  className="w-full px-4 py-3 bg-black border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:border-white focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-gray-900 transition-colors resize-vertical"
                  placeholder="Розкажіть про ваші побажання, особливості проекту, бюджет або інші важливі деталі..."
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full px-8 py-4 bg-white text-black font-semibold rounded-lg hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed transition-colors text-lg focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-gray-900 flex items-center justify-center"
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
                  "Відправити заявку"
                )}
              </button>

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

          {/* Contact Information */}
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl !font-semibold text-white mb-6">Контактна інформація</h3>
              <address className="space-y-4 not-italic">
                <div className="flex items-start space-x-4">
                  <Phone className="w-6 h-6 text-white mt-1 flex-shrink-0" aria-hidden="true" />
                  <div>
                    <p className="text-white font-medium">Телефон</p>
                    <a
                      href="tel:+380666753737"
                      className="text-gray-300 hover:text-white transition-colors focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-gray-900 rounded-sm"
                      aria-label="Зателефонувати за номером +38 063 664 41 32"
                    >
                      +38 063 664 41 32
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <Mail className="w-6 h-6 text-white mt-1 flex-shrink-0" aria-hidden="true" />
                  <div>
                    <p className="text-white font-medium">Email</p>
                    <a
                      href="mailto:obelisk79011@gmail.com"
                      className="text-gray-300 hover:text-white transition-colors focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-gray-900 rounded-sm"
                      aria-label="Написати листа на obelisk79011@gmail.com"
                    >
                      obelisk79011@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <MapPin className="w-6 h-6 text-white mt-1 flex-shrink-0" aria-hidden="true" />
                  <div>
                    <p className="text-white font-medium">Адреса</p>
                    <a href='https://maps.app.goo.gl/duFjy3enyZq6YScM9' className="text-gray-300">Львів, вул. Шота Руставелі 13</a>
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