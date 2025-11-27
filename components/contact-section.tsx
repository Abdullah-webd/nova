"use client"

import { useEffect, useRef, useState } from "react"
import { MapPin, Mail, Phone, Globe, Sparkles, ArrowRight } from "lucide-react"

const contactInfo = [
  {
    icon: MapPin,
    label: "Address",
    value: "Victoria Island, Lagos, Nigeria",
    link: null,
  },
  {
    icon: Mail,
    label: "Email",
    value: "hello@novarostatravels.com",
    link: "mailto:hello@novarostatravels.com",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+234 800 123 4567",
    link: "tel:+2348001234567",
  },
  {
    icon: Globe,
    label: "Website",
    value: "www.novarostatravels.com",
    link: "https://novarostatravels.com",
  },
]

export function ContactSection() {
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
    <section id="contact" ref={sectionRef} className="py-24 md:py-32 bg-white relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-yellow-400 to-transparent" />
      <div className="absolute top-20 right-10 w-80 h-80 bg-gradient-to-br from-yellow-400/10 via-amber-300/5 to-transparent rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-10 w-[400px] h-[400px] bg-gradient-to-tr from-yellow-400/10 via-orange-300/5 to-transparent rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-6 relative">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div
            className={`transition-all duration-1000 ${isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10"}`}
          >
            <div className="inline-flex items-center gap-2 mb-6">
              <div className="w-12 h-0.5 gradient-gold rounded-full" />
              <span className="text-gradient-gold font-semibold tracking-wider uppercase text-sm">Get In Touch</span>
            </div>

            <h2 className="text-4xl md:text-5xl font-bold text-foreground leading-tight mb-6">
              Ready to Start Your
              <span className="block text-gradient-gold mt-2">Extraordinary Journey?</span>
            </h2>

            <p className="text-muted-foreground text-lg leading-relaxed mb-10">
              Let us craft your next unforgettable experience. Our team of luxury travel experts is ready to turn your
              vision into reality.
            </p>

            {/* Contact Info Grid with gradient hover */}
            <div className="grid sm:grid-cols-2 gap-4 mb-10">
              {contactInfo.map((info, i) => (
                <div
                  key={i}
                  className="group p-4 rounded-2xl bg-white border border-yellow-100 hover:border-yellow-400 hover:shadow-xl hover:shadow-yellow-400/10 transition-all duration-300 glass-card-light"
                >
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-yellow-400/20 to-amber-500/10 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:gradient-gold transition-all duration-300">
                      <info.icon className="w-5 h-5 text-yellow-600 group-hover:text-black transition-colors" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">{info.label}</p>
                      {info.link ? (
                        <a
                          href={info.link}
                          className="font-medium text-foreground hover:text-yellow-600 transition-colors"
                        >
                          {info.value}
                        </a>
                      ) : (
                        <p className="font-medium text-foreground">{info.value}</p>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* CTA Button with gradient */}
            <a
              href="https://rik-five.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-3 px-8 py-4 gradient-gold text-black font-bold rounded-full shadow-xl hover:shadow-2xl hover:shadow-yellow-400/40 hover:scale-105 transition-all duration-300 animate-glow-pulse"
            >
              <Sparkles className="w-5 h-5" />
              <span>{"Visit ÒRIKÌ 2025 – A Royal Dining Experience"}</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>

          {/* Right - Image/Visual */}
          <div
            className={`relative transition-all duration-1000 delay-300 ${isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"}`}
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
              <img
                src="/oriki-event.jpg"
                alt="ORIKI 2025 - A Royal Dining Experience at Eagle Square, Abuja"
                className="w-full h-[500px] object-cover object-top"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

              {/* Overlay Content */}
              <div className="absolute bottom-0 left-0 right-0 p-8">
                <div className="inline-flex items-center gap-2 px-4 py-2 gradient-gold rounded-full mb-4">
                  <Sparkles className="w-4 h-4 text-black" />
                  <span className="text-black font-semibold text-sm">Guinness World Record Attempt</span>
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">ÒRIKÌ 2025</h3>
                <a
                  href="https://rik-five.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/80 hover:text-yellow-400 transition-colors"
                >
                  Saturday 6th Dec 2025 • Eagle Square, Abuja
                </a>
              </div>
            </div>

            {/* Floating Elements with gradient */}
            <div className="absolute -top-6 -right-6 w-24 h-24 gradient-gold rounded-2xl shadow-xl flex items-center justify-center animate-float animate-glow-pulse">
              <Sparkles className="w-10 h-10 text-black" />
            </div>
            <div className="absolute -bottom-4 -left-4 px-6 py-3 bg-white rounded-full shadow-xl border border-yellow-200 glass-card-light">
              <span className="text-foreground font-semibold">Limited Seats Available</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
