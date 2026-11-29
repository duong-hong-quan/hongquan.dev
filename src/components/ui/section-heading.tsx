import { mergeClasses } from "@/lib/utils";

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  large?: boolean;
  className?: string;
};

const SectionHeading = ({ eyebrow, title, large, className }: SectionHeadingProps) => (
  <div className={mergeClasses("flex flex-col gap-1", className)}>
    <span className="font-body text-label-md uppercase text-brand-text">{eyebrow}</span>
    <h2
      className={mergeClasses(
        "font-display text-ink",
        large ? "text-headline-lg-mobile lg:text-headline-lg" : "text-headline-md"
      )}
    >
      {title}
    </h2>
  </div>
);

export default SectionHeading;
