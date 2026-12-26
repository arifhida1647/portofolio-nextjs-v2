const STEPS = [
  { title: "Production plan", text: "What to make, and when", live: true },
  { title: "Plan evaluation", text: "Planners review and adjust", live: true },
  { title: "Material check", text: "Is there enough to produce it?", live: false },
  { title: "Purchase suggestion", text: "What to buy, and by when", live: false },
  { title: "Approval", text: "Review before the ERP", live: false },
];

export function PlanningFlow() {
  return (
    <ol className="grid gap-3 md:grid-cols-5">
      {STEPS.map((step) => (
        <li
          key={step.title}
          className={`flex flex-col rounded-xl p-5 ${step.live ? "bg-sky" : "border border-dashed border-teal/50"}`}
        >
          <p className="font-semibold leading-snug text-ink">{step.title}</p>
          <p className="mt-2 text-sm text-ink/75">{step.text}</p>
          {!step.live && <p className="mt-auto pt-4 text-sm font-semibold text-teal">In development</p>}
        </li>
      ))}
    </ol>
  );
}

export default PlanningFlow;
