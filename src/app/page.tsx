import Link from "next/link";

const features = [
  {
    icon: "\u{1F3DB}️",
    title: "Sworn Translator",
    desc: "Christel Ziade is a certified sworn translator and member of recognized Canadian translator associations. Every translation carries full legal standing.",
  },
  {
    icon: "⚡",
    title: "Fast Turnaround",
    desc: "Standard delivery in 2-5 business days. Priority and rush options available for urgent documents. We never miss a deadline.",
  },
  {
    icon: "🔒",
    title: "Fully Confidential",
    desc: "All documents are handled with strict confidentiality. Your private information stays private — always.",
  },
  {
    icon: "💳",
    title: "100% Online Process",
    desc: "Upload documents, receive your quote, pay securely, and download your certified translation — all from the comfort of your home.",
  },
];

const services = [
  { icon: "📋", label: "Immigration Documents" },
  { icon: "🎓", label: "Academic Credentials" },
  { icon: "⚖️", label: "Legal Documents" },
  { icon: "🚗", label: "Driver's Licences" },
  { icon: "👤", label: "Birth Certificates" },
  { icon: "💍", label: "Marriage & Divorce" },
  { icon: "📄", label: "Police Records" },
  { icon: "✍️", label: "Commissioner of Oaths" },
];

const testimonials = [
  {
    name: "Khalil M.",
    role: "Immigration applicant",
    stars: 5,
    text: "Christel translated all my immigration documents quickly and accurately. The process was simple and stress-free — everything was accepted by IRCC without any issues.",
  },
  {
    name: "Anis A.",
    role: "University student",
    stars: 5,
    text: "I needed my transcripts and diploma certified for a university application. WeWrite delivered on time and the quality was impeccable. Highly recommend!",
  },
  {
    name: "Safaa S.",
    role: "Legal client",
    stars: 5,
    text: "Best certified translator I have ever worked with. Accurate, professional, and went above and beyond to help us. Truly outstanding.",
  },
];

const steps = [
  { num: "01", label: "Upload Documents", desc: "Submit your files securely online in minutes." },
  { num: "02", label: "Receive Quote", desc: "Get a clear, itemized quote — no hidden fees." },
  { num: "03", label: "Pay Securely", desc: "Pay online by card, e-Transfer, or bank transfer." },
  { num: "04", label: "Review Draft", desc: "Review your draft and request any adjustments." },
  { num: "05", label: "Download", desc: "Receive your certified translation digitally, instantly." },
];

export default function HomePage() {
  return (
    <>
      {/* HERO */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-navy-gradient" />
        <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full bg-white/5 -translate-y-1/2 translate-x-1/3" />
        <div
          className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full opacity-10"
          style={{ background: "#c8973a" }}
        />

        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center py-32">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-1.5 mb-8">
            <span className="w-2 h-2 rounded-full bg-[#c8973a]" />
            <span className="text-sm text-white/90 font-medium">
              Sworn Translator · Canada · Certified
            </span>
          </div>

          <h1
            className="text-5xl md:text-7xl font-bold text-white leading-tight mb-6"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            Certified Translation{" "}
            <span className="text-gradient">You Can Trust</span>
          </h1>

          <p className="text-white/70 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
            Professional, sworn translations for immigration, legal, and
            academic documents. Recognized by IRCC, Canadian courts, and
            universities across Canada.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/translate"
              className="px-8 py-4 bg-[#c8973a] text-white font-bold text-lg rounded-xl hover:bg-[#b8872a] transition-all shadow-xl hover:shadow-2xl hover:-translate-y-0.5"
            >
              Start Your Translation &rarr;
            </Link>
            <Link
              href="/services"
              className="px-8 py-4 bg-white/10 border border-white/30 text-white font-semibold text-lg rounded-xl hover:bg-white/20 transition-all backdrop-blur-sm"
            >
              View Services
            </Link>
          </div>

          <div className="mt-16 grid grid-cols-3 gap-6 max-w-lg mx-auto">
            {[
              { num: "15+", label: "Years Experience" },
              { num: "100%", label: "Certified" },
              { num: "2-5", label: "Day Delivery" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div
                  className="text-3xl font-bold text-[#c8973a]"
                  style={{ fontFamily: "var(--font-playfair)" }}
                >
                  {stat.num}
                </div>
                <div className="text-white/60 text-xs mt-1 font-medium uppercase tracking-wider">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 80" fill="none" preserveAspectRatio="none">
            <path
              d="M0 80L1440 80L1440 30C1200 60 960 80 720 55C480 30 240 10 0 30L0 80Z"
              fill="#f9f8f6"
            />
          </svg>
        </div>
      </section>

      {/* FEATURES */}
      <section className="py-24 bg-[#f9f8f6]">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-14">
            <div className="text-[#c8973a] font-semibold text-sm tracking-widest uppercase mb-3">
              Why WeWrite
            </div>
            <h2
              className="text-4xl md:text-5xl font-bold text-[#1b3a6b]"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              Translation Done Right
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((f) => (
              <div
                key={f.title}
                className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm card-hover text-center"
              >
                <div className="text-5xl mb-4">{f.icon}</div>
                <h3 className="font-bold text-[#1b3a6b] text-lg mb-2">{f.title}</h3>
                <p className="text-[#6b7280] text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-14">
            <div className="text-[#c8973a] font-semibold text-sm tracking-widest uppercase mb-3">
              What We Translate
            </div>
            <h2
              className="text-4xl font-bold text-[#1b3a6b]"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              All Official Document Types
            </h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
            {services.map((s) => (
              <div
                key={s.label}
                className="flex flex-col items-center gap-3 p-5 rounded-2xl bg-[#f9f8f6] border border-gray-100 hover:border-[#c8973a]/40 hover:bg-[#fdf6ec] transition-all card-hover"
              >
                <span className="text-3xl">{s.icon}</span>
                <span className="text-sm font-semibold text-[#1b3a6b] text-center">{s.label}</span>
              </div>
            ))}
          </div>

          <div className="text-center">
            <Link
              href="/services"
              className="inline-block px-8 py-3 border-2 border-[#1b3a6b] text-[#1b3a6b] font-bold rounded-xl hover:bg-[#1b3a6b] hover:text-white transition-all"
            >
              See Full Service List &rarr;
            </Link>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="py-24 bg-[#f9f8f6]">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <div className="text-[#c8973a] font-semibold text-sm tracking-widest uppercase mb-3">
              The Process
            </div>
            <h2
              className="text-4xl font-bold text-[#1b3a6b]"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              How It Works
            </h2>
            <p className="text-[#6b7280] mt-3 max-w-lg mx-auto">
              From upload to certified delivery — entirely online, entirely simple.
            </p>
          </div>

          <div className="relative">
            <div className="hidden md:block absolute top-10 left-[10%] right-[10%] h-0.5 bg-gradient-to-r from-transparent via-[#c8973a]/30 to-transparent" />
            <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
              {steps.map((step, i) => (
                <div key={step.num} className="relative flex flex-col items-center text-center">
                  <div
                    className={`w-20 h-20 rounded-2xl flex items-center justify-center mb-4 font-bold text-xl shadow-md ${
                      i === 0
                        ? "bg-[#c8973a] text-white"
                        : "bg-white text-[#1b3a6b] border border-gray-100"
                    }`}
                    style={{ fontFamily: "var(--font-playfair)" }}
                  >
                    {step.num}
                  </div>
                  <h3 className="font-bold text-[#1b3a6b] text-sm mb-1">{step.label}</h3>
                  <p className="text-[#9ca3af] text-xs leading-relaxed">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="text-center mt-12">
            <Link
              href="/translate"
              className="inline-block px-10 py-4 bg-[#1b3a6b] text-white font-bold rounded-xl hover:bg-[#0f2548] transition-colors shadow-md"
            >
              Start Now &rarr;
            </Link>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-14">
            <div className="text-[#c8973a] font-semibold text-sm tracking-widest uppercase mb-3">
              Client Reviews
            </div>
            <h2
              className="text-4xl font-bold text-[#1b3a6b]"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              Trusted by Hundreds
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <div key={t.name} className="bg-[#f9f8f6] rounded-2xl p-6 border border-gray-100 card-hover">
                <div className="flex mb-3">
                  {Array.from({ length: t.stars }).map((_, i) => (
                    <span key={i} className="text-[#c8973a] text-lg">&#9733;</span>
                  ))}
                </div>
                <p className="text-[#4b5563] text-sm leading-relaxed mb-4 italic">
                  &ldquo;{t.text}&rdquo;
                </p>
                <div>
                  <div className="font-bold text-[#1b3a6b] text-sm">{t.name}</div>
                  <div className="text-[#9ca3af] text-xs">{t.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA BANNER */}
      <section className="py-24 bg-navy-gradient">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2
            className="text-4xl md:text-5xl font-bold text-white mb-4"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            Ready to Get Started?
          </h2>
          <p className="text-white/70 text-lg mb-10 max-w-xl mx-auto">
            Upload your documents and receive a free, itemized quote within 24
            business hours — no commitment required.
          </p>
          <Link
            href="/translate"
            className="inline-block px-12 py-5 bg-[#c8973a] text-white font-bold text-lg rounded-xl hover:bg-[#b8872a] transition-all shadow-xl"
          >
            Upload Documents &rarr;
          </Link>
        </div>
      </section>
    </>
  );
}
