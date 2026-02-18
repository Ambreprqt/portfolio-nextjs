import type { CSSProperties } from "react";

const projects = [
  {
    title: "Portfolio d'artiste",
    type: "Site vitrine creatif",
    description:
      "Galeries immersives, filtres par style photo et prise de rendez-vous pour shootings.",
    stack: ["Angular", "Java", "Hibernate"],
  },
  {
    title: "Site de restaurant",
    type: "Experience client locale",
    description:
      "Carte dynamique, reservation de table en ligne et mise en avant des specialites du chef.",
    stack: ["Wix"],
  },
  {
    title: "Interface e-commerce",
    type: "Plateforme de vente",
    description:
      "Tunnel d'achat optimise, espace client, suivi des commandes et recommandations produits.",
    stack: [".NET", "Next.js"],
  },
  {
    title: "Site de quiz pour entretiens",
    type: "Boite de formation",
    description:
      "Parcours de quiz techniques pour preparer les entretiens avec scoring, feedback et progression.",
    stack: ["Angular", "Java", "Hibernate"],
  },
];

const stackBlocks = [
  {
    title: "Frontend",
    items: ["Next.js", "React", "TypeScript", "Blazor", "Razor"],
  },
  {
    title: "Backend",
    items: ["Node.js", ".NET", "ASP.NET Core", "REST APIs", "Identity .NET"],
  },
  {
    title: "Data & Cloud",
    items: ["SQL Server", "Azure", "Docker", "CI/CD"],
  },
];

export default function Home() {
  return (
    <div className="relative overflow-hidden pb-20">
      <div className="decor-blob decor-blob-one" />
      <div className="decor-blob decor-blob-two" />
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-20 px-5 pt-6 md:px-10">
        <header className="reveal flex items-center justify-between rounded-full border border-[var(--line)] bg-white/65 px-5 py-3 backdrop-blur-sm">
          <div className="font-[family-name:var(--font-space-grotesk)] text-sm font-semibold tracking-[0.16em] text-[var(--ink-strong)] uppercase">
            ambre.dev
          </div>
          <a
            href="#contact"
            className="rounded-full bg-[var(--accent-green)] px-4 py-2 text-sm font-semibold text-[var(--ink-strong)] transition hover:translate-y-[-1px]"
          >
            Discutons de ton activite
          </a>
        </header>

        <section className="grid items-center gap-8 md:grid-cols-[1.15fr_0.85fr]">
          <div className="space-y-6">
            <span
              className="reveal inline-flex w-fit items-center gap-2 rounded-full border border-[var(--line)] bg-white/75 px-4 py-2 text-xs font-medium uppercase"
              style={{ "--delay": "120ms" } as CSSProperties}
            >
              <span className="h-2 w-2 rounded-full bg-[var(--accent-green-strong)] shadow-[0_0_0_6px_rgba(111,211,165,0.18)]" />
              Accompagnement digital pour petites structures
            </span>
            <h1
              className="reveal font-[family-name:var(--font-space-grotesk)] text-4xl leading-[1.04] font-bold text-[var(--ink-strong)] md:text-6xl"
              style={{ "--delay": "220ms" } as CSSProperties}
            >
              J&apos;aide les <span className="accent-text">petites entreprises</span> a lancer un
              site web moderne et rentable.
            </h1>
            <p
              className="reveal max-w-xl text-base leading-7 text-[var(--ink-soft)] md:text-lg"
              style={{ "--delay": "320ms" } as CSSProperties}
            >
              Avec mon auto-entreprise, j&apos;accompagne les petits restos, independants et TPE de la
              strategie au deploiement: design, developpement, mise en ligne et suivi.
            </p>
            <div
              className="reveal flex flex-wrap gap-3"
              style={{ "--delay": "420ms" } as CSSProperties}
            >
              <a
                href="#projets"
                className="rounded-full bg-[var(--accent-pink)] px-6 py-3 text-sm font-semibold text-[var(--ink-strong)] transition hover:translate-y-[-2px] hover:shadow-lg"
              >
                Voir mes projets
              </a>
              <a
                href="#contact"
                className="rounded-full border border-[var(--line)] bg-white/75 px-6 py-3 text-sm font-semibold text-[var(--ink-strong)] transition hover:border-[var(--accent-green-strong)]"
              >
                Demarrer mon projet
              </a>
            </div>
          </div>

          <div
            className="reveal relative rounded-[2rem] border border-[var(--line)] bg-white/70 p-6 backdrop-blur-sm"
            style={{ "--delay": "520ms" } as CSSProperties}
          >
            <div className="absolute -top-4 right-8 rounded-full bg-[var(--accent-green)] px-3 py-1 text-xs font-semibold">
              Auto-entreprise web
            </div>
            <div className="space-y-4">
              <h2 className="font-[family-name:var(--font-space-grotesk)] text-lg font-bold">
                Ce que j&apos;apporte
              </h2>
              <ul className="space-y-3 text-sm text-[var(--ink-soft)]">
                <li className="card-chip">Accompagnement simple, sans jargon technique</li>
                <li className="card-chip">Site vitrine ou e-commerce adapte a ton budget</li>
                <li className="card-chip">Deploiement, maintenance et evolutions continues</li>
              </ul>
              <div className="grid grid-cols-2 gap-3 pt-1 text-center text-sm">
                <div className="stat-card">
                  <strong>+100</strong>
                  <span>features livrees</span>
                </div>
                <div className="stat-card">
                  <strong>99%</strong>
                  <span>uptime cible</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="projets" className="space-y-6">
          <div className="reveal section-heading">
            <p>Portfolio Selection</p>
            <h2>Exemples de sites web penses pour les TPE et commerces locaux</h2>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {projects.map((project, index) => (
              <article
                key={project.title}
                className="reveal project-card"
                style={{ "--delay": `${index * 120 + 120}ms` } as CSSProperties}
              >
                <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[var(--ink-muted)]">
                  {project.type}
                </p>
                <h3 className="mt-3 font-[family-name:var(--font-space-grotesk)] text-2xl font-bold text-[var(--ink-strong)]">
                  {project.title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-[var(--ink-soft)]">{project.description}</p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <li key={tech} className="skill-pill">
                      {tech}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="grid gap-6 md:grid-cols-[1.15fr_0.85fr]">
          <div className="rounded-[2rem] border border-[var(--line)] bg-white/70 p-6 backdrop-blur-sm">
            <div className="section-heading reveal">
              <p>Tech Playground</p>
              <h2>Stack fullstack pour des produits solides</h2>
            </div>
            <div className="mt-5 grid gap-4 sm:grid-cols-3">
              {stackBlocks.map((block, index) => (
                <div
                  key={block.title}
                  className="reveal rounded-2xl border border-[var(--line)] bg-[var(--surface-soft)] p-4"
                  style={{ "--delay": `${index * 90 + 160}ms` } as CSSProperties}
                >
                  <h3 className="font-[family-name:var(--font-space-grotesk)] text-sm font-bold text-[var(--ink-strong)]">
                    {block.title}
                  </h3>
                  <ul className="mt-3 space-y-2 text-sm text-[var(--ink-soft)]">
                    {block.items.map((item) => (
                      <li key={item}>- {item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <aside className="reveal rounded-[2rem] border border-[var(--line)] bg-[linear-gradient(145deg,var(--accent-green),var(--accent-pink))] p-6">
            <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[var(--ink-muted)]">
              Workflow
            </p>
            <h3 className="mt-3 font-[family-name:var(--font-space-grotesk)] text-2xl font-bold text-[var(--ink-strong)]">
              Un accompagnement concret en 3 etapes
            </h3>
            <ol className="mt-5 space-y-4 text-sm text-[var(--ink-soft)]">
              <li className="timeline-item">
                <strong>01.</strong> Echange sur tes besoins, ton budget et tes objectifs.
              </li>
              <li className="timeline-item">
                <strong>02.</strong> Creation du site, contenus, SEO de base et validations.
              </li>
              <li className="timeline-item">
                <strong>03.</strong> Deploiement, formation rapide et suivi apres mise en ligne.
              </li>
            </ol>
          </aside>
        </section>

        <section id="contact" className="reveal rounded-[2rem] border border-[var(--line)] bg-white/70 p-8 text-center backdrop-blur-sm">
          <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[var(--ink-muted)]">
            Let&apos;s build together
          </p>
          <h2 className="mt-3 font-[family-name:var(--font-space-grotesk)] text-3xl font-bold text-[var(--ink-strong)] md:text-4xl">
            Tu veux lancer le site de ton activite ?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-[var(--ink-soft)] md:text-base">
            Je t&apos;accompagne de la premiere idee jusqu&apos;au deploiement, avec un suivi clair pour te
            rendre autonome et faire evoluer ton site.
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <a
              href="mailto:ambre.prqt@gmail.com"
              className="rounded-full bg-[var(--ink-strong)] px-6 py-3 text-sm font-semibold text-white transition hover:translate-y-[-2px]"
            >
              m&apos;ecrire
            </a>
            <a
              href="https://www.linkedin.com/in/ambre-parquet-53bb76218/"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-[var(--line)] bg-white/80 px-6 py-3 text-sm font-semibold text-[var(--ink-strong)] transition hover:border-[var(--accent-pink)]"
            >
              linkedin
            </a>
            <a
              href="https://github.com/Ambreprqt"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-[var(--line)] bg-white/80 px-6 py-3 text-sm font-semibold text-[var(--ink-strong)] transition hover:border-[var(--accent-green-strong)]"
            >
              github
            </a>
          </div>
        </section>
      </div>
    </div>
  );
}
