import {
  Zap,
  Box,
  Car,
  Cable,
  FileText,
  Bell,
  Sun,
  Building2,
} from "lucide-react";

const services = [
  {
    icon: Zap,
    title: "Emergency Repairs",
    description:
      "Power out? Sparking socket? We respond fast across Brighton and Hove.",
    highlight: false,
    badge: null,
  },
  {
    icon: Box,
    title: "Consumer Unit Replacement",
    description:
      "Old fuse box? Upgrade to a safe modern consumer unit. Fully certified.",
    highlight: false,
    badge: null,
  },
  {
    icon: Car,
    title: "EV Charger Installation",
    description:
      "Government approved installer. We handle the OZEV grant application for you.",
    highlight: true,
    badge: "OZEV Grant Available",
  },
  {
    icon: Cable,
    title: "Full Rewiring",
    description:
      "Complete house rewires for older Brighton properties. Fully certified.",
    highlight: false,
    badge: null,
  },
  {
    icon: FileText,
    title: "EICR Certificate",
    description:
      "Electrical safety reports for landlords and homeowners across East Sussex.",
    highlight: false,
    badge: null,
  },
  {
    icon: Bell,
    title: "Smoke Alarms",
    description:
      "Installation of interlinked smoke and carbon monoxide alarms throughout your property.",
    highlight: false,
    badge: null,
  },
  {
    icon: Sun,
    title: "Solar Connection",
    description:
      "Connect your solar panels to your home electrical system. Certified and safe.",
    highlight: false,
    badge: null,
  },
  {
    icon: Building2,
    title: "Commercial Work",
    description:
      "Electrical work for shops, offices and small businesses across Brighton.",
    highlight: false,
    badge: null,
  },
];

export default function Services() {
  return (
    <section id="services" className="bg-surface py-20 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <p className="text-brand-yellow font-semibold text-sm uppercase tracking-widest mb-2">
            What We Do
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-text-primary">
            Electrical Services in Brighton &amp; East Sussex
          </h2>
          <p className="text-text-secondary mt-3 max-w-xl mx-auto text-base">
            From emergency call-outs to planned installations — NICEIC approved
            work with fixed prices and no hidden charges.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {services.map(
            ({ icon: Icon, title, description, highlight, badge }) => (
              <div
                key={title}
                className={`
                relative flex flex-col gap-4 p-6 rounded-xl border-2 transition-shadow hover:shadow-lg
                ${
                  highlight
                    ? "bg-brand-black border-brand-yellow text-white"
                    : "bg-white border-border text-text-primary"
                }
              `}
              >
                {/* Badge */}
                {badge && (
                  <span className="absolute -top-3 left-4 bg-brand-yellow text-brand-black text-xs font-bold px-3 py-1 rounded-full">
                    {badge}
                  </span>
                )}

                {/* Icon */}
                <div
                  className={`
                  w-11 h-11 rounded-lg flex items-center justify-center
                  ${highlight ? "bg-brand-yellow/20" : "bg-brand-yellow/10"}
                `}
                >
                  <Icon size={22} className="text-brand-yellow" />
                </div>

                {/* Text */}
                <div className="flex flex-col gap-1.5">
                  <h3
                    className={`font-bold text-base ${
                      highlight ? "text-white" : "text-text-primary"
                    }`}
                  >
                    {title}
                  </h3>
                  <p
                    className={`text-sm leading-relaxed ${
                      highlight ? "text-[#d1d5db]" : "text-text-secondary"
                    }`}
                  >
                    {description}
                  </p>
                </div>

                {/* CTA link */}
                <a
                  href="#contact"
                  className={`mt-auto text-sm font-semibold flex items-center gap-1 hover:gap-2 transition-all ${
                    highlight ? "text-brand-yellow" : "text-brand-black"
                  }`}
                >
                  Get a quote →
                </a>
              </div>
            ),
          )}
        </div>
      </div>
    </section>
  );
}
