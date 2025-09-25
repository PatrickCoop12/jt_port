import Link from "next/link"
import { Instagram, VideoIcon as Vimeo, Mail, Twitter } from "lucide-react"

export default function Footer() {
  return (
    <footer className="bg-black text-white/80 py-12 border-t border-white/10">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-6 md:mb-0">
            <h3 className="text-xl font-bold tracking-wider mb-2">JESS TARANTINO</h3>
            <p className="text-sm text-white/60">Videographer • Filmmaker • Visionary</p>
          </div>

          <div className="flex space-x-6">
            <Link href="https://instagram.com" className="hover:text-green-400 transition-colors">
              <Instagram size={20} />
              <span className="sr-only">Instagram</span>
            </Link>
            <Link href="https://vimeo.com" className="hover:text-green-400 transition-colors">
              <Vimeo size={20} />
              <span className="sr-only">Vimeo</span>
            </Link>
            <Link href="https://twitter.com" className="hover:text-green-400 transition-colors">
              <Twitter size={20} />
              <span className="sr-only">Twitter</span>
            </Link>
            <Link href="mailto:contact@jesstarantino.com" className="hover:text-green-400 transition-colors">
              <Mail size={20} />
              <span className="sr-only">Email</span>
            </Link>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-white/10 text-center text-xs text-white/40">
          <p>© {new Date().getFullYear()} Jess Tarantino. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
