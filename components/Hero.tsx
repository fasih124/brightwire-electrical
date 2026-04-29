import Image from "next/image";
import { Shield, Zap, Clock, Phone } from "lucide-react";

const trustBadges = [
  { icon: Shield, label: "NICEIC Approved" },
  { icon: Zap, label: "OZEV EV Installer" },
  { icon: Clock, label: "Same Day Available" },
];

export default function Hero() {
  return (
    <section className="bg-white min-h-[90vh] flex items-center">
      <div className="max-w-7xl mx-auto px-4 py-16 w-full">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-10 items-center">
          {/* ── Left Column (text) — 60% ── */}
          <div className="md:col-span-3 flex flex-col gap-6">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-brand-yellow/10 border border-brand-yellow/30 text-brand-black text-sm font-semibold px-3 py-1.5 rounded-full w-fit">
              <Zap size={14} className="text-brand-yellow" fill="#fbbf24" />
              NICEIC Approved Since 2009
            </div>

            {/* H1 */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-text-primary leading-tight tracking-tight">
              Brighton&apos;s Trusted{" "}
              <span className="text-brand-yellow">Electrician</span> —{" "}
              <br className="hidden sm:block" />
              Emergency Call Out &amp; EV Charger Installation
            </h1>

            {/* Subheadline */}
            <p className="text-lg sm:text-xl text-text-secondary leading-relaxed max-w-xl">
              NICEIC approved since 2009. Fixed price quotes. No hidden charges.
              Covering{" "}
              <span className="text-text-primary font-semibold">
                Brighton, Hove and East Sussex
              </span>
              .
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <a
                href="tel:01273946123"
                aria-label="Emergency electrician — call 01273 946 0123 now"
                className="flex items-center justify-center gap-2 bg-brand-yellow text-brand-black font-bold px-6 py-4 rounded text-base hover:bg-amber-400 transition-colors min-h-13 shadow-md"
              >
                <Phone size={18} />
                Emergency: 01273 946 0123
              </a>
              <a
                href="#contact"
                className="flex items-center justify-center gap-2 border-2 border-brand-black text-brand-black font-bold px-6 py-4 rounded text-base hover:bg-brand-black hover:text-white transition-colors min-h-13"
              >
                Get Free Quote →
              </a>
            </div>

            {/* Trust Badges */}
            <div className="flex flex-wrap gap-4 pt-2">
              {trustBadges.map(({ icon: Icon, label }) => (
                <div
                  key={label}
                  className="flex items-center gap-2 bg-surface border border-border px-4 py-2.5 rounded text-sm font-semibold text-text-primary"
                >
                  <Icon size={16} className="text-brand-yellow" />
                  {label}
                </div>
              ))}
            </div>
          </div>

          {/* ── Right Column (image) — 40% — hidden on mobile ── */}
          <div className="hidden md:block md:col-span-2 relative">
            {/* Yellow accent block behind image */}
            <div className="absolute -top-4 -right-4 w-full h-full bg-brand-yellow rounded-2xl" />

            {/* Image */}
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <Image
                // src="https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=800&q=80"
                src="/images/electrician-hero.webp"
                alt="BrightWire electrician installing a consumer unit in a Brighton home"
                width={800}
                height={900}
                fetchPriority="high"
                priority
                className="w-full h-130 object-cover"
              />

              {/* Yellow tint overlay */}
              <div className="absolute inset-0 bg-brand-yellow/10 mix-blend-multiply" />

              {/* Floating badge on image */}
              <div className="absolute bottom-5 left-5 bg-brand-black/90 backdrop-blur-sm text-white px-4 py-3 rounded-lg">
                <p className="text-brand-yellow font-bold text-sm">
                  ⚡ OZEV Grant Available
                </p>
                <p className="text-white text-xs mt-0.5">
                  Save up to £350 on EV charger installation
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
