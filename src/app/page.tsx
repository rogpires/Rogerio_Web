import Image from "next/image";
import {
  education,
  experiences,
  iot,
  profile,
  projects,
  skillGroups,
  skillHighlights,
} from "@/data/profile";
import { ContactForm } from "@/components/contact-form";
import {
  ArrowIcon,
  DownloadIcon,
  GithubIcon,
  LinkedinIcon,
  MailIcon,
  PhoneIcon,
  PinIcon,
} from "@/components/icons";

const nav = [
  { href: "#competencias", label: "Competências" },
  { href: "#iot", label: "IoT" },
  { href: "#experiencia", label: "Experiência" },
  { href: "#projetos", label: "Projetos" },
  { href: "#contato", label: "Contato" },
];

const { links } = profile;
const socials = [
  { href: links.linkedin, label: "LinkedIn", Icon: LinkedinIcon },
  { href: links.github, label: "GitHub", Icon: GithubIcon },
  { href: links.email && `mailto:${links.email}`, label: "E-mail", Icon: MailIcon },
].filter((s) => s.href);

const initials = profile.name
  .split(" ")
  .map((p) => p[0])
  .slice(0, 2)
  .join("");

function SectionTitle({ n, title, kicker }: { n: string; title: string; kicker?: string }) {
  return (
    <header className="mb-12">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
        {n} / {title}
      </p>
      {kicker && (
        <h2 className="mt-3 max-w-2xl text-3xl font-semibold tracking-tight sm:text-4xl">
          {kicker}
        </h2>
      )}
    </header>
  );
}

function Tags({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((t) => (
        <li
          key={t}
          className="rounded-md border border-border px-2.5 py-1 font-mono text-xs text-muted"
        >
          {t}
        </li>
      ))}
    </ul>
  );
}

function ProjectGrid({ items }: { items: (typeof projects)[number][] }) {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {items.map((p) => (
        <article
          key={p.title}
          className="group flex flex-col rounded-2xl border border-border bg-surface p-6 transition hover:-translate-y-0.5 hover:border-accent/50"
        >
          <h3 className="text-lg font-medium">{p.title}</h3>
          <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{p.description}</p>
          <div className="mt-5">
            <Tags items={p.stack} />
          </div>
          {(p.repo || p.demo) && (
            <div className="mt-5 flex gap-4 text-sm">
              {p.repo && (
                <a href={p.repo} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-muted hover:text-accent">
                  Código <ArrowIcon className="h-3.5 w-3.5" />
                </a>
              )}
              {p.demo && (
                <a href={p.demo} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-muted hover:text-accent">
                  Abrir demo <ArrowIcon className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          )}
        </article>
      ))}
    </div>
  );
}

export default function Home() {
  return (
    <>
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-accent focus:px-3 focus:py-2 focus:text-background"
      >
        Pular para o conteúdo
      </a>

      <header className="sticky top-0 z-40 border-b border-border/60 bg-background/80 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
          <a href="#" className="font-mono text-sm font-medium">
            <span className="text-accent">~/</span>
            {profile.name.toLowerCase().replace(/\s+/g, "-")}
          </a>
          <nav aria-label="Principal" className="hidden gap-8 text-sm text-muted md:flex">
            {nav.map((n) => (
              <a key={n.href} href={n.href} className="transition hover:text-foreground">
                {n.label}
              </a>
            ))}
          </nav>
          <a
            href="#contato"
            className="rounded-lg border border-border px-4 py-2 text-sm transition hover:border-accent hover:text-accent md:hidden"
          >
            Contato
          </a>
        </div>
      </header>

      <main id="conteudo" className="flex-1">
        {/* HERO */}
        <section className="relative overflow-hidden">
          <div className="grid-bg pointer-events-none absolute inset-0" />
          <div className="relative mx-auto grid max-w-6xl gap-14 px-6 pb-24 pt-20 md:grid-cols-[1.4fr_1fr] md:items-center md:pt-28">
            <div className="fade-up">
              <p className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-muted">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
                </span>
                {profile.location}
              </p>
              <h1 className="mt-6 text-4xl font-semibold leading-[1.05] tracking-tight sm:text-6xl">
                Olá, sou {profile.name.split(" ")[0]}.
                <br />
                <span className="text-muted">{profile.headline}.</span>
              </h1>
              <p className="mt-5 font-mono text-sm tracking-wide text-accent">
                {profile.tagline}
              </p>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">{profile.intro}</p>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="#contato"
                  className="rounded-lg bg-accent px-5 py-3 text-sm font-medium text-background transition hover:brightness-110"
                >
                  Fale comigo
                </a>
                <a
                  href="#projetos"
                  className="rounded-lg border border-border px-5 py-3 text-sm transition hover:border-accent hover:text-accent"
                >
                  Ver projetos
                </a>
                {profile.resume && (
                  <a
                    href={profile.resume}
                    download
                    className="inline-flex items-center gap-2 rounded-lg border border-border px-5 py-3 text-sm transition hover:border-accent hover:text-accent"
                  >
                    <DownloadIcon className="h-4 w-4" /> Baixar currículo
                  </a>
                )}
              </div>

              <ul className="mt-8 flex gap-2">
                {socials.map(({ href, label, Icon }) => (
                  <li key={label}>
                    <a
                      href={href}
                      target={href.startsWith("http") ? "_blank" : undefined}
                      rel="noreferrer"
                      aria-label={label}
                      className="grid h-10 w-10 place-items-center rounded-lg border border-border text-muted transition hover:border-accent hover:text-accent"
                    >
                      <Icon className="h-[18px] w-[18px]" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <figure className="fade-up mx-auto w-full max-w-sm [animation-delay:150ms]">
              <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-border bg-surface">
                {profile.photo ? (
                  <Image
                    src={profile.photo}
                    alt={`Foto de ${profile.name}`}
                    fill
                    priority
                    sizes="(min-width: 768px) 384px, 100vw"
                    className="object-cover"
                  />
                ) : (
                  <div className="grid h-full place-items-center bg-[radial-gradient(circle_at_30%_20%,rgb(242_165_65/0.18),transparent_60%)]">
                    <span className="font-mono text-7xl font-semibold text-accent/80">{initials}</span>
                  </div>
                )}
              </div>
              <figcaption className="mt-3 font-mono text-xs text-muted">
                <span className="text-accent">●</span> {profile.photoCaption}
              </figcaption>
            </figure>
          </div>

          <div className="relative mx-auto max-w-6xl px-6 pb-20">
            <dl className="grid grid-cols-3 divide-x divide-border rounded-2xl border border-border bg-surface/60">
              {profile.stats.map((s) => (
                <div key={s.label} className="flex flex-col px-4 py-6 text-center sm:px-8">
                  <dt className="order-2 mt-1 text-xs text-muted sm:text-sm">{s.label}</dt>
                  <dd className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                    {s.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* COMPETÊNCIAS */}
        <section id="competencias" className="border-t border-border">
          <div className="mx-auto max-w-6xl px-6 py-24">
            <SectionTitle n="01" title="Competências" kicker="O que eu trago para o time." />
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {skillHighlights.map((s) => (
                <article
                  key={s.title}
                  className="rounded-2xl border border-border bg-surface p-6 transition hover:border-accent/50"
                >
                  <h3 className="text-lg font-medium">{s.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{s.text}</p>
                </article>
              ))}
            </div>
            <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {skillGroups.map((g) => (
                <div key={g.label}>
                  <h3 className="mb-3 font-mono text-xs uppercase tracking-[0.15em] text-muted">
                    {g.label}
                  </h3>
                  <Tags items={g.items} />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* IOT */}
        <section id="iot" className="border-t border-border">
          <div className="mx-auto max-w-6xl px-6 py-24">
            <SectionTitle n="02" title="IoT e hardware" kicker={iot.kicker} />
            <p className="-mt-6 max-w-3xl leading-relaxed text-muted">{iot.text}</p>
            <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {iot.capabilities.map((g) => (
                <div key={g.label}>
                  <h3 className="mb-3 font-mono text-xs uppercase tracking-[0.15em] text-muted">
                    {g.label}
                  </h3>
                  <Tags items={g.items} />
                </div>
              ))}
            </div>
            <h3 className="mb-6 mt-16 font-mono text-xs uppercase tracking-[0.15em] text-accent">
              Projetos de IoT
            </h3>
            <ProjectGrid items={projects.filter((p) => p.category === "iot")} />
          </div>
        </section>

        {/* EXPERIÊNCIA */}
        <section id="experiencia" className="border-t border-border">
          <div className="mx-auto max-w-6xl px-6 py-24">
            <SectionTitle n="03" title="Experiência" kicker="Onde trabalhei e o que entreguei." />
            <ol className="relative border-l border-border">
              {experiences.map((e, i) => (
                <li key={`${e.company}-${i}`} className="relative pb-12 pl-8 last:pb-0">
                  <span className="absolute -left-[5px] top-2 h-2.5 w-2.5 rounded-full border-2 border-background bg-accent" />
                  <div className="grid gap-2 md:grid-cols-[200px_1fr] md:gap-10">
                    <div className="font-mono text-xs text-muted">
                      <p>{e.period}</p>
                      {e.location && <p className="mt-1">{e.location}</p>}
                    </div>
                    <div>
                      <h3 className="text-xl font-medium">
                        {e.role} <span className="text-muted">· {e.company}</span>
                      </h3>
                      {e.summary && <p className="mt-2 text-sm leading-relaxed text-foreground/80">{e.summary}</p>}
                      <ul className="mt-3 space-y-2 text-sm leading-relaxed text-muted">
                        {e.bullets.map((b) => (
                          <li key={b} className="flex gap-3">
                            <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                            {b}
                          </li>
                        ))}
                      </ul>
                      <div className="mt-4">
                        <Tags items={e.stack} />
                      </div>
                    </div>
                  </div>
                </li>
              ))}
            </ol>

            {education.length > 0 && (
              <div className="mt-20">
                <h3 className="mb-6 font-mono text-xs uppercase tracking-[0.15em] text-muted">
                  Formação e cursos
                </h3>
                <ul className="grid gap-4 md:grid-cols-2">
                  {education.map((ed) => (
                    <li
                      key={ed.title}
                      className="flex items-baseline justify-between gap-4 rounded-xl border border-border bg-surface px-5 py-4"
                    >
                      <div>
                        <p className="font-medium">{ed.title}</p>
                        <p className="text-sm text-muted">{ed.place}</p>
                      </div>
                      {ed.period && <p className="shrink-0 font-mono text-xs text-muted">{ed.period}</p>}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </section>

        {/* PROJETOS */}
        <section id="projetos" className="border-t border-border">
          <div className="mx-auto max-w-6xl px-6 py-24">
            <SectionTitle n="04" title="Projetos" kicker="Apps e ferramentas que construí." />
            <ProjectGrid items={projects.filter((p) => p.category === "software")} />
            {links.github && (
              <a
                href={links.github}
                target="_blank"
                rel="noreferrer"
                className="mt-8 inline-flex items-center gap-2 text-sm text-muted hover:text-accent"
              >
                Mais projetos no GitHub <ArrowIcon className="h-4 w-4" />
              </a>
            )}
          </div>
        </section>

        {/* CONTATO */}
        <section id="contato" className="border-t border-border">
          <div className="mx-auto grid max-w-6xl gap-12 px-6 py-24 md:grid-cols-[1fr_1.3fr]">
            <div>
              <SectionTitle n="05" title="Contato" kicker="Vamos conversar?" />
              <p className="-mt-6 max-w-sm text-muted">
                Aberto a oportunidades, projetos e uma boa conversa sobre tecnologia.
              </p>
              <ul className="mt-8 space-y-4 text-sm">
                {links.email && (
                  <li>
                    <a href={`mailto:${links.email}`} className="flex items-center gap-3 hover:text-accent">
                      <MailIcon className="h-4 w-4 text-accent" /> {links.email}
                    </a>
                  </li>
                )}
                {links.whatsapp && (
                  <li>
                    <a href={`https://wa.me/${links.whatsapp}`} target="_blank" rel="noreferrer" className="flex items-center gap-3 hover:text-accent">
                      <PhoneIcon className="h-4 w-4 text-accent" /> WhatsApp
                    </a>
                  </li>
                )}
                <li>
                  <a href={links.linkedin} target="_blank" rel="noreferrer" className="flex items-center gap-3 hover:text-accent">
                    <LinkedinIcon className="h-4 w-4 text-accent" /> LinkedIn
                  </a>
                </li>
                <li className="flex items-center gap-3 text-muted">
                  <PinIcon className="h-4 w-4 text-accent" /> {profile.location}
                </li>
              </ul>
            </div>
            <div className="rounded-2xl border border-border bg-surface p-6 sm:p-8">
              {links.email ? (
                <ContactForm email={links.email} />
              ) : (
                <p className="text-muted">
                  O formulário aparece aqui assim que você preencher <code className="text-accent">links.email</code> em{" "}
                  <code className="text-accent">src/data/profile.ts</code>.
                </p>
              )}
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-border">
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-2 px-6 py-8 font-mono text-xs text-muted sm:flex-row">
          <p>
            {profile.fullName} · {profile.headline}
          </p>
          <p>© 2026</p>
        </div>
      </footer>
    </>
  );
}
