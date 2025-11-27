import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Quote, Star, Building2, Users, Globe, Award } from "lucide-react"

const clients = [
  { name: "Microsoft", logo: "/images/microsoft-logo.png" },
  { name: "Google", logo: "/google-logo-simple.jpg" },
  { name: "Amazon", logo: "/gift-logos/amazon.png" },
  { name: "Apple", logo: "/brands/apple.png" },
  { name: "Meta", logo: "/meta-logo-simple.jpg" },
  { name: "Tesla", logo: "/tesla-logo-simple.jpg" },
  { name: "Netflix", logo: "/netflix-logo-simple.jpg" },
  { name: "Spotify", logo: "/spotify-logo-simple.jpg" },
]

const testimonials = [
  {
    quote:
      "Novarosta Travels transformed our annual leadership retreat into an unforgettable experience. Their attention to detail is unmatched.",
    author: "Sarah Johnson",
    role: "VP of Human Resources",
    company: "Tech Innovations Inc.",
    rating: 5,
  },
  {
    quote:
      "We've worked with many travel agencies, but none compare to the level of service and expertise Novarosta provides. They truly understand corporate travel.",
    author: "Michael Chen",
    role: "Chief Operating Officer",
    company: "Global Finance Corp.",
    rating: 5,
  },
  {
    quote:
      "From seamless logistics to exclusive venue access, every conference they've organized has exceeded our expectations.",
    author: "Emma Williams",
    role: "Events Director",
    company: "Creative Solutions Ltd.",
    rating: 5,
  },
]

const caseStudies = [
  {
    title: "Global Tech Summit 2024",
    client: "Fortune 500 Tech Company",
    description:
      "Organized a 3-day summit for 2,000+ attendees across 5 countries with seamless virtual and in-person integration.",
    results: ["98% attendee satisfaction", "30% cost savings", "Zero logistical issues"],
    image: "/tech-conference-large-venue.jpg",
  },
  {
    title: "Executive Retreat Bali",
    client: "International Banking Group",
    description:
      "Curated an exclusive 5-day retreat for C-suite executives combining luxury accommodation with team-building activities.",
    results: ["100% executive participation", "Strengthened leadership bonds", "New strategic initiatives launched"],
    image: "/luxury-bali-resort-executive-retreat.jpg",
  },
  {
    title: "Product Launch Paris",
    client: "Luxury Fashion Brand",
    description:
      "Coordinated a high-profile product launch event at an iconic Parisian venue with global media coverage.",
    results: ["500+ VIP guests hosted", "50M+ social media impressions", "Record product pre-orders"],
    image: "/luxury-fashion-event-paris.jpg",
  },
]

const stats = [
  { icon: Building2, value: "500+", label: "Corporate Clients" },
  { icon: Users, value: "50,000+", label: "Travelers Served" },
  { icon: Globe, value: "75+", label: "Countries" },
  { icon: Award, value: "15+", label: "Industry Awards" },
]

export default function ClientsPage() {
  return (
    <main className="min-h-screen bg-white overflow-x-hidden">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 bg-gradient-to-br from-gray-900 via-gray-800 to-black overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-20 left-1/4 w-96 h-96 bg-yellow-400/20 rounded-full blur-3xl" />
          <div className="absolute bottom-20 right-1/4 w-80 h-80 bg-amber-500/20 rounded-full blur-3xl" />
        </div>
        <div className="max-w-7xl mx-auto px-6 relative">
          <div className="text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 mb-6">
              <div className="w-12 h-0.5 bg-gradient-to-r from-yellow-400 to-amber-500 rounded-full" />
              <span className="text-yellow-400 font-semibold tracking-wider uppercase text-sm">Our Clients</span>
              <div className="w-12 h-0.5 bg-gradient-to-r from-yellow-400 to-amber-500 rounded-full" />
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-white leading-tight mb-6">
              Trusted by Industry
              <span className="block bg-gradient-to-r from-yellow-400 to-amber-500 bg-clip-text text-transparent mt-2">
                Leaders Worldwide
              </span>
            </h1>
            <p className="text-xl text-gray-300 leading-relaxed">
              From Fortune 500 companies to innovative startups, discover why the world&apos;s best organizations trust
              Novarosta Travels.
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
                <stat.icon className="w-8 h-8 text-yellow-500 mx-auto mb-3" />
                <div className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-yellow-500 to-amber-500 bg-clip-text text-transparent mb-2">
                  {stat.value}
                </div>
                <div className="text-muted-foreground font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Client Logos */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl font-bold text-foreground mb-4">Companies We&apos;ve Worked With</h2>
            <p className="text-muted-foreground text-lg">
              Join the ranks of leading organizations that trust us with their corporate travel needs.
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {clients.map((client, i) => (
              <div
                key={i}
                className="bg-white rounded-2xl p-8 flex items-center justify-center border border-gray-100 hover:border-yellow-400 hover:shadow-lg transition-all duration-300"
              >
                <img
                  src={client.logo || "/placeholder.svg"}
                  alt={client.name}
                  className="h-12 object-contain opacity-60 hover:opacity-100 transition-opacity duration-300"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 mb-6">
              <div className="w-8 h-0.5 bg-gradient-to-r from-yellow-400 to-amber-500" />
              <span className="text-yellow-600 font-semibold tracking-wider uppercase text-sm">Testimonials</span>
              <div className="w-8 h-0.5 bg-gradient-to-r from-yellow-400 to-amber-500" />
            </div>
            <h2 className="text-4xl font-bold text-foreground mb-6">
              What Our Clients
              <span className="block bg-gradient-to-r from-yellow-500 to-amber-500 bg-clip-text text-transparent">
                Say About Us
              </span>
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, i) => (
              <div
                key={i}
                className="bg-white rounded-2xl p-8 border border-yellow-100 hover:border-yellow-400 hover:shadow-xl transition-all duration-300"
              >
                <Quote className="w-10 h-10 text-yellow-400 mb-4" />
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, j) => (
                    <Star key={j} className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                  ))}
                </div>
                <p className="text-muted-foreground text-lg mb-6 leading-relaxed">&quot;{testimonial.quote}&quot;</p>
                <div>
                  <div className="font-bold text-foreground">{testimonial.author}</div>
                  <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                  <div className="text-sm text-yellow-600">{testimonial.company}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Case Studies */}
      <section className="py-24 bg-gradient-to-br from-gray-900 via-gray-800 to-black">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 mb-6">
              <div className="w-8 h-0.5 bg-gradient-to-r from-yellow-400 to-amber-500" />
              <span className="text-yellow-400 font-semibold tracking-wider uppercase text-sm">Case Studies</span>
              <div className="w-8 h-0.5 bg-gradient-to-r from-yellow-400 to-amber-500" />
            </div>
            <h2 className="text-4xl font-bold text-white mb-6">
              Success Stories That
              <span className="block bg-gradient-to-r from-yellow-400 to-amber-500 bg-clip-text text-transparent">
                Speak For Themselves
              </span>
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {caseStudies.map((study, i) => (
              <div
                key={i}
                className="bg-white/5 backdrop-blur-sm rounded-2xl overflow-hidden border border-yellow-400/20 hover:border-yellow-400/50 transition-all duration-300 group"
              >
                <div className="h-48 overflow-hidden">
                  <img
                    src={study.image || "/placeholder.svg"}
                    alt={study.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="p-6">
                  <div className="text-yellow-400 text-sm font-semibold mb-2">{study.client}</div>
                  <h3 className="text-xl font-bold text-white mb-3">{study.title}</h3>
                  <p className="text-gray-400 mb-4">{study.description}</p>
                  <div className="space-y-2">
                    {study.results.map((result, j) => (
                      <div key={j} className="flex items-center gap-2 text-sm text-gray-300">
                        <div className="w-1.5 h-1.5 bg-yellow-400 rounded-full" />
                        {result}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
