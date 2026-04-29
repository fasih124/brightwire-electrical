import { ClipboardList, BadgePoundSterling, Wrench, Award } from "lucide-react";

const steps = [
  {
    icon: ClipboardList,
    step: "01",
    title: "Get Your Free Quote",
    description:
      "Call us or fill in the form. We discuss your job, ask the right questions and give you a fixed price — no vague estimates.",
  },
  {
    icon: BadgePoundSterling,
    step: "02",
    title: "We Agree The Fixed Price",
    description:
      "You receive a written quote with a fixed price before any work begins. That number does not change unless you ask us to do more.",
  },
  {
    icon: Wrench,
    step: "03",
    title: "Work Completed On Time",
    description:
      "Our directly employed Brighton engineers arrive on time, work cleanly and complete the job to NICEIC standard.",
  },
  {
    icon: Award,
    step: "04",
    title: "Certificate Issued Same Day",
    description:
      "All notifiable electrical work is certified and registered with Building Control the same day. You receive your certificate immediately.",
  },
];

export default function HowItWorks() {
  return (
    <section className="bg-surface py-20 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-14">
          <p className="text-brand-yellow font-semibold text-sm uppercase tracking-widest mb-2">
            How It Works
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-text-primary">
            Simple, Transparent Process
          </h2>
          <p className="text-text-secondary mt-3 max-w-xl mx-auto text-base">
            No surprises. No confusion. Just straightforward electrical work
            done properly from first contact to final certificate.
          </p>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map(({ icon: Icon, step, title, description }, index) => (
            <div key={step} className="relative flex flex-col gap-5">
              {/* Connector line — desktop only */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-7 left-[calc(50%+2.5rem)] w-[calc(100%-5rem)] h-px bg-border z-0" />
              )}

              {/* Card */}
              <div className="relative z-10 bg-white border border-border rounded-xl p-6 flex flex-col gap-4 hover:border-brand-yellow/50 hover:shadow-md transition-all">
                {/* Step number + icon */}
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 bg-brand-yellow/10 rounded-xl flex items-center justify-center">
                    <Icon size={22} className="text-brand-yellow" />
                  </div>
                  <span className="text-4xl font-extrabold text-[#f3f4f6] select-none">
                    {step}
                  </span>
                </div>

                {/* Text */}
                <div className="flex flex-col gap-2">
                  <h3 className="font-bold text-text-primary text-base">
                    {title}
                  </h3>
                  <p className="text-text-secondary text-sm leading-relaxed">
                    {description}
                  </p>
                </div>
              </div>

              {/* Mobile step connector */}
              {index < steps.length - 1 && (
                <div className="lg:hidden flex justify-center">
                  <div className="w-px h-6 bg-border" />
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-12 text-center">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 bg-brand-black text-white font-bold px-8 py-4 rounded text-base hover:bg-[#333] transition-colors min-h-13 shadow-md"
          >
            Start With a Free Quote →
          </a>
        </div>
      </div>
    </section>
  );
}
