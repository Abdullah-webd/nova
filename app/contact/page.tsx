import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { MapPin, Phone, Mail, Clock, Send, MessageCircle, Calendar, Globe } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"

const contactInfo = [
  {
    icon: MapPin,
    title: "Visit Our Office",
    details: ["123 Luxury Avenue", "Victoria Island, Lagos", "Nigeria"],
  },
  {
    icon: Phone,
    title: "Call Us",
    details: ["+234 800 123 4567", "+234 901 234 5678"],
  },
  {
    icon: Mail,
    title: "Email Us",
    details: ["info@novarostatravels.com", "bookings@novarostatravels.com"],
  },
  {
    icon: Clock,
    title: "Working Hours",
    details: ["Monday - Friday: 8AM - 6PM", "Saturday: 9AM - 3PM", "Sunday: Closed"],
  },
]

const services = [
  "Meetings & Conferences",
  "Events & Exhibitions",
  "Team Bonding & Incentives",
  "Travel & Destination Concierge",
  "Custom Request",
]

export default function ContactPage() {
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
          <div className="text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 mb-6">
              <div className="w-12 h-0.5 bg-gradient-to-r from-yellow-400 to-amber-500 rounded-full" />
              <span className="text-yellow-400 font-semibold tracking-wider uppercase text-sm">Contact Us</span>
              <div className="w-12 h-0.5 bg-gradient-to-r from-yellow-400 to-amber-500 rounded-full" />
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-white leading-tight mb-6">
              Let&apos;s Create Your
              <span className="block bg-gradient-to-r from-yellow-400 to-amber-500 bg-clip-text text-transparent mt-2">
                Next Extraordinary Journey
              </span>
            </h1>
            <p className="text-xl text-gray-300 leading-relaxed">
              Ready to experience world-class travel? Our team is here to help you plan every detail of your next
              corporate adventure.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Cards */}
      <section className="py-16 bg-white relative -mt-10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {contactInfo.map((info, i) => (
              <div
                key={i}
                className="bg-white rounded-2xl p-6 shadow-xl border border-yellow-100 hover:border-yellow-400 hover:shadow-2xl hover:shadow-yellow-400/10 transition-all duration-300"
              >
                <div className="w-12 h-12 bg-gradient-to-br from-yellow-400 to-amber-500 rounded-xl flex items-center justify-center mb-4">
                  <info.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-bold text-foreground mb-2">{info.title}</h3>
                {info.details.map((detail, j) => (
                  <p key={j} className="text-muted-foreground text-sm">
                    {detail}
                  </p>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16">
            {/* Form */}
            <div className="bg-white rounded-3xl p-8 md:p-10 shadow-xl border border-yellow-100">
              <h2 className="text-3xl font-bold text-foreground mb-2">Send Us a Message</h2>
              <p className="text-muted-foreground mb-8">
                Fill out the form below and we&apos;ll get back to you within 24 hours.
              </p>

              <form className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">First Name</label>
                    <Input placeholder="John" className="border-yellow-200 focus:border-yellow-400" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Last Name</label>
                    <Input placeholder="Doe" className="border-yellow-200 focus:border-yellow-400" />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Email Address</label>
                  <Input
                    type="email"
                    placeholder="john@company.com"
                    className="border-yellow-200 focus:border-yellow-400"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Phone Number</label>
                  <Input
                    type="tel"
                    placeholder="+234 000 000 0000"
                    className="border-yellow-200 focus:border-yellow-400"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Service Interested In</label>
                  <select className="w-full px-4 py-2 rounded-lg border border-yellow-200 focus:border-yellow-400 focus:outline-none bg-white text-foreground">
                    <option value="">Select a service</option>
                    {services.map((service, i) => (
                      <option key={i} value={service}>
                        {service}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Message</label>
                  <Textarea
                    placeholder="Tell us about your travel needs..."
                    rows={5}
                    className="border-yellow-200 focus:border-yellow-400"
                  />
                </div>

                <Button className="w-full bg-gradient-to-r from-yellow-400 to-amber-500 hover:from-yellow-500 hover:to-amber-600 text-black font-semibold py-6 text-lg">
                  <Send className="w-5 h-5 mr-2" />
                  Send Message
                </Button>
              </form>
            </div>

            {/* Additional Info */}
            <div className="space-y-8">
              <div>
                <h2 className="text-3xl font-bold text-foreground mb-4">
                  Why Contact
                  <span className="block bg-gradient-to-r from-yellow-500 to-amber-500 bg-clip-text text-transparent">
                    Novarosta Travels?
                  </span>
                </h2>
                <p className="text-muted-foreground text-lg leading-relaxed">
                  Whether you&apos;re planning a major corporate event, seeking luxury travel arrangements, or need
                  expert guidance on your next business trip, our dedicated team is ready to assist you every step of
                  the way.
                </p>
              </div>

              <div className="space-y-4">
                <div className="flex items-start gap-4 p-4 rounded-xl bg-white border border-yellow-100">
                  <MessageCircle className="w-6 h-6 text-yellow-500 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-bold text-foreground mb-1">Quick Response</h3>
                    <p className="text-muted-foreground text-sm">
                      We respond to all inquiries within 24 hours during business days.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 rounded-xl bg-white border border-yellow-100">
                  <Calendar className="w-6 h-6 text-yellow-500 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-bold text-foreground mb-1">Free Consultation</h3>
                    <p className="text-muted-foreground text-sm">
                      Schedule a complimentary consultation to discuss your travel needs.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 rounded-xl bg-white border border-yellow-100">
                  <Globe className="w-6 h-6 text-yellow-500 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-bold text-foreground mb-1">Global Support</h3>
                    <p className="text-muted-foreground text-sm">
                      24/7 support available for our clients traveling anywhere in the world.
                    </p>
                  </div>
                </div>
              </div>

              {/* Map Placeholder */}
              <div className="rounded-2xl overflow-hidden h-64 bg-gray-200">
                <img
                  src="/placeholder.svg?height=300&width=600"
                  alt="Office Location"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-yellow-400 to-amber-500">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-black mb-4">Prefer to Talk Directly?</h2>
          <p className="text-black/80 text-lg mb-8">Call us now and speak with one of our travel specialists.</p>
          <a
            href="tel:+2348001234567"
            className="inline-flex items-center gap-3 bg-black text-white font-bold px-8 py-4 rounded-full text-lg hover:bg-gray-900 transition-all duration-300"
          >
            <Phone className="w-6 h-6" />
            +234 800 123 4567
          </a>
        </div>
      </section>

      <Footer />
    </main>
  )
}
