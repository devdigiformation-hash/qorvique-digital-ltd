import { Headphones, Layers3, PoundSterling, ShieldCheck } from "lucide-react";
import { BUSINESS_PHONE_DISPLAY } from "@/lib/format";

const PILLARS = [
  {
    icon: Layers3,
    title: "7 Focused UK Departments",
    body: "From pantry storage and garden care to clean desks and daily carry gear, curated without filler clutter.",
  },
  {
    icon: PoundSterling,
    title: "Transparent GBP Guides",
    body: "All catalogue items list demonstration Pounds Sterling (£) guide pricing clearly labelled prior to live payment rollout.",
  },
  {
    icon: Headphones,
    title: `Direct Human Support`,
    body: `Speak or message directly via WhatsApp on ${BUSINESS_PHONE_DISPLAY} — no automated ticket dead ends.`,
  },
  {
    icon: ShieldCheck,
    title: "Honest Pre-Launch State",
    body: "Wishlist and basket selections persist in your browser locally; live checkout stays offline until full payment configuration.",
  },
];

export function WhyShopSection() {
  return (
    <section className="wrap pt-14" aria-labelledby="why-heading">
      <div className="mb-5">
        <span
          className="block text-[0.74rem] font-bold uppercase tracking-wider mb-1"
          style={{ color: "var(--accent-text)" }}
        >
          Built Around Reliability
        </span>
        <h2 id="why-heading" className="text-2xl sm:text-[1.75rem] font-extrabold">
          Why Shop with QORVIQUE
        </h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {PILLARS.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.title}
              className="glass-layered rounded-[16px] p-5 flex flex-col gap-3"
            >
              <div
                className="w-11 h-11 rounded-[12px] grid place-items-center shrink-0"
                style={{ background: "rgba(255, 138, 0, 0.14)", color: "var(--accent-text)" }}
              >
                <Icon className="w-5 h-5" aria-hidden="true" />
              </div>
              <h3 className="text-[1.02rem] font-extrabold" style={{ color: "var(--ink)" }}>
                {item.title}
              </h3>
              <p
                className="text-[0.86rem] leading-relaxed m-0"
                style={{ color: "var(--muted)" }}
              >
                {item.body}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
