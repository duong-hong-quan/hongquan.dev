"use client";

import { useEffect, useRef, useState } from "react";
import {
  animate,
  motion,
  useInView,
  useReducedMotion,
  type HTMLMotionProps,
} from "framer-motion";

/** Design easing: cubic-bezier(0.2, 0, 0, 1) */
export const EASE_ENTER = [0.2, 0, 0, 1] as const;

type FadeUpProps = Omit<HTMLMotionProps<"div">, "ref"> & {
  /** seconds */
  delay?: number;
  /** animate on scroll into view instead of on mount */
  inView?: boolean;
  duration?: number;
};

/** Fade + 18px slide-up (the design's `fadeSlideUp`). */
export const FadeUp = ({
  delay = 0,
  inView = false,
  duration = 0.55,
  children,
  ...props
}: FadeUpProps) => {
  const initial = { opacity: 0, y: 18 };
  const visible = { opacity: 1, y: 0 };
  const transition = { duration, delay, ease: EASE_ENTER };

  return inView ? (
    <motion.div
      initial={initial}
      whileInView={visible}
      viewport={{ once: true, amount: 0.08 }}
      transition={transition}
      {...props}
    >
      {children}
    </motion.div>
  ) : (
    <motion.div initial={initial} animate={visible} transition={transition} {...props}>
      {children}
    </motion.div>
  );
};

/** Counts from 0 to `to` once scrolled into view. */
export const CountUp = ({ to, suffix = "" }: { to: number; suffix?: string }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const reduce = useReducedMotion();
  const [value, setValue] = useState(reduce ? to : 0);

  useEffect(() => {
    if (!inView) return;
    if (reduce) {
      setValue(to);
      return;
    }
    const controls = animate(0, to, {
      duration: 1.2,
      ease: EASE_ENTER,
      onUpdate: (v) => setValue(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, to, reduce]);

  return (
    <span ref={ref} className="tabular-nums">
      {value}
      {suffix}
    </span>
  );
};
