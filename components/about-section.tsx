"use client"

import { useEffect, useRef, useState } from "react"
import { Award, Users, Compass, Crown } from "lucide-react"

const features = [
  {
    icon: Crown,
    title: "Premium Experiences",
    description: "Handpicked luxury accommodations and exclusive access to world-class destinations.",
  },
  {
    icon: Users,
    title: "Expert Concierge",
    description: "Dedicated travel specialists ensuring every detail is perfectly orchestrated.",
  },
  {
    icon: Compass,
    title: "Global Network",
    description: "Partnerships with elite venues and service providers across the globe.",
  },
  {
    icon: Award,
    title: "Award Winning",
    description: "Recognized excellence in corporate travel and luxury experiences.",
  },
]

export function AboutSection() {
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
    <section id="about" ref={sectionRef} className="py-24 md:py-32 bg-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gradient-to-br from-yellow-400/10 via-amber-300/5 to-transparent rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-gradient-to-tr from-yellow-400/10 via-orange-300/5 to-transparent rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div
            className={`transition-all duration-1000 ${isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10"}`}
          >
            {/* Eyebrow with gradient */}
            <div className="inline-flex items-center gap-2 mb-6">
              <div className="w-12 h-0.5 gradient-gold rounded-full" />
              <span className="text-gradient-gold font-semibold tracking-wider uppercase text-sm">About Us</span>
            </div>

            <h2 className="text-4xl md:text-5xl font-bold text-foreground leading-tight mb-6">
              Crafting Extraordinary
              <span className="block text-gradient-gold mt-2">Travel Experiences</span>
            </h2>

            <p className="text-muted-foreground text-lg leading-relaxed mb-6">
              At Novarosta Travels, we believe that travel is more than just visiting new places—it&apos;s about
              creating transformative experiences that enrich lives and inspire greatness. With over a decade of
              expertise in luxury corporate travel, we have mastered the art of curating journeys that exceed
              expectations.
            </p>

            <p className="text-muted-foreground text-lg leading-relaxed mb-8">
              Our team of dedicated professionals works tirelessly to ensure every trip, from high-stakes conferences to
              team-building retreats, is executed with precision and elegance. We are your gateway to the extraordinary.
            </p>

            {/* Gradient divider */}
            <div className="relative h-1 w-32 bg-yellow-100 rounded-full overflow-hidden mb-8">
              <div className="absolute inset-0 gradient-gold-shimmer" />
            </div>

            {/* Feature Grid with gradient hover effects */}
            <div className="grid grid-cols-2 gap-4">
              {features.map((feature, i) => (
                <div
                  key={i}
                  className="p-4 rounded-2xl bg-white border border-yellow-100 hover:border-yellow-400 hover:shadow-xl hover:shadow-yellow-400/10 transition-all duration-300 group glass-card-light"
                  style={{ transitionDelay: `${i * 100}ms` }}
                >
                  <div className="w-10 h-10 bg-gradient-to-br from-yellow-400/20 to-amber-500/10 rounded-xl flex items-center justify-center mb-3 group-hover:gradient-gold group-hover:scale-110 transition-all duration-300">
                    <feature.icon className="w-5 h-5 text-yellow-600 group-hover:text-black transition-colors" />
                  </div>
                  <h3 className="font-semibold text-foreground mb-1">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Image Grid */}
          <div
            className={`relative transition-all duration-1000 delay-300 ${isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"}`}
          >
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="relative rounded-3xl overflow-hidden shadow-2xl group">
                  <img
                    src="/luxury-private-jet-interior-champagne.jpg"
                    alt="Luxury travel"
                    className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                </div>
                <div className="relative rounded-3xl overflow-hidden shadow-2xl group">
                  <img
                    src="/african-safari-luxury-lodge-sunset.jpg"
                    alt="Safari experience"
                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                </div>
              </div>
              <div className="space-y-4 pt-8">
                <div className="relative rounded-3xl overflow-hidden shadow-2xl group">
                  <img
                    src="/luxury-overwater-bungalow-maldives.jpg"
                    alt="Maldives resort"
                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                </div>
                <div className="relative rounded-3xl overflow-hidden shadow-2xl group">
                  <img
                    src="/elegant-corporate-conference-room-modern.jpg"
                    alt="Corporate event"
                    className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                </div>
              </div>
            </div>

            {/* Floating Badge with gradient */}
            <div className="absolute -bottom-6 -left-6 gradient-gold text-black p-6 rounded-2xl shadow-2xl animate-float animate-glow-pulse">
              <div className="text-3xl font-bold">10+</div>
              <div className="text-sm font-medium">Years of Excellence</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
