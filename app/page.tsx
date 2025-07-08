"use client"

import React, { useRef, useState } from "react"
import { Provider } from "react-redux"
import { store } from "@/store"
import Header from "@/components/Header"
import Hero from "@/components/Hero"
import PricingOverview from "@/components/PricingOverview"
import PricingDetails from "@/components/PricingDetails"
import Advantages from "@/components/Advantages"
import Services from "@/components/Services"
import ContactForm from "@/components/ContactForm"
import FAQ from "@/components/FAQ"
import Footer from "@/components/Footer"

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
      <div className="min-h-screen bg-black">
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

