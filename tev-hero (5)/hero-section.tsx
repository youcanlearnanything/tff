"use client"

import Image from "next/image"
import { Button } from "@/components/ui/button"
import { ArrowRight, Phone } from "lucide-react"
import BusinessModelSection from "./business-model-section"
import DesignPhilosophySection from "./design-philosophy-section"
import TFFCalculator from "./tff-calculator"
import ProductCollectionSection from "./product-collection-section"
import TimelineSection from "./timeline-section"
import Navigation from "./navigation"

export default function HeroSection() {
  return (
    <>
      <Navigation />
      <section className="relative w-full min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <Image
            src="https://media-cdn.t24.com.tr/media/library/2024/07/1721422782601-1718733041885-214124142.jpg"
            alt="TFF Turkish Football Federation"
            fill
            className="object-cover object-center"
            priority
          />
          {/* Dark overlay for text readability */}
          <div className="absolute inset-0 bg-black/60"></div>
        </div>

        {/* Content Container */}
        <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl text-center">
          {/* Top Badge */}
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm text-white px-4 py-2 rounded-full text-sm font-medium border border-white/20 mb-8">
            <span>Dünya Kupası Elemeleri Heyecanı ile Birlikte </span>
            <ArrowRight className="w-4 h-4" />
          </div>

          {/* Main Heading - Large and Prominent */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-white mb-8 leading-tight tracking-tight">
            {"Milli Takımlar x Reflect Studio"}
          </h1>

          {/* Subtext - Detailed Description */}
          <p className="text-lg sm:text-xl lg:text-2xl text-white/90 leading-relaxed max-w-4xl mx-auto mb-12 font-light">
            TFF'nin ulusal futbol gücünü Reflect Studio'nun kreatif tasarım, üretim ve çok kanallı satış ağı ile
            birleştirerek, hem milli takım ruhunu hem de şehirli modayı buluşturan yeni nesil taraftar ürünlerini
            yaratıyoruz.
          </p>

          {/* Call to Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button
              onClick={() =>
                window.open(
                  "https://docs.google.com/presentation/d/16V0EK8QDonpgINnIawr6G39WxlLMetsWoOkMHJEwwhU/edit?slide=id.g374cd5e2f95_0_57#slide=id.g374cd5e2f95_0_57",
                  "_blank",
                )
              }
              className="bg-red-600 text-white hover:bg-red-700 px-8 py-4 text-lg font-semibold rounded-full transition-all duration-300 hover:scale-105 shadow-lg"
            >
              TFF Brief Sunumu
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>

            <Button
              onClick={() => {
                const businessModelSection = document.querySelector('[data-section="business-model"]')
                businessModelSection?.scrollIntoView({ behavior: "smooth" })
              }}
              className="bg-white text-black hover:bg-gray-100 px-8 py-4 text-lg font-semibold rounded-full transition-all duration-300 hover:scale-105 shadow-lg"
            >
              İş Modelini İncele
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>

            
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10">
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-white/60 rounded-full mt-2 animate-bounce"></div>
          </div>
        </div>
      </section>

      {/* Content Sections */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <BusinessModelSection />
        <DesignPhilosophySection />
        <TFFCalculator />
        <ProductCollectionSection />
        <TimelineSection />
      </div>
    </>
  )
}
