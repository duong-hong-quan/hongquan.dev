"use client";

import { useState } from "react";
import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import { ChevronDown, ChevronUp } from "lucide-react";

import { CORE_VALUES, SKILLS, SKILL_FILTERS, type SkillCategory } from "@/lib/content";
import { mergeClasses } from "@/lib/utils";
import { EASE_ENTER, FadeUp } from "@/components/ui/motion";
import SectionHeading from "@/components/ui/section-heading";

const panel = "rounded-lg border border-line bg-card p-6 shadow-sm";

const CoreValues = () => {
  const [open, setOpen] = useState(0);

  return (
    <div className={mergeClasses(panel, "flex flex-col gap-4 lg:col-span-5")}>
      <SectionHeading eyebrow="Beyond the Code" title="Core Engineering Values" />
      <div className="flex flex-col gap-3">
        {CORE_VALUES.map((value, i) => {
          const isOpen = open === i;
          const Chevron = isOpen ? ChevronUp : ChevronDown;
          return (
            <button
              key={value.title}
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpen(i)}
              className={mergeClasses(
                "flex flex-col gap-1 rounded-md border p-4 text-left transition-colors duration-state-change",
                isOpen
                  ? "border-brand bg-brand-soft/40"
                  : "border-line bg-tile hover:border-brand"
              )}
            >
              <span className="flex items-center justify-between gap-2">
                <span className="flex items-center gap-2">
                  <value.icon className="h-4 w-4 text-brand-text" aria-hidden="true" />
                  <span className="font-title text-title-md text-ink">{value.title}</span>
                </span>
                <Chevron
                  className={mergeClasses("h-4 w-4", isOpen ? "text-brand-text" : "text-outline")}
                  aria-hidden="true"
                />
              </span>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.p
                    key="desc"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25, ease: EASE_ENTER }}
                    className="overflow-hidden font-body text-body-md text-ink-variant"
                  >
                    {value.description}
                  </motion.p>
                )}
              </AnimatePresence>
            </button>
          );
        })}
      </div>
    </div>
  );
};

const TechStack = () => {
  const [filter, setFilter] = useState<"all" | SkillCategory>("all");
  const visible = SKILLS.filter((s) => filter === "all" || s.category === filter);

  return (
    <div className={mergeClasses(panel, "flex flex-col justify-between gap-6 lg:col-span-7")}>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <SectionHeading eyebrow="Technical Expertise" title="Production Stack" />
        <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter skills">
          {SKILL_FILTERS.map((f) => (
            <button
              key={f.key}
              type="button"
              aria-pressed={filter === f.key}
              onClick={() => setFilter(f.key)}
              className={mergeClasses(
                "rounded-full px-3 py-1.5 font-body text-label-md transition-colors duration-state-change",
                filter === f.key
                  ? "bg-brand text-on-brand"
                  : "bg-chip text-ink-variant hover:text-brand-text"
              )}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      <LayoutGroup>
        <motion.div layout className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          <AnimatePresence mode="popLayout" initial={false}>
            {visible.map((skill) => (
              <motion.div
                key={skill.label}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.25, ease: EASE_ENTER }}
                whileHover={{ y: -2 }}
                className="flex items-center gap-2.5 rounded border border-line bg-tile p-3.5 transition-colors duration-state-change hover:border-brand"
              >
                {skill.badge ? (
                  <span
                    className={mergeClasses(
                      "flex h-8 w-8 shrink-0 items-center justify-center font-display text-label-lg",
                      skill.badgeStyle === "inverse"
                        ? "rounded-full bg-ink text-page"
                        : "rounded bg-brand-soft text-on-brand-soft"
                    )}
                  >
                    {skill.badge}
                  </span>
                ) : (
                  skill.icon && (
                    <skill.icon className="h-5 w-5 shrink-0 text-brand-text" aria-hidden="true" />
                  )
                )}
                <span className="font-body text-label-lg text-ink">{skill.label}</span>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </LayoutGroup>
    </div>
  );
};

const AboutStackSection = () => (
  <FadeUp inView>
    <section id="about-stack" className="grid scroll-mt-24 grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
      <CoreValues />
      <TechStack />
    </section>
  </FadeUp>
);

export default AboutStackSection;
