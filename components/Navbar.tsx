"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"

export default function Navbar() {
  const pathname = usePathname()

  return (
    <nav className="fixed top-0 w-full z-50 bg-black/80 backdrop-blur-sm border-b border-white/10">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link href="/" className="text-white font-bold text-xl tracking-wider">
            JESS TARANTINO
          </Link>

          <div className="flex space-x-8">
            <Link
              href="/"
              className={cn(
                "text-sm uppercase tracking-widest transition-colors hover:text-green-400 relative z-50",
                pathname === "/" ? "text-white" : "text-white/70",
              )}
            >
              Work
            </Link>
            <Link
              href="/contact"
              className={cn(
                "text-sm uppercase tracking-widest transition-colors hover:text-green-400 relative z-50",
                pathname === "/contact" ? "text-white" : "text-white/70",
              )}
            >
              Contact
            </Link>
          </div>
        </div>
      </div>
    </nav>
  )
}
