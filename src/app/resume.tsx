import Image from "next/image";
import { Section } from "@/components";
import { RESUME_URL } from "@/lib/links";

interface Job {
  logo: string;
  company: string;
  roles: { title: string; period: string }[];
  points: string[];
}

const EXPERIENCE: Job[] = [
  {
    logo: "Kalbe",
    company: "PT Kalbe Farma, Corporate Digital Technology",
    roles: [{ title: "Product Manager", period: "Oct 2025 – Present" }],
    points: [
      "Lead OnePlan, the supply chain digital twin that simulates production and material plans",
      "Support the commercialization plan for the Electronic Weighing System (EWS)",
      "Map data across operational systems, so reports and decisions use one trusted source",
      "Research IT solutions for business cases across the group, and prove the concept before committing to build",
      "Shape roadmap, release scope, sprints and cost forecasts",
      "Own the documentation chain, from URS and PRD to UAT protocols and release notes",
    ],
  },
  {
    logo: "satudental",
    company: "Satu Dental Group",
    roles: [
      { title: "Product Data Analyst & QA Software", period: "Jul 2025 – Oct 2025" },
      { title: "Assistant Product & QA Software", period: "Mar 2025 – Jun 2025" },
      { title: "Software QA Analyst Intern", period: "Oct 2024 – Mar 2025" },
    ],
    points: [
      "Helped develop the Clinic Management System (CMS)",
      "Analyzed user metrics and system data to find improvements for the product backlog",
      "Helped run sprints in Jira, reaching 90–100% velocity accuracy through realistic estimates",
      "Aligned the PRD fully with live clinic operations at go-live",
    ],
  },
  {
    logo: "Kalbe",
    company: "PT Kalbe Farma",
    roles: [{ title: "Assistant Product Manager Intern", period: "Nov 2023 – Oct 2024" }],
    points: ["Maintained PRD, FSD and URS documents, project schedules and steering presentations"],
  },
  {
    logo: "Gtech",
    company: "PT Gtech Digital Asia",
    roles: [{ title: "Website Operations Intern", period: "Oct 2023 – Dec 2023" }],
    points: ["Supported the mapclub.com revamp and tested offline-store web flows"],
  },
];

export function Resume() {
  return (
    <Section id="experience" title="Experience">
      <ul className="border-t border-ink/15">
        {EXPERIENCE.map((job) => (
          <li key={job.roles[0].title} className="grid gap-5 border-b border-ink/15 py-8 lg:grid-cols-12 lg:gap-8">
            <Image
              src={`/logos/${job.logo}.png`}
              alt=""
              width={240}
              height={120}
              className="h-10 w-28 object-contain object-left opacity-80 grayscale lg:col-span-3"
            />
            <div className="lg:col-span-9">
              {job.roles.map((role) => (
                <div key={role.title} className="flex flex-wrap items-baseline justify-between gap-x-6">
                  <h3 className="text-lg font-semibold">{role.title}</h3>
                  <p className="tabular-nums text-ink/75">{role.period}</p>
                </div>
              ))}
              <p className="text-ink/75">{job.company}</p>
              <ul className="mt-4 max-w-2xl list-disc space-y-1.5 pl-5 text-ink/75">
                {job.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </div>
          </li>
        ))}
        <li className="grid gap-2 border-b border-ink/15 py-8 lg:grid-cols-12 lg:gap-8">
          <p className="font-semibold lg:col-span-3">Education</p>
          <div className="lg:col-span-9">
            <div className="flex flex-wrap items-baseline justify-between gap-x-6">
              <h3 className="text-lg font-semibold">
                Universitas Pembangunan Nasional “Veteran” Jakarta
              </h3>
              <p className="tabular-nums text-ink/75">Aug 2021 – May 2025</p>
            </div>
            <p className="text-ink/75">
              Bachelor&apos;s degree, Faculty of Computer Science. GPA 3.89 / 4.00
            </p>
          </div>
        </li>
      </ul>
      {RESUME_URL && (
        <a href={RESUME_URL} target="_blank" rel="noopener noreferrer" className="link mt-8 inline-block">
          View full resume
        </a>
      )}
    </Section>
  );
}

export default Resume;
