import { Phone, FileText, Zap } from "lucide-react";

export default function FinalCTA() {
  return (
    <section className="bg-brand-yellow py-20 px-4">
      <div className="max-w-4xl mx-auto text-center flex flex-col items-center gap-8">
        {/* Icon */}
        <div className="w-16 h-16 bg-brand-black rounded-2xl flex items-center justify-center shadow-lg">
          <Zap size={30} className="text-brand-yellow" fill="#fbbf24" />
        </div>

        {/* Headline */}
        <div className="flex flex-col gap-3">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-brand-black leading-tight">
            Need An Electrician in Brighton?
          </h2>
          <p className="text-brand-black/70 text-lg max-w-xl mx-auto leading-relaxed">
            Fixed prices. No call-out charge. NICEIC approved. Emergency
            call-outs available across Brighton, Hove and East Sussex.
          </p>
        </div>

        {/* Trust row */}
        <div className="flex flex-wrap items-center justify-center gap-3">
          {[
            "NICEIC Approved",
            "Fixed Price Quotes",
            "No Call-Out Charge",
            "OZEV EV Installer",
          ].map((badge) => (
            <span
              key={badge}
              className="bg-brand-black/10 text-brand-black text-sm font-semibold px-4 py-2 rounded-full border border-brand-black/20"
            >
              {badge}
            </span>
          ))}
        </div>

        {/* CTA buttons */}
        <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
          <a
            href="tel:01273946123"
            aria-label="Call BrightWire Electrical on 01273 946 0123"
            className="flex items-center justify-center gap-2 bg-brand-black text-white font-bold px-8 py-4 rounded text-base hover:bg-[#333] transition-colors min-h-13 shadow-md"
          >
            <Phone size={18} />
            01273 946 0123
          </a>
          <a
            href="#contact"
            className="flex items-center justify-center gap-2 border-2 border-brand-black text-brand-black font-bold px-8 py-4 rounded text-base hover:bg-brand-black hover:text-white transition-colors min-h-13"
          >
            <FileText size={18} />
            Get Free Quote
          </a>
        </div>

        {/* Small reassurance */}
        <p className="text-brand-black/60 text-sm">
          We call back within 2 hours. Emergency same day availability.
        </p>
      </div>
    </section>
  );
}
