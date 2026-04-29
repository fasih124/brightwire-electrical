import { CheckCircle, Zap } from "lucide-react";

const steps = [
  {
    number: "01",
    title: "Tell us your electric vehicle make",
    description:
      "Just let us know your EV model when you get in touch. We do the rest.",
  },
  {
    number: "02",
    title: "We check your eligibility — takes 5 minutes",
    description:
      "We verify your OZEV grant eligibility quickly over the phone. No paperwork from you.",
  },
  {
    number: "03",
    title: "Grant deducted from your final invoice",
    description:
      "Up to £350 is taken straight off your installation bill. You never handle the grant yourself.",
  },
];

export default function EVChargerSection() {
  return (
    <section
      id="ev-charging"
      className="bg-brand-black py-20 px-4 relative overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-brand-yellow/5 rounded-full -translate-y-1/2 translate-x-1/2 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-brand-blue/5 rounded-full translate-y-1/2 -translate-x-1/2 pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 bg-brand-yellow/10 border border-brand-yellow/20 px-4 py-2 rounded-full mb-4">
            <Zap size={15} className="text-brand-yellow" fill="#fbbf24" />
            <span className="text-brand-yellow text-sm font-semibold tracking-wide">
              OZEV Approved Installer
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-brand-yellow leading-tight">
            Get Up To £350 Off Your EV Charger
          </h2>

          <p className="text-[#d1d5db] mt-4 max-w-2xl mx-auto text-lg leading-relaxed">
            The UK Government&apos;s OZEV scheme covers up to{" "}
            <span className="text-white font-semibold">
              £350 of your home EV charger installation cost.
            </span>{" "}
            BrightWire is an approved installer — we handle every step of the
            application for you.
          </p>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {steps.map(({ number, title, description }) => (
            <div
              key={number}
              className="relative bg-white/5 border border-white/10 rounded-xl p-7 flex flex-col gap-4 hover:border-brand-yellow/40 transition-colors"
            >
              {/* Step number */}
              <span className="text-5xl font-extrabold text-brand-yellow/20 leading-none select-none">
                {number}
              </span>

              {/* Check + title */}
              <div className="flex items-start gap-3">
                <CheckCircle
                  size={20}
                  className="text-brand-yellow mt-0.5 shrink-0"
                />
                <h3 className="text-white font-bold text-base leading-snug">
                  {title}
                </h3>
              </div>

              {/* Description */}
              <p className="text-[#9ca3af] text-sm leading-relaxed">
                {description}
              </p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="flex flex-col items-center gap-3">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 bg-brand-yellow text-brand-black font-bold px-8 py-4 rounded text-base hover:bg-amber-400 transition-colors min-h-13 shadow-lg"
          >
            Check EV Grant Eligibility →
          </a>
          <p className="text-text-secondary text-sm text-center max-w-sm">
            Grant only available through approved installers like BrightWire. We
            are fully OZEV registered.
          </p>
        </div>
      </div>
    </section>
  );
}
