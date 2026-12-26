import { Section } from "@/components";

const PRODUCTS = [
  {
    name: "Electronic Weighing System",
    desc: "A GMP weighing platform for production floors, with calibration checks, weight expiry and role-based access.",
    role: "Product and validation lead",
    outcome: "Computer System Validation (CSV) 100% complete at Dankos Farma, covering IQ, OQ and PQ",
  },
  {
    name: "Dossier Translation",
    desc: "AI translation of regulatory documents at scale.",
    role: "End-to-end delivery, from URS to go-live",
    outcome: "Released on schedule",
  },
  {
    name: "PPI Document Diff Analysis",
    desc: "AI comparison that finds the differences between documents.",
    role: "Cross-division proof of concept lead",
    outcome: "Cost model for the scale-up decision",
  },
  {
    name: "Oneonco Chatbot",
    desc: "A conversational platform for healthcare users.",
    role: "Product definition and delivery coordination",
    outcome: "Platform delivered",
  },
];

export function Products() {
  return (
    <Section title="From the production floor to applied AI">
      <ul className="border-t border-ink/15">
        {PRODUCTS.map((p) => (
          <li key={p.name} className="grid gap-4 border-b border-ink/15 py-8 lg:grid-cols-12 lg:gap-8">
            <h3 className="text-xl font-semibold lg:col-span-4">{p.name}</h3>
            <p className="leading-relaxed text-ink/75 lg:col-span-4">{p.desc}</p>
            <div className="lg:col-span-4">
              <p className="font-semibold text-teal">{p.outcome}</p>
              <p className="mt-1 text-ink/75">{p.role}</p>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}

export default Products;
