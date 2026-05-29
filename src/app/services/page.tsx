import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Services — WeWrite Translation",
  description:
    "Certified translation services for official documents, immigration, legal, academic, and more. French, English, Arabic pairs.",
};

const serviceCategories = [
  {
    icon: "📋",
    title: "Official Document Translation",
    subtitle: "Certified & Legally Recognized",
    desc: "Certified translations in French or English — Canada's two official languages — for immigration, permanent residency, or academic equivalency applications.",
    items: [
      "Birth Certificates",
      "Marriage & Divorce Certificates",
      "Death Certificates",
      "Baptism Certificates",
      "Driver's Licences",
      "Passports",
      "Police Records",
      "Power of Attorney",
      "Wills & Testaments",
      "Stamps & Seals",
    ],
    pairs: ["French ↔ English", "French ↔ Arabic", "English ↔ Arabic"],
    highlight: true,
  },
  {
    icon: "🎓",
    title: "Academic & Educational",
    subtitle: "University & School Documents",
    desc: "Translations recognized by Canadian universities, the Ministry of Education, and professional equivalency assessment bodies.",
    items: [
      "University Degrees & Diplomas",
      "Academic Transcripts",
      "Course Equivalency Documents",
      "High School Certificates",
      "Professional Certifications",
      "Study Abroad Documents",
    ],
    pairs: ["French ↔ English", "French ↔ Arabic", "English ↔ Arabic"],
    highlight: false,
  },
  {
    icon: "⚖️",
    title: "Legal & Immigration",
    subtitle: "Court & Government Ready",
    desc: "Translations accepted by IRCC, Canadian courts, notaries, and most legal and governmental organizations across Canada.",
    items: [
      "Immigration Applications (IRCC)",
      "Permanent Residency Documents",
      "Refugee Documents",
      "Court Documents",
      "Legal Agreements & Contracts",
      "Affidavits & Declarations",
    ],
    pairs: ["French ↔ English", "French ↔ Arabic", "English ↔ Arabic"],
    highlight: false,
  },
  {
    icon: "✍️",
    title: "Commissioner of Oaths",
    subtitle: "Sworn Declarations",
    desc: "As a Commissioner of Oaths, Christel Ziade can administer oaths, affirmations, and statutory declarations — a legal requirement for many official submissions.",
    items: [
      "Statutory Declarations",
      "Affidavits",
      "Sworn Translations",
      "Notarial Certifications (upon referral)",
    ],
    pairs: ["Available in English & French"],
    highlight: false,
  },
];

const languagePairs = [
  { from: "French", to: "English", flag: "🇨🇦" },
  { from: "English", to: "French", flag: "🇨🇦" },
  { from: "French", to: "Arabic", flag: "🌍" },
  { from: "Arabic", to: "French", flag: "🌍" },
  { from: "English", to: "Arabic", flag: "🌍" },
  { from: "Arabic", to: "English", flag: "🌍" },
];

export default function ServicesPage() {
  return (
    <>
      {/* ─── PAGE HEADER ─────────────────────────────────────────── */}
      <section className="relative pt-32 pb-20 bg-navy-gradient overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-white/5 -translate-y-1/2 translate-x-1/3" />
        <div className="relative max-w-4xl mx-auto px-6 text-center">
          <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-4 py-1.5 mb-6">
            <span className="text-sm text-white/90 font-medium">Services</span>
          </div>
          <h1
            className="text-5xl md:text-6xl font-bold text-white mb-6"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            What We{" "}
            <span className="text-gradient">Translate</span>
          </h1>
          <p className="text-white/70 text-lg max-w-2xl mx-auto">
            Comprehensive certified translation services for all official
            documents — recognized by Canadian governments, courts, and
            authorities.
          </p>
        </div>
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 60" fill="none">
            <path d="M0 60L1440 60L1440 20C1200 50 960 60 720 40C480 20 240 0 0 20L0 60Z" fill="#f9f8f6" />
          </svg>
        </div>
      </section>

      {/* ─── OUR GOAL BANNER ─────────────────────────────────────── */}
      <section className="bg-[#f9f8f6] py-14">
        <div className="max-w-5xl mx-auto px-6">
          <div className="bg-white rounded-2xl p-8 md:p-10 border border-gray-100 shadow-sm flex flex-col md:flex-row items-center gap-8">
            <div className="flex-1">
              <div className="text-[#c8973a] font-semibold text-sm tracking-widest uppercase mb-2">
                Our Goal
              </div>
              <h2
                className="text-3xl font-bold text-[#1b3a6b] mb-3"
                style={{ fontFamily: "var(--font-playfair)" }}
              >
                Accuracy. Confidentiality. Speed.
              </h2>
              <p className="text-[#6b7280] leading-relaxed">
                We connect you with Christel Ziade — a certified sworn
                translator with 15+ years of experience — to deliver precise,
                legally recognized translations for any official or certified
                need. No hidden fees. No surprises.
              </p>
            </div>
            <div className="flex-shrink-0">
              <Link
                href="/translate"
                className="inline-block px-8 py-4 bg-[#c8973a] text-white font-bold rounded-xl hover:bg-[#b8872a] transition-colors shadow-md whitespace-nowrap"
              >
                Get Started →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ─── SERVICE CATEGORIES ──────────────────────────────────── */}
      <section className="py-20 bg-[#f9f8f6]">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {serviceCategories.map((cat) => (
              <div
                key={cat.title}
                className={`rounded-2xl p-8 border card-hover ${
                  cat.highlight
                    ? "bg-navy-gradient text-white border-transparent"
                    : "bg-white border-gray-100 shadow-sm"
                }`}
              >
                <div className="text-4xl mb-4">{cat.icon}</div>
                <div
                  className={`text-xs font-semibold tracking-widest uppercase mb-1 ${
                    cat.highlight ? "text-[#c8973a]" : "text-[#c8973a]"
                  }`}
                >
                  {cat.subtitle}
                </div>
                <h3
                  className={`text-2xl font-bold mb-3 ${
                    cat.highlight ? "text-white" : "text-[#1b3a6b]"
                  }`}
                  style={{ fontFamily: "var(--font-playfair)" }}
                >
                  {cat.title}
                </h3>
                <p
                  className={`text-sm leading-relaxed mb-5 ${
                    cat.highlight ? "text-white/70" : "text-[#6b7280]"
                  }`}
                >
                  {cat.desc}
                </p>

                <div className="grid grid-cols-2 gap-1.5 mb-5">
                  {cat.items.map((item) => (
                    <div key={item} className="flex items-center gap-2">
                      <span
                        className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${
                          cat.highlight ? "bg-[#c8973a]" : "bg-[#c8973a]"
                        }`}
                      />
                      <span
                        className={`text-xs ${
                          cat.highlight ? "text-white/80" : "text-[#374151]"
                        }`}
                      >
                        {item}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap gap-2">
                  {cat.pairs.map((pair) => (
                    <span
                      key={pair}
                      className={`text-xs px-3 py-1 rounded-full font-medium ${
                        cat.highlight
                          ? "bg-white/15 text-white"
                          : "bg-[#1b3a6b]/8 text-[#1b3a6b]"
                      }`}
                    >
                      {pair}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── LANGUAGE PAIRS ──────────────────────────────────────── */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <div className="text-[#c8973a] font-semibold text-sm tracking-widest uppercase mb-3">
              Language Pairs
            </div>
            <h2
              className="text-4xl font-bold text-[#1b3a6b]"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              We Cover All Combinations
            </h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 max-w-3xl mx-auto">
            {languagePairs.map((pair) => (
              <div
                key={`${pair.from}-${pair.to}`}
                className="bg-[#f9f8f6] rounded-xl p-5 border border-gray-100 flex items-center justify-between hover:border-[#c8973a]/40 hover:bg-[#fdf6ec] transition-all"
              >
                <div className="text-center flex-1">
                  <div className="font-semibold text-[#1b3a6b] text-sm">{pair.from}</div>
                </div>
                <div className="text-[#c8973a] font-bold px-3">→</div>
                <div className="text-center flex-1">
                  <div className="font-semibold text-[#1b3a6b] text-sm">{pair.to}</div>
                </div>
              </div>
            ))}
          </div>

          <p className="text-center text-[#6b7280] text-sm mt-8">
            Not sure which pair you need?{" "}
            <Link href="/about" className="text-[#1b3a6b] font-semibold hover:text-[#c8973a] transition-colors">
              Contact us →
            </Link>
          </p>
        </div>
      </section>

      {/* ─── MEMBERSHIP BANNER ───────────────────────────────────── */}
      <section className="py-14 bg-[#f9f8f6]">
        <div className="max-w-4xl mx-auto px-6">
          <div className="bg-white rounded-2xl p-8 border border-gray-100 text-center shadow-sm">
            <div className="text-3xl mb-4">🏛️</div>
            <h3
              className="text-2xl font-bold text-[#1b3a6b] mb-3"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              Professionally Recognized
            </h3>
            <p className="text-[#6b7280] text-sm max-w-xl mx-auto mb-6 leading-relaxed">
              Christel Ziade is a certified member of recognized Canadian
              translator associations. Every certified translation carries an
              official seal and declaration — recognized by most legal and
              governmental organizations worldwide.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              {["OTTIAQ Member", "ATIO Member", "Commissioner of Oaths", "Government Recognized"].map((badge) => (
                <span
                  key={badge}
                  className="px-4 py-2 bg-[#1b3a6b]/8 text-[#1b3a6b] text-xs font-semibold rounded-full"
                >
                  ✓ {badge}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── CTA ─────────────────────────────────────────────────── */}
      <section className="py-20 bg-navy-gradient">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2
            className="text-4xl font-bold text-white mb-4"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            Ready to Get Certified?
          </h2>
          <p className="text-white/70 mb-8">
            Upload your documents now and receive a precise quote within 24 hours.
          </p>
          <Link
            href="/translate"
            className="inline-block px-10 py-5 bg-[#c8973a] text-white font-bold text-lg rounded-xl hover:bg-[#b8872a] transition-all shadow-xl"
          >
            Start Your Translation →
          </Link>
        </div>
      </section>
    </>
  );
}
