"use client"

import type React from "react"

import { useState } from "react"
import { ChevronDown, ChevronUp } from "lucide-react"

const FAQ: React.FC = () => {
  const [activeFAQ, setActiveFAQ] = useState<number | null>(null)

  const faqItems = [
    {
      id: 1,
      question: "Яка гарантія надається на ремонт?",
      answer:
        "При умові, що ми закуповуємо матеріал та працюємо на усіх етапах ремонту від початку до кінця, гарантія на сантехнічні та електромонтажні роботи становить 5 років.",
    },
    {
      id: 2,
      question: "Від чого залежить вартість ремонту?",
      answer:
        "Вартість ремонту залежить від наповнення, площі і від вартості чистових матеріалів, які клієнт обирає та оплачує окремо.",
    },
    {
      id: 3,
      question: "Чи входить вартість матеріалів у вартість ремонту?",
      answer:
        "Так, матеріали як чорнові, так і чистові входять у вартість ремонту.",
    },
    {
      id: 4,
      question: "Хто купує матеріали?",
      answer:
        "Зазвичай, при виконанні ремонту \"під ключ\", усі матеріали закуповуємо ми, проте були випадки, коли закупівлею займалися самі замовники. Ми ж радимо довірити закупівлю матеріалів нам, адже ми роками перевіряємо бренди, виробництва та постачальників, щоб бути впевненими в якості та гарантувати довгий термін експлуатації.",
    },
    {
      id: 5,
      question: "Скільки часу триває ремонт?",
      answer:
        "Від 4 місяців до 12, залежно від площі та складності робіт.",
    },
    {
      id: 6,
      question: "Що робити, якщо ремонт зіпсується з провини сусідів?",
      answer:
        "В такому випадку, ми рекомендуєм робити офіційні документи, а саме додатково замовити в нас акти КБ.Для чого потрібен акт?Для  підтвердження виконання робіт та послуг: акт є офіційним документом, який свідчить про те, що роботи виконані та послуги надані у повному обсязі та відповідно до умов договору. В житловому ремонті такі акти є рідкістю, на жаль. Їх частіше використовують в державних та приватно комерційних обєктах.",
    },
    {
      id: 7,
      question: "Що робити, якщо щось не подобається після зроблених робіт?",
      answer:
        "Якщо є помітні дефекти, потрібно одразу повідомити нас і ми швидко все виправимо. Усі решта побажання та зауваження варто проговорювати перед початком кожного етапу ремонту. Таким чином можна уникнути неприємних ситуацій. Найчастіше клієнти хвилюються за відтінок фарби на стінах. Щоб не перемальовувати усю квартиру, перед початком малярних робіт ми робимо викрас: нанесення бажаного відтінку фарби на стіни в різних частинах приміщення, щоб було видно, як виглядатиме колір при денному та штучному світлі.",
    },
  ]

  const toggleFAQ = (id: number) => {
    setActiveFAQ(activeFAQ === id ? null : id)
  }

  return (
    <section id="faq" className="py-16 lg:py-24 bg-gradient-to-b from-[#1e2126] via-[#181b20] to-[#111216]">
      <div className="container mx-auto px-4 lg:px-8">
        <h2 className="text-3xl lg:text-4xl text-white mb-12 text-center font-semibold">Найпопулярніші запитання про ремонт квартири</h2>

        <div className="w-full space-y-4">
          {faqItems.map((item) => (
            <div key={item.id}        className="bg-[#1c1c1c] border border-[#2e2e2e] rounded-xl overflow-hidden transition-all"

            >
              <button
                onClick={() => toggleFAQ(item.id)}
                className="w-full text-left p-6 bg-[#262a2f] hover:bg-gray-700 transition-colors flex items-center justify-between"
              >
                <h3 className="text-lg lg:text-xl font-semibold text-white pr-4">{item.question}</h3>
                {activeFAQ === item.id ? (
                  <ChevronUp className="w-6 h-6 text-white flex-shrink-0" />
                ) : (
                  <ChevronDown className="w-6 h-6 text-white flex-shrink-0" />
                )}
              </button>
              {activeFAQ === item.id && (
                <div className="p-6 bg-[#0d0e10] border-t border-gray-800">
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
