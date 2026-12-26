export function WithAI() {
  return (
    <section className="bg-deep px-6 py-20 text-white lg:px-8 lg:py-24">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2 lg:gap-20">
        <h2 className="text-3xl font-bold leading-tight tracking-tight lg:text-5xl">
          AI speeds up the work. <span className="text-sky">I make the decisions.</span>
        </h2>
        <div className="space-y-8 text-lg leading-relaxed text-paper">
          <div>
            <h3 className="text-xl font-semibold text-white">I work with AI</h3>
            <p className="mt-2">
              I use Claude Code to turn requirements into working prototypes, so
              users can react to something real before the team builds it.
            </p>
          </div>
          <div>
            <h3 className="text-xl font-semibold text-white">I lead AI products</h3>
            <p className="mt-2">
              Dossier Translation, PPI Document Diff Analysis and the Oneonco
              Chatbot, from the business case onwards.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default WithAI;
