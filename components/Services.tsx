"use client"

import type React from "react"
import { MapPin, ShoppingCart, Hammer, Wrench, Zap, Paintbrush, Settings, Sparkles } from "lucide-react"

const Services: React.FC = () => {
  const services = [
    {
      id: 1,
      icon: MapPin,
      title: "Виїзд на об'єкт та консультація",
      description: "Оцінюємо стан приміщення, прораховуємо вартість та обсяг робіт, виставляємо терміни здачі об'єкта",
    },
    {
      id: 2,
      icon: ShoppingCart,
      title: "Закупівля та логістика матеріалів",
      description: "Обираємо найбільш якісні матеріали відповідно до потреб замовника і самі доставляємо їх на об'єкт",
    },
    {
      id: 3,
      icon: Hammer,
      title: "Демонтажні роботи",
      description:
        "Знесення стін та перегородок, зняття старого покриття (плитка, підлога, шпалери, фарба, штукатурка), вивіз будівельного сміття",
    },
    {
      id: 4,
      icon: Wrench,
      title: "Чорнові будівельні роботи",
      description: "Вирівнюємо стіни та стелі, робимо стяжку підлоги, монтуємо гіпсокартон та ніші",
    },
    {
      id: 5,
      icon: Zap,
      title: "Проведення комунікацій",
      description:
        "Виконуємо сантехнічні роботи, займаємось електромонтажем, встановлюємо опалення, вентиляцію, кондиціонування",
    },
    {
      id: 6,
      icon: Paintbrush,
      title: "Чистові оздоблювальні роботи",
      description:
        "Наносимо штукатурку, шпаклюємо, фарбуємо або клеїмо шпалери чи декоративні покриття, укладаємо плитку, ламінат чи паркет",
    },
    {
      id: 7,
      icon: Settings,
      title: "Монтажні роботи",
      description: "Установлюємо двері, монтуємо сантехніку, освітлення, встановлюємо меблі",
    },
    {
      id: 8,
      icon: Sparkles,
      title: "Прибирання та здача об'єкта",
      description: "Запрошуємо клінінг, віддаємо вам ключ і радіємо разом з вами",
    },
  ]

  return (
    <section id="services" className="h-screen flex items-center bg-gray-900" aria-labelledby="services-title">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 id="services-title" className="text-3xl lg:text-5xl font-bold text-white mb-6">
            Мрійте, бо все інше входить в наші послуги:
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {services.map((service) => {
            const IconComponent = service.icon
            return (
              <div key={service.id} className="group" role="listitem">
                <div className="bg-black p-6 rounded-xl hover:bg-gray-800 transition-all duration-300 border border-gray-800 hover:border-gray-600 h-full flex flex-col relative overflow-hidden">
                  <div className="rounded-xl mb-4 mx-auto flex items-center justify-center w-16 h-16 bg-gray-800 group-hover:bg-gray-700 transition-colors">
                    <IconComponent className="w-8 h-8 text-white" aria-hidden="true" />
                  </div>
                  <h3 className="text-center text-lg font-semibold text-white mb-3 leading-tight">{service.title}</h3>
                  <p className="text-center text-gray-300 leading-relaxed text-sm flex-grow">{service.description}</p>
                  <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-gray-700 to-gray-600 group-hover:from-white group-hover:to-gray-300 transition-all duration-300"></div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default Services
