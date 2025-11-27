import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Presentation, CalendarDays, Users2, Plane, Building2, Utensils, Car, Shield, ArrowRight } from "lucide-react"
import Link from "next/link"

const mainServices = [
  {
    icon: Presentation,
    title: "Meetings & Conferences",
    description: "World-class venues and seamless coordination for your corporate gatherings.",
    features: [
      "Venue sourcing and negotiation",
      "Audio-visual equipment setup",
      "Catering and hospitality arrangements",
      "On-site coordination and support",
      "Post-event reporting and analytics",
    ],
    image: "/corporate-conference-modern-venue.jpg",
  },
  {
    icon: CalendarDays,
    title: "Events & Exhibitions",
    description: "Spectacular event planning and execution that leaves lasting impressions.",
    features: [
      "Trade show booth design and setup",
      "Gala dinner organization",
      "Product launch events",
      "Award ceremonies",
      "Brand activation events",
    ],
    image: "/luxury-gala-event-golden-lighting.jpg",
  },
  {
    icon: Users2,
    title: "Team Bonding & Incentives",
    description: "Unforgettable experiences that strengthen teams and reward excellence.",
    features: [
      "Adventure retreats and outdoor activities",
      "Wellness and spa getaways",
      "Cultural immersion programs",
      "Competition and gaming events",
      "Recognition and rewards programs",
    ],
    image: "/corporate-team-building-beach-tropical.jpg",
  },
  {
    icon: Plane,
    title: "Travel & Destination Concierge",
    description: "Bespoke travel arrangements and destination expertise worldwide.",
    features: [
      "Private jet and first-class bookings",
      "Luxury hotel reservations",
      "VIP airport services",
      "Destination guides and recommendations",
      "Visa and documentation assistance",
    ],
    image: "/private-jet-luxury-first-class.jpg",
  },
]

const additionalServices = [
  {
    icon: Building2,
    title: "Accommodation",
    description: "Premium hotels and unique stays curated for discerning travelers.",
  },
  {
    icon: Car,
    title: "Ground Transportation",
    description: "Luxury vehicles and professional chauffeurs at your service.",
  },
  {
    icon: Utensils,
    title: "Dining Experiences",
    description: "Exclusive reservations at world-renowned restaurants.",
  },
  {
    icon: Shield,
    title: "Travel Insurance",
    description: "Comprehensive coverage for peace of mind on every journey.",
  },
]

export default function ServicesPage() {
  return (
    <main className="min-h-screen bg-white overflow-x-hidden">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 bg-gradient-to-br from-gray-900 via-gray-800 to-black overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-20 right-20 w-96 h-96 bg-yellow-400/20 rounded-full blur-3xl" />
          <div className="absolute bottom-20 left-20 w-80 h-80 bg-amber-500/20 rounded-full blur-3xl" />
        </div>
        <div className="max-w-7xl mx-auto px-6 relative">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 mb-6">
              <div className="w-12 h-0.5 bg-gradient-to-r from-yellow-400 to-amber-500 rounded-full" />
              <span className="text-yellow-400 font-semibold tracking-wider uppercase text-sm">Our Services</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-white leading-tight mb-6">
              Exceptional Services for
              <span className="block bg-gradient-to-r from-yellow-400 to-amber-500 bg-clip-text text-transparent mt-2">
                Exceptional People
              </span>
            </h1>
            <p className="text-xl text-gray-300 leading-relaxed">
              From intimate executive retreats to grand international conferences, we deliver flawless experiences
              tailored to your unique requirements.
            </p>
          </div>
        </div>
      </section>

      {/* Main Services */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="space-y-24">
            {mainServices.map((service, i) => (
              <div
                key={i}
                className={`grid lg:grid-cols-2 gap-12 items-center ${i % 2 === 1 ? "lg:flex-row-reverse" : ""}`}
              >
                <div className={i % 2 === 1 ? "lg:order-2" : ""}>
                  <div className="w-16 h-16 bg-gradient-to-br from-yellow-400 to-amber-500 rounded-2xl flex items-center justify-center mb-6">
                    <service.icon className="w-8 h-8 text-white" />
                  </div>
                  <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">{service.title}</h2>
                  <p className="text-lg text-muted-foreground mb-8">{service.description}</p>
                  <div className="space-y-3 mb-8">
                    {service.features.map((feature, j) => (
                      <div key={j} className="flex items-center gap-3">
                        <div className="w-2 h-2 bg-gradient-to-r from-yellow-400 to-amber-500 rounded-full" />
                        <span className="text-muted-foreground">{feature}</span>
                      </div>
                    ))}
                  </div>
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 bg-gradient-to-r from-yellow-400 to-amber-500 text-black font-semibold px-6 py-3 rounded-full hover:shadow-lg hover:shadow-yellow-400/30 transition-all duration-300"
                  >
                    Get Started <ArrowRight className="w-5 h-5" />
                  </Link>
                </div>
                <div className={`rounded-3xl overflow-hidden shadow-2xl ${i % 2 === 1 ? "lg:order-1" : ""}`}>
                  <img
                    src={service.image || "/placeholder.svg"}
                    alt={service.title}
                    className="w-full h-80 object-cover"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Services */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 mb-6">
              <div className="w-8 h-0.5 bg-gradient-to-r from-yellow-400 to-amber-500" />
              <span className="text-yellow-600 font-semibold tracking-wider uppercase text-sm">
                Additional Services
              </span>
              <div className="w-8 h-0.5 bg-gradient-to-r from-yellow-400 to-amber-500" />
            </div>
            <h2 className="text-4xl font-bold text-foreground mb-6">
              Complete Travel
              <span className="block bg-gradient-to-r from-yellow-500 to-amber-500 bg-clip-text text-transparent">
                Support Services
              </span>
            </h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {additionalServices.map((service, i) => (
              <div
                key={i}
                className="group p-8 rounded-2xl bg-white border border-yellow-100 hover:border-yellow-400 hover:shadow-xl hover:shadow-yellow-400/10 transition-all duration-300"
              >
                <div className="w-14 h-14 bg-gradient-to-br from-yellow-100 to-amber-100 rounded-2xl flex items-center justify-center mb-6 group-hover:from-yellow-400 group-hover:to-amber-500 transition-all duration-300">
                  <service.icon className="w-7 h-7 text-yellow-600 group-hover:text-white transition-colors duration-300" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-3">{service.title}</h3>
                <p className="text-muted-foreground">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-br from-gray-900 via-gray-800 to-black">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Ready to Experience
            <span className="block bg-gradient-to-r from-yellow-400 to-amber-500 bg-clip-text text-transparent">
              Extraordinary Travel?
            </span>
          </h2>
          <p className="text-xl text-gray-300 mb-10">
            Let us craft your next corporate journey. Contact our team today for a personalized consultation.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 bg-gradient-to-r from-yellow-400 to-amber-500 text-black font-bold px-10 py-4 rounded-full text-lg hover:shadow-xl hover:shadow-yellow-400/30 transition-all duration-300"
          >
            Contact Us Today <ArrowRight className="w-6 h-6" />
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  )
}
