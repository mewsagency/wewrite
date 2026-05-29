"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/translate", label: "Translate" },
  { href: "/pricing", label: "Pricing" },
  { href: "/about", label: "About" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md shadow-sm border-b border-gray-100"
          : "bg-transparent"
      }`}
    >
      <nav className="max-w-6xl mx-auto px-6 h-20 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="w-9 h-9 rounded-lg bg-navy-gradient flex items-center justify-center shadow-sm">
            <span className="text-[#c8973a] font-bold text-lg leading-none">W</span>
          </div>
          <div className="flex flex-col leading-tight">
            <span
              className={`font-bold text-lg tracking-tight transition-colors ${
                scrolled ? "text-[#1b3a6b]" : "text-[#1b3a6b]"
              }`}
            >
              WeWrite
            </span>
            <span className="text-[10px] text-[#c8973a] font-medium tracking-widest uppercase">
              Translation Services
            </span>
          </div>
        </Link>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  active
                    ? "text-[#1b3a6b] bg-[#1b3a6b]/8"
                    : "text-[#4b5563] hover:text-[#1b3a6b] hover:bg-[#1b3a6b]/5"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          <Link
            href="/translate"
            className="ml-4 px-5 py-2.5 bg-[#c8973a] text-white text-sm font-semibold rounded-lg hover:bg-[#b8872a] transition-colors shadow-sm"
          >
            Get a Quote →
          </Link>
        </div>

        {/* Mobile hamburger */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden p-2 rounded-lg text-[#1b3a6b]"
          aria-label="Toggle menu"
        >
          {mobileOpen ? (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      </nav>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 px-6 pb-4 space-y-1">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className={`block px-4 py-3 rounded-lg text-sm font-medium transition-all ${
                pathname === link.href
                  ? "text-[#1b3a6b] bg-[#1b3a6b]/8"
                  : "text-[#4b5563] hover:text-[#1b3a6b]"
              }`}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/translate"
            onClick={() => setMobileOpen(false)}
            className="block mt-2 px-4 py-3 bg-[#c8973a] text-white text-sm font-semibold rounded-lg text-center"
          >
            Get a Quote →
          </Link>
        </div>
      )}
    </header>
  );
}
