import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Icons from "../components/Icons";
import Spotlight from "../components/Spotlight";
import { experience, profile, projects } from "../data";

const sections = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
] as const;

function socialIcon(name: string) {
  if (name === "GitHub") return "github" as const;
  if (name === "LinkedIn") return "linkedin" as const;
  return "mail" as const;
}

function ProjectThumb({
  accent,
  title,
  image,
}: {
  accent: string;
  title: string;
  image?: string;
}) {
  return (
    <div
      className="relative mt-2 aspect-[16/9] w-full overflow-hidden rounded-lg border border-slate-200/10 bg-slate-800 shadow-md sm:mt-0"
      aria-hidden
    >
      {image ? (
        <img
          src={image}
          alt=""
          className="h-full w-full object-cover"
          loading="lazy"
        />
      ) : (
        <>
          <div
            className="absolute inset-0"
            style={{
              background: `linear-gradient(135deg, ${accent}55, #0f172a 75%)`,
            }}
          />
          <div className="absolute inset-x-3 top-3 flex items-center justify-between">
            <div className="h-1.5 w-1.5 rounded-full bg-white/30" />
            <div className="flex gap-1">
              <div className="h-1.5 w-1.5 rounded-full bg-white/20" />
              <div className="h-1.5 w-1.5 rounded-full bg-white/20" />
              <div className="h-1.5 w-1.5 rounded-full bg-white/20" />
            </div>
          </div>
          <div className="absolute inset-x-3 bottom-3">
            <div className="mb-1.5 h-1.5 w-2/3 rounded-sm bg-white/25" />
            <div className="h-1 w-1/2 rounded-sm bg-white/15" />
          </div>
        </>
      )}
      <span className="sr-only">{title} preview</span>
    </div>
  );
}

export default function Home() {
  const [active, setActive] = useState("about");
  const featured = projects.filter((p) => p.featured);

  useEffect(() => {
    const nodes = sections
      .map((s) => document.getElementById(s.id))
      .filter((n): n is HTMLElement => Boolean(n));

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) setActive(visible.target.id);
      },
      { rootMargin: "-35% 0px -50% 0px", threshold: [0, 0.25, 0.5, 1] },
    );

    nodes.forEach((n) => observer.observe(n));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <a
        href="#content"
        className="absolute left-0 top-0 z-50 -translate-y-full bg-slate-900 px-4 py-3 text-sm font-medium text-teal-300 focus:translate-y-0"
      >
        Skip to Content
      </a>
      <Spotlight />
      <div className="relative mx-auto min-h-screen max-w-screen-xl px-6 py-12 font-sans md:px-12 md:py-16 lg:px-24 lg:py-0">
        <div className="lg:flex lg:justify-between lg:gap-4">
          <header className="lg:sticky lg:top-0 lg:flex lg:max-h-screen lg:w-[48%] lg:flex-col lg:justify-between lg:py-24">
            <div>
              <h1 className="text-4xl font-bold tracking-tight text-slate-200 sm:text-5xl">
                <a href="/">{profile.name}</a>
              </h1>
              <h2 className="mt-3 text-lg font-medium tracking-tight text-slate-200 sm:text-xl">
                {profile.role}
              </h2>
              <p className="mt-4 max-w-xs leading-normal">{profile.blurb}</p>
              <nav className="nav hidden lg:block" aria-label="In-page jump links">
                <ul className="mt-16 w-max">
                  {sections.map((s) => {
                    const isActive = active === s.id;
                    return (
                      <li key={s.id}>
                        <a
                          className="group flex items-center py-3"
                          href={`#${s.id}`}
                        >
                          <span
                            className={`nav-indicator mr-4 h-px transition-all motion-reduce:transition-none ${
                              isActive
                                ? "w-16 bg-slate-200"
                                : "w-8 bg-slate-600 group-hover:w-16 group-hover:bg-slate-200 group-focus-visible:w-16 group-focus-visible:bg-slate-200"
                            }`}
                          />
                          <span
                            className={`text-xs font-bold uppercase tracking-widest ${
                              isActive
                                ? "text-slate-200"
                                : "text-slate-500 group-hover:text-slate-200 group-focus-visible:text-slate-200"
                            }`}
                          >
                            {s.label}
                          </span>
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </nav>
            </div>
            <ul className="ml-1 mt-8 flex items-center" aria-label="Social media">
              {profile.socials.map((s) => (
                <li key={s.name} className="mr-5 shrink-0 text-xs">
                  <a
                    className="block text-slate-400 transition hover:text-slate-200"
                    href={s.href}
                    target={s.href.startsWith("mailto:") ? undefined : "_blank"}
                    rel={s.href.startsWith("mailto:") ? undefined : "noreferrer"}
                    aria-label={s.label}
                  >
                    <span className="sr-only">{s.name}</span>
                    <Icons name={socialIcon(s.name)} className="h-6 w-6" />
                  </a>
                </li>
              ))}
            </ul>
          </header>

          <main id="content" className="pt-24 lg:w-[52%] lg:py-24">
            <section
              id="about"
              className="mb-16 scroll-mt-16 md:mb-24 lg:mb-36 lg:scroll-mt-24"
              aria-label="About me"
            >
              <div className="sticky top-0 z-20 -mx-6 mb-4 w-screen bg-slate-900/75 px-6 py-5 backdrop-blur md:-mx-12 md:px-12 lg:sr-only lg:relative lg:top-auto lg:mx-auto lg:w-full lg:px-0 lg:py-0 lg:opacity-0">
                <h2 className="text-sm font-bold uppercase tracking-widest text-slate-200">
                  About
                </h2>
              </div>
              <div>
                <p className="mb-4 leading-relaxed">
                  I’m a staff backend engineer with six-plus years in Scala and
                  Java. Most of that time has gone into application security:
                  taking noisy SAST, DAST, and SCA output and turning it into
                  something a team can actually triage. I work in Cats, fs2,
                  Play, and Akka, and I still write React when the product
                  surface needs it.
                </p>
                <p className="mb-4 leading-relaxed">
                  At{" "}
                  <a
                    className="font-medium text-slate-200 hover:text-teal-300 focus-visible:text-teal-300"
                    href="https://www.blackduck.com"
                    target="_blank"
                    rel="noreferrer"
                  >
                    Black Duck
                  </a>{" "}
                  (formerly Synopsys) I spend my days on{" "}
                  <span className="font-medium text-slate-200">Code Dx</span>
                  — 15+ tool connectors, a correlation engine, and a
                  multi-level finding-triage approval system used by enterprise
                  customers. I also lead a team of five. Before that, at{" "}
                  <span className="font-medium text-slate-200">IooLabs</span>, I
                  designed the Scala architecture for Freedops and built the
                  ERP and loan-calculation services around it.
                </p>
                <p className="leading-relaxed">
                  I care about the unglamorous parts of this work: normalizing
                  SARIF and OWASP formats, correlating CVEs, and migrating
                  millions of finding records without taking production down.
                  That’s the difference between a scanner dump and a risk
                  platform.
                </p>
              </div>
            </section>

            <section
              id="experience"
              className="mb-16 scroll-mt-16 md:mb-24 lg:mb-36 lg:scroll-mt-24"
              aria-label="Work experience"
            >
              <div className="sticky top-0 z-20 -mx-6 mb-4 w-screen bg-slate-900/75 px-6 py-5 backdrop-blur md:-mx-12 md:px-12 lg:sr-only lg:relative lg:top-auto lg:mx-auto lg:w-full lg:px-0 lg:py-0 lg:opacity-0">
                <h2 className="text-sm font-bold uppercase tracking-widest text-slate-200">
                  Experience
                </h2>
              </div>
              <ol className="group/list">
                {experience.map((job) => (
                  <li key={job.company} className="mb-12">
                    <div className="group relative grid pb-1 transition-all sm:grid-cols-8 sm:gap-8 md:gap-4 lg:hover:!opacity-100 lg:group-hover/list:opacity-50">
                      <div className="absolute -inset-x-4 -inset-y-4 z-0 hidden rounded-md transition motion-reduce:transition-none lg:-inset-x-6 lg:block lg:group-hover:bg-slate-800/50 lg:group-hover:shadow-[inset_0_1px_0_0_rgba(148,163,184,0.1)] lg:group-hover:drop-shadow-lg" />
                      <header className="z-10 mb-2 mt-1 text-xs font-semibold uppercase tracking-wide text-slate-500 sm:col-span-2">
                        {job.range}
                      </header>
                      <div className="z-10 sm:col-span-6">
                        <h3 className="font-medium leading-snug text-slate-200">
                          <div>
                            {job.href && job.href !== "#" ? (
                              <a
                                className="inline-flex items-baseline font-medium leading-tight text-slate-200 hover:text-teal-300 focus-visible:text-teal-300 group/link text-base"
                                href={job.href}
                                target="_blank"
                                rel="noreferrer"
                              >
                                <span className="absolute -inset-x-4 -inset-y-2.5 hidden rounded md:-inset-x-6 md:-inset-y-4 lg:block" />
                                <span>
                                  {job.title} ·{" "}
                                  <span className="inline-block">
                                    {job.company}
                                    <Icons
                                      name="arrow"
                                      className="inline-block h-4 w-4 shrink-0 translate-y-px transition-transform group-hover/link:-translate-y-1 group-hover/link:translate-x-1 motion-reduce:transition-none ml-1"
                                    />
                                  </span>
                                </span>
                              </a>
                            ) : (
                              <span className="text-base">
                                {job.title} · {job.company}
                              </span>
                            )}
                          </div>
                        </h3>
                        {job.previous.map((t) => (
                          <div key={t} className="text-slate-500">
                            {t}
                          </div>
                        ))}
                        <p className="mt-2 text-sm leading-normal">{job.summary}</p>
                        <ul className="mt-2 flex flex-wrap" aria-label="Technologies used">
                          {job.tags.map((tag) => (
                            <li key={tag} className="mr-1.5 mt-2">
                              <div className="flex items-center rounded-full bg-teal-400/10 px-3 py-1 text-xs font-medium leading-5 text-teal-300">
                                {tag}
                              </div>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </li>
                ))}
              </ol>
              <div className="mt-12">
                <a
                  className="inline-flex items-baseline font-medium leading-tight text-slate-200 hover:text-teal-300 focus-visible:text-teal-300 group/link text-base"
                  href={profile.resume}
                  target="_blank"
                  rel="noreferrer"
                >
                  <span>
                    View Full Résumé
                    <Icons
                      name="arrow"
                      className="inline-block h-4 w-4 shrink-0 translate-y-px transition-transform group-hover/link:-translate-y-1 group-hover/link:translate-x-1 ml-1"
                    />
                  </span>
                </a>
              </div>
            </section>

            <section
              id="projects"
              className="mb-16 scroll-mt-16 md:mb-24 lg:mb-36 lg:scroll-mt-24"
              aria-label="Selected projects"
            >
              <div className="sticky top-0 z-20 -mx-6 mb-4 w-screen bg-slate-900/75 px-6 py-5 backdrop-blur md:-mx-12 md:px-12 lg:sr-only lg:relative lg:top-auto lg:mx-auto lg:w-full lg:px-0 lg:py-0 lg:opacity-0">
                <h2 className="text-sm font-bold uppercase tracking-widest text-slate-200">
                  Projects
                </h2>
              </div>
              <ul className="group/list">
                {featured.map((project) => (
                  <li key={project.title} className="mb-12">
                    <div className="group relative grid gap-4 pb-1 transition-all sm:grid-cols-8 sm:gap-8 md:gap-4 lg:hover:!opacity-100">
                      <div className="absolute -inset-x-4 -inset-y-4 z-0 hidden rounded-md transition motion-reduce:transition-none lg:-inset-x-6 lg:block lg:group-hover:bg-slate-800/50 lg:group-hover:shadow-[inset_0_1px_0_0_rgba(148,163,184,0.1)] lg:group-hover:drop-shadow-lg" />
                      <div className="z-10 sm:order-2 sm:col-span-6">
                        <h3>
                          <span className="inline-flex items-baseline font-medium leading-tight text-slate-200 group-hover:text-teal-300 text-base">
                            <span className="absolute -inset-x-4 -inset-y-2.5 hidden rounded md:-inset-x-6 md:-inset-y-4 lg:block" />
                            {project.href && project.href !== "#" ? (
                              <a
                                className="inline-flex items-baseline font-medium leading-tight text-slate-200 hover:text-teal-300 focus-visible:text-teal-300 group/link text-base"
                                href={project.href}
                                target="_blank"
                                rel="noreferrer"
                              >
                                <span className="absolute -inset-x-4 -inset-y-2.5 hidden rounded md:-inset-x-6 md:-inset-y-4 lg:block" />
                                <span>
                                  {project.title}
                                  <Icons
                                    name="arrow"
                                    className="inline-block h-4 w-4 shrink-0 translate-y-px transition-transform group-hover/link:-translate-y-1 group-hover/link:translate-x-1 motion-reduce:transition-none ml-1"
                                  />
                                </span>
                              </a>
                            ) : (
                              <span>
                                {project.title}
                                {project.meta ? (
                                  <span className="ml-2 text-xs font-normal text-slate-500">
                                    {project.meta}
                                  </span>
                                ) : null}
                              </span>
                            )}
                          </span>
                        </h3>
                        <p className="mt-2 text-sm leading-normal">{project.summary}</p>
                        <ul className="mt-2 flex flex-wrap" aria-label="Technologies used">
                          {project.tags.map((tag) => (
                            <li key={tag} className="mr-1.5 mt-2">
                              <div className="flex items-center rounded-full bg-teal-400/10 px-3 py-1 text-xs font-medium leading-5 text-teal-300">
                                {tag}
                              </div>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div className="z-10 sm:order-1 sm:col-span-2 sm:translate-y-1">
                        <ProjectThumb
                          accent={project.accent}
                          title={project.title}
                          image={project.image}
                        />
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
              <div className="mt-12">
                <Link
                  className="inline-flex items-center font-medium leading-tight text-slate-200 hover:text-teal-300 focus-visible:text-teal-300 group"
                  to="/archive"
                >
                  View Full Project Archive
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1"
                    aria-hidden
                  >
                    <path
                      fillRule="evenodd"
                      d="M3 10a.75.75 0 01.75-.75h10.638L10.23 5.29a.75.75 0 111.04-1.08l5.5 5.25a.75.75 0 010 1.08l-5.5 5.25a.75.75 0 11-1.04-1.08l4.158-3.96H3.75A.75.75 0 013 10z"
                      clipRule="evenodd"
                    />
                  </svg>
                </Link>
              </div>
            </section>

            <footer className="max-w-md pb-16 text-sm text-slate-500 sm:pb-0">
              <p>
                Layout inspired by{" "}
                <a
                  className="font-medium text-slate-400 hover:text-teal-300 focus-visible:text-teal-300"
                  href="https://brittanychiang.com/"
                  target="_blank"
                  rel="noreferrer"
                >
                  Brittany Chiang
                </a>
                . Built with React, Vite, and Tailwind CSS. Set in Inter.
              </p>
            </footer>
          </main>
        </div>
      </div>
    </>
  );
}
