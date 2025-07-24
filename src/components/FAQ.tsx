"use client"

import { FC } from "react"
import { useState } from "react"
import { ChevronDown, ChevronUp } from "lucide-react"
import { faqItems } from '@/src/utils/FAQHelper';

const FAQ: FC = () => {
  const [activeFAQ, setActiveFAQ] = useState<number | null>(null)

  const toggleFAQ = (id: number) => {
    setActiveFAQ(activeFAQ === id ? null : id)
  }

  return (
    <section id="faq" className="py-8 lg:py-16 bg-gradient-to-b from-[#1e2126] via-[#181b20] to-[#111216]">
      <div className="container mx-auto">
        <h2 className="text-3xl lg:text-4xl text-white mb-12 text-center font-semibold">Найпопулярніші запитання про ремонт квартири</h2>
        <div className="w-full space-y-4">
          {faqItems.map((item) => (
            <div key={item.id}
                 className="bg-[#1c1c1c] border border-[#2e2e2e] rounded-xl overflow-hidden transition-all">
              <button
                onClick={() => toggleFAQ(item.id)}
                className="w-full text-left p-6 bg-[#262a2f] hover:bg-gray-700 transition-colors flex items-center justify-between"
              >
                <h3 className="text-lg lg:text-xl font-medium text-white pr-4">{item.question}</h3>
                {activeFAQ === item.id ? (
                  <ChevronUp className="w-6 h-6 text-white flex-shrink-0" />
                ) : (
                  <ChevronDown className="w-6 h-6 text-white flex-shrink-0" />
                )}
              </button>
              {activeFAQ === item.id && (
                <div className="p-6 bg-[#0d0e10] border-t border-gray-800">
                  <p className="text-gray-300 leading-relaxed font-light">{item.answer}</p>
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
