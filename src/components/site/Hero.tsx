import { motion } from "framer-motion";
import { Github, Linkedin, Mail } from "lucide-react";
import { Asterisk, Marquee, Sparkle } from "./primitives";
import { profile, stats } from "./data";
import portrait from "@/assets/giridharan.jpg";

export function Hero() {
  return (
    <>
      <section
        id="top"
        className="relative mx-auto max-w-[1360px] px-4 pb-16 pt-8 sm:px-8 lg:px-12"
      >
        <Sparkle className="pointer-events-none absolute right-12 top-10 hidden h-10 w-10 text-lime lg:block" />

        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div className="inline-flex items-center gap-2 rounded-full bg-lime px-4 py-1 font-label text-xs font-medium uppercase text-ink">
            <span
              className="inline-block h-2 w-2 animate-pulse rounded-full bg-ink"
              aria-hidden="true"
            />
            {profile.status}
          </div>
          <span className="font-label text-xs uppercase text-muted-ink">
            {profile.location} // {profile.coords}
          </span>
        </div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.2, 0, 0, 1] }}
          className="hero-title mb-8 select-none font-display uppercase text-paper"
        >
          Giridharan <span className="text-lime">R.</span>
        </motion.h1>

        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
          <div className="flex flex-col gap-8 lg:col-span-7">
            <div className="flex items-center gap-4">
              <Asterisk className="h-6 w-6 shrink-0 text-lime" />
              <p className="font-body text-lg font-bold uppercase tracking-wide sm:text-[22px]">
                {profile.role}
              </p>
            </div>

            <motion.div
              initial={{ opacity: 0, rotate: -4 }}
              animate={{ opacity: 1, rotate: -1 }}
              transition={{ duration: 0.6, delay: 0.25 }}
              className="relative max-w-xl"
            >
              <div
                className="absolute -top-3 left-10 z-20 h-6 w-24 rotate-2 border border-outline/40 bg-tape/90"
                aria-hidden="true"
              />
              <div className="torn-sticker paper-grain bg-lime p-8 text-ink">
                <span className="mb-2 block font-label text-[11px] uppercase opacity-80">
                  // Manifesto — B.Tech CSE (Cloud), SRM IST
                </span>
                <p className="font-display text-2xl uppercase leading-tight sm:text-[28px]">
                  {profile.manifesto}
                </p>
              </div>
            </motion.div>

            <div className="grid max-w-xl grid-cols-3 gap-4 border-t border-outline pt-4">
              {stats.map((s, i) => (
                <div key={s.label}>
                  <span
                    className={`block font-display text-4xl tabular-nums ${i === 0 ? "text-lime" : "text-paper"}`}
                  >
                    {s.value}
                  </span>
                  <span className="font-label text-[11px] uppercase text-muted-ink">{s.label}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href="#work"
                className="inline-flex items-center rounded-sm border-2 border-lime bg-lime px-6 py-3 font-label text-[13px] font-bold uppercase text-ink transition-colors hover:border-paper hover:bg-paper"
              >
                See the work →
              </a>
              {[
                { href: profile.github, icon: Github, label: "GitHub" },
                { href: profile.linkedin, icon: Linkedin, label: "LinkedIn" },
                { href: `mailto:${profile.email}`, icon: Mail, label: "Email" },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target={s.href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="inline-flex h-12 w-12 items-center justify-center rounded-sm border-2 border-outline-strong text-paper transition-colors hover:border-lime hover:text-lime"
                >
                  <s.icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Taped portrait */}
          <div className="relative flex justify-center lg:col-span-5 lg:justify-end">
            <motion.div
              initial={{ opacity: 0, rotate: 6, y: 20 }}
              animate={{ opacity: 1, rotate: 2, y: 0 }}
              transition={{ duration: 0.7, delay: 0.35 }}
              className="relative w-full max-w-[380px]"
            >
              <div
                className="absolute -left-4 -top-4 z-20 h-7 w-24 -rotate-12 border border-outline/30 bg-tape/90"
                aria-hidden="true"
              />
              <div
                className="absolute -right-5 -top-3 z-20 h-7 w-20 rotate-12 border border-outline/30 bg-tape/90"
                aria-hidden="true"
              />
              <div className="border-2 border-paper bg-surface-container p-3">
                <div className="relative aspect-[3/4] overflow-hidden border border-outline bg-ink">
                  <img
                    src={portrait}
                    alt="Portrait of Giridharan R"
                    width={900}
                    height={1200}
                    fetchPriority="high"
                    className="h-full w-full object-cover object-[50%_30%] contrast-[1.05]"
                  />
                  <div className="absolute bottom-3 left-3 border border-lime bg-ink/90 px-3 py-1">
                    <span className="font-label text-[11px] uppercase text-lime">
                      AWS SAA · AI · Cloud · OCI GenAI
                    </span>
                  </div>
                </div>
                <div className="flex items-center justify-between pt-2">
                  <span className="font-label text-[11px] uppercase text-lime">Fig. 01 — Giri</span>
                  <span className="font-label text-[11px] uppercase text-muted-ink">
                    SRM IST // CSE
                  </span>
                </div>
              </div>
              <Sparkle
                filled
                className="pointer-events-none absolute -bottom-6 -left-8 h-12 w-12 text-lime"
              />
            </motion.div>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden py-6" aria-hidden="true">
        <div className="paper-grain -rotate-1 scale-x-105 border-y-2 border-ink bg-lime py-4 text-ink">
          <Marquee
            className="font-display text-3xl uppercase tracking-wider sm:text-4xl"
            text="Machine Learning ✦ Multi-Agent Systems ✦ AWS Cloud ✦ LLMs ✦ Reinforcement Learning ✦ FastAPI ✦"
          />
        </div>
      </section>
    </>
  );
}
