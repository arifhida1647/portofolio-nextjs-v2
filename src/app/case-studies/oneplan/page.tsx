import type { Metadata } from "next";
import Link from "next/link";
import { Footer, Navbar, PlanningFlow } from "@/components";
import Contact from "../../contact";

export const metadata: Metadata = {
  title: "OnePlan case study | Arif Hidayat",
  description:
    "How I approached OnePlan, the supply chain digital twin at Kalbe: the problem, my role, and the product decisions behind it.",
};

const ROLE = [
  "Gathered requirements from users and turned them into flows and use cases",
  "Planned the product and set feature priorities",
  "Ran sprint and task planning for developers and data engineers",
  "Led UAT and coordinated go-live",
  "Made the final call on scope and business rules",
];

const PHASES = [
  {
    phase: "Phase 1",
    status: "Completed",
    title: "Simulate the plan",
    text: "Planners explore the results of CMP, the engine that calculates the supply plan, and test changes before they commit.",
    done: true,
  },
  {
    phase: "Phase 2",
    status: "Next",
    title: "Build the planning engine",
    text: "We build CMP itself, so OnePlan calculates the plan as well as simulating it.",
    done: false,
  },
];

const DECISIONS = [
  {
    title: "Improve the core menus before scaling out",
    choice:
      "I put separate environments for each business unit on hold, after the design was written.",
    why: "Better planning menus help users sooner. New features still follow agreed multi-unit rules, so the later move stays possible.",
  },
  {
    title: "Flag duplicate orders instead of blocking them",
    choice:
      "A batch that is already booked can be generated again, and is tagged as a duplicate.",
    why: "A second booking may be intentional. The tag makes it visible, and the approver decides.",
  },
  {
    title: "Put purchase suggestions where planners review the plan",
    choice:
      "I moved the menu out of material planning and into plan evaluation.",
    why: "It had grown to cover finished and intermediate goods too, so its old place no longer matched its content.",
  },
  {
    title: "Warn users before a temporary setting expires",
    choice:
      "Product transitions show a “Delete Soon” status one month ahead, and turn red when overdue.",
    why: "Transitions are temporary by design. Users need time to act before an old one affects the plan.",
  },
];

const RESULTS = [
  { value: "270", text: "test cases validated" },
  { value: "18", text: "modules covered" },
  { value: "On schedule", text: "from development to go-live, phase 1" },
];

const IMPACT = [
  { title: "Shorter flow", text: "Fewer steps between a plan and a purchase request" },
  { title: "Better accuracy", text: "Planners simulate first, which lowers overstock and stockout risk" },
  { title: "Lower time and cost", text: "Less planner time spent preparing and checking each cycle" },
];

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-20">
      <h2 className="text-2xl font-bold tracking-tight lg:text-3xl">{title}</h2>
      <div className="mt-6 text-lg leading-relaxed text-ink/75">{children}</div>
    </section>
  );
}

export default function OnePlanCaseStudy() {
  return (
    <>
      <Navbar />
      <header className="bg-sky px-6 pb-16 pt-32 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <Link href="/#work" className="link text-deep">
            Back to work
          </Link>
          <h1 className="mt-8 text-4xl font-bold leading-[1.1] tracking-tight lg:text-5xl">
            OnePlan lets planners test a plan before they commit to it
          </h1>
          <p className="mt-5 text-lg text-ink/75">
            SCM Digital Twin, an MPS/MRP simulation. Product Manager, PT Kalbe Farma.
          </p>
          <dl className="mt-12 grid gap-8 md:grid-cols-3">
            {RESULTS.map((item) => (
              <div key={item.value} className="flex flex-col-reverse justify-end">
                <dt className="mt-1 text-ink/75">{item.text}</dt>
                <dd className="text-3xl font-bold tracking-tight">{item.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </header>
      <main className="px-6 pb-24 lg:px-8">
        <div className="mx-auto max-w-4xl">
        <Block title="The problem">
          <p className="max-w-2xl">
            Planning production and buying the right materials took many manual
            steps. That cost planners time and made the process harder to follow
            from start to finish.
          </p>
        </Block>

        <Block title="My role">
          <ul className="max-w-2xl list-disc space-y-2 pl-5">
            {ROLE.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </Block>

        <Block title="The solution">
          <p className="mb-8 max-w-2xl">
            A simulation platform for production schedules and material needs,
            designed as one connected flow from plan to purchase.
          </p>
          <PlanningFlow />
        </Block>

        <Block title="Roadmap">
          <ol className="grid gap-4 md:grid-cols-2">
            {PHASES.map((p) => (
              <li
                key={p.phase}
                className={`rounded-xl p-6 md:p-8 ${p.done ? "bg-deep text-paper" : "border border-dashed border-teal/50"}`}
              >
                <p className={`text-base font-semibold ${p.done ? "text-sky" : "text-teal"}`}>
                  {p.phase}: {p.status}
                </p>
                <h3 className={`mt-3 text-xl font-semibold ${p.done ? "text-white" : "text-ink"}`}>
                  {p.title}
                </h3>
                <p className="mt-2 text-base leading-relaxed">{p.text}</p>
              </li>
            ))}
          </ol>
        </Block>

        <Block title="Decisions and trade-offs">
          <div className="border-t border-ink/15">
            {DECISIONS.map((d) => (
              <article key={d.title} className="grid gap-3 border-b border-ink/15 py-8 md:grid-cols-5 md:gap-8">
                <h3 className="text-xl font-semibold leading-snug text-ink md:col-span-2">{d.title}</h3>
                <div className="space-y-3 text-base leading-relaxed md:col-span-3">
                  <p>{d.choice}</p>
                  <p>
                    <span className="font-semibold text-ink">Why: </span>
                    {d.why}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </Block>

        <Block title="Intended impact">
          <dl className="grid gap-8 md:grid-cols-3">
            {IMPACT.map((item) => (
              <div key={item.title}>
                <dt className="font-semibold text-ink">{item.title}</dt>
                <dd className="mt-1 text-base">{item.text}</dd>
              </div>
            ))}
          </dl>
        </Block>
        </div>
      </main>
      <Contact />
      <Footer />
    </>
  );
}
