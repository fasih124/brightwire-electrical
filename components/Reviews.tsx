import { Star, Quote } from "lucide-react";

const reviews = [
  {
    name: "James H",
    location: "Hove",
    stars: 5,
    text: "Fuse box tripped and took out half the house power on a Saturday. BrightWire had an engineer here within 3 hours. Fixed, tested and certificated same day. Brilliant service — would not hesitate to recommend.",
    service: "Emergency Repair",
  },
  {
    name: "Rachel T",
    location: "Brighton",
    stars: 5,
    text: "Had our EV charger installed last month. They handled the government grant paperwork and saved us £350. Tidy installation, no mess left behind, works perfectly. Really professional from start to finish.",
    service: "EV Charger Installation",
  },
  {
    name: "Coastal Bakes",
    location: "Brighton",
    stars: 5,
    text: "Used BrightWire for our bakery rewire. Professional from quote to completion. Work certified with Building Control same day. Caused minimal disruption to our business. Won't use anyone else for our electrical work.",
    service: "Commercial Rewiring",
  },
];

function StarRow({ count }: { count: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <Star key={i} size={16} className="text-brand-yellow" fill="#fbbf24" />
      ))}
    </div>
  );
}

export default function Reviews() {
  return (
    <section className="bg-white py-20 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <p className="text-brand-yellow font-semibold text-sm uppercase tracking-widest mb-2">
            Customer Reviews
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-text-primary">
            650+ Happy Customers in Brighton
          </h2>
          <p className="text-text-secondary mt-3 max-w-xl mx-auto text-base">
            Homeowners, landlords and local businesses across Brighton, Hove and
            East Sussex trust BrightWire for their electrical work.
          </p>

          {/* Aggregate rating — flattened, removed inner wrapper */}
          <div className="inline-flex items-center gap-3 mt-5 bg-surface border border-border px-5 py-3 rounded-full">
            <StarRow count={5} />
            <span className="font-extrabold text-text-primary">4.9</span>
            <span className="text-text-secondary text-sm">
              from 200+ Google reviews
            </span>
          </div>
        </div>

        {/* Review cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviews.map(({ name, location, stars, text, service }) => (
            <div
              key={name}
              className="relative bg-surface border border-border rounded-xl p-6 flex flex-col gap-4 hover:border-brand-yellow/40 hover:shadow-md transition-all"
            >
              {/* Quote icon — absolutely positioned, no wrapper needed */}
              <Quote
                size={28}
                className="text-brand-yellow/30 absolute top-5 right-5"
                fill="#fbbf24"
              />

              <StarRow count={stars} />

              <p className="text-[#374151] text-sm leading-relaxed flex-1">
                &ldquo;{text}&rdquo;
              </p>

              {/* Footer — name and location merged into one element */}
              <div className="flex items-center justify-between pt-3 border-t border-border">
                <p className="font-bold text-text-primary text-sm">
                  {name}
                  <span className="block text-text-secondary text-xs font-normal">
                    {location}
                  </span>
                </p>
                <span className="text-xs font-semibold bg-brand-yellow/10 text-[#92400e] px-2.5 py-1 rounded-full border border-brand-yellow/20">
                  {service}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Google CTA — removed redundant wrapper p tag */}
        <p className="mt-10 text-center text-text-secondary text-sm">
          Read all our reviews on{" "}
          <a
            href="https://google.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-text-primary font-semibold underline hover:text-brand-yellow transition-colors"
          >
            Google Business
          </a>
        </p>
      </div>
    </section>
  );
}
