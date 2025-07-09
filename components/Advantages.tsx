"use client"

import type React from "react"
import { Target, Calendar, Users, Clock, Shield, Palette, DollarSign, Heart } from "lucide-react"

const Advantages: React.FC = () => {
  const advantages = [
    {
      id: 1,
      icon: Target,
      title: "Реалізуємо складні нетипові проєкти",
      description: "Беремося за найскладніші та нестандартні завдання, які інші не наважуються виконувати",
    },
    {
      id: 2,
      icon: Calendar,
      title: "Чітко і поетапно плануємо роботи",
      description: "Детальне планування кожного етапу з прозорим графіком виконання робіт",
    },
    {
      id: 3,
      icon: Users,
      title: "Створюємо індивідуальний та комплексний підхід без хаосу",
      description: "Персональний підхід до кожного клієнта з урахуванням всіх побажань та особливостей",
    },
    {
      id: 4,
      icon: Clock,
      title: "Дотримуємось чітких термінів",
      description: "Завершуємо роботи точно в обумовлені терміни без затримок та переносів",
    },
    {
      id: 5,
      icon: Shield,
      title: "Контролюємо та гарантуємо якість",
      description: "Багаторівневий контроль якості на кожному етапі з гарантією до 5 років",
    },
    {
      id: 6,
      icon: Palette,
      title: "Поєднуємо функціональність та естетику",
      description: "Створюємо простори, які є не тільки красивими, але й максимально функціональними",
    },
    {
      id: 7,
      icon: DollarSign,
      title: "Економимо ваш час та бюджет",
      description: "Оптимізуємо витрати без втрати якості, працюємо ефективно та економно",
    },
    {
      id: 8,
      icon: Heart,
      title: "Втілюємо в життя ваші мрії про затишок і комфорт",
      description: "Створюємо простір, в якому ви будете почуватися щасливими та комфортно",
    },
  ]

  return (
    <section id="advantages" className="h-screen flex items-center bg-gradient-to-b from-[#111216] via-[#181b20] to-[#1e2126]
" aria-labelledby="advantages-title">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-16">
          <h2 id="advantages-title" className="text-3xl lg:text-4xl font-semibold text-white mb-6">
            Обирайте компанію OBELISK, бо ми:
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-4 gap-6 lg:gap-8">
          {advantages.map((advantage) => {
            const IconComponent = advantage.icon
            return (
              <div key={advantage.id} className="group transition-transform hover:-translate-y-1" role="listitem">
                <div
                  className="bg-[#262a2f] p-6 rounded-2xl border border-[#373b42] group-hover:border-[#4a4e55] shadow-[0_0_6px_#1b1d22] hover:shadow-[0_0_10px_#2c2f35] transition-all duration-300 h-full flex flex-col relative overflow-hidden"
                  aria-label={`Перевага: ${advantage.title}`}
                >
                  <div className="rounded-xl mb-4 mx-auto flex items-center justify-center w-16 h-16 bg-[#363a40] group-hover:bg-[#44484f] transition-colors">
                    <IconComponent className="w-10 h-10 text-white" aria-hidden="true" focusable="false" />
                  </div>
                  <h3 className="text-center text-lg font-semibold text-white mb-3 leading-tight">{advantage.title}</h3>
                  <p className="text-center text-gray-200 leading-relaxed text-sm flex-grow">{advantage.description}</p>
                  <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-[#545860] to-[#6a6f78] group-hover:from-white/40 group-hover:to-white/60 transition-all duration-300"></div>
                </div>
              </div>


            )
          })}
        </div>
      </div>
    </section>
  )
}

export default Advantages
