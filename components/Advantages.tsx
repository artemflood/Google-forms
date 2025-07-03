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
    <section id="advantages" className="h-screen flex items-center bg-black" aria-labelledby="advantages-title">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-16">
          <h2 id="advantages-title" className="text-3xl lg:text-5xl font-bold text-white mb-6">
            Обирайте компанію OBELISK, бо ми:
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-4 gap-6 lg:gap-8">
          {advantages.map((advantage) => {
            const IconComponent = advantage.icon
            return (
              <div key={advantage.id} className="group" role="listitem">
                <div className="bg-gray-900 p-6 rounded-xl hover:bg-gray-800 transition-all duration-300 border  border-gray-800 hover:border-gray-700 h-full flex flex-col justify-between items-center">
                  <div className="mb-4 rounded-xl flex items-center justify-center w-24 h-24 bg-gray-800 group-hover:bg-gray-700 transition-colors">
                    <IconComponent className="w-12 h-12 text-white" aria-hidden="true" />
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-3 leading-tight text-center">{advantage.title}</h3>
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
