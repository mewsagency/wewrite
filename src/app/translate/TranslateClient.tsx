"use client";
import { useState, useRef } from "react";
import Link from "next/link";

// ─── Types ──────────────────────────────────────────────────────────────────
type Step = 1 | 2 | 3 | 4 | 5;

interface FormData {
  // Step 1
  email: string;
  firstName: string;
  lastName: string;
  phone: string;
  files: File[];
  sourceLanguage: string;
  targetLanguage: string;
  purpose: string;
  notes: string;
  // Step 2 – chosen by reviewer (simulated)
  deliveryOption: "standard" | "priority" | "rush";
  // Step 3
  paymentMethod: "card" | "etransfer" | "bank";
  cardNumber: string;
  cardExpiry: string;
  cardCvc: string;
  cardName: string;
  // Step 4 – review notes
  reviewNotes: string;
  // Step 5 – accepted
}

const LANGUAGE_OPTIONS = [
  "French",
  "English",
  "Arabic",
];

const PURPOSE_OPTIONS = [
  "Immigration / IRCC Application",
  "Permanent Residency",
  "Canadian Citizenship",
  "Academic Equivalency",
  "University Admission",
  "Legal / Court Submission",
  "Employment",
  "Personal Use",
  "Other",
];

const DELIVERY_PRICES: Record<string, { label: string; days: string; surcharge: number }> = {
  standard: { label: "Standard", days: "3–5 Business Days", surcharge: 0 },
  priority: { label: "Priority", days: "1–2 Business Days", surcharge: 40 },
  rush: { label: "Rush", days: "Same Day / 24h", surcharge: 80 },
};

// Simulated base quote (in real app this comes from back-end after file analysis)
const SIMULATED_BASE_PRICE = 75;
const TAX_RATE = 0.15;

const STEPS = [
  { num: 1, label: "Your Info & Documents" },
  { num: 2, label: "Review Quote & Options" },
  { num: 3, label: "Secure Payment" },
  { num: 4, label: "Review Draft" },
  { num: 5, label: "Final Delivery" },
];

// ─── Step Progress Bar ───────────────────────────────────────────────────────
function StepBar({ current }: { current: Step }) {
  return (
    <div className="flex items-center gap-0 mb-10">
      {STEPS.map((s, i) => {
        const done = current > s.num;
        const active = current === s.num;
        return (
          <div key={s.num} className="flex items-center flex-1">
            <div className="flex flex-col items-center">
              <div
                className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold border-2 transition-all ${
                  done
                    ? "bg-[#c8973a] border-[#c8973a] text-white"
                    : active
                    ? "bg-[#1b3a6b] border-[#1b3a6b] text-white"
                    : "bg-white border-gray-200 text-gray-400"
                }`}
              >
                {done ? "✓" : s.num}
              </div>
              <span
                className={`mt-1.5 text-[10px] font-medium text-center hidden sm:block max-w-[80px] leading-tight ${
                  active ? "text-[#1b3a6b]" : done ? "text-[#c8973a]" : "text-gray-400"
                }`}
              >
                {s.label}
              </span>
            </div>
            {i < STEPS.length - 1 && (
              <div
                className={`flex-1 h-0.5 mx-1 transition-all ${
                  current > s.num ? "bg-[#c8973a]" : "bg-gray-200"
                }`}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}

// ─── STEP 1: Info & Documents ────────────────────────────────────────────────
function Step1({
  data,
  setData,
  onNext,
}: {
  data: FormData;
  setData: (d: Partial<FormData>) => void;
  onNext: () => void;
}) {
  const fileRef = useRef<HTMLInputElement>(null);
  const [dragOver, setDragOver] = useState(false);

  const addFiles = (newFiles: FileList | null) => {
    if (!newFiles) return;
    const arr = Array.from(newFiles);
    setData({ files: [...data.files, ...arr] });
  };

  const removeFile = (i: number) => {
    const copy = [...data.files];
    copy.splice(i, 1);
    setData({ files: copy });
  };

  const valid =
    data.email.includes("@") &&
    data.firstName &&
    data.sourceLanguage &&
    data.targetLanguage &&
    data.purpose &&
    data.files.length > 0;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-[#1b3a6b] mb-1" style={{ fontFamily: "var(--font-playfair)" }}>
          Your Information &amp; Documents
        </h2>
        <p className="text-[#6b7280] text-sm">
          Enter your contact details, select the language pair, and upload the documents you need translated.
        </p>
      </div>

      {/* Contact */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Field label="First Name *">
          <input
            type="text"
            value={data.firstName}
            onChange={(e) => setData({ firstName: e.target.value })}
            placeholder="Jane"
            className="input-field"
          />
        </Field>
        <Field label="Last Name *">
          <input
            type="text"
            value={data.lastName}
            onChange={(e) => setData({ lastName: e.target.value })}
            placeholder="Doe"
            className="input-field"
          />
        </Field>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Field label="Email Address *">
          <input
            type="email"
            value={data.email}
            onChange={(e) => setData({ email: e.target.value })}
            placeholder="jane@example.com"
            className="input-field"
          />
        </Field>
        <Field label="Phone (Optional)">
          <input
            type="tel"
            value={data.phone}
            onChange={(e) => setData({ phone: e.target.value })}
            placeholder="+1 (514) 000-0000"
            className="input-field"
          />
        </Field>
      </div>

      {/* Languages */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Field label="Source Language (from) *">
          <select
            value={data.sourceLanguage}
            onChange={(e) => setData({ sourceLanguage: e.target.value })}
            className="input-field"
          >
            <option value="">Select language</option>
            {LANGUAGE_OPTIONS.map((l) => (
              <option key={l} value={l}>{l}</option>
            ))}
          </select>
        </Field>
        <Field label="Target Language (to) *">
          <select
            value={data.targetLanguage}
            onChange={(e) => setData({ targetLanguage: e.target.value })}
            className="input-field"
          >
            <option value="">Select language</option>
            {LANGUAGE_OPTIONS.filter((l) => l !== data.sourceLanguage).map((l) => (
              <option key={l} value={l}>{l}</option>
            ))}
          </select>
        </Field>
      </div>

      {/* Purpose */}
      <Field label="Reason for Translation *">
        <select
          value={data.purpose}
          onChange={(e) => setData({ purpose: e.target.value })}
          className="input-field"
        >
          <option value="">Select purpose</option>
          {PURPOSE_OPTIONS.map((p) => (
            <option key={p} value={p}>{p}</option>
          ))}
        </select>
      </Field>

      {/* File upload */}
      <div>
        <label className="block text-xs font-semibold text-[#374151] mb-1.5">
          Upload Documents *
        </label>
        <div
          onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
          onDragLeave={() => setDragOver(false)}
          onDrop={(e) => {
            e.preventDefault();
            setDragOver(false);
            addFiles(e.dataTransfer.files);
          }}
          onClick={() => fileRef.current?.click()}
          className={`border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-all ${
            dragOver
              ? "border-[#c8973a] bg-[#fdf6ec]"
              : "border-gray-200 hover:border-[#1b3a6b]/40 hover:bg-[#f9f8f6]"
          }`}
        >
          <div className="text-4xl mb-3">📁</div>
          <p className="text-sm font-medium text-[#1b3a6b]">
            Drag &amp; drop files here, or <span className="text-[#c8973a]">browse</span>
          </p>
          <p className="text-xs text-[#9ca3af] mt-1">
            PDF, JPG, PNG, DOCX — up to 20 MB each
          </p>
          <input
            ref={fileRef}
            type="file"
            multiple
            className="hidden"
            accept=".pdf,.jpg,.jpeg,.png,.docx,.doc"
            onChange={(e) => addFiles(e.target.files)}
          />
        </div>

        {data.files.length > 0 && (
          <ul className="mt-3 space-y-2">
            {data.files.map((f, i) => (
              <li
                key={i}
                className="flex items-center justify-between bg-[#f9f8f6] rounded-lg px-4 py-2.5 border border-gray-100"
              >
                <div className="flex items-center gap-2">
                  <span className="text-lg">📄</span>
                  <span className="text-sm font-medium text-[#1b3a6b] truncate max-w-[220px]">{f.name}</span>
                  <span className="text-xs text-[#9ca3af]">{(f.size / 1024).toFixed(0)} KB</span>
                </div>
                <button
                  onClick={(e) => { e.stopPropagation(); removeFile(i); }}
                  className="text-[#9ca3af] hover:text-red-400 transition-colors text-sm"
                >
                  ✕
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Notes */}
      <Field label="Additional Notes (Optional)">
        <textarea
          rows={3}
          value={data.notes}
          onChange={(e) => setData({ notes: e.target.value })}
          placeholder="Name spellings, terminology preferences, reference materials..."
          className="input-field resize-none"
        />
      </Field>

      <div className="pt-2">
        <button
          onClick={onNext}
          disabled={!valid}
          className="w-full py-4 bg-[#1b3a6b] text-white font-bold rounded-xl hover:bg-[#0f2548] transition-colors disabled:opacity-40 disabled:cursor-not-allowed shadow-sm"
        >
          Continue to Quote →
        </button>
      </div>
    </div>
  );
}

// ─── STEP 2: Quote & Delivery ────────────────────────────────────────────────
function Step2({
  data,
  setData,
  onNext,
  onBack,
}: {
  data: FormData;
  setData: (d: Partial<FormData>) => void;
  onNext: () => void;
  onBack: () => void;
}) {
  const delivery = DELIVERY_PRICES[data.deliveryOption];
  const subtotal = SIMULATED_BASE_PRICE + delivery.surcharge;
  const tax = subtotal * TAX_RATE;
  const total = subtotal + tax;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-[#1b3a6b] mb-1" style={{ fontFamily: "var(--font-playfair)" }}>
          Your Quote &amp; Delivery Options
        </h2>
        <p className="text-[#6b7280] text-sm">
          Your documents have been assessed. Review your quote and choose a delivery option.
        </p>
      </div>

      {/* Quote summary */}
      <div className="bg-[#f9f8f6] rounded-2xl p-6 border border-gray-100">
        <div className="flex items-center gap-2 mb-4">
          <span className="text-green-500 text-lg">✓</span>
          <span className="font-semibold text-[#1b3a6b]">Documents Assessed</span>
        </div>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-[#6b7280]">Translation</span>
            <span className="font-medium text-[#1b3a6b]">${SIMULATED_BASE_PRICE.toFixed(2)} CAD</span>
          </div>
          <div className="flex justify-between">
            <span className="text-[#6b7280]">
              {data.sourceLanguage || "Source"} → {data.targetLanguage || "Target"}
            </span>
            <span className="text-[#9ca3af] text-xs">{data.files.length} document(s)</span>
          </div>
          <div className="flex justify-between">
            <span className="text-[#6b7280]">Delivery surcharge ({delivery.label})</span>
            <span className="font-medium text-[#1b3a6b]">
              {delivery.surcharge > 0 ? `+$${delivery.surcharge.toFixed(2)}` : "Included"}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-[#6b7280]">GST + QST (15%)</span>
            <span className="font-medium text-[#1b3a6b]">${tax.toFixed(2)}</span>
          </div>
          <div className="border-t border-gray-200 pt-2 mt-2 flex justify-between">
            <span className="font-bold text-[#1b3a6b]">Total</span>
            <span className="font-bold text-[#1b3a6b] text-lg">${total.toFixed(2)} CAD</span>
          </div>
        </div>
      </div>

      {/* Delivery selection */}
      <div>
        <label className="block text-xs font-semibold text-[#374151] mb-3">
          Choose Delivery Speed
        </label>
        <div className="space-y-3">
          {(Object.entries(DELIVERY_PRICES) as [string, typeof DELIVERY_PRICES[string]][]).map(([key, val]) => (
            <label
              key={key}
              className={`flex items-center justify-between rounded-xl p-4 border-2 cursor-pointer transition-all ${
                data.deliveryOption === key
                  ? "border-[#1b3a6b] bg-[#1b3a6b]/5"
                  : "border-gray-200 hover:border-gray-300"
              }`}
            >
              <div className="flex items-center gap-3">
                <input
                  type="radio"
                  name="delivery"
                  value={key}
                  checked={data.deliveryOption === key}
                  onChange={() => setData({ deliveryOption: key as "standard" | "priority" | "rush" })}
                  className="accent-[#1b3a6b]"
                />
                <div>
                  <div className="font-semibold text-[#1b3a6b] text-sm">{val.label}</div>
                  <div className="text-xs text-[#9ca3af]">{val.days}</div>
                </div>
              </div>
              <span className="text-sm font-bold text-[#1b3a6b]">
                {val.surcharge === 0 ? "Included" : `+$${val.surcharge}`}
              </span>
            </label>
          ))}
        </div>
      </div>

      <div className="flex gap-3 pt-2">
        <button onClick={onBack} className="flex-1 py-4 bg-white border border-gray-200 text-[#6b7280] font-semibold rounded-xl hover:bg-gray-50 transition-colors">
          ← Back
        </button>
        <button
          onClick={onNext}
          className="flex-[2] py-4 bg-[#c8973a] text-white font-bold rounded-xl hover:bg-[#b8872a] transition-colors shadow-sm"
        >
          Pay ${total.toFixed(2)} Securely →
        </button>
      </div>
    </div>
  );
}

// ─── STEP 3: Payment ─────────────────────────────────────────────────────────
function Step3({
  data,
  setData,
  onNext,
  onBack,
}: {
  data: FormData;
  setData: (d: Partial<FormData>) => void;
  onNext: () => void;
  onBack: () => void;
}) {
  const [processing, setProcessing] = useState(false);
  const delivery = DELIVERY_PRICES[data.deliveryOption];
  const subtotal = SIMULATED_BASE_PRICE + delivery.surcharge;
  const total = subtotal * (1 + TAX_RATE);

  const handlePay = () => {
    setProcessing(true);
    setTimeout(() => {
      setProcessing(false);
      onNext();
    }, 2000);
  };

  const canPay =
    data.paymentMethod === "card"
      ? data.cardNumber.replace(/\s/g, "").length >= 13 &&
        data.cardExpiry.length >= 5 &&
        data.cardCvc.length >= 3 &&
        data.cardName
      : true;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-[#1b3a6b] mb-1" style={{ fontFamily: "var(--font-playfair)" }}>
          Secure Payment
        </h2>
        <p className="text-[#6b7280] text-sm">
          Your payment is encrypted and processed securely. We never store your card details.
        </p>
      </div>

      {/* Order summary mini */}
      <div className="bg-[#1b3a6b]/8 rounded-xl p-4 flex items-center justify-between">
        <div>
          <div className="text-xs text-[#6b7280]">Order Total</div>
          <div className="font-bold text-[#1b3a6b] text-lg">${total.toFixed(2)} CAD</div>
        </div>
        <div className="text-right">
          <div className="text-xs text-[#6b7280]">Delivery</div>
          <div className="text-sm font-medium text-[#1b3a6b]">{delivery.days}</div>
        </div>
      </div>

      {/* Payment method tabs */}
      <div>
        <label className="block text-xs font-semibold text-[#374151] mb-3">Payment Method</label>
        <div className="flex gap-2">
          {(["card", "etransfer", "bank"] as const).map((m) => (
            <button
              key={m}
              onClick={() => setData({ paymentMethod: m })}
              className={`flex-1 py-2.5 rounded-lg text-xs font-semibold border-2 transition-all ${
                data.paymentMethod === m
                  ? "border-[#1b3a6b] bg-[#1b3a6b] text-white"
                  : "border-gray-200 text-[#6b7280] hover:border-gray-300"
              }`}
            >
              {m === "card" ? "💳 Card" : m === "etransfer" ? "🏦 e-Transfer" : "🏛️ Bank Transfer"}
            </button>
          ))}
        </div>
      </div>

      {/* Card form */}
      {data.paymentMethod === "card" && (
        <div className="space-y-4">
          <Field label="Cardholder Name">
            <input
              type="text"
              value={data.cardName}
              onChange={(e) => setData({ cardName: e.target.value })}
              placeholder="Jane Doe"
              className="input-field"
            />
          </Field>
          <Field label="Card Number">
            <input
              type="text"
              value={data.cardNumber}
              onChange={(e) => {
                const raw = e.target.value.replace(/\D/g, "").slice(0, 16);
                const formatted = raw.replace(/(.{4})/g, "$1 ").trim();
                setData({ cardNumber: formatted });
              }}
              placeholder="4242 4242 4242 4242"
              maxLength={19}
              className="input-field font-mono"
            />
          </Field>
          <div className="grid grid-cols-2 gap-4">
            <Field label="Expiry">
              <input
                type="text"
                value={data.cardExpiry}
                onChange={(e) => {
                  const raw = e.target.value.replace(/\D/g, "").slice(0, 4);
                  const formatted = raw.length >= 3 ? raw.slice(0, 2) + "/" + raw.slice(2) : raw;
                  setData({ cardExpiry: formatted });
                }}
                placeholder="MM/YY"
                maxLength={5}
                className="input-field font-mono"
              />
            </Field>
            <Field label="CVC">
              <input
                type="text"
                value={data.cardCvc}
                onChange={(e) => setData({ cardCvc: e.target.value.replace(/\D/g, "").slice(0, 4) })}
                placeholder="123"
                maxLength={4}
                className="input-field font-mono"
              />
            </Field>
          </div>
          <div className="flex items-center gap-2 text-xs text-[#9ca3af]">
            <span>🔒</span>
            <span>Your payment data is encrypted with SSL/TLS. We use Stripe for secure processing.</span>
          </div>
        </div>
      )}

      {data.paymentMethod === "etransfer" && (
        <div className="bg-[#f9f8f6] rounded-xl p-5 border border-gray-100 text-sm space-y-2">
          <p className="font-semibold text-[#1b3a6b]">Interac e-Transfer Instructions</p>
          <p className="text-[#6b7280]">Send <strong>${total.toFixed(2)} CAD</strong> to:</p>
          <p className="font-mono text-[#1b3a6b] font-bold">contact@wewrite.ca</p>
          <p className="text-[#6b7280]">Use your name as the message. Your translation will begin once payment is confirmed.</p>
        </div>
      )}

      {data.paymentMethod === "bank" && (
        <div className="bg-[#f9f8f6] rounded-xl p-5 border border-gray-100 text-sm space-y-2">
          <p className="font-semibold text-[#1b3a6b]">Bank Transfer Instructions</p>
          <p className="text-[#6b7280]">Wire <strong>${total.toFixed(2)} CAD</strong> to:</p>
          <div className="space-y-1 font-mono text-[#1b3a6b] text-xs">
            <p>Institution: TD Canada Trust</p>
            <p>Account Name: WeWrite Translation Services</p>
            <p>Reference: Your last name + email</p>
          </div>
        </div>
      )}

      <div className="flex gap-3 pt-2">
        <button onClick={onBack} className="flex-1 py-4 bg-white border border-gray-200 text-[#6b7280] font-semibold rounded-xl hover:bg-gray-50 transition-colors">
          ← Back
        </button>
        <button
          onClick={handlePay}
          disabled={!canPay || processing}
          className="flex-[2] py-4 bg-[#1b3a6b] text-white font-bold rounded-xl hover:bg-[#0f2548] transition-colors disabled:opacity-50 shadow-sm flex items-center justify-center gap-2"
        >
          {processing ? (
            <>
              <span className="animate-spin text-lg">⏳</span>
              Processing…
            </>
          ) : (
            <>🔒 Confirm &amp; Pay ${total.toFixed(2)}</>
          )}
        </button>
      </div>
    </div>
  );
}

// ─── STEP 4: Review Draft ────────────────────────────────────────────────────
function Step4({
  data,
  setData,
  onNext,
  onBack,
}: {
  data: FormData;
  setData: (d: Partial<FormData>) => void;
  onNext: () => void;
  onBack: () => void;
}) {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-[#1b3a6b] mb-1" style={{ fontFamily: "var(--font-playfair)" }}>
          Review Your Draft Translation
        </h2>
        <p className="text-[#6b7280] text-sm">
          Your translator has completed a draft. Review it and approve or request revisions.
        </p>
      </div>

      {/* Simulated draft preview */}
      <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
        <div className="flex items-center justify-between px-5 py-3 bg-[#f9f8f6] border-b border-gray-100">
          <div className="flex items-center gap-2">
            <span className="text-lg">📄</span>
            <span className="font-medium text-sm text-[#1b3a6b]">
              {data.files[0]?.name ?? "document.pdf"} — {data.targetLanguage} translation (draft)
            </span>
          </div>
          <span className="text-xs bg-[#c8973a]/15 text-[#c8973a] font-semibold px-3 py-1 rounded-full">
            Draft Ready
          </span>
        </div>
        <div className="p-6">
          <div className="bg-[#f9f8f6] rounded-xl p-5 text-sm text-[#374151] leading-relaxed font-mono border border-dashed border-gray-200">
            <p className="text-[#9ca3af] mb-3 text-xs italic">[Simulated translation preview — actual draft will appear here]</p>
            <p>
              This is a certified translation of the submitted document from{" "}
              <strong>{data.sourceLanguage || "source language"}</strong> into{" "}
              <strong>{data.targetLanguage || "target language"}</strong>.
            </p>
            <p className="mt-3">
              I, Christel Ziade, certified translator, hereby certify that this is an accurate and
              complete translation of the original document to the best of my knowledge and ability.
            </p>
            <p className="mt-3 text-[#9ca3af]">
              [Translation content] … [Official seal &amp; declaration attached]
            </p>
          </div>
        </div>
      </div>

      {/* Side-by-side note */}
      <div className="bg-[#1b3a6b]/8 rounded-xl p-4 text-sm text-[#1b3a6b]">
        <p>
          <strong>Tip:</strong> In the full portal, you&apos;ll see the source and translated documents side-by-side.
          You can highlight sections and leave inline comments.
        </p>
      </div>

      {/* Revision notes */}
      <Field label="Revision Notes (Optional)">
        <textarea
          rows={3}
          value={data.reviewNotes}
          onChange={(e) => setData({ reviewNotes: e.target.value })}
          placeholder="e.g. Please use Département instead of Service in paragraph 2…"
          className="input-field resize-none"
        />
      </Field>

      <div className="flex gap-3 pt-2">
        <button onClick={onBack} className="flex-1 py-4 bg-white border border-gray-200 text-[#6b7280] font-semibold rounded-xl hover:bg-gray-50 transition-colors">
          ← Back
        </button>
        <button
          onClick={onNext}
          className="flex-[2] py-4 bg-[#c8973a] text-white font-bold rounded-xl hover:bg-[#b8872a] transition-colors shadow-sm"
        >
          Accept Draft &amp; Finalize →
        </button>
      </div>
    </div>
  );
}

// ─── STEP 5: Delivery ────────────────────────────────────────────────────────
function Step5({ data }: { data: FormData }) {
  return (
    <div className="text-center space-y-8">
      {/* Success animation */}
      <div className="flex justify-center">
        <div className="w-24 h-24 rounded-full bg-green-100 flex items-center justify-center text-5xl animate-bounce">
          🎉
        </div>
      </div>

      <div>
        <h2
          className="text-3xl font-bold text-[#1b3a6b] mb-2"
          style={{ fontFamily: "var(--font-playfair)" }}
        >
          Translation Ready!
        </h2>
        <p className="text-[#6b7280]">
          Your certified translation has been finalized and is ready to download.
        </p>
      </div>

      {/* Download card */}
      <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm max-w-sm mx-auto">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 rounded-xl bg-[#1b3a6b]/8 flex items-center justify-center text-2xl">
            📜
          </div>
          <div className="text-left">
            <div className="font-bold text-[#1b3a6b] text-sm">Certified Translation</div>
            <div className="text-xs text-[#9ca3af]">{data.sourceLanguage} → {data.targetLanguage}</div>
          </div>
        </div>
        <div className="space-y-2 text-sm text-[#6b7280] mb-5">
          <div className="flex items-center justify-between">
            <span>Status</span>
            <span className="text-green-600 font-semibold flex items-center gap-1">✓ Certified</span>
          </div>
          <div className="flex items-center justify-between">
            <span>Includes</span>
            <span className="font-medium text-[#1b3a6b]">Official seal &amp; declaration</span>
          </div>
          <div className="flex items-center justify-between">
            <span>Delivered to</span>
            <span className="font-medium text-[#1b3a6b]">{data.email}</span>
          </div>
        </div>
        <button className="w-full py-3 bg-[#1b3a6b] text-white font-bold rounded-xl hover:bg-[#0f2548] transition-colors shadow-sm">
          ⬇ Download Translation
        </button>
      </div>

      {/* Physical copy options */}
      <div className="grid grid-cols-2 gap-4 max-w-sm mx-auto">
        <div className="bg-[#f9f8f6] rounded-xl p-4 border border-gray-100">
          <div className="text-2xl mb-2">📮</div>
          <div className="font-semibold text-[#1b3a6b] text-sm">Mail Delivery</div>
          <div className="text-xs text-[#9ca3af]">Delivered to your address</div>
        </div>
        <div className="bg-[#f9f8f6] rounded-xl p-4 border border-gray-100">
          <div className="text-2xl mb-2">🤝</div>
          <div className="font-semibold text-[#1b3a6b] text-sm">In-Person Pickup</div>
          <div className="text-xs text-[#9ca3af]">Schedule a convenient time</div>
        </div>
      </div>

      <div className="pt-4">
        <Link
          href="/"
          className="inline-block px-8 py-3 bg-[#c8973a] text-white font-bold rounded-xl hover:bg-[#b8872a] transition-colors shadow-md"
        >
          Back to Home
        </Link>
        <p className="text-xs text-[#9ca3af] mt-4">
          A confirmation email has been sent to{" "}
          <strong className="text-[#6b7280]">{data.email}</strong>.
          Contact us at contact@wewrite.ca if you have questions.
        </p>
      </div>
    </div>
  );
}

// ─── Field wrapper ───────────────────────────────────────────────────────────
function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="block text-xs font-semibold text-[#374151] mb-1.5">{label}</label>
      {children}
    </div>
  );
}

// ─── Main client component ───────────────────────────────────────────────────
const defaultData: FormData = {
  email: "",
  firstName: "",
  lastName: "",
  phone: "",
  files: [],
  sourceLanguage: "",
  targetLanguage: "",
  purpose: "",
  notes: "",
  deliveryOption: "standard",
  paymentMethod: "card",
  cardNumber: "",
  cardExpiry: "",
  cardCvc: "",
  cardName: "",
  reviewNotes: "",
};

export default function TranslateClient() {
  const [step, setStep] = useState<Step>(1);
  const [data, setDataState] = useState<FormData>(defaultData);

  const setData = (partial: Partial<FormData>) =>
    setDataState((prev) => ({ ...prev, ...partial }));

  const next = () => setStep((s) => Math.min(5, s + 1) as Step);
  const back = () => setStep((s) => Math.max(1, s - 1) as Step);

  // Portal benefits for the info sidebar
  const benefits = [
    { icon: "🔒", text: "End-to-end encrypted file uploads" },
    { icon: "📡", text: "Real-time status updates at every step" },
    { icon: "📁", text: "All documents organized in one place" },
    { icon: "💬", text: "Direct secure messaging with your translator" },
    { icon: "✅", text: "Review & approve your draft before final delivery" },
  ];

  return (
    <>
      {/* ─── PAGE HEADER ─────────────────────────────────────────── */}
      <section className="relative pt-32 pb-16 bg-navy-gradient overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-white/5 -translate-y-1/2 translate-x-1/3" />
        <div className="relative max-w-4xl mx-auto px-6 text-center">
          <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-4 py-1.5 mb-6">
            <span className="text-sm text-white/90 font-medium">Secure Portal</span>
          </div>
          <h1
            className="text-5xl md:text-6xl font-bold text-white mb-4"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            Start Your{" "}
            <span className="text-gradient">Translation</span>
          </h1>
          <p className="text-white/70 text-base max-w-xl mx-auto">
            Upload your documents, receive a quote, and get your certified
            translation — all from one secure place.
          </p>
        </div>
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 60" fill="none">
            <path d="M0 60L1440 60L1440 20C1200 50 960 60 720 40C480 20 240 0 0 20L0 60Z" fill="#f9f8f6" />
          </svg>
        </div>
      </section>

      {/* ─── MAIN CONTENT ────────────────────────────────────────── */}
      <section className="py-16 bg-[#f9f8f6]">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Form panel */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm">
                <StepBar current={step} />

                {step === 1 && <Step1 data={data} setData={setData} onNext={next} />}
                {step === 2 && <Step2 data={data} setData={setData} onNext={next} onBack={back} />}
                {step === 3 && <Step3 data={data} setData={setData} onNext={next} onBack={back} />}
                {step === 4 && <Step4 data={data} setData={setData} onNext={next} onBack={back} />}
                {step === 5 && <Step5 data={data} />}
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-5">
              {/* Portal benefits */}
              <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
                <h3 className="font-bold text-[#1b3a6b] mb-1" style={{ fontFamily: "var(--font-playfair)" }}>
                  Why Our Portal?
                </h3>
                <p className="text-[#9ca3af] text-xs mb-5">
                  More secure and organized than email or WhatsApp
                </p>
                <ul className="space-y-3">
                  {benefits.map((b) => (
                    <li key={b.text} className="flex items-start gap-3">
                      <span className="text-lg flex-shrink-0">{b.icon}</span>
                      <span className="text-sm text-[#374151]">{b.text}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Process mini overview */}
              <div className="bg-navy-gradient rounded-2xl p-6 text-white">
                <h3 className="font-bold mb-4" style={{ fontFamily: "var(--font-playfair)" }}>
                  5-Step Process
                </h3>
                <ol className="space-y-3">
                  {[
                    "Upload your documents",
                    "Receive your itemized quote",
                    "Pay securely online",
                    "Review the draft",
                    "Download your translation",
                  ].map((s, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <span
                        className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 ${
                          step > i + 1
                            ? "bg-[#c8973a] text-white"
                            : step === i + 1
                            ? "bg-white text-[#1b3a6b]"
                            : "bg-white/20 text-white/60"
                        }`}
                      >
                        {step > i + 1 ? "✓" : i + 1}
                      </span>
                      <span
                        className={`text-sm ${
                          step === i + 1 ? "text-white font-semibold" : "text-white/60"
                        }`}
                      >
                        {s}
                      </span>
                    </li>
                  ))}
                </ol>
              </div>

              {/* Contact */}
              <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
                <h3 className="font-bold text-[#1b3a6b] text-sm mb-3">Need Help?</h3>
                <p className="text-[#9ca3af] text-xs mb-4">
                  Questions about the process? We&apos;re here to help.
                </p>
                <a
                  href="mailto:contact@wewrite.ca"
                  className="block text-center py-2.5 border border-[#1b3a6b] text-[#1b3a6b] text-sm font-semibold rounded-lg hover:bg-[#1b3a6b] hover:text-white transition-colors"
                >
                  📧 contact@wewrite.ca
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── FAQ ─────────────────────────────────────────────────── */}
      {step < 5 && (
        <section className="py-16 bg-white">
          <div className="max-w-3xl mx-auto px-6">
            <div className="text-center mb-10">
              <h2 className="text-3xl font-bold text-[#1b3a6b]" style={{ fontFamily: "var(--font-playfair)" }}>
                Common Questions
              </h2>
            </div>
            <div className="space-y-4">
              {[
                { q: "Is my personal information safe?", a: "Yes. All files are transmitted with encryption and stored behind a secure login — far safer than email or messaging apps." },
                { q: "What file formats can I upload?", a: "We accept PDF, JPG, PNG, DOCX, and DOC files. For best results, upload clear scans or high-quality photos of your documents." },
                { q: "How long does a certified translation take?", a: "Standard: 3–5 business days. Priority: 1–2 days. Rush: same day or within 24 hours, subject to availability." },
                { q: "Can I request changes after reviewing the draft?", a: "Yes. In Step 4 you can leave detailed revision notes. Minor adjustments are included at no extra cost." },
                { q: "Do I need to create an account?", a: "No account needed to start. Simply enter your email to access your private translation dashboard." },
              ].map((faq) => (
                <div key={faq.q} className="bg-[#f9f8f6] rounded-xl p-5 border border-gray-100">
                  <h4 className="font-bold text-[#1b3a6b] text-sm mb-2">{faq.q}</h4>
                  <p className="text-[#6b7280] text-sm">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
