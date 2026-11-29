import { MARQUEE_ITEMS } from "@/lib/content";
import { mergeClasses } from "@/lib/utils";

/** Infinite tech strip. Items are rendered twice so translateX(-50%) loops seamlessly. */
const MarqueeSection = () => {
  const loop = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <section
      aria-label="Technology marquee"
      className="marquee-wrapper overflow-hidden rounded-md border border-line bg-card py-4"
    >
      <div className="marquee-track flex w-max animate-marquee items-center gap-8 px-4">
        {loop.map((item, i) => (
          <div key={i} className="flex items-center gap-8" aria-hidden={i >= MARQUEE_ITEMS.length}>
            <span
              className={mergeClasses(
                "whitespace-nowrap font-body text-label-lg",
                (i % MARQUEE_ITEMS.length) % 2 === 0 ? "text-brand-text" : "text-ink"
              )}
            >
              {item}
            </span>
            <span className="h-1.5 w-1.5 rounded-full bg-line" />
          </div>
        ))}
      </div>
    </section>
  );
};

export default MarqueeSection;
