import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-navy-gradient text-white">
      <div className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-9 h-9 rounded-lg bg-[#c8973a] flex items-center justify-center">
                <span className="text-white font-bold text-lg">W</span>
              </div>
              <div>
                <div className="font-bold text-lg">WeWrite</div>
                <div className="text-[10px] text-[#c8973a] font-medium tracking-widest uppercase">
                  Translation Services
                </div>
              </div>
            </div>
            <p className="text-gray-300 text-sm leading-relaxed max-w-xs">
              Certified translation services by Christel Ziade, sworn translator
              in Canada. Accurate, confidential, and professionally recognized
              translations for all your official needs.
            </p>
            <div className="mt-6 space-y-2 text-sm text-gray-300">
              <div className="flex items-center gap-2">
                <span className="text-[#c8973a]">📍</span>
                <span>Canada (serving nationwide)</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[#c8973a]">📧</span>
                <a href="mailto:contact@wewrite.ca" className="hover:text-white transition-colors">
                  contact@wewrite.ca
                </a>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[#c8973a]">🌐</span>
                <span>English · Français · العربية</span>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="font-semibold text-white mb-4 text-sm tracking-wide uppercase">
              Navigation
            </h4>
            <ul className="space-y-2 text-sm text-gray-300">
              {[
                { href: "/", label: "Home" },
                { href: "/services", label: "Services" },
                { href: "/translate", label: "Translate" },
                { href: "/pricing", label: "Pricing" },
                { href: "/about", label: "About" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="hover:text-[#c8973a] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold text-white mb-4 text-sm tracking-wide uppercase">
              Services
            </h4>
            <ul className="space-y-2 text-sm text-gray-300">
              <li>Official Document Translation</li>
              <li>Immigration Documents</li>
              <li>Legal Translation</li>
              <li>Academic Credentials</li>
              <li>Commissioner of Oaths</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-gray-400">
          <p>© {new Date().getFullYear()} WeWrite Translation Services. All rights reserved.</p>
          <p className="flex items-center gap-1">
            Member of{" "}
            <span className="text-[#c8973a] font-medium">OTTIAQ</span>
            {" "}·{" "}
            <span className="text-[#c8973a] font-medium">ATIO</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
