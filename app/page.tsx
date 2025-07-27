"use client"

import React, { useRef, useState } from "react"
import { Provider } from "react-redux"
import { store } from "@/src/store"
import Header from "@/src/components/Header"
import Hero from "@/src/components/Hero"
import PricingOverview from "@/src/components/PricingOverview"
import PricingDetails from "@/src/components/PricingDetails"
import Advantages from "@/src/components/Advantages"
import Services from "@/src/components/Services"
import ContactForm from "@/src/components/ContactForm/ContactForm"
import FAQ from "@/src/components/FAQ"
import Footer from "@/src/components/Footer"

const HomePage: React.FC = () => {
  const [activeId, setActiveId] = useState("pricing-basic")
  const detailsRef = useRef<HTMLDivElement>(null)

  const handleSelectPlan = (id: string) => {
    setActiveId(id)
    if (detailsRef.current) {
      detailsRef.current.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <Provider store={store}>
      <div className="bg-black">
        <Header />
        <main>
          <Hero />
          <PricingOverview activeId={activeId} setActiveId={handleSelectPlan} />
          <div ref={detailsRef}>
            <PricingDetails activeId={activeId} />
          </div>
          <Advantages />
          <Services />
          <ContactForm />
          <FAQ />
        </main>
        <Footer />
      </div>
    </Provider>
  )
}

export default HomePage

