"use client";

import { useState } from "react";
import { Phone, CheckCircle, AlertCircle } from "lucide-react";

type FormState = "idle" | "submitting" | "success" | "error";

const services = [
  "Emergency Repair (today)",
  "Consumer Unit / Fuse Box Upgrade",
  "EV Charger Installation",
  "Full / Partial Rewiring",
  "EICR Certificate",
  "Smoke Alarm Installation",
  "Solar Panel Connection",
  "Commercial Electrical",
  "Not sure — need advice first",
];

const propertyTypes = [
  "Residential — own home",
  "Residential — rental property",
  "Commercial / Business",
];

const callTimes = [
  "As soon as possible",
  "Morning (8am to 1pm)",
  "Afternoon (1pm to 6pm)",
  "Evening (6pm to 8pm)",
];

export default function CallbackForm() {
  const [formState, setFormState] = useState<FormState>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const formId = process.env.NEXT_PUBLIC_FORMSPREE_ID;

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!formId) {
      setErrorMessage("Form is not configured. Please call us directly.");
      setFormState("error");
      return;
    }

    setFormState("submitting");

    const form = e.currentTarget;
    const data = new FormData(form);

    try {
      const res = await fetch(`https://formspree.io/f/${formId}`, {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      });

      if (res.ok) {
        setFormState("success");
        form.reset();
      } else {
        const json = await res.json();
        setErrorMessage(
          json?.errors?.[0]?.message ||
            "Something went wrong. Please try again.",
        );
        setFormState("error");
      }
    } catch {
      setErrorMessage("Network error. Please call us directly.");
      setFormState("error");
    }
  }

  return (
    <section id="contact" className="bg-surface py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* ── Left — text ── */}
          <div className="flex flex-col gap-6">
            <div>
              <p className="text-brand-yellow font-semibold text-sm uppercase tracking-widest mb-2">
                Free Quote
              </p>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-text-primary">
                Get a Fixed Price Quote Today
              </h2>
              <p className="text-text-secondary mt-3 text-base leading-relaxed">
                Fill in the form and we will call you back within 2 hours. All
                quotes are free, fixed price and with no obligation.
              </p>
            </div>

            {/* Contact details */}
            <div className="flex flex-col gap-4">
              <a
                href="tel:01273946123"
                className="flex items-center gap-3 group"
                aria-label="Call BrightWire on 01273 946 0123"
              >
                <div className="w-11 h-11 bg-brand-yellow rounded-lg flex items-center justify-center shrink-0">
                  <Phone size={18} className="text-brand-black" />
                </div>
                <div>
                  <p className="text-xs text-text-secondary font-medium">
                    Call us directly
                  </p>
                  <p className="text-text-primary font-bold text-lg group-hover:text-brand-yellow transition-colors">
                    01273 946 0123
                  </p>
                </div>
              </a>

              <div className="flex flex-col gap-2 bg-brand-black rounded-xl p-5 border border-brand-yellow/20">
                <p className="text-brand-yellow font-bold text-sm">
                  ⚡ EV Charger Grant Available
                </p>
                <p className="text-[#d1d5db] text-sm leading-relaxed">
                  Select EV Charger Installation in the form and we will check
                  your OZEV grant eligibility — up to £350 off.
                </p>
              </div>

              <div className="flex flex-col gap-2 pt-2">
                {[
                  "Free fixed price quote",
                  "No call-out charges",
                  "NICEIC approved engineers",
                  "Response within 2 hours",
                ].map((point) => (
                  <div key={point} className="flex items-center gap-2">
                    <CheckCircle size={16} className="text-success shrink-0" />
                    <span className="text-[#374151] text-sm font-medium">
                      {point}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* ── Right — form ── */}
          <div className="bg-white rounded-2xl border border-border shadow-sm p-7">
            {/* Success state */}
            {formState === "success" ? (
              <div className="flex flex-col items-center text-center gap-4 py-10">
                <div className="w-16 h-16 bg-success/10 rounded-full flex items-center justify-center">
                  <CheckCircle size={36} className="text-success" />
                </div>
                <h3 className="text-xl font-extrabold text-text-primary">
                  Quote Request Received
                </h3>
                <p className="text-text-secondary text-sm leading-relaxed max-w-xs">
                  We will call you back within 2 hours during business hours.
                </p>
                <div className="bg-surface border border-border rounded-lg px-5 py-4 w-full">
                  <p className="text-[#374151] text-sm font-medium">
                    Need us sooner?
                  </p>
                  <a
                    href="tel:01273946123"
                    className="flex items-center justify-center gap-2 mt-2 bg-brand-yellow text-brand-black font-bold px-4 py-3 rounded text-sm hover:bg-amber-400 transition-colors min-h-11"
                  >
                    <Phone size={15} />
                    Emergency: 01273 946 0123
                  </a>
                </div>
                <button
                  onClick={() => setFormState("idle")}
                  className="text-sm text-text-secondary underline hover:text-text-primary transition-colors"
                >
                  Submit another request
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                {/* Error banner */}
                {formState === "error" && (
                  <div className="flex items-start gap-3 bg-red-50 border border-red-200 rounded-lg px-4 py-3">
                    <AlertCircle
                      size={18}
                      className="text-red-500 mt-0.5 shrink-0"
                    />
                    <p className="text-red-700 text-sm">{errorMessage}</p>
                  </div>
                )}

                {/* Row 1 — Name + Phone */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="name"
                      className="text-sm font-semibold text-[#374151]"
                    >
                      Full Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      placeholder="John Smith"
                      className="border border-border rounded-lg px-4 py-3 text-base text-text-primary placeholder:text-[#9ca3af] focus:outline-none focus:border-brand-yellow focus:ring-2 focus:ring-brand-yellow/20 transition-colors min-h-12"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="phone"
                      className="text-sm font-semibold text-[#374151]"
                    >
                      Phone Number <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      required
                      placeholder="07700 900123"
                      className="border border-border rounded-lg px-4 py-3 text-base text-text-primary placeholder:text-[#9ca3af] focus:outline-none focus:border-brand-yellow focus:ring-2 focus:ring-brand-yellow/20 transition-colors min-h-12"
                    />
                  </div>
                </div>

                {/* Row 2 — Postcode */}
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="postcode"
                    className="text-sm font-semibold text-[#374151]"
                  >
                    Postcode <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="postcode"
                    name="postcode"
                    type="text"
                    required
                    placeholder="BN1 1AA"
                    className="border border-border rounded-lg px-4 py-3 text-base text-text-primary placeholder:text-[#9ca3af] focus:outline-none focus:border-brand-yellow focus:ring-2 focus:ring-brand-yellow/20 transition-colors min-h-12 max-w-50"
                  />
                </div>

                {/* Row 3 — Service */}
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="service"
                    className="text-sm font-semibold text-[#374151]"
                  >
                    Service Required <span className="text-red-500">*</span>
                  </label>
                  <select
                    id="service"
                    name="service"
                    required
                    defaultValue=""
                    className="border border-border rounded-lg px-4 py-3 text-base text-text-primary focus:outline-none focus:border-brand-yellow focus:ring-2 focus:ring-brand-yellow/20 transition-colors min-h-12 bg-white"
                  >
                    <option value="" disabled>
                      Select a service...
                    </option>
                    {services.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Row 4 — Property type */}
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="property"
                    className="text-sm font-semibold text-[#374151]"
                  >
                    Property Type <span className="text-red-500">*</span>
                  </label>
                  <select
                    id="property"
                    name="property"
                    required
                    defaultValue=""
                    className="border border-border rounded-lg px-4 py-3 text-base text-text-primary focus:outline-none focus:border-brand-yellow focus:ring-2 focus:ring-brand-yellow/20 transition-colors min-h-12 bg-white"
                  >
                    <option value="" disabled>
                      Select property type...
                    </option>
                    {propertyTypes.map((p) => (
                      <option key={p} value={p}>
                        {p}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Row 5 — Best time */}
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="calltime"
                    className="text-sm font-semibold text-[#374151]"
                  >
                    Best Time to Call <span className="text-red-500">*</span>
                  </label>
                  <select
                    id="calltime"
                    name="calltime"
                    required
                    defaultValue=""
                    className="border border-border rounded-lg px-4 py-3 text-base text-text-primary focus:outline-none focus:border-brand-yellow focus:ring-2 focus:ring-brand-yellow/20 transition-colors min-h-12 bg-white"
                  >
                    <option value="" disabled>
                      Select best time...
                    </option>
                    {callTimes.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  disabled={formState === "submitting"}
                  className="w-full flex items-center justify-center gap-2 bg-brand-yellow text-brand-black font-bold px-6 py-4 rounded-lg text-base hover:bg-amber-400 transition-colors min-h-13 shadow-md disabled:opacity-60 disabled:cursor-not-allowed mt-1"
                >
                  {formState === "submitting" ? (
                    <>
                      <span className="w-4 h-4 border-2 border-brand-black/30 border-t-brand-black rounded-full animate-spin" />
                      Sending...
                    </>
                  ) : (
                    "Request Free Quote →"
                  )}
                </button>

                <p className="text-xs text-[#9ca3af] text-center">
                  We will call you within 2 hours. Emergency?{" "}
                  <a
                    href="tel:01273946123"
                    className="text-brand-black font-semibold hover:text-brand-yellow transition-colors"
                  >
                    Call 01273 946 0123
                  </a>
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
