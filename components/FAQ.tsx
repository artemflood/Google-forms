"use client"

import type React from "react"

import { useState } from "react"
import { ChevronDown, ChevronUp } from "lucide-react"

const FAQ: React.FC = () => {
  const [activeFAQ, setActiveFAQ] = useState<number | null>(null)

  const faqItems = [
    {
      id: 1,
      question: "Скільки часу займає ремонт квартири?",
      answer:
        "Терміни залежать від обсягу робіт та площі приміщення. Косметичний ремонт займає 2-3 тижні, капітальний ремонт - від 1 до 3 місяців. Точні терміни обговорюємо після огляду об'єкта.",
    },
    {
      id: 2,
      question: "Чи надаєте ви гарантію на виконані роботи?",
      answer:
        "Так, ми надаємо гарантію від 2 до 5 років залежно від виду робіт. Гарантійні зобов'язання прописуються в договорі.",
    },
    {
      id: 3,
      question: "Чи можна зробити ремонт в кредит або розстрочку?",
      answer:
        "Так, ми працюємо з банками-партнерами та можемо запропонувати різні варіанти оплати, включаючи розстрочку та кредитування.",
    },
    {
      id: 4,
      question: "Хто закуповує матеріали для ремонту?",
      answer:
        "Ми можемо як самостійно закупити всі необхідні матеріали за оптовими цінами, так і працювати з матеріалами, які ви придбаєте самостійно.",
    },
    {
      id: 5,
      question: "Чи робите ви дизайн-проєкт?",
      answer:
        "Так, наші дизайнери розробляють індивідуальні дизайн-проєкти з 3D візуалізацією. Також надаємо безкоштовну консультацію дизайнера.",
    },
    {
      id: 6,
      question: "Як контролюється якість виконаних робіт?",
      answer:
        "У нас є система поетапного контролю якості. Кожен етап робіт приймається замовником, ведеться фотозвіт, а наприкінці проводиться фінальна приймка.",
    },
  ]

  const toggleFAQ = (id: number) => {
    setActiveFAQ(activeFAQ === id ? null : id)
  }

  return (
    <section id="faq" className="py-16 lg:py-24 bg-black">
      <div className="container mx-auto px-4 lg:px-8">
        <h2 className="text-3xl lg:text-5xl font-bold text-white mb-12 text-left">Найпопулярніші запитання про ремонт квартири</h2>

        <div className="w-full space-y-4">
          {faqItems.map((item) => (
            <div key={item.id} className="border border-gray-800 rounded-lg overflow-hidden">
              <button
                onClick={() => toggleFAQ(item.id)}
                className="w-full text-left p-6 bg-gray-900 hover:bg-gray-800 transition-colors flex items-center justify-between"
              >
                <h3 className="text-lg lg:text-xl font-semibold text-white pr-4">{item.question}</h3>
                {activeFAQ === item.id ? (
                  <ChevronUp className="w-6 h-6 text-white flex-shrink-0" />
                ) : (
                  <ChevronDown className="w-6 h-6 text-white flex-shrink-0" />
                )}
              </button>
              {activeFAQ === item.id && (
                <div className="p-6 bg-black border-t border-gray-800">
                  <p className="text-gray-300 leading-relaxed">{item.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default FAQ
