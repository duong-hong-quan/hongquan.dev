import { Mail, Phone } from "lucide-react";

import { PROFILE, SOCIALS } from "@/lib/content";

const Footer = () => (
  <footer
    id="contact"
    className="border-t border-line bg-footer-bg py-10 text-footer-ink"
  >
    <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-6 md:flex-row md:items-center">
      <div className="flex items-center gap-3">
        <span className="inline-flex h-10 w-10 items-center justify-center rounded bg-brand font-display text-title-lg text-on-brand">
          Q
        </span>
        <div className="flex flex-col">
          <span className="font-display text-title-lg">{PROFILE.name}</span>
          <span className="font-body text-body-md opacity-80">{PROFILE.footerTitle}</span>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-6">
        <a
          href={PROFILE.phoneHref}
          className="inline-flex items-center gap-2 transition-opacity duration-state-change hover:opacity-80"
        >
          <Phone className="h-4 w-4 text-brand-text" aria-hidden="true" />
          <span className="font-body text-label-lg tabular-nums">{PROFILE.phone}</span>
        </a>
        <a
          href={`mailto:${PROFILE.email}`}
          className="inline-flex items-center gap-2 transition-opacity duration-state-change hover:opacity-80"
        >
          <Mail className="h-4 w-4 text-brand-text" aria-hidden="true" />
          <span className="break-all font-body text-label-lg">{PROFILE.email}</span>
        </a>
        {SOCIALS.map((s) => (
          <a
            key={s.label}
            href={s.href}
            target="_blank"
            rel="noopener noreferrer"
            className="font-body text-label-lg transition-opacity duration-state-change hover:opacity-80"
          >
            {s.label}
          </a>
        ))}
      </div>
    </div>
  </footer>
);

export default Footer;
