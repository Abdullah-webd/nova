import { Instagram, Twitter, Facebook, Linkedin, Mail, MapPin, Phone } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

const footerLinks = {
  services: [
    { name: "Meetings & Conferences", href: "/services" },
    { name: "Events & Exhibitions", href: "/services" },
    { name: "Team Bonding", href: "/services" },
    { name: "Travel Concierge", href: "/services" },
  ],
  company: [
    { name: "About Us", href: "/about" },
    { name: "Our Team", href: "/about" },
    { name: "Careers", href: "/contact" },
    { name: "Press", href: "/contact" },
  ],
  support: [
    { name: "Contact Us", href: "/contact" },
    { name: "FAQs", href: "/contact" },
    { name: "Privacy Policy", href: "/contact" },
    { name: "Terms of Service", href: "/contact" },
  ],
}

const socialLinks = [
  { icon: Instagram, href: "#", label: "Instagram" },
  { icon: Twitter, href: "#", label: "Twitter" },
  { icon: Facebook, href: "#", label: "Facebook" },
  { icon: Linkedin, href: "#", label: "LinkedIn" },
]

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#0a0a0a] text-white">
      {/* Gradient top border */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-yellow-500 via-amber-400 to-yellow-500" />

      {/* Background gradient orbs */}
      <div className="absolute top-20 left-10 w-80 h-80 bg-gradient-to-br from-yellow-400/10 to-transparent rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-gradient-to-tl from-amber-500/10 to-transparent rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-6 py-16 relative">
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-12 mb-12">
          {/* Brand Column - Updated to use logo image */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-3 mb-6 group">
              <Image
                src="/images/novarosta-logo.jpg"
                alt="Novarosta Travels"
                width={180}
                height={50}
                className="h-12 w-auto object-contain bg-white rounded-lg p-1"
              />
            </Link>
            <p className="text-white/60 leading-relaxed mb-6 max-w-sm">
              Curating extraordinary travel experiences for those who seek the exceptional. Your gateway to the good
              life.
            </p>

            {/* Contact info in footer */}
            <div className="space-y-3 mb-6">
              <div className="flex items-center gap-3 text-white/60">
                <MapPin className="w-4 h-4 text-yellow-400" />
                <span>Victoria Island, Lagos, Nigeria</span>
              </div>
              <div className="flex items-center gap-3 text-white/60">
                <Mail className="w-4 h-4 text-yellow-400" />
                <a href="mailto:hello@novarostatravels.com" className="hover:text-yellow-400 transition-colors">
                  hello@novarostatravels.com
                </a>
              </div>
              <div className="flex items-center gap-3 text-white/60">
                <Phone className="w-4 h-4 text-yellow-400" />
                <a href="tel:+2348001234567" className="hover:text-yellow-400 transition-colors">
                  +234 800 123 4567
                </a>
              </div>
            </div>

            {/* Social links with gradient hover */}
            <div className="flex gap-3">
              {socialLinks.map((social, i) => (
                <a
                  key={i}
                  href={social.href}
                  aria-label={social.label}
                  className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:gradient-gold hover:scale-110 transition-all duration-300 group border border-white/10 hover:border-yellow-400/50"
                >
                  <social.icon className="w-5 h-5 text-white group-hover:text-black transition-colors" />
                </a>
              ))}
            </div>
          </div>

          {/* Links Columns - Updated to use Next.js Link */}
          <div>
            <h3 className="font-semibold text-gradient-gold mb-4">Services</h3>
            <ul className="space-y-3">
              {footerLinks.services.map((link, i) => (
                <li key={i}>
                  <Link href={link.href} className="text-white/60 hover:text-yellow-400 transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-gradient-gold mb-4">Company</h3>
            <ul className="space-y-3">
              {footerLinks.company.map((link, i) => (
                <li key={i}>
                  <Link href={link.href} className="text-white/60 hover:text-yellow-400 transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-gradient-gold mb-4">Support</h3>
            <ul className="space-y-3">
              {footerLinks.support.map((link, i) => (
                <li key={i}>
                  <Link href={link.href} className="text-white/60 hover:text-yellow-400 transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Newsletter Section */}
        <div className="py-8 border-t border-b border-white/10 mb-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-lg font-semibold mb-1">Subscribe to our newsletter</h3>
              <p className="text-white/60 text-sm">Get the latest travel updates and exclusive offers.</p>
            </div>
            <div className="flex gap-3 w-full md:w-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="px-4 py-3 bg-white/10 border border-white/20 rounded-full text-white placeholder:text-white/40 focus:outline-none focus:border-yellow-400 transition-colors flex-1 md:w-64"
              />
              <button className="px-6 py-3 gradient-gold text-black font-semibold rounded-full hover:shadow-lg hover:shadow-yellow-400/30 transition-all duration-300">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-white/40 text-sm">© 2025 Novarosta Travels. All rights reserved.</p>
          <p className="text-white/40 text-sm">Crafted with passion for extraordinary experiences.</p>
        </div>
      </div>
    </footer>
  )
}
