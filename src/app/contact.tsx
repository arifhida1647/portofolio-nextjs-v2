import { GITHUB_URL, LINKEDIN_URL } from "@/lib/links";

const LINKS = [
  { label: "LinkedIn", href: LINKEDIN_URL },
  { label: "GitHub", href: GITHUB_URL },
  { label: "+62 856 9509 1825", href: "tel:+6285695091825" },
];

export function Contact() {
  return (
    <section id="contact" className="scroll-mt-16 bg-deep px-6 pb-16 pt-20 text-white lg:px-8 lg:pt-24">
      <div className="mx-auto max-w-6xl">
        <h2 className="max-w-3xl text-3xl font-bold leading-tight tracking-tight lg:text-5xl">
          Have a complex process that should be a simple product?
        </h2>
        <p className="mt-5 text-lg text-paper">Tell me about it. I&apos;d like to hear what you&apos;re building.</p>
        <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-5">
          <a
            href="mailto:arifhida1647@gmail.com"
            className="rounded-full bg-sky px-6 py-3 font-semibold text-ink transition-colors hover:bg-white focus-visible:outline-sky"
          >
            arifhida1647@gmail.com
          </a>
          {LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="font-semibold underline decoration-sky underline-offset-4 hover:decoration-white focus-visible:outline-sky"
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Contact;
