import { motion } from "framer-motion";
import type { ReactNode } from "react";

export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay, ease: [0.2, 0, 0, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function Kicker({ children, dark = false }: { children: ReactNode; dark?: boolean }) {
  return (
    <span
      className={`mb-2 block font-label text-xs font-medium uppercase tracking-[0.12em] ${
        dark ? "text-ink" : "text-lime"
      }`}
    >
      {children}
    </span>
  );
}

export function SectionHeader({
  kicker,
  title,
  aside,
}: {
  kicker: string;
  title: ReactNode;
  aside?: ReactNode;
}) {
  return (
    <Reveal className="mb-10 flex flex-wrap items-end justify-between gap-4 border-b-2 border-outline pb-6">
      <div>
        <Kicker>{kicker}</Kicker>
        <h2 className="section-title font-display uppercase text-paper">{title}</h2>
      </div>
      {aside ? (
        <div className="max-w-md font-body text-[15px] leading-relaxed text-muted-ink">{aside}</div>
      ) : null}
    </Reveal>
  );
}

export function Tag({
  children,
  tone = "outline",
}: {
  children: ReactNode;
  tone?: "outline" | "lime";
}) {
  return (
    <span
      className={`inline-block border px-2 py-1 font-label text-[11px] font-medium uppercase tracking-wider ${
        tone === "lime" ? "border-lime text-lime" : "border-outline text-paper"
      }`}
    >
      {children}
    </span>
  );
}

export function Sparkle({
  className = "",
  filled = false,
}: {
  className?: string;
  filled?: boolean;
}) {
  return (
    <svg className={className} viewBox="0 0 40 40" fill="none" aria-hidden="true">
      <path
        d="M20 2L22.8 17.2L38 20L22.8 22.8L20 38L17.2 22.8L2 20L17.2 17.2L20 2Z"
        stroke="currentColor"
        strokeWidth={filled ? 0 : 2}
        fill={filled ? "currentColor" : "none"}
      />
    </svg>
  );
}

export function Asterisk({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 2V22M2 12H22M4.93 4.93L19.07 19.07M19.07 4.93L4.93 19.07"
        stroke="currentColor"
        strokeWidth="2.2"
      />
    </svg>
  );
}

export function Marquee({
  text,
  slow = false,
  className = "",
}: {
  text: ReactNode;
  slow?: boolean;
  className?: string;
}) {
  return (
    <div className={`overflow-hidden ${className}`}>
      <div className={slow ? "marquee-track-slow" : "marquee-track"}>
        <span className="whitespace-nowrap px-6">{text}</span>
        <span className="whitespace-nowrap px-6" aria-hidden="true">
          {text}
        </span>
      </div>
    </div>
  );
}
