import { useState } from "react";
import { Check, Code2, Github, Linkedin, Mail, MapPin, Phone } from "lucide-react";
import { Kicker, Marquee, Reveal } from "./primitives";
import { profile } from "./data";
import { submitContact, type ContactSubmission } from "@/lib/api/contact.functions";

const subjects: ContactSubmission["subject"][] = [
  "Collaboration",
  "Internship",
  "Project",
  "Other",
];

const inputCls =
  "w-full rounded-sm border-2 border-outline bg-ink px-4 py-3 font-body text-[15px] text-paper placeholder:text-outline-strong focus:border-lime focus:outline-none";

function ContactForm() {
  const [form, setForm] = useState<ContactSubmission>({
    name: "",
    email: "",
    subject: "Collaboration",
    message: "",
  });
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [ref, setRef] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState("sending");
    try {
      const res = await submitContact({ data: form });
      setRef(res.referenceId);
      setState("sent");
      setForm({ name: "", email: "", subject: "Collaboration", message: "" });
    } catch (err) {
      console.error(err);
      setState("error");
    }
  }

  if (state === "sent") {
    return (
      <div className="flex h-full flex-col items-center justify-center gap-4 rounded-sm border-2 border-lime bg-surface-container p-10 text-center">
        <span className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-lime text-ink">
          <Check className="h-7 w-7" />
        </span>
        <h3 className="font-display text-4xl uppercase">Message received</h3>
        <p className="max-w-sm text-muted-ink">Thanks — I'll get back to you within a day.</p>
        {ref ? (
          <span className="font-label text-[11px] uppercase text-lime">Ref: {ref}</span>
        ) : null}
        <button
          type="button"
          onClick={() => setState("idle")}
          className="font-label text-xs font-bold uppercase text-lime hover:underline"
        >
          Send another →
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      className="flex h-full flex-col gap-5 rounded-sm border-2 border-outline bg-surface-container p-6 sm:p-8"
    >
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <label className="block">
          <span className="mb-2 block font-label text-[11px] uppercase text-lime">Name</span>
          <input
            required
            minLength={2}
            className={inputCls}
            value={form.name}
            onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
            placeholder="Your name"
          />
        </label>
        <label className="block">
          <span className="mb-2 block font-label text-[11px] uppercase text-lime">Email</span>
          <input
            required
            type="email"
            className={inputCls}
            value={form.email}
            onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
            placeholder="you@company.com"
          />
        </label>
      </div>
      <fieldset>
        <legend className="mb-2 block font-label text-[11px] uppercase text-lime">Subject</legend>
        <div className="flex flex-wrap gap-2">
          {subjects.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setForm((f) => ({ ...f, subject: s }))}
              aria-pressed={form.subject === s}
              className={`rounded-sm border-2 px-3 py-1.5 font-label text-xs uppercase transition-colors ${
                form.subject === s
                  ? "border-lime bg-lime text-ink"
                  : "border-outline text-paper hover:border-lime"
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </fieldset>
      <label className="block flex-1">
        <span className="mb-2 block font-label text-[11px] uppercase text-lime">Message</span>
        <textarea
          required
          minLength={10}
          rows={5}
          className={`${inputCls} h-full min-h-32 resize-none`}
          value={form.message}
          onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
          placeholder="What are we building?"
        />
      </label>
      {state === "error" ? (
        <p className="font-label text-xs uppercase text-destructive">
          That didn't go through — try again, or email me directly.
        </p>
      ) : null}
      <button
        type="submit"
        disabled={state === "sending"}
        className="inline-flex w-full items-center justify-center rounded-sm border-2 border-lime bg-lime px-6 py-3 font-label text-[13px] font-bold uppercase text-ink transition-colors hover:border-paper hover:bg-paper disabled:opacity-60"
      >
        {state === "sending" ? "Sending…" : "Send message →"}
      </button>
    </form>
  );
}

export function Contact() {
  const channels = [
    { icon: Mail, label: profile.email, href: `mailto:${profile.email}` },
    { icon: Phone, label: profile.phone, href: profile.phoneHref },
    { icon: Linkedin, label: "LinkedIn", href: profile.linkedin },
    { icon: Github, label: "GitHub", href: profile.github },
    { icon: Code2, label: "LeetCode", href: profile.leetcode },
    { icon: MapPin, label: profile.location },
  ];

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
        <Reveal className="mb-10 flex flex-wrap items-end justify-between gap-4 border-b-2 border-outline pb-6">
          <div>
            <Kicker>// Contact</Kicker>
            <h2 className="section-title font-display uppercase">Get in touch</h2>
          </div>
          <span className="font-label text-xs uppercase text-muted-ink">
            Response time &lt; 24h
          </span>
        </Reveal>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <div className="flex h-full flex-col gap-2 rounded-sm border-2 border-outline bg-surface-container p-6 sm:p-8">
              <h3 className="mb-4 font-display text-3xl uppercase">Direct lines</h3>
              {channels.map((c) => {
                const inner = (
                  <>
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center border-2 border-outline-strong transition-colors group-hover:border-lime group-hover:text-lime">
                      <c.icon className="h-4 w-4" />
                    </span>
                    <span className="break-all font-label text-[13px]">{c.label}</span>
                  </>
                );
                return c.href ? (
                  <a
                    key={c.label}
                    href={c.href}
                    target={c.href.startsWith("http") ? "_blank" : undefined}
                    rel="noopener noreferrer"
                    className="group flex items-center gap-4 border-b border-outline py-3 transition-colors last:border-0 hover:text-lime"
                  >
                    {inner}
                  </a>
                ) : (
                  <div key={c.label} className="group flex items-center gap-4 py-3">
                    {inner}
                  </div>
                );
              })}
            </div>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-7">
            <ContactForm />
          </Reveal>
        </div>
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
