import { MapPin } from "lucide-react";

const areas = [
  "Brighton",
  "Hove",
  "Lewes",
  "Worthing",
  "Eastbourne",
  "Haywards Heath",
  "Burgess Hill",
  "Shoreham",
  "Newhaven",
  "Seaford",
  "Portslade",
  "Lancing",
];

export default function CoverageArea() {
  return (
    <section className="bg-surface py-20 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <p className="text-brand-yellow font-semibold text-sm uppercase tracking-widest mb-2">
            Coverage Area
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-text-primary">
            Covering Brighton and East Sussex
          </h2>
          <p className="text-text-secondary mt-3 max-w-xl mx-auto text-base">
            Based in Brighton, we cover the whole of East Sussex and West Sussex
            coast. Same day availability across all areas below.
          </p>
        </div>

        {/* Main content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          {/* Left — Map */}
          <div className="rounded-xl overflow-hidden border border-border shadow-sm aspect-video w-full">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d84558.37!2d-0.1677!3d50.8229!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x48758536b8417065%3A0x9fb0e52baf2e3b47!2sBrighton%2C%20UK!5e0!3m2!1sen!2suk!4v1"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="BrightWire Electrical coverage area — Brighton and East Sussex"
              aria-label="Google Maps showing BrightWire Electrical coverage area around Brighton"
            />
          </div>

          {/* Right — Areas list */}
          <div className="flex flex-col gap-6">
            {/* Areas grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {areas.map((area) => (
                <div
                  key={area}
                  className="flex items-center gap-2 bg-white border border-border rounded-lg px-4 py-3 hover:border-brand-yellow/50 hover:shadow-sm transition-all"
                >
                  <MapPin size={14} className="text-brand-yellow shrink-0" />
                  <span className="text-text-primary text-sm font-semibold">
                    {area}
                  </span>
                </div>
              ))}
            </div>

            {/* Not listed CTA */}
            <div className="bg-brand-black rounded-xl p-6 flex flex-col gap-3">
              <p className="text-white font-bold text-base">
                Not sure if we cover your area?
              </p>
              <p className="text-[#9ca3af] text-sm leading-relaxed">
                We regularly travel beyond the areas listed above. Give us a
                call and we will let you know within minutes.
              </p>
              <a
                href="tel:01273946123"
                className="inline-flex items-center gap-2 bg-brand-yellow text-brand-black font-bold px-5 py-3 rounded text-sm hover:bg-amber-400 transition-colors min-h-11 w-fit"
                aria-label="Call BrightWire to check coverage on 01273 946 0123"
              >
                <MapPin size={15} />
                Check Your Area — 01273 946 0123
              </a>
            </div>

            {/* NICEIC note */}
            <div className="flex items-start gap-3 bg-brand-yellow/5 border border-brand-yellow/20 rounded-lg px-4 py-4">
              <MapPin size={16} className="text-brand-yellow mt-0.5 shrink-0" />
              <p className="text-[#374151] text-sm leading-relaxed">
                All work carried out across our coverage area is{" "}
                <span className="font-semibold text-text-primary">
                  NICEIC certified
                </span>{" "}
                and registered with Building Control where required.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
