import { Phone, Zap } from "lucide-react";

export default function TopBar() {
  return (
    <div className="bg-brand-black text-white text-sm py-2 px-4">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-1 sm:gap-0">
        {/* Left */}
        <span className="text-brand-yellow font-medium tracking-wide">
          NICEIC Approved Contractor
        </span>

        {/* Center */}
        <span className="flex items-center gap-1.5 text-white font-medium">
          <Zap size={14} className="text-brand-yellow" fill="#fbbf24" />
          OZEV Approved EV Charger Installer
        </span>

        {/* Right */}
        <a
          href="tel:01273946123"
          aria-label="Call BrightWire Electrical on 01273 946 0123"
          className="flex items-center gap-1.5 text-brand-yellow font-semibold hover:text-white transition-colors"
        >
          <Phone size={14} />
          01273 946 0123
        </a>
      </div>
    </div>
  );
}
