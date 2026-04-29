import { CheckCircle } from "lucide-react";

const trustPoints = [
  {
    title: "NICEIC Approved — not just self-certified",
    description:
      "NICEIC approval means our work is independently assessed. Not all electricians hold this standard.",
  },
  {
    title: "Fixed price quotes before any work begins",
    description:
      "You know exactly what you are paying before we lift a tool. No estimates. No ranges.",
  },
  {
    title: "No call-out charges ever",
    description:
      "We never charge just to turn up. The quote you receive is for the full job.",
  },
  {
    title: "All work fully insured and guaranteed",
    description:
      "Every job is covered by our public liability insurance and backed by our workmanship guarantee.",
  },
  {
    title: "Directly employed engineers — no subcontractors",
    description:
      "Every BrightWire engineer is employed by us directly. Consistent quality, every time.",
  },
  {
    title: "Clean, tidy work — your home respected",
    description:
      "We protect your floors, clean up after ourselves and leave no mess behind.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="bg-white py-20 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <p className="text-brand-yellow font-semibold text-sm uppercase tracking-widest mb-2">
            Why BrightWire
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-text-primary">
            The Brighton Electrician That Does It Right
          </h2>
          <p className="text-text-secondary mt-3 max-w-xl mx-auto">
            We know you have a choice. Here is why over 650 Brighton and Hove
            homeowners have chosen BrightWire.
          </p>
        </div>

        {/* Split layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
          {/* Left — checklist */}
          <div className="flex flex-col gap-5">
            {trustPoints.map(({ title, description }) => (
              <div key={title} className="flex items-start gap-4">
                <CheckCircle
                  size={22}
                  className="text-success mt-0.5 shrink-0"
                />
                <div>
                  <p className="font-bold text-text-primary text-base">
                    {title}
                  </p>
                  <p className="text-text-secondary text-sm mt-1 leading-relaxed">
                    {description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Right — Pricing Promise box */}
          <div className="bg-brand-black rounded-2xl p-8 border-2 border-brand-yellow/30 shadow-xl">
            {/* Title */}
            <div className="flex items-center gap-3 mb-6">
              <div className="bg-brand-yellow rounded-lg p-2.5">
                <CheckCircle size={20} className="text-brand-black" />
              </div>
              <h3 className="text-white font-extrabold text-xl">
                Our Pricing Promise
              </h3>
            </div>

            {/* Promise text */}
            <p className="text-[#d1d5db] text-base leading-relaxed mb-6">
              We give you a fixed price before we start. That price does not
              change. No hidden extras. No surprises. If anything does change,
              we tell you first — and{" "}
              <span className="text-white font-semibold">you decide</span>.
            </p>

            {/* Promise items */}
            <div className="flex flex-col gap-3 mb-8">
              {[
                "Fixed quote before we start",
                "No call-out charges",
                "No hidden extras",
                "No surprises on the final invoice",
              ].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full bg-brand-yellow/20 border border-brand-yellow/40 flex items-center justify-center shrink-0">
                    <div className="w-2 h-2 rounded-full bg-brand-yellow" />
                  </div>
                  <span className="text-[#d1d5db] text-sm font-medium">
                    {item}
                  </span>
                </div>
              ))}
            </div>

            {/* CTA */}
            <a
              href="#contact"
              className="flex items-center justify-center gap-2 bg-brand-yellow text-brand-black font-bold px-6 py-3.5 rounded text-sm hover:bg-amber-400 transition-colors min-h-12 w-full"
            >
              Get Your Fixed Price Quote →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
