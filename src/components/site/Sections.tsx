import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Github, Instagram, Linkedin, Plus, Trophy, X } from "lucide-react";
import { Asterisk, Kicker, Reveal, SectionHeader, Sparkle, Tag } from "./primitives";
import {
  achievements,
  certifications,
  club,
  education,
  experience,
  focusAreas,
  leadership,
  projects,
  skillGroups,
  stickerSkills,
  type Project,
} from "./data";

const wrap = "mx-auto max-w-[1360px] px-4 sm:px-8 lg:px-12";

/* ------------------------------------------------------------------ */
export function WhatIDo() {
  return (
    <section className={`${wrap} py-20`}>
      <SectionHeader
        kicker="// Capabilities"
        title="What I do"
        aside="Three disciplines, one loop: model the problem, deploy it on cloud, and test it until it holds up."
      />
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {focusAreas.map((f, i) => (
          <Reveal key={f.tag} delay={i * 0.08} className="h-full">
            <article className="group flex h-full flex-col gap-6 rounded-sm border-2 border-outline bg-surface-container p-6 transition-colors duration-200 hover:border-lime">
              <header className="flex items-center justify-between">
                <span className="rounded-full border border-lime bg-ink px-4 py-1 font-label text-xs uppercase text-lime">
                  {f.tag}
                </span>
                <span className="font-label text-[11px] tabular-nums text-muted-ink">0{i + 1}</span>
              </header>
              <span className="font-display text-[96px] leading-none text-outline transition-colors duration-200 group-hover:text-lime">
                0{i + 1}
              </span>
              <div>
                <h3 className="mb-2 font-body text-[22px] font-bold">{f.title}</h3>
                <p className="font-body text-[15px] leading-relaxed text-muted-ink">{f.body}</p>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);

  return (
    <motion.div
      className="fixed inset-0 z-[70] flex items-center justify-center bg-ink/90 p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-title"
    >
      <motion.div
        className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-sm border-2 border-lime bg-surface-container p-6 sm:p-8"
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 30, opacity: 0 }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-6 flex items-center justify-between border-b border-outline pb-4">
          <span className="font-label text-xs uppercase text-lime">
            {project.id} // {project.kicker}
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            className="inline-flex items-center gap-1 font-label text-xs uppercase hover:text-lime"
          >
            Close <X className="h-4 w-4" />
          </button>
        </div>
        <h3 id="case-title" className="mb-4 font-display text-4xl uppercase sm:text-5xl">
          {project.name}
        </h3>
        <ul className="mb-6 space-y-3">
          {project.points.map((p) => (
            <li key={p} className="flex gap-3 font-body text-[15px] leading-relaxed text-muted-ink">
              <Asterisk className="mt-1 h-3.5 w-3.5 shrink-0 text-lime" />
              {p}
            </li>
          ))}
        </ul>
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-outline pt-4">
          <div className="flex flex-wrap gap-2">
            {project.stack.map((s) => (
              <Tag key={s}>{s}</Tag>
            ))}
          </div>
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 font-label text-[13px] font-bold uppercase text-lime hover:underline"
          >
            <Github className="h-4 w-4" /> GitHub
          </a>
        </div>
      </motion.div>
    </motion.div>
  );
}

function ProjectVisual({ project }: { project: Project }) {
  if (project.image) {
    return (
      <div className="group/img relative h-40 overflow-hidden sm:h-44 border border-outline bg-ink">
        <img
          src={project.image}
          alt={`${project.name} dashboard screenshot`}
          width={1400}
          height={788}
          loading="lazy"
          className="h-full w-full object-cover object-center transition-transform duration-300 group-hover/img:scale-[1.03]"
        />
        {project.imageCaption ? (
          <div className="absolute bottom-3 left-3 border border-lime bg-ink/90 px-3 py-1">
            <span className="font-label text-[11px] uppercase text-lime">
              {project.imageCaption}
            </span>
          </div>
        ) : null}
      </div>
    );
  }

  // Typographic placeholder for projects without a screenshot yet.
  return (
    <div className="relative flex h-40 flex-col justify-between overflow-hidden border border-outline bg-ink p-4 sm:h-44">
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "linear-gradient(#f3f0ef 1px, transparent 1px), linear-gradient(90deg, #f3f0ef 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
        aria-hidden="true"
      />
      <span className="relative font-label text-[11px] uppercase text-muted-ink">
        {project.kicker} // build log
      </span>
      <span
        className="pointer-events-none absolute -bottom-5 right-2 font-display text-[130px] leading-none text-outline"
        aria-hidden="true"
      >
        {project.id}
      </span>
      <div className="relative flex max-w-[75%] flex-wrap gap-2">
        {project.stack.map((s) => (
          <span
            key={s}
            className="border border-lime bg-ink/80 px-2 py-1 font-label text-[10px] uppercase text-lime"
          >
            {s}
          </span>
        ))}
      </div>
    </div>
  );
}

function ProjectCard({ project, onOpen }: { project: Project; onOpen: () => void }) {
  return (
    <Reveal className="h-full">
      <article className="flex h-full flex-col gap-4 rounded-sm border-2 border-outline bg-surface-container p-5 transition-colors duration-200 hover:border-lime">
        <header className="flex min-h-8 flex-wrap items-center justify-between gap-3 border-b border-outline pb-3">
          <span className="font-label text-[13px] font-bold uppercase text-lime">
            {project.id} // {project.kicker}
          </span>
          {project.badge ? <Tag tone="lime">{project.badge}</Tag> : null}
        </header>

        <ProjectVisual project={project} />

        <div className="flex-1">
          <h3 className="mb-2 font-display text-3xl uppercase leading-none text-paper">
            {project.name}
          </h3>
          <p className="line-clamp-3 font-body text-sm leading-relaxed text-muted-ink">
            {project.summary}
          </p>
        </div>

        <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-outline pt-3">
          <div className="flex flex-wrap gap-2">
            {project.stack.slice(0, 3).map((s) => (
              <Tag key={s}>{s}</Tag>
            ))}
          </div>
          <button
            type="button"
            onClick={onOpen}
            className="cursor-pointer font-label text-[13px] font-bold uppercase text-lime hover:underline"
          >
            View case →
          </button>
        </footer>
      </article>
    </Reveal>
  );
}

export function Work() {
  const [active, setActive] = useState<Project | null>(null);

  return (
    <section id="work" className={`${wrap} py-20`}>
      <SectionHeader
        kicker="// Selected work"
        title={
          <span className="inline-flex items-center gap-4">
            Projects <Asterisk className="h-8 w-8 text-lime" />
          </span>
        }
        aside={
          <span className="font-label text-xs uppercase">
            Archive 2024 — 2026 // 0{projects.length} builds
          </span>
        }
      />
      <div className="grid auto-rows-fr grid-cols-1 gap-5 md:grid-cols-2">
        {projects.map((p) => (
          <ProjectCard key={p.id} project={p} onOpen={() => setActive(p)} />
        ))}
      </div>
      <AnimatePresence>
        {active ? <ProjectModal project={active} onClose={() => setActive(null)} /> : null}
      </AnimatePresence>
    </section>
  );
}

/* ------------------------------------------------------------------ */
export function Experience() {
  return (
    <section id="experience" className={`${wrap} py-20`}>
      <SectionHeader
        kicker="// Field work"
        title="Experience"
        aside="Two internships across AI product engineering and cloud data."
      />
      <div className="flex flex-col gap-6">
        {experience.map((job, i) => (
          <Reveal key={job.company} delay={i * 0.08}>
            <article className="grid grid-cols-1 gap-6 rounded-sm border-2 border-outline bg-surface-container p-6 transition-colors duration-200 hover:border-lime sm:p-8 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <span className="mb-3 inline-block bg-lime px-2 py-1 font-label text-xs font-bold uppercase text-ink">
                  {job.period}
                </span>
                <div className="flex items-center gap-4">
                  <span className="inline-flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-sm border-2 border-outline-strong bg-white p-1.5">
                    <img
                      src={job.logo}
                      alt={`${job.company} logo`}
                      width={52}
                      height={52}
                      loading="lazy"
                      className="h-full w-full object-contain"
                    />
                  </span>
                  <h3 className="font-display text-4xl uppercase leading-none">{job.company}</h3>
                </div>
                <p className="mt-2 font-label text-xs uppercase tracking-wider text-lime">
                  {job.role}
                </p>
              </div>
              <div className="lg:col-span-8">
                <ul className="space-y-4">
                  {job.points.map((p) => (
                    <li
                      key={p}
                      className="flex gap-3 font-body text-[15px] leading-relaxed text-muted-ink"
                    >
                      <Asterisk className="mt-1 h-3.5 w-3.5 shrink-0 text-lime" />
                      {p}
                    </li>
                  ))}
                </ul>
                <div className="mt-6 flex flex-wrap gap-2">
                  {job.stack.map((s) => (
                    <Tag key={s}>{s}</Tag>
                  ))}
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
function Row({ period, title, body }: { period: string; title: string; body: string }) {
  return (
    <div className="grid grid-cols-12 items-center gap-4 border-b border-ink/30 py-4">
      <span className="col-span-12 font-label text-[13px] font-bold tabular-nums uppercase sm:col-span-4">
        {period}
      </span>
      <div className="col-span-12 sm:col-span-8">
        <h4 className="font-body text-lg font-bold uppercase sm:text-[22px]">{title}</h4>
        <p className="font-body text-[15px] leading-relaxed opacity-80">{body}</p>
      </div>
    </div>
  );
}

function ClubModal({ onClose }: { onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);

  return (
    <motion.div
      className="fixed inset-0 z-[70] flex items-center justify-center bg-ink/90 p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="club-title"
    >
      <motion.div
        className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-sm border-2 border-lime bg-surface-container p-6 text-paper sm:p-8"
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 30, opacity: 0 }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-6 flex items-center justify-between border-b border-outline pb-4">
          <span className="font-label text-xs uppercase text-lime">// The club I chair</span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close club details"
            className="inline-flex items-center gap-1 font-label text-xs uppercase hover:text-lime"
          >
            Close <X className="h-4 w-4" />
          </button>
        </div>
        <div className="mb-5 flex flex-wrap items-center gap-5">
          <div className="flex h-24 w-36 items-center justify-center bg-white p-2">
            <img
              src={club.logo}
              alt="SRM ACM SIGAPP logo"
              className="h-full w-auto object-contain"
            />
          </div>
          <div>
            <h3
              id="club-title"
              className="font-display text-4xl uppercase leading-none sm:text-5xl"
            >
              {club.name}
            </h3>
            <p className="mt-1 font-label text-[11px] uppercase text-muted-ink">{club.fullName}</p>
          </div>
        </div>
        <p className="mb-5 font-body text-[15px] leading-relaxed text-paper/90">{club.about}</p>
        <ul className="mb-6 space-y-3">
          {club.highlights.map((h) => (
            <li key={h} className="flex gap-3 font-body text-[15px] leading-relaxed text-muted-ink">
              <Asterisk className="mt-1 h-3.5 w-3.5 shrink-0 text-lime" />
              {h}
            </li>
          ))}
        </ul>
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-outline pt-4">
          <span className="-rotate-1 bg-lime px-3 py-1 font-display text-lg uppercase text-ink">
            {club.motto}
          </span>
          <div className="flex items-center gap-3">
            {[
              { href: club.linkedin, icon: Linkedin, label: "SRM ACM SIGAPP on LinkedIn" },
              { href: club.instagram, icon: Instagram, label: "SRM ACM SIGAPP on Instagram" },
            ].map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                title={s.label}
                className="inline-flex h-11 w-11 items-center justify-center rounded-sm border-2 border-outline-strong text-paper transition-colors hover:border-lime hover:bg-lime hover:text-ink"
              >
                <s.icon className="h-5 w-5" />
              </a>
            ))}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export function Lab() {
  const [clubOpen, setClubOpen] = useState(false);
  return (
    <section id="lab" className="torn-edges paper-grain my-8 bg-lime py-24 text-ink">
      <div className={wrap}>
        <Reveal className="mb-10 flex flex-wrap items-end justify-between gap-4 border-b-2 border-ink pb-6">
          <div>
            <Kicker dark>// Education & leadership</Kicker>
            <h2 className="section-title font-display uppercase">The Lab</h2>
          </div>
          <span className="border-2 border-ink px-4 py-1 font-label text-[13px] font-bold uppercase">
            Schedule // 2021 — 2027
          </span>
        </Reveal>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
          <Reveal>
            <h3 className="mb-2 border-b-2 border-ink pb-2 font-display text-[28px] uppercase">
              01 / Education
            </h3>
            {education.map((e) => (
              <Row key={e.title} period={e.period} title={e.title} body={e.place} />
            ))}
          </Reveal>
          <Reveal delay={0.1}>
            <h3 className="mb-2 border-b-2 border-ink pb-2 font-display text-[28px] uppercase">
              02 / Leadership
            </h3>
            <button
              type="button"
              onClick={() => setClubOpen(true)}
              aria-label={`Chair of ${club.name}: open club details`}
              className="group relative mt-4 grid w-full grid-cols-[auto_1fr] items-center gap-5 border-2 border-ink bg-paper/40 p-4 text-left transition-all hover:-translate-y-0.5 hover:bg-paper/70 hover:shadow-[6px_6px_0_0_var(--color-ink)]"
            >
              <span className="relative -rotate-3 transition-transform group-hover:rotate-0">
                <span
                  className="absolute -top-2 left-1/2 z-10 h-4 w-12 -translate-x-1/2 rotate-2 border border-outline/30 bg-tape/90"
                  aria-hidden="true"
                />
                <span className="flex h-20 w-24 items-center justify-center border-2 border-ink bg-white p-1.5 sm:h-24 sm:w-28">
                  <img
                    src={club.logo}
                    alt=""
                    loading="lazy"
                    className="h-full w-auto object-contain"
                  />
                </span>
              </span>
              <span className="min-w-0">
                <span className="mb-1 block font-label text-[12px] font-bold tabular-nums uppercase">
                  {leadership.period}
                </span>
                <span className="block font-body text-lg font-bold uppercase sm:text-[22px]">
                  {leadership.title}
                </span>
                <span className="mt-1 block font-body text-[15px] leading-relaxed opacity-80">
                  {leadership.body}
                </span>
                <span className="mt-3 inline-flex items-center gap-2 font-label text-[11px] font-bold uppercase underline decoration-2 underline-offset-4 group-hover:no-underline">
                  Tap for club story
                </span>
              </span>
              <span
                className="absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-ink text-lime transition-transform group-hover:rotate-90"
                aria-hidden="true"
              >
                <Plus className="h-4 w-4" />
              </span>
            </button>
            <div className="mt-6 grid grid-cols-3 gap-4">
              {[
                ["7", "Domains"],
                ["150+", "Members"],
                ["4+", "Projects mentored"],
              ].map(([v, l]) => (
                <div key={l} className="border-2 border-ink p-3">
                  <span className="block font-display text-4xl">{v}</span>
                  <span className="font-label text-[11px] uppercase">{l}</span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
      <AnimatePresence>
        {clubOpen ? <ClubModal onClose={() => setClubOpen(false)} /> : null}
      </AnimatePresence>
    </section>
  );
}

/* ------------------------------------------------------------------ */
const stickerStyles = [
  "-rotate-2 bg-lime text-ink border-ink",
  "rotate-2 bg-ink text-paper border-lime",
  "-rotate-2 bg-tape text-ink border-ink",
  "rotate-2 bg-lime text-ink border-ink",
  "-rotate-2 bg-ink text-lime border-paper",
  "rotate-2 bg-surface-elevated text-paper border-outline-strong",
];

export function Skills() {
  return (
    <section id="skills" className={`${wrap} py-20`}>
      <Reveal className="mb-10 text-center">
        <Kicker>// Toolkit & stack</Kicker>
        <h2 className="section-title font-display uppercase">Skills</h2>
      </Reveal>

      <Reveal className="relative mb-10 flex flex-wrap items-center justify-center gap-5 border-2 border-outline bg-surface-container p-8 lg:gap-8 lg:p-16">
        <Asterisk className="absolute left-4 top-4 h-6 w-6 text-lime" />
        <Sparkle filled className="absolute bottom-4 right-4 h-6 w-6 text-lime" />
        {stickerSkills.map((s, i) => (
          <span
            key={s}
            className={`rounded-sm border-2 px-6 py-3 font-display text-2xl uppercase tracking-wide transition-transform duration-150 hover:rotate-0 sm:text-[28px] ${stickerStyles[i % stickerStyles.length]}`}
          >
            {s}
          </span>
        ))}
      </Reveal>

      <div className="mb-4 flex flex-wrap items-center justify-end gap-5 font-label text-[11px] uppercase text-muted-ink">
        <span className="inline-flex items-center gap-2">
          <span className="inline-block h-3 w-3 bg-lime" aria-hidden="true" /> Core strength
        </span>
        <span className="inline-flex items-center gap-2">
          <span className="inline-block h-3 w-3 border border-outline-strong" aria-hidden="true" />{" "}
          Working knowledge
        </span>
      </div>

      <div className="grid grid-cols-1 gap-px border-2 border-outline bg-outline sm:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((g, i) => (
          <Reveal key={g.label} delay={i * 0.05} className="bg-ink p-6">
            <div className="mb-5 flex items-center justify-between">
              <span className="font-label text-xs font-bold uppercase tracking-[0.18em] text-muted-ink">
                {g.label}
              </span>
              <span className="font-label text-[11px] tabular-nums text-outline-strong">
                {String(i + 1).padStart(2, "0")}
              </span>
            </div>
            <ul className="flex flex-wrap gap-2">
              {g.items.map((s) => {
                const core = g.core.includes(s);
                return (
                  <li
                    key={s}
                    className={`inline-flex items-center gap-1.5 rounded-sm border-2 px-3 py-1.5 font-label text-[13px] transition-colors duration-150 ${
                      core
                        ? "border-lime bg-lime font-bold text-ink"
                        : "border-outline bg-surface-container text-paper hover:border-lime hover:text-lime"
                    }`}
                  >
                    {core ? <span aria-hidden="true">✦</span> : null}
                    {s}
                    {core ? <span className="sr-only"> (core strength)</span> : null}
                  </li>
                );
              })}
            </ul>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
export function Wins() {
  return (
    <section id="wins" className={`${wrap} py-20`}>
      <SectionHeader
        kicker="// Podiums & paper"
        title="Achievements"
        aside="Hackathons and expos where the builds held up under a deadline."
      />
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {achievements.map((a, i) => (
          <Reveal key={a.event} delay={(i % 2) * 0.08} className="h-full">
            <article
              className={`flex h-full flex-col gap-4 rounded-sm border-2 p-6 transition-colors duration-200 sm:p-8 ${
                i === 0
                  ? "paper-grain border-ink bg-lime text-ink"
                  : "border-outline bg-surface-container hover:border-lime"
              }`}
            >
              <header className="flex items-center justify-between">
                <span
                  className={`inline-flex items-center gap-2 font-label text-xs font-bold uppercase ${i === 0 ? "" : "text-lime"}`}
                >
                  <Trophy className="h-4 w-4" /> {a.place}
                </span>
                <span
                  className={`font-label text-[11px] uppercase ${i === 0 ? "opacity-70" : "text-muted-ink"}`}
                >
                  {a.date}
                </span>
              </header>
              <h3 className="font-display text-3xl uppercase sm:text-4xl">{a.event}</h3>
              <p
                className={`font-body text-[15px] leading-relaxed ${i === 0 ? "opacity-85" : "text-muted-ink"}`}
              >
                {a.body}
              </p>
            </article>
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-16">
        <div className="mb-6 flex items-center gap-3">
          <Asterisk className="h-5 w-5 text-lime" />
          <h3 className="font-display text-3xl uppercase">Certifications</h3>
        </div>
        <div className="grid grid-cols-1 gap-px border-2 border-outline bg-outline sm:grid-cols-2 lg:grid-cols-4">
          {certifications.map((c) => (
            <div
              key={c.name}
              className="group flex flex-col items-center gap-5 bg-ink px-6 py-8 text-center"
            >
              <img
                src={c.badge}
                alt={`${c.name} badge`}
                loading="lazy"
                className="h-40 w-full object-contain drop-shadow-[0_8px_24px_rgba(0,0,0,0.6)] transition-transform duration-300 group-hover:-translate-y-1 group-hover:scale-105"
              />
              <p className="font-body text-base font-semibold leading-snug transition-colors group-hover:text-lime">
                {c.name}
              </p>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
