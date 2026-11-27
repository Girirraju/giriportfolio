import { useEffect, useState } from "react";
import { Download, Menu, X } from "lucide-react";
import { profile } from "./data";

const links = [
  { href: "#skills", label: "Skills" },
  { href: "#lab", label: "Lab" },
  { href: "#work", label: "Work" },
  { href: "#experience", label: "Experience" },
  { href: "#wins", label: "Wins" },
  { href: "#contact", label: "Contact" },
];

export function Header() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const close = () => setOpen(false);
    window.addEventListener("hashchange", close);
    return () => window.removeEventListener("hashchange", close);
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-outline bg-ink/95 backdrop-blur">
      <div className="mx-auto flex max-w-[1360px] items-center justify-between gap-6 px-4 py-4 sm:px-8 lg:px-12">
        <a
          href="#top"
          className="inline-flex items-center gap-2 rounded-full border border-outline-strong bg-surface-container px-4 py-1.5 transition-colors hover:border-lime"
        >
          <span className="inline-block h-2 w-2 rounded-full bg-lime" aria-hidden="true" />
          <span className="font-label text-[13px] font-bold uppercase tracking-wider">
            Giriraju
          </span>
        </a>

        <nav className="flex items-center gap-6" aria-label="Primary">
          <div className="hidden items-center gap-7 lg:flex">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="font-label text-xs font-medium uppercase tracking-wider text-muted-ink transition-colors hover:text-lime"
              >
                {l.label}
              </a>
            ))}
          </div>
          <a
            href={profile.resume}
            download
            className="hidden items-center gap-2 rounded-sm border-2 border-lime bg-lime px-5 py-2 font-label text-[13px] font-bold uppercase text-ink transition-colors hover:border-paper hover:bg-paper sm:inline-flex"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            Resume
          </a>
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center border-2 border-outline-strong text-paper lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </nav>
      </div>

      {open ? (
        <div className="border-t border-outline bg-ink lg:hidden">
          <div className="mx-auto flex max-w-[1360px] flex-col px-4 py-2 sm:px-8">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="border-b border-outline py-4 font-display text-3xl uppercase text-paper last:border-0 hover:text-lime"
              >
                {l.label}
              </a>
            ))}
            <a
              href={profile.resume}
              download
              onClick={() => setOpen(false)}
              className="my-4 inline-flex items-center justify-center gap-2 rounded-sm border-2 border-lime bg-lime px-5 py-3 font-label text-[13px] font-bold uppercase text-ink sm:hidden"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              Download resume
            </a>
          </div>
        </div>
      ) : null}
    </header>
  );
}
