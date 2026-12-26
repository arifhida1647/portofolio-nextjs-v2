import Link from "next/link";
import { PlanSimulator } from "@/components";

export function CaseStudies() {
  return (
    <section id="work" className="scroll-mt-16 bg-sky px-6 py-20 lg:px-8 lg:py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2">
        <div>
          <h2 className="title">OnePlan lets planners test a plan before they commit to it</h2>
          <p className="mt-5 max-w-lg text-lg leading-relaxed text-ink/75">
            Kalbe&apos;s supply chain digital twin simulates production schedules
            and the materials they need. I own it end to end: requirements,
            sprint planning, UAT and go-live.
          </p>
          <p className="mt-4 max-w-lg text-lg leading-relaxed text-ink/75">
            <span className="font-semibold text-ink">Phase 1 is complete.</span>{" "}
            Phase 2 builds the planning engine itself.
          </p>
          <Link href="/case-studies/oneplan" className="btn mt-8">
            See how I built it
          </Link>
        </div>
        <PlanSimulator />
      </div>
    </section>
  );
}

export default CaseStudies;
