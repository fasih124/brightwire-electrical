import { ShieldCheck, Award, Briefcase, Star } from "lucide-react";

const stats = [
  {
    icon: ShieldCheck,
    value: "NICEIC Approved",
    label: "Certified Contractor",
  },
  { icon: Award, value: "15 Years", label: "Experience in Brighton" },
  { icon: Briefcase, value: "650+ Jobs", label: "Completed Locally" },
  { icon: Star, value: "4.9★ Rating", label: "On Google Reviews" },
];

export default function TrustBar() {
  return (
    <section className="bg-brand-black py-10 px-4">
      <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6">
        {stats.map(({ icon: Icon, value, label }) => (
          <div
            key={value}
            className="flex flex-col items-center text-center gap-2"
          >
            <Icon size={28} className="text-brand-yellow" />
            <span className="text-white font-extrabold text-xl sm:text-2xl">
              {value}
            </span>
            <span className="text-[#9ca3af] text-sm">{label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
