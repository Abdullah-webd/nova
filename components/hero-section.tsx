"use client"

import { useEffect, useState } from "react"
import { ChevronDown, Plane, Globe, Star } from "lucide-react"
import Link from "next/link"

export function HeroSection() {
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    setIsLoaded(true)
  }, [])

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <img
          src="/luxury-exotic-island-resort-aerial-view-turquoise-.jpg"
          alt="Luxury destination"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-black/80 via-black/50 to-black/80" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/40" />
      </div>

      {/* Floating Decorative Elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/4 left-10 w-40 h-40 bg-gradient-to-br from-yellow-400/30 to-amber-500/20 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-1/3 right-20 w-56 h-56 bg-gradient-to-br from-yellow-300/20 to-orange-500/15 rounded-full blur-3xl animate-float-delayed" />
        <div
          className="absolute top-1/2 left-1/4 w-32 h-32 bg-gradient-to-br from-amber-400/25 to-yellow-500/20 rounded-full blur-2xl animate-float"
          style={{ animationDelay: "1s" }}
        />
        <div className="absolute top-1/3 right-1/3 w-24 h-24 bg-gradient-to-br from-yellow-500/20 to-amber-600/15 rounded-full blur-2xl animate-float-delayed" />

        {/* Floating icons with glass effect */}
        <div className="absolute top-1/4 right-1/4 animate-float">
          <div className="glass-card w-16 h-16 rounded-2xl flex items-center justify-center animate-border-glow">
            <Plane className="w-8 h-8 text-yellow-400" />
          </div>
        </div>
        <div className="absolute bottom-1/4 left-[15%] animate-float-delayed">
          <div className="glass-card w-14 h-14 rounded-2xl flex items-center justify-center animate-border-glow">
            <Globe className="w-7 h-7 text-yellow-400" />
          </div>
        </div>
        <div className="absolute top-1/3 left-[12%] animate-float" style={{ animationDelay: "3s" }}>
          <div className="glass-card w-12 h-12 rounded-xl flex items-center justify-center animate-border-glow">
            <Star className="w-6 h-6 text-yellow-400" />
          </div>
        </div>
      </div>

      {/* Content */}
      <div
        className={`relative z-10 text-center px-6 max-w-5xl mx-auto transition-all duration-1000 ${isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
      >
        {/* Eyebrow with gradient border */}
        <div className="inline-flex items-center gap-2 px-5 py-2 glass-card rounded-full mb-8 animate-border-glow">
          <span className="w-2 h-2 gradient-gold rounded-full animate-pulse" />
          <span className="text-white/90 text-sm font-medium tracking-wider uppercase">Luxury Travel & Lifestyle</span>
        </div>

        {/* Main Heading with gradient text */}
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-6 leading-tight">
          <span className="block">WELCOME TO</span>
          <span className="block mt-2 text-gradient-gold animate-gradient bg-[length:200%_auto]">THE GOOD LIFE!</span>
        </h1>

        {/* Subtitle */}
        <p className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto mb-10 leading-relaxed">
          Experience extraordinary journeys. From exotic destinations to VIP retreats, we curate bespoke travel
          experiences for those who seek the exceptional.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Link
            href="/services"
            className="group px-8 py-4 gradient-gold text-black font-bold rounded-full shadow-2xl hover:shadow-yellow-400/50 hover:scale-105 transition-all duration-300 flex items-center gap-2 animate-glow-pulse"
          >
            Explore Experiences
            <ChevronDown className="w-5 h-5 group-hover:translate-y-1 transition-transform" />
          </Link>
          <Link
            href="/about"
            className="px-8 py-4 glass-card text-white font-semibold rounded-full hover:bg-white/20 transition-all duration-300 animate-border-glow"
          >
            Discover Our Story
          </Link>
        </div>

        {/* Stats with gradient accents */}
        <div className="mt-16 grid grid-cols-3 gap-8 max-w-lg mx-auto">
          {[
            { value: "500+", label: "Destinations" },
            { value: "15K+", label: "Happy Travelers" },
            { value: "10+", label: "Years Experience" },
          ].map((stat, i) => (
            <div key={i} className="text-center">
              <div className="text-2xl md:text-3xl font-bold text-gradient-gold">{stat.value}</div>
              <div className="text-white/60 text-sm mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-8 h-12 rounded-full border-2 border-white/30 flex items-start justify-center p-2">
          <div className="w-1.5 h-3 gradient-gold rounded-full animate-pulse" />
        </div>
      </div>
    </section>
  )
}
