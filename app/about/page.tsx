import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Award, Users, Heart, Target, Sparkles, CheckCircle2 } from "lucide-react"

const stats = [
  { value: "10+", label: "Years of Excellence" },
  { value: "500+", label: "Corporate Clients" },
  { value: "50+", label: "Countries Covered" },
  { value: "98%", label: "Client Satisfaction" },
]

const values = [
  {
    icon: Heart,
    title: "Passion",
    description: "We are passionate about creating unforgettable travel experiences that inspire and transform.",
  },
  {
    icon: Target,
    title: "Excellence",
    description: "We strive for excellence in every detail, ensuring nothing less than perfection.",
  },
  {
    icon: Users,
    title: "Relationships",
    description: "We build lasting partnerships with our clients, understanding their unique needs.",
  },
  {
    icon: Sparkles,
    title: "Innovation",
    description: "We continuously innovate to deliver cutting-edge travel solutions.",
  },
]

const milestones = [
  {
    year: "2014",
    title: "Founded",
    description: "Novarosta Travels was established with a vision to revolutionize corporate travel.",
  },
  { year: "2016", title: "First Major Contract", description: "Secured our first Fortune 500 client partnership." },
  {
    year: "2018",
    title: "International Expansion",
    description: "Expanded operations to cover 30+ countries worldwide.",
  },
  {
    year: "2020",
    title: "Digital Transformation",
    description: "Launched innovative digital booking and management platform.",
  },
  {
    year: "2022",
    title: "Industry Recognition",
    description: "Named Best Corporate Travel Agency by Travel Excellence Awards.",
  },
  {
    year: "2024",
    title: "Global Leader",
    description: "Became one of the top luxury corporate travel providers globally.",
  },
]

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-white overflow-x-hidden">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 bg-gradient-to-br from-gray-900 via-gray-800 to-black overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-20 left-20 w-96 h-96 bg-yellow-400/20 rounded-full blur-3xl" />
          <div className="absolute bottom-20 right-20 w-80 h-80 bg-amber-500/20 rounded-full blur-3xl" />
        </div>
        <div className="max-w-7xl mx-auto px-6 relative">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 mb-6">
              <div className="w-12 h-0.5 bg-gradient-to-r from-yellow-400 to-amber-500 rounded-full" />
              <span className="text-yellow-400 font-semibold tracking-wider uppercase text-sm">About Us</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-white leading-tight mb-6">
              Your Journey to
              <span className="block bg-gradient-to-r from-yellow-400 to-amber-500 bg-clip-text text-transparent mt-2">
                Extraordinary Begins Here
              </span>
            </h1>
            <p className="text-xl text-gray-300 leading-relaxed">
              At Novarosta Travels, we don&apos;t just plan trips—we craft transformative experiences that redefine what
              corporate travel can be.
            </p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white relative -mt-10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, i) => (
              <div
                key={i}
                className="bg-white rounded-2xl p-6 shadow-xl border border-yellow-100 text-center hover:shadow-2xl hover:shadow-yellow-400/10 transition-all duration-300"
              >
                <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-yellow-500 to-amber-500 bg-clip-text text-transparent mb-2">
                  {stat.value}
                </div>
                <div className="text-muted-foreground font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="inline-flex items-center gap-2 mb-6">
                <div className="w-8 h-0.5 bg-gradient-to-r from-yellow-400 to-amber-500" />
                <span className="text-yellow-600 font-semibold tracking-wider uppercase text-sm">Our Story</span>
              </div>
              <h2 className="text-4xl font-bold text-foreground mb-6">
                A Decade of Crafting
                <span className="block bg-gradient-to-r from-yellow-500 to-amber-500 bg-clip-text text-transparent">
                  Exceptional Journeys
                </span>
              </h2>
              <div className="space-y-4 text-muted-foreground text-lg leading-relaxed">
                <p>
                  Founded in 2014, Novarosta Travels emerged from a simple yet powerful vision: to transform corporate
                  travel from a logistical necessity into a strategic advantage and memorable experience.
                </p>
                <p>
                  Our founders, seasoned professionals with decades of combined experience in luxury hospitality and
                  corporate event management, recognized a gap in the market. Companies needed a partner who could
                  deliver both efficiency and excellence, combining meticulous planning with creative innovation.
                </p>
                <p>
                  Today, we serve over 500 corporate clients across the globe, from Fortune 500 companies to dynamic
                  startups, each receiving the same unwavering commitment to excellence that has defined our journey
                  from day one.
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="rounded-2xl overflow-hidden shadow-xl">
                  <img src="/luxury-corporate-office-modern.jpg" alt="Our office" className="w-full h-64 object-cover" />
                </div>
                <div className="rounded-2xl overflow-hidden shadow-xl">
                  <img src="/business-team-meeting-success.jpg" alt="Our team" className="w-full h-48 object-cover" />
                </div>
              </div>
              <div className="space-y-4 pt-8">
                <div className="rounded-2xl overflow-hidden shadow-xl">
                  <img src="/luxury-travel-planning-consultation.jpg" alt="Planning" className="w-full h-48 object-cover" />
                </div>
                <div className="rounded-2xl overflow-hidden shadow-xl">
                  <img src="/corporate-event-luxury-venue.jpg" alt="Events" className="w-full h-64 object-cover" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 mb-6">
              <div className="w-8 h-0.5 bg-gradient-to-r from-yellow-400 to-amber-500" />
              <span className="text-yellow-600 font-semibold tracking-wider uppercase text-sm">Our Values</span>
              <div className="w-8 h-0.5 bg-gradient-to-r from-yellow-400 to-amber-500" />
            </div>
            <h2 className="text-4xl font-bold text-foreground mb-6">
              The Principles That
              <span className="block bg-gradient-to-r from-yellow-500 to-amber-500 bg-clip-text text-transparent">
                Guide Everything We Do
              </span>
            </h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, i) => (
              <div
                key={i}
                className="group p-8 rounded-2xl bg-white border border-yellow-100 hover:border-yellow-400 hover:shadow-xl hover:shadow-yellow-400/10 transition-all duration-300"
              >
                <div className="w-14 h-14 bg-gradient-to-br from-yellow-400 to-amber-500 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <value.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-3">{value.title}</h3>
                <p className="text-muted-foreground">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-24 bg-gradient-to-br from-gray-900 via-gray-800 to-black">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 mb-6">
              <div className="w-8 h-0.5 bg-gradient-to-r from-yellow-400 to-amber-500" />
              <span className="text-yellow-400 font-semibold tracking-wider uppercase text-sm">Our Journey</span>
              <div className="w-8 h-0.5 bg-gradient-to-r from-yellow-400 to-amber-500" />
            </div>
            <h2 className="text-4xl font-bold text-white mb-6">
              Milestones That
              <span className="block bg-gradient-to-r from-yellow-400 to-amber-500 bg-clip-text text-transparent">
                Define Our Legacy
              </span>
            </h2>
          </div>
          <div className="relative">
            <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-yellow-400 to-amber-500 hidden md:block" />
            <div className="space-y-12">
              {milestones.map((milestone, i) => (
                <div
                  key={i}
                  className={`flex items-center gap-8 ${i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"}`}
                >
                  <div className={`flex-1 ${i % 2 === 0 ? "md:text-right" : "md:text-left"}`}>
                    <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-yellow-400/20 hover:border-yellow-400/50 transition-all duration-300">
                      <div className="text-yellow-400 font-bold text-2xl mb-2">{milestone.year}</div>
                      <h3 className="text-xl font-bold text-white mb-2">{milestone.title}</h3>
                      <p className="text-gray-400">{milestone.description}</p>
                    </div>
                  </div>
                  <div className="hidden md:flex w-4 h-4 bg-gradient-to-r from-yellow-400 to-amber-500 rounded-full relative z-10" />
                  <div className="flex-1 hidden md:block" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <div className="rounded-3xl overflow-hidden shadow-2xl">
                <img src="/luxury-travel-experience-first-class.jpg" alt="Why choose us" className="w-full h-auto" />
              </div>
              <div className="absolute -bottom-6 -right-6 bg-gradient-to-r from-yellow-400 to-amber-500 text-black p-6 rounded-2xl shadow-2xl">
                <Award className="w-10 h-10 mb-2" />
                <div className="text-2xl font-bold">Award</div>
                <div className="text-sm">Winning Service</div>
              </div>
            </div>
            <div>
              <div className="inline-flex items-center gap-2 mb-6">
                <div className="w-8 h-0.5 bg-gradient-to-r from-yellow-400 to-amber-500" />
                <span className="text-yellow-600 font-semibold tracking-wider uppercase text-sm">Why Choose Us</span>
              </div>
              <h2 className="text-4xl font-bold text-foreground mb-6">
                What Sets Us
                <span className="block bg-gradient-to-r from-yellow-500 to-amber-500 bg-clip-text text-transparent">
                  Apart From The Rest
                </span>
              </h2>
              <div className="space-y-4">
                {[
                  "Dedicated account managers for personalized service",
                  "24/7 global support and emergency assistance",
                  "Exclusive partnerships with premium venues worldwide",
                  "Transparent pricing with no hidden fees",
                  "Sustainable and eco-conscious travel options",
                  "Advanced technology platform for seamless booking",
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <CheckCircle2 className="w-6 h-6 text-yellow-500 flex-shrink-0 mt-0.5" />
                    <span className="text-muted-foreground text-lg">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
