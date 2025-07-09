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
    <section id="services" className="h-screen flex items-center bg-gradient-to-b from-[#1e2126] via-[#181b20] to-[#111216]
" aria-labelledby="services-title">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 id="services-title" className="text-3xl lg:text-4xl font-semibold text-white mb-6">
            Мрійте, бо все інше входить в наші послуги:
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {services.map((service) => {
            const IconComponent = service.icon
            return (
              <div key={service.id} className="group transition-transform hover:-translate-y-1" role="listitem">
                <div
                  className="bg-[#0d0e10] p-6 rounded-2xl border border-[#1a1b1f] group-hover:border-[#2a2b2f] transition-all duration-300 shadow-[0_0_4px_#070708] hover:shadow-[0_0_8px_#121316] h-full flex flex-col justify-between items-center"
                  aria-label={`Послуга: ${service.title}`}
                >
                  <div className="mb-4 rounded-xl flex items-center justify-center w-20 h-20 bg-[#141518] group-hover:bg-[#1e1f22] transition-colors">
                    <IconComponent className="w-10 h-10 text-white" aria-hidden="true" focusable="false" />
                  </div>
                  <h3 className="text-base font-semibold text-white mb-2 leading-tight text-center">{service.title}</h3>
                  <p className="text-sm text-gray-300 text-center">{service.description}</p>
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
