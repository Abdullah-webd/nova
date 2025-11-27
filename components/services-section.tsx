"use client"

import { useEffect, useRef, useState } from "react"
import { Presentation, CalendarDays, Users2, Plane, ArrowUpRight } from "lucide-react"

const services = [
  {
    icon: Presentation,
    title: "Meetings & Conferences",
    description:
      "World-class venues and seamless coordination for your corporate gatherings. From intimate boardroom sessions to grand conventions.",
    image: "/elegant-corporate-meeting-room-with-panoramic-city.jpg",
  },
  {
    icon: CalendarDays,
    title: "Events & Exhibitions",
    description:
      "Spectacular event planning and execution that leaves lasting impressions. Trade shows, galas, and product launches done right.",
    image: "/luxury-gala-event-hall-with-golden-lighting-decora.jpg",
  },
  {
    icon: Users2,
    title: "Team Bonding & Incentives",
    description:
      "Unforgettable experiences that strengthen teams and reward excellence. Adventure retreats and celebration getaways.",
    image: "/corporate-team-building-beach-resort-tropical.jpg",
  },
  {
    icon: Plane,
    title: "Travel & Destination Concierge",
    description:
      "Bespoke travel arrangements and destination expertise. Private jets, luxury accommodations, and exclusive experiences.",
    image: "/private-jet-luxury-travel-first-class-experience.jpg",
  },
]

export function ServicesSection() {
  const [isVisible, setIsVisible] = useState(false)
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section id="services" ref={sectionRef} className="py-24 md:py-32 bg-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-20 left-20 w-64 h-64 border border-yellow-200 rounded-full" />
        <div className="absolute bottom-20 right-20 w-96 h-96 border border-yellow-200 rounded-full" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border border-yellow-100 rounded-full" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative">
        {/* Section Header */}
        <div
          className={`text-center max-w-3xl mx-auto mb-16 transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          <div className="inline-flex items-center gap-2 mb-6">
            <div className="w-8 h-0.5 bg-yellow-400" />
            <span className="text-yellow-600 font-semibold tracking-wider uppercase text-sm">Our Services</span>
            <div className="w-8 h-0.5 bg-yellow-400" />
          </div>

          <h2 className="text-4xl md:text-5xl font-bold text-charcoal leading-tight mb-6">
            Exceptional Services for
            <span className="block text-yellow-500 mt-2">Exceptional People</span>
          </h2>

          <p className="text-muted-foreground text-lg">
            We offer a comprehensive suite of travel and event management services designed to exceed the expectations
            of discerning corporate clients.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {services.map((service, i) => (
            <div
              key={i}
              className={`group relative rounded-3xl overflow-hidden bg-white border border-yellow-100 transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
              style={{ transitionDelay: `${i * 150}ms` }}
              onMouseEnter={() => setHoveredIndex(i)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              {/* Background Image */}
              <div className="absolute inset-0 transition-transform duration-700 group-hover:scale-110">
                <img
                  src={service.image || "/placeholder.svg"}
                  alt={service.title}
                  className="w-full h-full object-cover"
                />
                <div
                  className={`absolute inset-0 transition-all duration-500 ${hoveredIndex === i ? "bg-charcoal/80" : "bg-charcoal/60"}`}
                />
              </div>

              {/* Content */}
              <div className="relative p-8 md:p-10 min-h-[320px] flex flex-col justify-end">
                {/* Icon */}
                <div
                  className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 transition-all duration-500 ${hoveredIndex === i ? "bg-yellow-400 scale-110" : "bg-white/10 backdrop-blur-sm border border-yellow-400/30"}`}
                >
                  <service.icon
                    className={`w-7 h-7 transition-colors duration-300 ${hoveredIndex === i ? "text-charcoal" : "text-yellow-400"}`}
                  />
                </div>

                <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-yellow-400 transition-colors duration-300">
                  {service.title}
                </h3>

                <p className="text-white/80 leading-relaxed mb-6">{service.description}</p>

                {/* CTA */}
                <div className="flex items-center gap-2 text-yellow-400 font-semibold opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                  <span>Learn More</span>
                  <ArrowUpRight className="w-5 h-5" />
                </div>

                {/* Yellow glow on hover */}
                <div
                  className={`absolute inset-0 pointer-events-none transition-opacity duration-500 ${hoveredIndex === i ? "opacity-100" : "opacity-0"}`}
                >
                  <div className="absolute bottom-0 left-0 right-0 h-1 bg-yellow-400 shadow-[0_0_30px_10px_rgba(250,204,21,0.3)]" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
