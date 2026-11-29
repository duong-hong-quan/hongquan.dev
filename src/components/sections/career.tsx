"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronRight } from "lucide-react";

import { CAREER } from "@/lib/content";
import { mergeClasses } from "@/lib/utils";
import { EASE_ENTER, FadeUp } from "@/components/ui/motion";
import SectionHeading from "@/components/ui/section-heading";

const CareerSection = () => {
  const [active, setActive] = useState(0);
  const item = CAREER[active];

  return (
    <FadeUp inView>
      <section
        id="career-split"
        className="flex scroll-mt-24 flex-col gap-6 rounded-lg border border-line bg-card p-6 shadow-sm sm:p-8"
      >
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHeading eyebrow="Career & Evolution" title="Interactive Career Roadmap" large />
          <span className="font-body text-body-md text-ink-variant">
            Select a milestone to inspect details
          </span>
        </div>

        <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
          <div className="flex flex-col gap-2 lg:col-span-5" role="tablist" aria-orientation="vertical">
            {CAREER.map((c, i) => {
              const isActive = i === active;
              return (
                <button
                  key={c.role}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActive(i)}
                  className={mergeClasses(
                    "flex items-center justify-between gap-3 rounded-md border p-4 text-left transition-colors duration-state-change",
                    isActive
                      ? "border-brand bg-brand-soft/50"
                      : "border-line bg-tile hover:border-brand"
                  )}
                >
                  <span className="flex flex-col">
                    <span
                      className={mergeClasses(
                        "font-title text-title-md",
                        isActive ? "text-brand-text" : "text-ink"
                      )}
                    >
                      {c.role}
                    </span>
                    <span
                      className={mergeClasses(
                        "font-body text-label-sm tabular-nums",
                        isActive ? "text-ink-variant" : "text-outline"
                      )}
                    >
                      {c.meta}
                    </span>
                  </span>
                  {c.current ? (
                    <span className="rounded-full bg-success-soft px-2.5 py-0.5 font-body text-label-sm text-on-success-soft">
                      Current
                    </span>
                  ) : (
                    <ChevronRight className="h-4 w-4 shrink-0 text-outline" aria-hidden="true" />
                  )}
                </button>
              );
            })}
          </div>

          <div
            role="tabpanel"
            className="flex rounded-md border border-line bg-tile p-6 sm:p-8 lg:col-span-7"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25, ease: EASE_ENTER }}
                className="flex w-full flex-col justify-between gap-6"
              >
                <div className="flex flex-col gap-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-full bg-brand px-3 py-1 font-body text-label-md text-on-brand">
                      {item.era}
                    </span>
                    <span className="font-body text-label-md tabular-nums text-outline">
                      {item.date}
                    </span>
                  </div>
                  <h3 className="font-display text-headline-md text-ink">{item.title}</h3>
                  <p className="text-pretty font-body text-body-lg text-ink-variant">{item.desc}</p>
                </div>
                <div className="flex flex-wrap gap-2 border-t border-line pt-4">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-sm border border-line bg-card px-3 py-1 font-body text-label-md text-ink"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>
    </FadeUp>
  );
};

export default CareerSection;
