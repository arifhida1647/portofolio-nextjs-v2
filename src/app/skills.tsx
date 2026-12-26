import { ProcessFlow } from "@/components";

export function Skills() {
  return (
    <section className="bg-paper px-6 py-20 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-6xl">
        <h2 className="title">How I take a product to go-live</h2>
        <div className="mt-12">
          <ProcessFlow />
        </div>
        <p className="mt-12 max-w-3xl leading-relaxed text-ink/75">
          <span className="font-semibold text-ink">Tools I use: </span>
          Jira, Asana, Notion, Figma, Draw.io, Postman, SQL, PostgreSQL, Supabase, Metabase, Claude Code
        </p>
      </div>
    </section>
  );
}

export default Skills;
