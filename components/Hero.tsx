"use client"

import { FC } from "react"

const Hero: FC = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <section
      id="hero"
      style={{
        backgroundImage: "url('/icons/background.png')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
      className="min-h-screen py-8 bg-gradient-to-br from-gray-900 via-black to-gray-800 relative overflow-hidden flex items-center"
    >
      <div className="absolute inset-0 opacity-10" aria-hidden="true">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-white rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-gray-400 rounded-full blur-3xl"></div>
      </div>
      <div className="container mx-auto pt-20 lg:pt-32 pb-16 relative z-10">
        <div className="max-w-4xl h-full">
          <h1 className="text-4xl lg:text-4xl xl:text-4xl font-bold text-white mb-8 leading-tight">
            ДОВІРТЕ НАМ СВОЮ НЕРУХОМІСТЬ
          </h1>
          <div className="mb-8 !font-light">
            <p className="text-lg lg:text-xl text-gray-300 mb-6 leading-relaxed">
              <span className="text-white !font-semibold">OBELISK</span> - компанія, яка займається ремонтами під ключ.
              Наші фахівці беруть на себе <span className="text-white !font-semibold">повний цикл робіт</span> — від
              планування до здачі об'єкта в готовому вигляді.
            </p>
            <div className="text-gray-300 space-y-2">
              <p className="mb-4">
                Обравши співпрацю з нами, ви зможете{" "}
                <span className="text-white font-semibold">вирішити безліч питань</span>, які можуть виникнути під час
                ремонту, головні з яких:
              </p>
              <ul className="space-y-2 text-base lg:text-lg">
                <li className="flex items-start">
                  <span className="text-white mr-2">•</span>
                  терміни виконання
                </li>
                <li className="flex items-start">
                  <span className="text-white mr-2">•</span>
                  робота з дизайнерами та інженерами
                </li>
                <li className="flex items-start">
                  <span className="text-white mr-2">•</span>
                  врахування реальних технічних можливостей
                </li>
                <li className="flex items-start">
                  <span className="text-white mr-2">•</span>
                  перевірені фахівці
                </li>
                <li className="flex items-start">
                  <span className="text-white mr-2">•</span>
                  гарантія на виконані роботи
                </li>
              </ul>
            </div>
          </div>
          <div className="flex flex-col sm:flex-row gap-4">
            <button
              onClick={() => scrollToSection("pricing")}
              className="px-8 py-3 bg-transparent border border-white text-white rounded-full hover:bg-white hover:text-black transition-all duration-300 text-lg font-light"
            >
              Вартість
            </button>
            <button
              onClick={() => scrollToSection("contact")}
              className="px-8 py-3 bg-transparent border border-white text-white rounded-full hover:bg-white hover:text-black transition-all duration-300 text-lg font-light"
            >
              Контакти
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
