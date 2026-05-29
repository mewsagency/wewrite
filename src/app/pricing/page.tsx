import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Pricing — WeWrite Translation",
  description:
    "Transparent, competitive pricing for certified translation services. No hidden fees. Get a free quote in 24 hours.",
};

const pricingFactors = [
  { icon: "📄", title: "Document Length", desc: "Number of pages or word count of the source document." },
  { icon: "🔤", title: "Language Pair", desc: "Some combinations require more specialized expertise." },
  { icon: "⚙️", title: "Content Complexity", desc: "Legal, medical, or technical content may require additional precision time." },
  { icon: "⏱️", title: "Turnaround Time", desc: "Standard, priority, or rush delivery options available." },
];

const deliveryOptions = [
  {
    name: "Standard",
    time: "3–5 Business Days",
    desc: "Best value for non-urgent documents. Full review and quality check included.",
    icon: "📬",
    badge: null,
  },
  {
    name: "Priority",
    time: "1–2 Business Days",
    desc: "Faster delivery for time-sensitive applications or deadlines.",
    icon: "🚀",
    badge: "Popular",
  },
  {
    name: "Rush",
    time: "Same Day / 24h",
    desc: "Urgent requests handled on a priority basis. Subject to availability.",
    icon: "⚡",
    badge: "Urgent",
  },
];

const paymentMethods = [
  { icon: "💳", label: "Credit / Debit Card", desc: "Visa, Mastercard, Amex — secure online checkout" },
  { icon: "🏦", label: "Interac e-Transfer", desc: "Canadian bank transfers accepted" },
  { icon: "🏛️", label: "Bank Transfer", desc: "Wire transfer for larger projects" },
  { icon: "💵", label: "Cash (In Person)", desc: "Available for in-person pickup" },
];

const faqs = [
  {
    q: "Do you charge per page or per word?",
    a: "Pricing is typically based on the number of pages for certified official documents. For longer texts (websites, reports), a per-word rate may apply. You'll receive a precise quote after submitting your documents.",
  },
  {
    q: "Are there any hidden fees?",
    a: "Absolutely not. Your quote is fixed — we will never change the price once it has been confirmed, unless the original document changes.",
  },
  {
    q: "What taxes apply?",
    a: "GST and QST (totalling approximately 15%) are added to the final invoice for Canadian clients, as required by law.",
  },
  {
    q: "Can I get a quote before committing?",
    a: "Yes! Submit your documents through our online portal for a free, no-obligation quote within 24 business hours.",
  },
  {
    q: "Is there a minimum order?",
    a: "There is no strict minimum, but certified translations require a base fee to cover the official seal, declaration, and quality review process.",
  },
];

export default function PricingPage() {
  return (
    <>
      {/* ─── PAGE HEADER ─────────────────────────────────────────── */}
      <section className="relative pt-32 pb-20 bg-navy-gradient overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-white/5 -translate-y-1/2 translate-x-1/3" />
        <div className="relative max-w-4xl mx-auto px-6 text-center">
          <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-4 py-1.5 mb-6">
            <span className="text-sm text-white/90 font-medium">Pricing</span>
          </div>
          <h1
            className="text-5xl md:text-6xl font-bold text-white mb-6"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            Fair, Transparent{" "}
            <span className="text-gradient">Pricing</span>
          </h1>
          <p className="text-white/70 text-lg max-w-2xl mx-auto">
            Competitive rates with no hidden fees. Submit your documents for a
            free, itemized quote — no commitment required.
          </p>
        </div>
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 60" fill="none">
            <path d="M0 60L1440 60L1440 20C1200 50 960 60 720 40C480 20 240 0 0 20L0 60Z" fill="#f9f8f6" />
          </svg>
        </div>
      </section>

      {/* ─── HOW PRICING WORKS ───────────────────────────────────── */}
      <section className="py-20 bg-[#f9f8f6]">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-14">
            <div className="text-[#c8973a] font-semibold text-sm tracking-widest uppercase mb-3">
              How Pricing Works
            </div>
            <h2
              className="text-4xl font-bold text-[#1b3a6b] mb-4"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              What Determines Your Quote
            </h2>
            <p className="text-[#6b7280] max-w-xl mx-auto">
              Because every translation is unique, pricing depends on several
              factors. We assess your document and provide a precise quote within
              24 hours.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {pricingFactors.map((f) => (
              <div key={f.title} className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm card-hover text-center">
                <div className="text-4xl mb-4">{f.icon}</div>
                <h3 className="font-bold text-[#1b3a6b] mb-2">{f.title}</h3>
                <p className="text-[#6b7280] text-sm">{f.desc}</p>
              </div>
            ))}
          </div>

          {/* Note box */}
          <div className="mt-10 bg-[#1b3a6b]/8 border border-[#1b3a6b]/15 rounded-2xl p-6 text-center max-w-2xl mx-auto">
            <p className="text-[#1b3a6b] text-sm leading-relaxed">
              <strong>No hidden charges.</strong> Your price is locked in once confirmed — we never change it unless the original document changes. GST + QST (≈15%) added for Canadian clients.
            </p>
          </div>
        </div>
      </section>

      {/* ─── DELIVERY OPTIONS ────────────────────────────────────── */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-14">
            <div className="text-[#c8973a] font-semibold text-sm tracking-widest uppercase mb-3">
              Delivery Speed
            </div>
            <h2
              className="text-4xl font-bold text-[#1b3a6b]"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              Choose Your Timeline
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {deliveryOptions.map((opt) => (
              <div
                key={opt.name}
                className={`relative rounded-2xl p-8 border card-hover ${
                  opt.badge === "Popular"
                    ? "bg-navy-gradient text-white border-transparent shadow-xl"
                    : "bg-[#f9f8f6] border-gray-100"
                }`}
              >
                {opt.badge && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <span className="bg-[#c8973a] text-white text-xs font-bold px-4 py-1 rounded-full">
                      {opt.badge}
                    </span>
                  </div>
                )}
                <div className="text-3xl mb-4">{opt.icon}</div>
                <div className="font-bold text-xl mb-1" style={opt.badge === "Popular" ? { color: "white" } : { color: "#1b3a6b" }}>
                  {opt.name}
                </div>
                <div
                  className={`text-sm font-semibold mb-3 ${
                    opt.badge === "Popular" ? "text-[#c8973a]" : "text-[#c8973a]"
                  }`}
                >
                  {opt.time}
                </div>
                <p className={`text-sm leading-relaxed ${opt.badge === "Popular" ? "text-white/70" : "text-[#6b7280]"}`}>
                  {opt.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── GET A QUOTE CTA ─────────────────────────────────────── */}
      <section className="py-16 bg-[#f9f8f6]">
        <div className="max-w-3xl mx-auto px-6">
          <div className="bg-white rounded-3xl p-10 text-center border border-gray-100 shadow-sm">
            <div className="w-16 h-16 rounded-2xl bg-navy-gradient flex items-center justify-center mx-auto mb-6">
              <span className="text-[#c8973a] text-3xl font-bold">W</span>
            </div>
            <h3
              className="text-3xl font-bold text-[#1b3a6b] mb-4"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              Get Your Free Quote
            </h3>
            <p className="text-[#6b7280] mb-8 max-w-sm mx-auto">
              Upload your documents in our secure portal. Receive a clear,
              itemized quote within 24 business hours — no commitment required.
            </p>
            <Link
              href="/translate"
              className="inline-block px-10 py-4 bg-[#c8973a] text-white font-bold rounded-xl hover:bg-[#b8872a] transition-colors shadow-md"
            >
              Upload Documents →
            </Link>
          </div>
        </div>
      </section>

      {/* ─── PAYMENT METHODS ─────────────────────────────────────── */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <div className="text-[#c8973a] font-semibold text-sm tracking-widest uppercase mb-3">
              Payment Options
            </div>
            <h2
              className="text-4xl font-bold text-[#1b3a6b]"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              We Accept
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 max-w-4xl mx-auto">
            {paymentMethods.map((m) => (
              <div key={m.label} className="bg-[#f9f8f6] rounded-xl p-5 border border-gray-100 text-center">
                <div className="text-3xl mb-3">{m.icon}</div>
                <div className="font-bold text-[#1b3a6b] text-sm mb-1">{m.label}</div>
                <div className="text-[#9ca3af] text-xs">{m.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── FAQ ─────────────────────────────────────────────────── */}
      <section className="py-20 bg-[#f9f8f6]">
        <div className="max-w-3xl mx-auto px-6">
          <div className="text-center mb-12">
            <div className="text-[#c8973a] font-semibold text-sm tracking-widest uppercase mb-3">FAQ</div>
            <h2
              className="text-4xl font-bold text-[#1b3a6b]"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              Pricing Questions
            </h2>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <div key={i} className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm">
                <h4 className="font-bold text-[#1b3a6b] mb-2">{faq.q}</h4>
                <p className="text-[#6b7280] text-sm leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>

          <p className="text-center text-[#6b7280] text-sm mt-8">
            Have more questions?{" "}
            <Link href="/about" className="text-[#1b3a6b] font-semibold hover:text-[#c8973a] transition-colors">
              Contact us →
            </Link>
          </p>
        </div>
      </section>
    </>
  );
}
