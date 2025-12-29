"use client"

import Link from "next/link"
import { useState, useEffect } from "react"
import { useAuth } from "@/app/contexts/auth-context"

function Navigation() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { user, logout } = useAuth()

  useEffect(() => {
    const handleScroll = () => {
      // Change navbar style when scrolled past hero section (roughly 100vh)
      setScrolled(window.scrollY > window.innerHeight * 0.8)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <nav
      className={`fixed top-0 w-full backdrop-blur-md z-50 border-b transition-all duration-300 ${scrolled
        ? "bg-white/90 border-slate-200"
        : "bg-[#1a1d3a]/80 border-blue-500/20"
        }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <div
            className={`w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center text-white font-bold transition-shadow duration-300 ${scrolled ? "shadow-md" : "shadow-lg shadow-blue-500/50"
              }`}
          >
            P
          </div>
          <span
            className={`font-bold text-lg transition-colors duration-300 ${scrolled ? "text-slate-900" : "text-white"
              }`}
          >
            PolicyOS
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          <Link
            href="#"
            className={`text-sm transition-colors duration-300 ${scrolled
              ? "text-slate-600 hover:text-slate-900"
              : "text-slate-300 hover:text-cyan-400"
              }`}
          >
            Home
          </Link>
          <Link
            href="#"
            className={`text-sm transition-colors duration-300 ${scrolled
              ? "text-slate-600 hover:text-slate-900"
              : "text-slate-300 hover:text-cyan-400"
              }`}
          >
            Documentation
          </Link>
          <Link
            href="#"
            className={`text-sm transition-colors duration-300 ${scrolled
              ? "text-slate-600 hover:text-slate-900"
              : "text-slate-300 hover:text-cyan-400"
              }`}
          >
            Dashboard
          </Link>
          <Link
            href="#"
            className={`text-sm transition-colors duration-300 ${scrolled
              ? "text-slate-600 hover:text-slate-900"
              : "text-slate-300 hover:text-cyan-400"
              }`}
          >
            Pricing
          </Link>
        </div>

        <div className="hidden md:flex items-center gap-4">
          {user ? (
            <div className="flex items-center gap-4">
              <span className={`text-sm font-medium ${scrolled ? "text-slate-900" : "text-white"}`}>
                {user.username}
              </span>
              <button
                onClick={logout}
                className={`px-4 py-2 text-sm font-medium transition-colors duration-300 ${scrolled ? "text-slate-600 hover:text-slate-900" : "text-slate-300 hover:text-white"
                  }`}
              >
                Logout
              </button>
            </div>
          ) : (
            <>
              <Link
                href="/login"
                className={`px-4 py-2 text-sm font-medium transition-colors duration-300 ${scrolled ? "text-blue-600 hover:text-blue-700" : "text-cyan-400 hover:text-cyan-300"
                  }`}
              >
                Login
              </Link>
              <Link
                href="/signup"
                className="px-6 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full text-sm font-medium hover:shadow-lg hover:shadow-blue-500/50 transition-all duration-200 transform hover:-translate-y-0.5"
              >
                Start for Free
              </Link>
            </>
          )}
        </div>

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden w-8 h-8 flex flex-col items-center justify-center gap-1.5"
        >
          <span
            className={`w-5 h-0.5 block transition-colors duration-300 ${scrolled ? "bg-slate-900" : "bg-white"
              }`}
          ></span>
          <span
            className={`w-5 h-0.5 block transition-colors duration-300 ${scrolled ? "bg-slate-900" : "bg-white"
              }`}
          ></span>
          <span
            className={`w-5 h-0.5 block transition-colors duration-300 ${scrolled ? "bg-slate-900" : "bg-white"
              }`}
          ></span>
        </button>
      </div>
    </nav>
  )
}

export default Navigation
export { Navigation }
