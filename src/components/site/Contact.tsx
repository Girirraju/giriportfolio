import { Code2, Github, Linkedin, Mail, Phone } from "lucide-react";
import { Asterisk, Marquee, Reveal, Sparkle } from "./primitives";
import { profile } from "./data";

export function Contact() {
  return (
    <>
      <section className="overflow-hidden border-y-2 border-outline bg-ink py-3" aria-hidden="true">
        <Marquee
          slow
          className="font-display text-3xl uppercase sm:text-4xl"
          text={
            <>
              Let's build <span className="text-lime">✦</span> Let's build{" "}
              <span className="text-lime">✦</span> Let's build <span className="text-lime">✦</span>
            </>
          }
        />
      </section>

      <section id="contact" className="mx-auto max-w-[1360px] px-4 py-20 sm:px-8 lg:px-12">
        <Reveal>
          <div className="relative overflow-hidden rounded-2xl border border-outline bg-surface-container px-6 py-12 sm:px-12 sm:py-16 lg:px-16">
            {/* soft lime glow */}
            <div
              className="pointer-events-none absolute -bottom-40 left-1/2 h-80 w-[36rem] -translate-x-1/2 rounded-full bg-lime/15 blur-3xl"
              aria-hidden="true"
            />

            <div className="relative grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <span className="mb-4 block font-label text-xs uppercase text-lime">
                  // Get in touch
                </span>
                <h2 className="section-title mb-5 font-display uppercase text-paper">
                  Let's build
                </h2>
                <p className="mb-8 max-w-lg font-body text-lg leading-relaxed text-muted-ink">
                  Open to AI and cloud roles, research collabs, internships and anything worth
                  shipping.
                </p>
                <div className="flex flex-wrap gap-3">
                  <a
                    href={`mailto:${profile.email}`}
                    className="inline-flex items-center gap-2 rounded-full border-2 border-lime bg-lime px-7 py-3 font-label text-[13px] font-bold uppercase text-ink transition-colors hover:border-paper hover:bg-paper"
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    Email me
                  </a>
                  <a
                    href={profile.phoneHref}
                    className="inline-flex items-center gap-2 rounded-full border-2 border-outline-strong bg-ink px-7 py-3 font-label text-[13px] font-bold uppercase text-paper transition-colors hover:border-lime hover:text-lime"
                  >
                    <Phone className="h-4 w-4" aria-hidden="true" />
                    {profile.phone}
                  </a>
                </div>
              </div>

              {/* sticker stack */}
              <div
                className="relative hidden justify-center lg:col-span-5 lg:flex"
                aria-hidden="true"
              >
                <div className="relative h-64 w-72">
                  <div className="absolute inset-0 rotate-6 border-2 border-outline-strong bg-surface-elevated" />
                  <div className="torn-sticker paper-grain absolute inset-0 -rotate-3 bg-lime p-7 text-ink">
                    <span className="mb-3 block font-label text-[11px] uppercase opacity-80">
                      // Status
                    </span>
                    <p className="font-display text-4xl uppercase leading-[0.95]">
                      Replies
                      <br />
                      in &lt; 24h
                    </p>
                    <span className="mt-4 block font-label text-[11px] uppercase">
                      {profile.location}
                    </span>
                    <Asterisk className="absolute bottom-5 right-5 h-8 w-8" />
                  </div>
                  <div className="absolute -top-3 left-1/2 z-10 h-6 w-24 -translate-x-1/2 rotate-2 border border-outline/40 bg-tape/90" />
                  <Sparkle filled className="absolute -right-6 -top-6 h-12 w-12 text-lime" />
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}

export function Footer() {
  return (
    <footer className="paper-grain border-t-2 border-ink bg-lime text-ink">
      <div className="mx-auto flex max-w-[1360px] flex-wrap items-center justify-between gap-6 px-4 py-8 sm:px-8 lg:px-12">
        <div className="flex flex-wrap items-center gap-4">
          <span className="font-display text-4xl uppercase">Giridharan R</span>
          <span className="border border-ink px-2 py-1 font-label text-[11px] uppercase">
            © {new Date().getFullYear()} · Chennai
          </span>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          {[
            { href: profile.github, icon: Github, label: "GitHub" },
            { href: profile.linkedin, icon: Linkedin, label: "LinkedIn" },
            { href: profile.leetcode, icon: Code2, label: "LeetCode" },
          ].map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={s.label}
              className="inline-flex h-11 w-11 items-center justify-center rounded-sm border-2 border-ink transition-colors hover:bg-ink hover:text-lime"
            >
              <s.icon className="h-5 w-5" />
            </a>
          ))}
          <a
            href={`mailto:${profile.email}`}
            className="inline-flex items-center rounded-sm border-2 border-ink bg-ink px-6 py-2.5 font-label text-[13px] font-bold uppercase text-lime transition-colors hover:bg-surface-elevated"
          >
            Email me
          </a>
        </div>
      </div>
    </footer>
  );
}
