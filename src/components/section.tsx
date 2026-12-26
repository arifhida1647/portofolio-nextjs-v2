interface SectionProps {
  id?: string;
  title: string;
  intro?: string;
  children: React.ReactNode;
}

export function Section({ id, title, intro, children }: SectionProps) {
  return (
    <section id={id} className="scroll-mt-16 px-6 py-20 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-6xl">
        <h2 className="title max-w-2xl">{title}</h2>
        {intro && <p className="mt-4 max-w-2xl text-lg leading-relaxed text-ink/75">{intro}</p>}
        <div className="mt-12">{children}</div>
      </div>
    </section>
  );
}

export default Section;
