"use client";

import { motion } from "framer-motion";

import { LIFECYCLE } from "@/lib/content";
import { EASE_ENTER, FadeUp } from "@/components/ui/motion";
import SectionHeading from "@/components/ui/section-heading";

const LifecycleSection = () => (
  <FadeUp inView>
    <section className="flex flex-col gap-6">
      <SectionHeading eyebrow="Workflow" title="Technical Leadership Lifecycle" />

      <div className="relative grid grid-cols-1 items-stretch gap-4 sm:grid-cols-2 lg:grid-cols-5">
        <div className="pipeline-bar absolute left-8 right-8 top-10 hidden h-0.5 origin-left animate-pipeline bg-brand lg:block" />

        {LIFECYCLE.map((step, i) => (
          <motion.div
            key={step.title}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.45, delay: i * 0.08, ease: EASE_ENTER }}
            whileHover={{ y: -4 }}
            className="relative z-10 flex h-full flex-col gap-2 rounded-md border border-line bg-card p-5 transition-colors duration-state-change hover:border-brand"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded bg-brand-soft text-on-brand-soft">
              <step.icon className="h-5 w-5" aria-hidden="true" />
            </span>
            <h3 className="font-title text-title-md text-ink">{step.title}</h3>
            <p className="font-body text-body-md text-ink-variant">{step.description}</p>
          </motion.div>
        ))}
      </div>
    </section>
  </FadeUp>
);

export default LifecycleSection;
