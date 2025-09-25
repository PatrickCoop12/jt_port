import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"
import ContactForm from "@/components/ContactForm"
import { Mail, MapPin, Phone, Instagram, VideoIcon as Vimeo, Twitter } from "lucide-react"
import Link from "next/link"

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-black text-white">
      <Navbar />

      {/* Contact Header */}
      <section className="pt-32 pb-16 bg-gradient-to-b from-black to-zinc-900">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Get in Touch</h1>
            <p className="text-lg text-white/70">
              Have a project in mind or want to collaborate? I'd love to hear from you.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Content */}
      <section className="py-16 bg-zinc-900">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div className="bg-zinc-800/50 rounded-lg p-8 border border-white/10">
              <h2 className="text-2xl font-bold mb-6">Send a Message</h2>
              <ContactForm />
            </div>

            {/* Contact Info */}
            <div className="space-y-12">
              <div>
                <h2 className="text-2xl font-bold mb-6">Contact Information</h2>
                <div className="space-y-6">
                  <div className="flex items-start">
                    <Mail className="h-5 w-5 text-green-400 mt-1 mr-4" />
                    <div>
                      <h3 className="text-sm font-medium text-white/70 mb-1">Email</h3>
                      <a
                        href="mailto:contact@jesstarantino.com"
                        className="text-white hover:text-green-400 transition-colors"
                      >
                        contact@jesstarantino.com
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <Phone className="h-5 w-5 text-green-400 mt-1 mr-4" />
                    <div>
                      <h3 className="text-sm font-medium text-white/70 mb-1">Phone</h3>
                      <a href="tel:+1234567890" className="text-white hover:text-green-400 transition-colors">
                        +1 (234) 567-890
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <MapPin className="h-5 w-5 text-green-400 mt-1 mr-4" />
                    <div>
                      <h3 className="text-sm font-medium text-white/70 mb-1">Location</h3>
                      <p className="text-white">San Francisco/Bay Area, California</p>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h2 className="text-2xl font-bold mb-6">Follow Me</h2>
                <div className="flex space-x-4">
                  <Link
                    href="https://instagram.com"
                    className="flex items-center justify-center w-12 h-12 rounded-full bg-white/5 hover:bg-green-400/20 hover:text-green-400 transition-colors"
                  >
                    <Instagram size={20} />
                    <span className="sr-only">Instagram</span>
                  </Link>
                  <Link
                    href="https://vimeo.com"
                    className="flex items-center justify-center w-12 h-12 rounded-full bg-white/5 hover:bg-green-400/20 hover:text-green-400 transition-colors"
                  >
                    <Vimeo size={20} />
                    <span className="sr-only">Vimeo</span>
                  </Link>
                  <Link
                    href="https://twitter.com"
                    className="flex items-center justify-center w-12 h-12 rounded-full bg-white/5 hover:bg-green-400/20 hover:text-green-400 transition-colors"
                  >
                    <Twitter size={20} />
                    <span className="sr-only">Twitter</span>
                  </Link>
                </div>
              </div>

              <div className="p-6 bg-zinc-800/50 rounded-lg border border-white/10">
                <h3 className="text-xl font-bold mb-4">Availability</h3>
                <p className="text-white/70 mb-4">
                  Currently accepting new projects for Summer 2025. Get in touch early to secure your spot in my schedule.
                </p>
                <div className="flex items-center">
                  <div className="w-3 h-3 rounded-full bg-green-400 mr-2"></div>
                  <span className="text-sm font-medium">Available for: </span>
                  <div className='text-sm font-medium px-2'>
                    <p>Video Shoots   Photo Shoots</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer/>
    </div>
  )
}
