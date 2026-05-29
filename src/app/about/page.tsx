import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About — WeWrite Translation",
  description:
    "Meet Christel Ziade, certified sworn translator and founder of WeWrite. Professional, accurate, and confidential translation services across Canada.",
};

const credentials = [
  { label: "Certified Sworn Translator", icon: "🏛️" },
  { label: "Commissioner of Oaths", icon: "✍️" },
  { label: "15+ Years of Experience", icon: "📅" },
  { label: "Master's in Translation", icon: "🎓" },
  { label: "OTTIAQ Member", icon: "🇨🇦" },
  { label: "ATIO Member", icon: "🇨🇦" },
];

const values = [
  {
    icon: "🎯",
    title: "Precision",
    desc: "Every word matters in a legal or official document. Christel applies meticulous attention to terminology, context, and cultural nuance in every translation.",
  },
  {
    icon: "🔒",
    title: "Confidentiality",
    desc: "Your personal documents are handled under the strictest professional ethics code. What you share with us stays private — always.",
  },
  {
    icon: "🤝",
    title: "Accessibility",
    desc: "Professional translation shouldn't be complicated. The entire process — from upload to delivery — is designed to be simple, digital, and stress-free.",
  },
  {
    icon: "✅",
    title: "Legal Standing",
    desc: "Every certified translation includes an official declaration and seal, making it recognized by IRCC, Canadian courts, universities, and government agencies.",
  },
];

const contactInfo = [
  { icon: "📧", label: "Email", value: "contact@wewrite.ca", href: "mailto:contact@wewrite.ca" },
  { icon: "🌐", label: "Languages", value: "English · Français · العربية", href: null },
  { icon: "📍", label: "Location", value: "Canada (serving nationwide)", href: null },
  { icon: "⏰", label: "Response Time", value: "Within 24 business hours", href: null },
];

export default function AboutPage() {
  return (
    <>
      {/* ─── PAGE HEADER ─────────────────────────────────────────── */}
      <section className="relative pt-32 pb-20 bg-navy-gradient overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-white/5 -translate-y-1/2 translate-x-1/3" />
        <div className="relative max-w-4xl mx-auto px-6 text-center">
          <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-4 py-1.5 mb-6">
            <span className="text-sm text-white/90 font-medium">About</span>
          </div>
          <h1
            className="text-5xl md:text-6xl font-bold text-white mb-6"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            Meet{" "}
            <span className="text-gradient">Christel Ziade</span>
          </h1>
          <p className="text-white/70 text-lg max-w-2xl mx-auto">
            Sworn translator, Commissioner of Oaths, and founder of WeWrite —
            dedicated to delivering certified translations you can rely on.
          </p>
        </div>
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 60" fill="none">
            <path d="M0 60L1440 60L1440 20C1200 50 960 60 720 40C480 20 240 0 0 20L0 60Z" fill="#f9f8f6" />
          </svg>
        </div>
      </section>

      {/* ─── ABOUT CHRISTEL ──────────────────────────────────────── */}
      <section className="py-20 bg-[#f9f8f6]">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Avatar / visual */}
            <div className="flex justify-center lg:justify-start">
              <div className="relative">
                <div className="w-64 h-64 md:w-80 md:h-80 rounded-3xl bg-navy-gradient flex items-center justify-center shadow-2xl">
                  <div className="text-center">
                    <div className="text-7xl mb-3">👩‍💼</div>
                    <div className="text-white font-bold text-xl" style={{ fontFamily: "var(--font-playfair)" }}>
                      Christel Ziade
                    </div>
                    <div className="text-[#c8973a] text-sm font-medium mt-1">
                      Sworn Translator
                    </div>
                  </div>
                </div>
                {/* Credential badges floating */}
                <div className="absolute -top-4 -right-4 bg-white rounded-xl px-4 py-2 shadow-lg border border-gray-100">
                  <div className="text-xs font-bold text-[#1b3a6b]">OTTIAQ</div>
                  <div className="text-[10px] text-[#9ca3af]">Certified Member</div>
                </div>
                <div className="absolute -bottom-4 -left-4 bg-[#c8973a] rounded-xl px-4 py-2 shadow-lg">
                  <div className="text-xs font-bold text-white">15+ Years</div>
                  <div className="text-[10px] text-white/80">Experience</div>
                </div>
              </div>
            </div>

            {/* Bio */}
            <div>
              <div className="text-[#c8973a] font-semibold text-sm tracking-widest uppercase mb-3">
                Our Founder
              </div>
              <h2
                className="text-4xl font-bold text-[#1b3a6b] mb-6"
                style={{ fontFamily: "var(--font-playfair)" }}
              >
                A Translator You Can Trust
              </h2>
              <div className="space-y-4 text-[#4b5563] leading-relaxed">
                <p>
                  Holder of a <strong className="text-[#1b3a6b]">Master&apos;s Degree in Translation &amp; Languages</strong>,
                  Christel Ziade is a professional certified translator and a
                  sworn translator recognized by Canadian authorities.
                </p>
                <p>
                  She is a proud member of the{" "}
                  <strong className="text-[#1b3a6b]">
                    Ordre des Traducteurs, Terminologues et Interprètes Agréés du
                    Québec (OTTIAQ)
                  </strong>{" "}
                  and the{" "}
                  <strong className="text-[#1b3a6b]">
                    Association of Translators and Interpreters of Ontario (ATIO)
                  </strong>
                  . She is also a{" "}
                  <strong className="text-[#1b3a6b]">Commissioner of Oaths</strong> in Canada.
                </p>
                <p>
                  With over 15 years of experience, Christel has helped
                  individuals, families, and organizations navigate the
                  translation process — from immigration documents to legal
                  filings — always with accuracy, speed, and full confidentiality.
                </p>
                <p>
                  Whether you need a birth certificate translated for an
                  immigration application or a full legal dossier certified for
                  court submission, Christel delivers translations that meet the
                  highest professional standards.
                </p>
              </div>

              {/* Credential chips */}
              <div className="mt-8 flex flex-wrap gap-2">
                {credentials.map((c) => (
                  <span
                    key={c.label}
                    className="inline-flex items-center gap-1.5 bg-[#1b3a6b]/8 text-[#1b3a6b] text-xs font-semibold px-3 py-1.5 rounded-full"
                  >
                    {c.icon} {c.label}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── MISSION ─────────────────────────────────────────────── */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-14">
            <div className="text-[#c8973a] font-semibold text-sm tracking-widest uppercase mb-3">
              Our Mission
            </div>
            <h2
              className="text-4xl font-bold text-[#1b3a6b] mb-4"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              What Drives WeWrite
            </h2>
            <p className="text-[#6b7280] max-w-xl mx-auto">
              Helping clients get their message across with professionalism,
              accuracy, and complete peace of mind.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {values.map((v) => (
              <div key={v.title} className="bg-[#f9f8f6] rounded-2xl p-6 border border-gray-100 flex gap-5 card-hover">
                <div className="text-4xl flex-shrink-0">{v.icon}</div>
                <div>
                  <h3 className="font-bold text-[#1b3a6b] text-lg mb-2">{v.title}</h3>
                  <p className="text-[#6b7280] text-sm leading-relaxed">{v.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CONTACT ─────────────────────────────────────────────── */}
      <section className="py-20 bg-[#f9f8f6]">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-14">
            <div className="text-[#c8973a] font-semibold text-sm tracking-widest uppercase mb-3">
              Contact
            </div>
            <h2
              className="text-4xl font-bold text-[#1b3a6b]"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              Get in Touch
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            {/* Contact info cards */}
            <div className="space-y-4">
              {contactInfo.map((c) => (
                <div key={c.label} className="bg-white rounded-xl p-5 border border-gray-100 flex items-center gap-4 shadow-sm">
                  <div className="w-10 h-10 rounded-lg bg-[#1b3a6b]/8 flex items-center justify-center text-xl flex-shrink-0">
                    {c.icon}
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-[#9ca3af] uppercase tracking-wide">{c.label}</div>
                    {c.href ? (
                      <a href={c.href} className="text-[#1b3a6b] font-semibold hover:text-[#c8973a] transition-colors">
                        {c.value}
                      </a>
                    ) : (
                      <div className="text-[#1b3a6b] font-semibold">{c.value}</div>
                    )}
                  </div>
                </div>
              ))}

              <div className="bg-[#1b3a6b]/8 rounded-xl p-5 border border-[#1b3a6b]/15">
                <p className="text-[#1b3a6b] text-sm leading-relaxed">
                  <strong>Best for translation requests:</strong> Use our secure
                  online portal to submit documents, ask questions, and track
                  progress. It&apos;s faster, safer, and more organized than email.
                </p>
                <Link
                  href="/translate"
                  className="inline-block mt-3 text-sm font-bold text-[#c8973a] hover:text-[#b8872a] transition-colors"
                >
                  Go to Translation Portal →
                </Link>
              </div>
            </div>

            {/* Contact form */}
            <div className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm">
              <h3 className="font-bold text-[#1b3a6b] text-xl mb-6">Send a Message</h3>
              <form className="space-y-4" action="mailto:contact@wewrite.ca" method="post">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#374151] mb-1.5">First Name</label>
                    <input
                      type="text"
                      placeholder="Jane"
                      className="w-full px-4 py-2.5 rounded-lg border border-gray-200 text-sm focus:outline-none focus:border-[#1b3a6b] focus:ring-2 focus:ring-[#1b3a6b]/10 transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#374151] mb-1.5">Last Name</label>
                    <input
                      type="text"
                      placeholder="Doe"
                      className="w-full px-4 py-2.5 rounded-lg border border-gray-200 text-sm focus:outline-none focus:border-[#1b3a6b] focus:ring-2 focus:ring-[#1b3a6b]/10 transition-all"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#374151] mb-1.5">Email</label>
                  <input
                    type="email"
                    placeholder="jane@example.com"
                    className="w-full px-4 py-2.5 rounded-lg border border-gray-200 text-sm focus:outline-none focus:border-[#1b3a6b] focus:ring-2 focus:ring-[#1b3a6b]/10 transition-all"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#374151] mb-1.5">Subject</label>
                  <input
                    type="text"
                    placeholder="Question about my translation"
                    className="w-full px-4 py-2.5 rounded-lg border border-gray-200 text-sm focus:outline-none focus:border-[#1b3a6b] focus:ring-2 focus:ring-[#1b3a6b]/10 transition-all"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#374151] mb-1.5">Message</label>
                  <textarea
                    rows={4}
                    placeholder="Describe your translation needs..."
                    className="w-full px-4 py-2.5 rounded-lg border border-gray-200 text-sm focus:outline-none focus:border-[#1b3a6b] focus:ring-2 focus:ring-[#1b3a6b]/10 transition-all resize-none"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-3 bg-[#1b3a6b] text-white font-bold rounded-lg hover:bg-[#0f2548] transition-colors shadow-sm"
                >
                  Send Message →
                </button>
                <p className="text-[#9ca3af] text-xs text-center">
                  For urgent translation requests, please use our{" "}
                  <Link href="/translate" className="text-[#c8973a] font-medium">
                    online portal
                  </Link>
                  .
                </p>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
