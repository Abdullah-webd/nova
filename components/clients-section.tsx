"use client"

import { useEffect, useRef, useState } from "react"
import { CheckCircle2, Shield, Clock, Heart } from "lucide-react"

const reasons = [
  {
    icon: Shield,
    title: "Trust & Reliability",
    description: "Over a decade of flawless service delivery to Fortune 500 companies.",
  },
  {
    icon: Clock,
    title: "24/7 Support",
    description: "Round-the-clock concierge service ensuring peace of mind.",
  },
  {
    icon: Heart,
    title: "Personalized Care",
    description: "Every journey is tailored to your unique preferences and needs.",
  },
  {
    icon: CheckCircle2,
    title: "Excellence Guaranteed",
    description: "Meticulous attention to detail in every aspect of your experience.",
  },
]

const clients = [
  { name: "TechCorp", logo: "/client-logo-2.png" },
  { name: "Global Finance", logo: "/finance-bank-logo-minimal.jpg" },
  { name: "Apex Industries", logo: "/industrial-company-logo-minimal.jpg" },
  { name: "Stellar Media", logo: "/media-entertainment-logo-minimal.jpg" },
  { name: "Nova Energy", logo: "/energy-company-logo-minimal.jpg" },
  { name: "Prime Holdings", logo: "/investment-holdings-logo-minimal.jpg" },
]

export function ClientsSection() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.2 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section id="clients" ref={sectionRef} className="py-24 md:py-32 bg-white relative overflow-hidden">
      {/* Decorative yellow shapes */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-px bg-gradient-to-r from-transparent via-yellow-400 to-transparent" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Why Book With Us */}
        <div
          className={`mb-24 transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          <div className="text-center max-w-3xl mx-auto mb-12">
            <div className="inline-flex items-center gap-2 mb-6">
              <div className="w-8 h-0.5 bg-yellow-400" />
              <span className="text-yellow-600 font-semibold tracking-wider uppercase text-sm">Why Choose Us</span>
              <div className="w-8 h-0.5 bg-yellow-400" />
            </div>

            <h2 className="text-4xl md:text-5xl font-bold text-charcoal leading-tight mb-6">
              Why Book With
              <span className="text-yellow-500"> Novarosta Travels?</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {reasons.map((reason, i) => (
              <div
                key={i}
                className="group p-6 rounded-2xl bg-white border border-yellow-100 hover:border-yellow-400 hover:shadow-xl hover:shadow-yellow-400/10 transition-all duration-300 text-center"
                style={{ transitionDelay: `${i * 100}ms` }}
              >
                <div className="w-14 h-14 mx-auto bg-yellow-400/10 rounded-2xl flex items-center justify-center mb-4 group-hover:bg-yellow-400 group-hover:scale-110 transition-all duration-300">
                  <reason.icon className="w-7 h-7 text-yellow-600 group-hover:text-charcoal transition-colors" />
                </div>
                <h3 className="font-bold text-charcoal mb-2">{reason.title}</h3>
                <p className="text-sm text-muted-foreground">{reason.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Client Logos */}
        <div
          className={`transition-all duration-1000 delay-300 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          <div className="text-center mb-10">
            <p className="text-muted-foreground text-lg">Trusted by industry leaders worldwide</p>
          </div>

          {/* Logo Carousel */}
          <div className="relative overflow-hidden">
            <div className="flex animate-[scroll_30s_linear_infinite]">
              {[...clients, ...clients].map((client, i) => (
                <div
                  key={i}
                  className="flex-shrink-0 mx-8 p-6 bg-white rounded-xl border border-yellow-100 hover:border-yellow-400 hover:shadow-lg transition-all duration-300"
                >
                  <img
                    src={client.logo || "/placeholder.svg"}
                    alt={client.name}
                    className="h-12 w-auto grayscale hover:grayscale-0 transition-all duration-300 opacity-60 hover:opacity-100"
                  />
                </div>
              ))}
            </div>

            {/* Gradient overlays */}
            <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-white to-transparent pointer-events-none" />
            <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-white to-transparent pointer-events-none" />
          </div>
        </div>
      </div>

      {/* Add keyframe animation */}
      <style jsx>{`
        @keyframes scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </section>
  )
}
