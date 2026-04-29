"use client";

import { useState } from "react";
import { Zap, Phone, Menu, X } from "lucide-react";

const navLinks = [
  { label: "Services", href: "#services" },
  { label: "EV Charging", href: "#ev-charging" },
  { label: "Commercial", href: "#services" },
  { label: "EICR", href: "#services" },
  { label: "Contact", href: "#contact" },
];

export default function Navigation() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-border shadow-sm">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        {/* Logo */}
        <a
          href="/"
          className="flex items-center gap-2 font-bold text-xl text-brand-black"
          aria-label="BrightWire Electrical — Home"
        >
          <span className="bg-brand-yellow rounded p-1">
            <Zap size={20} className="text-brand-black" fill="#1a1a1a" />
          </span>
          <span>
            Bright<span className="text-brand-yellow">Wire</span>
          </span>
        </a>

        {/* Desktop Nav */}
        <nav
          className="hidden md:flex items-center gap-6"
          aria-label="Main navigation"
        >
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-[#374151] font-medium hover:text-brand-yellow transition-colors text-sm"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Desktop CTA */}
        <a
          href="tel:01273946123"
          className="hidden md:flex items-center gap-2 bg-brand-yellow text-brand-black font-bold px-4 py-2.5 rounded text-sm hover:bg-amber-400 transition-colors min-h-11"
          aria-label="Emergency electrician — call 01273 946 0123"
        >
          <Phone size={15} />
          Emergency Electrician
        </a>

        {/* Mobile: phone + hamburger */}
        <div className="flex md:hidden items-center gap-3">
          <a
            href="tel:01273946123"
            aria-label="Call us on 01273 946 0123"
            className="flex items-center gap-1.5 text-brand-black font-bold text-sm min-h-11"
          >
            <Phone size={16} className="text-brand-yellow" />
            01273 946 0123
          </a>
          <button
            onClick={() => setOpen(!open)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            className="p-2 rounded text-brand-black hover:bg-surface transition-colors min-h-11 min-w-11 flex items-center justify-center"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden bg-white border-t border-border px-4 pb-4">
          <nav
            className="flex flex-col gap-1 pt-3"
            aria-label="Mobile navigation"
          >
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setOpen(false)}
                className="text-[#374151] font-medium py-3 border-b border-border hover:text-brand-yellow transition-colors text-base min-h-11 flex items-center"
              >
                {link.label}
              </a>
            ))}
            <a
              href="tel:01273946123"
              className="mt-3 flex items-center justify-center gap-2 bg-brand-yellow text-brand-black font-bold px-4 py-3 rounded text-base min-h-11"
            >
              <Phone size={16} />
              Emergency: 01273 946 0123
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
