import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

import { FEATURED_PROJECTS } from "@/lib/content";
import { FadeUp } from "@/components/ui/motion";
import SectionHeading from "@/components/ui/section-heading";

const { primary, secondary } = FEATURED_PROJECTS;

const ProjectsSection = () => (
  <section id="projects" className="flex scroll-mt-24 flex-col gap-6">
    <FadeUp inView>
      <SectionHeading eyebrow="Selected Work" title="Featured Projects" large />
    </FadeUp>

    <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
      <FadeUp inView className="lg:col-span-7">
        <article className="group flex h-full flex-col justify-between gap-4 rounded-lg border border-line bg-card p-6 shadow-sm transition-colors duration-state-change hover:border-brand">
          <div className="flex flex-col gap-4">
            <div className="relative h-56 shrink-0 overflow-hidden rounded-md border border-line">
              <Image
                src={primary.image}
                alt={primary.imageAlt}
                fill
                sizes="(min-width: 1024px) 560px, 100vw"
                className="object-cover transition-transform duration-500 ease-surface-enter group-hover:scale-105"
              />
            </div>
            <div className="flex items-start justify-between gap-4">
              <h3 className="font-display text-title-lg text-brand-text">{primary.title}</h3>
              <span className="shrink-0 rounded-full bg-success-soft px-2.5 py-1 font-body text-label-md tabular-nums text-on-success-soft">
                {primary.badge}
              </span>
            </div>
            <p className="text-pretty font-body text-body-md text-ink-variant">
              {primary.description}
            </p>
          </div>
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div className="flex flex-wrap gap-2">
              {primary.tags.map((tag, i) => (
                <span
                  key={tag}
                  className={
                    i === 0
                      ? "rounded-sm bg-brand-soft px-2.5 py-1 font-body text-label-md text-on-brand-soft"
                      : "rounded-sm bg-chip px-2.5 py-1 font-body text-label-md text-ink"
                  }
                >
                  {tag}
                </span>
              ))}
            </div>
            <a
              href={primary.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-body text-label-lg text-brand-text hover:underline"
            >
              View details <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </article>
      </FadeUp>

      <FadeUp inView delay={0.1} className="lg:col-span-5">
        <article className="group flex h-full flex-col justify-between gap-4 rounded-lg bg-brand p-6 text-on-brand shadow-sm">
          <div className="flex flex-col gap-4">
            <div className="relative h-40 shrink-0 overflow-hidden rounded-md bg-white">
              <Image
                src={secondary.image}
                alt={secondary.imageAlt}
                fill
                sizes="(min-width: 1024px) 420px, 100vw"
                className="object-cover transition-transform duration-500 ease-surface-enter group-hover:scale-105"
              />
            </div>
            <span className="self-start rounded-full bg-white px-3 py-1 font-body text-label-md text-brand">
              {secondary.kicker}
            </span>
            <h3 className="font-display text-headline-md">{secondary.title}</h3>
            <p className="text-pretty font-body text-body-md opacity-95">
              {secondary.description}
            </p>
          </div>
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div className="flex flex-wrap gap-2">
              {secondary.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-sm bg-white px-2.5 py-1 font-body text-label-md text-brand"
                >
                  {tag}
                </span>
              ))}
            </div>
            <a
              href={secondary.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-body text-label-lg hover:underline"
            >
              View details <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </article>
      </FadeUp>
    </div>
  </section>
);

export default ProjectsSection;
