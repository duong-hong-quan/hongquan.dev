"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Mail, MapPin, Phone } from "lucide-react";

import { HERO_STATS, PROFILE } from "@/lib/content";
import { CountUp, EASE_ENTER, FadeUp } from "@/components/ui/motion";

const tile =
  "rounded-md border border-line bg-card p-6 shadow-sm transition-[transform,border-color] duration-state-change hover:-translate-y-1 hover:border-brand";

const RoleCycler = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setIndex((i) => (i + 1) % PROFILE.roles.length), 3200);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="relative min-h-8 overflow-hidden" aria-live="polite">
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={index}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.3, ease: EASE_ENTER }}
          className="block font-display text-headline-md text-brand-text"
        >
          {PROFILE.roles[index]}
        </motion.span>
      </AnimatePresence>
    </div>
  );
};

const HeroSection = () => (
  <section id="hero" className="grid scroll-mt-24 grid-cols-1 items-stretch gap-4 lg:grid-cols-12">
    {/* Main tile */}
    <FadeUp className="relative flex flex-col justify-between gap-6 overflow-hidden rounded-lg border border-line bg-card p-6 shadow-sm sm:p-8 lg:col-span-8">
      <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-brand-soft opacity-70" />

      <div className="relative flex flex-col gap-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-2 rounded-full bg-brand px-3 py-1 text-on-brand">
            <span className="h-2 w-2 rounded-full bg-on-brand" />
            <span className="font-body text-label-md">{PROFILE.badge}</span>
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-success-soft px-3 py-1 text-on-success-soft">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-success" />
            </span>
            <span className="font-body text-label-md">{PROFILE.availability}</span>
          </span>
        </div>

        <div className="flex flex-col gap-1">
          <h1 className="text-balance font-display text-display-lg-mobile text-ink lg:text-display-lg">
            {PROFILE.name}
          </h1>
          <RoleCycler />
        </div>

        <p className="max-w-prose text-pretty font-body text-body-lg text-ink-variant">
          {PROFILE.summary}
        </p>
      </div>

      <div className="relative flex flex-wrap items-center justify-between gap-4 border-t border-line pt-4">
        <div className="flex flex-wrap items-center gap-2">
          <a
            href="#projects"
            className="inline-flex items-center justify-center gap-2 rounded bg-brand px-6 py-3 text-on-brand shadow-sm transition-[transform,background-color] duration-state-change hover:-translate-y-0.5 hover:bg-brand-hover"
          >
            <span className="font-body text-label-lg">Explore Projects</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
          <a
            href="#career-split"
            className="inline-flex items-center justify-center rounded border border-line bg-chip px-5 py-3 text-ink transition-colors duration-state-change hover:border-brand"
          >
            <span className="font-body text-label-lg">Career Roadmap</span>
          </a>
        </div>
        <div className="flex items-center gap-2 text-ink-variant">
          <MapPin className="h-4 w-4 text-brand-text" aria-hidden="true" />
          <span className="font-body text-label-md">{PROFILE.location}</span>
        </div>
      </div>
    </FadeUp>

    {/* Portrait tile */}
    <FadeUp
      delay={0.08}
      className="flex flex-col items-center justify-between gap-4 rounded-lg bg-brand p-6 text-center text-on-brand shadow-sm lg:col-span-4"
    >
      <div className="relative flex items-center justify-center p-2">
        <svg
          className="orbit-ring absolute inset-0 h-full w-full animate-orbit"
          viewBox="0 0 220 220"
          aria-hidden="true"
        >
          <circle
            cx="110"
            cy="110"
            r="104"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeDasharray="10 8"
            opacity="0.45"
          />
        </svg>
        <Image
          src="/images/portrait.jpg"
          alt={`${PROFILE.name} portrait`}
          width={176}
          height={176}
          priority
          className="relative h-44 w-44 rounded-full object-cover shadow-md ring-4 ring-white"
        />
      </div>
      <div className="flex flex-col gap-1">
        <span className="font-display text-title-lg">{PROFILE.tagline}</span>
        <span className="font-body text-body-md opacity-90">{PROFILE.subtitle}</span>
      </div>
      <div className="grid w-full grid-cols-2 gap-2 pt-2">
        <a
          href={PROFILE.phoneHref}
          className="inline-flex items-center justify-center gap-1.5 rounded bg-white px-3 py-2 text-brand transition-colors duration-state-change hover:bg-brand-soft hover:text-on-brand-soft"
        >
          <Phone className="h-4 w-4" aria-hidden="true" />
          <span className="font-body text-label-md">Call</span>
        </a>
        <a
          href={`mailto:${PROFILE.email}`}
          className="inline-flex items-center justify-center gap-1.5 rounded bg-white px-3 py-2 text-brand transition-colors duration-state-change hover:bg-brand-soft hover:text-on-brand-soft"
        >
          <Mail className="h-4 w-4" aria-hidden="true" />
          <span className="font-body text-label-md">Email</span>
        </a>
      </div>
    </FadeUp>

    {/* Stat tiles */}
    {HERO_STATS.map((stat, i) => (
      <FadeUp key={stat.title} delay={0.08 + i * 0.08} className="lg:col-span-4">
        <div className={`${tile} flex h-full items-center justify-between gap-4`}>
          <div className="flex flex-col gap-1">
            <span className="font-display text-headline-lg text-brand-text">
              <CountUp to={stat.value} suffix={stat.suffix ?? "+"} />
            </span>
            <span className="font-title text-title-md text-ink">{stat.title}</span>
            <span className="font-body text-label-sm text-ink-variant">{stat.caption}</span>
          </div>
          <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-md bg-brand-soft text-on-brand-soft">
            <stat.icon className="h-6 w-6" aria-hidden="true" />
          </span>
        </div>
      </FadeUp>
    ))}
  </section>
);

export default HeroSection;
