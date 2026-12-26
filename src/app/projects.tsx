const PROJECTS = [
  {
    title: "UPN Sehat",
    desc: "Medication reminders and health articles. Built with Next.js and Express.",
    links: [
      { label: "Live site", href: "https://upn-sehat-next-js.vercel.app/" },
      { label: "GitHub", href: "https://github.com/arifhida1647/UPNSehat-NextJs" },
    ],
  },
  {
    title: "Fulus",
    desc: "An Android e-wallet built with Java, Express and Firebase, and the subject of my 2024 journal paper.",
    links: [
      { label: "Journal paper", href: "https://ejournal.upnvj.ac.id/informatik/article/view/8156" },
      { label: "GitHub", href: "https://github.com/arifhida1647/Fulus-MobileApps" },
    ],
  },
  {
    title: "Dicash",
    desc: "A clickable e-wallet prototype designed in Figma.",
    links: [
      {
        label: "Figma prototype",
        href: "https://www.figma.com/proto/NFFwdR8WeAE9qeZQJgvk16/IMK?type=design&node-id=341-723&t=O2ZFz5Sj1oBeLfRd-1&scaling=scale-down&page-id=0%3A1&starting-point-node-id=422%3A5457&show-proto-sidebar=1&mode=design",
      },
    ],
  },
];

export function Projects() {
  return (
    <section className="px-6 pb-20 lg:px-8 lg:pb-24">
      <div className="mx-auto max-w-6xl">
        <h2 className="title">I can build, too</h2>
        <ul className="mt-12 grid gap-10 md:grid-cols-3">
          {PROJECTS.map((project) => (
            <li key={project.title}>
              <h3 className="text-xl font-semibold">{project.title}</h3>
              <p className="mt-2 leading-relaxed text-ink/75">{project.desc}</p>
              <div className="mt-4 flex flex-wrap gap-5">
                {project.links.map((link) => (
                  <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer" className="link">
                    {link.label}
                  </a>
                ))}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default Projects;
