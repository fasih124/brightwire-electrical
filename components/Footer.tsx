import { Zap, Phone, Mail, MapPin, Clock, ShieldCheck } from "lucide-react";

const serviceLinks = [
  { label: "Emergency Electrical Repairs", href: "#services" },
  { label: "Consumer Unit Replacement", href: "#services" },
  { label: "EV Charger Installation", href: "#ev-charging" },
  { label: "Full & Partial Rewiring", href: "#services" },
  { label: "EICR Certificates", href: "#services" },
  { label: "Smoke Alarm Installation", href: "#services" },
  { label: "Solar Panel Connection", href: "#services" },
  { label: "Commercial Electrical Work", href: "#services" },
];

const grantLinks = [
  { label: "EV Charger Grant Overview", href: "#ev-charging" },
  { label: "How the OZEV Scheme Works", href: "#ev-charging" },
  { label: "Check Your Eligibility", href: "#contact" },
  { label: "Book an OZEV Installation", href: "#contact" },
];

export default function Footer() {
  return (
    <footer className="bg-brand-black text-white">
      {/* Main footer grid */}
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Column 1 — Brand */}
          <div className="flex flex-col gap-5">
            {/* Logo */}
            <a
              href="/"
              className="flex items-center gap-2 font-bold text-xl w-fit"
              aria-label="BrightWire Electrical — Home"
            >
              <span className="bg-brand-yellow rounded p-1">
                <Zap size={20} className="text-brand-black" fill="#1a1a1a" />
              </span>
              <span>
                Bright<span className="text-brand-yellow">Wire</span>
              </span>
            </a>

            <p className="text-[#9ca3af] text-sm leading-relaxed">
              NICEIC approved electricians serving Brighton, Hove and East
              Sussex since 2009. Fixed prices. No hidden charges.
            </p>

            {/* NICEIC badge */}
            <div className="flex items-start gap-3 bg-white/5 border border-white/10 rounded-lg px-4 py-3">
              <ShieldCheck
                size={18}
                className="text-brand-yellow mt-0.5 shrink-0"
              />
              <div>
                <p className="text-white text-xs font-bold">
                  NICEIC Approved Contractor
                </p>
                <p className="text-text-secondary text-xs mt-0.5">
                  Reg: NICEIC123456
                </p>
                <p className="text-text-secondary text-xs mt-0.5">
                  Fully insured. All work certified.
                </p>
              </div>
            </div>
          </div>

          {/* Column 2 — Services */}
          <div className="flex flex-col gap-4">
            <h3 className="text-white font-bold text-sm uppercase tracking-widest">
              Our Services
            </h3>
            <ul className="flex flex-col gap-2.5">
              {serviceLinks.map(({ label, href }) => (
                <li key={label}>
                  <a
                    href={href}
                    className="text-[#9ca3af] text-sm hover:text-brand-yellow transition-colors"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 — EV Grant */}
          <div className="flex flex-col gap-4">
            <h3 className="text-white font-bold text-sm uppercase tracking-widest">
              EV Charger Grant
            </h3>
            <ul className="flex flex-col gap-2.5">
              {grantLinks.map(({ label, href }) => (
                <li key={label}>
                  <a
                    href={href}
                    className="text-[#9ca3af] text-sm hover:text-brand-yellow transition-colors"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>

            {/* Grant highlight box */}
            <div className="bg-brand-yellow/10 border border-brand-yellow/20 rounded-lg px-4 py-3 mt-2">
              <p className="text-brand-yellow text-xs font-bold mb-1">
                ⚡ Up to £350 Off
              </p>
              <p className="text-[#9ca3af] text-xs leading-relaxed">
                OZEV grant available through BrightWire — approved installer.
              </p>
            </div>
          </div>

          {/* Column 4 — Contact */}
          <div className="flex flex-col gap-4">
            <h3 className="text-white font-bold text-sm uppercase tracking-widest">
              Contact Us
            </h3>
            <ul className="flex flex-col gap-4">
              <li>
                <a
                  href="tel:01273946123"
                  aria-label="Call BrightWire on 01273 946 0123"
                  className="flex items-start gap-3 group"
                >
                  <Phone
                    size={15}
                    className="text-brand-yellow mt-0.5 shrink-0"
                  />
                  <div>
                    <p className="text-white text-sm font-semibold group-hover:text-brand-yellow transition-colors">
                      01273 946 0123
                    </p>
                    <p className="text-text-secondary text-xs">
                      Emergency line available
                    </p>
                  </div>
                </a>
              </li>

              <li>
                <a
                  href="mailto:hello@brightwire.co.uk"
                  className="flex items-start gap-3 group"
                >
                  <Mail
                    size={15}
                    className="text-brand-yellow mt-0.5 shrink-0"
                  />
                  <span className="text-[#9ca3af] text-sm group-hover:text-brand-yellow transition-colors">
                    hello@brightwire.co.uk
                  </span>
                </a>
              </li>

              <li className="flex items-start gap-3">
                <MapPin
                  size={15}
                  className="text-brand-yellow mt-0.5 shrink-0"
                />
                <span className="text-[#9ca3af] text-sm">
                  Brighton and Hove, East Sussex
                </span>
              </li>

              <li className="flex items-start gap-3">
                <Clock
                  size={15}
                  className="text-brand-yellow mt-0.5 shrink-0"
                />
                <div>
                  <p className="text-[#9ca3af] text-sm">Mon–Fri: 7am – 7pm</p>
                  <p className="text-[#9ca3af] text-sm">Sat: 8am – 5pm</p>
                  <p className="text-brand-yellow text-xs font-semibold mt-1">
                    Emergency: 7 days a week
                  </p>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-text-secondary text-xs text-center sm:text-left">
            © 2024 BrightWire Electrical. NICEIC Approved: NICEIC123456. OZEV
            Approved EV Installer. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <a
              href="#"
              className="text-text-secondary text-xs hover:text-brand-yellow transition-colors"
            >
              Privacy Policy
            </a>
            <a
              href="#"
              className="text-text-secondary text-xs hover:text-brand-yellow transition-colors"
            >
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
