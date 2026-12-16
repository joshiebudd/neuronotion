import { useEffect, useRef, useState } from "react";
import { Check, XCircle } from "lucide-react";
import { CurvedCard } from "../ui/CurvedCard";
import { Container } from "../layout/Container";
import { cn } from "../../lib/cn";

/*
 * "Why Romi feels different" — ported from the legacy Claudia landing page and
 * refactored into the Romi design system. Light beige section, two contrasting
 * cards: Romi's ADHD-first design (mint / positive) vs other tools (coral /
 * negative). z-10 + rounded-b so the indigo Mission below curves up under it.
 * Copy is verbatim from the original ("Neuro's" -> "Romi's"); styling is new.
 *
 * Animation is ported verbatim from the legacy LPTheDifference: when the grid
 * scrolls into view the two cards slide in from opposite sides and fade up
 * (positive from the left, negative from the right) over 700ms.
 */

const romiPoints = [
  "Built for ADHD brains by ADHD brains",
  "Removes the friction that trips you up",
  "Learns about you over time",
  "Celebrates your brain exactly as it is",
];

const otherPoints = [
  "Built for neurotypicals, then adapted",
  "Overwhelm you with features and options",
  "Demand perfect input and maintenance",
  "Treat ADHD like a problem to solve",
];

function ComparisonCard({ tone, icon: Icon, title, points, isVisible }) {
  const isPositive = tone === "positive";
  return (
    <CurvedCard
      className={cn(
        "flex h-full flex-col p-7 shadow-[0_20px_48px_-28px_rgb(38_19_64_/_0.28)] transition-all duration-700 md:p-9",
        isVisible
          ? "translate-x-0 opacity-100"
          : isPositive
            ? "-translate-x-12 opacity-0"
            : "translate-x-12 opacity-0"
      )}
      style={{
        borderColor: isPositive
          ? "color-mix(in srgb, var(--romi-mint-deep) 30%, transparent)"
          : "color-mix(in srgb, var(--romi-charcoal) 12%, transparent)",
        backgroundColor: isPositive
          ? "color-mix(in srgb, var(--romi-mint) 45%, white)"
          : "color-mix(in srgb, var(--romi-charcoal) 7%, white)",
      }}
    >
      <div className="mb-6 flex items-center gap-3">
        <span
          className="grid h-9 w-9 flex-shrink-0 place-items-center rounded-full"
          style={{ backgroundColor: isPositive ? "var(--romi-mint-deep)" : "var(--romi-charcoal)" }}
        >
          <Icon className="h-5 w-5 text-white" aria-hidden="true" />
        </span>
        <h3
          className="font-bold"
          style={{
            fontFamily: "var(--romi-font-display)",
            fontSize: "1.25rem",
            color: isPositive ? "var(--romi-mint-deep)" : "var(--romi-charcoal)",
          }}
        >
          {title}
        </h3>
      </div>

      <ul className="space-y-4">
        {points.map((point) => (
          <li key={point} className="flex items-start gap-3">
            <span
              className="mt-2 h-2 w-2 flex-shrink-0 rounded-full"
              style={{ backgroundColor: isPositive ? "var(--romi-mint-deep)" : "var(--romi-charcoal)" }}
            />
            <span className="text-[17px] leading-relaxed text-[var(--romi-color-ink)]">
              {point}
            </span>
          </li>
        ))}
      </ul>
    </CurvedCard>
  );
}

// Copy can be overridden per page (/adhd-app); the defaults are the homepage copy.
export function RomiDifference({
  titleLine1 = "We know you've been failed before.",
  titleLine2 = "This time is different.",
  romiTitle = "Romi's ADHD-first design:",
  romiList = romiPoints,
  otherTitle = 'Other "ADHD-friendly" tools:',
  otherList = otherPoints,
} = {}) {
  const gridRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = gridRef.current;
    if (!el) return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { root: null, rootMargin: "0px", threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="relative z-10 bg-[var(--romi-beige-deep)] pb-24 pt-2 rounded-b-[40px] shadow-[0_28px_50px_-20px_rgb(79_46_18_/_0.16)] md:pb-32 md:pt-4 md:rounded-b-[64px]">
      <Container>
        <h2
          className="mx-auto max-w-[760px] text-center font-bold tracking-[-0.01em] text-[var(--romi-color-heading)]"
          style={{
            fontFamily: "var(--romi-font-display)",
            fontSize: "clamp(1.8rem, 6vw, var(--romi-display-md))",
            lineHeight: "clamp(2.2rem, 7.3vw, var(--romi-line-display-md))",
          }}
        >
          {titleLine1}
          <br />
          {titleLine2}
        </h2>

        <div ref={gridRef} className="mt-14 grid gap-6 md:grid-cols-2 md:gap-8">
          <ComparisonCard
            tone="positive"
            icon={Check}
            title={romiTitle}
            points={romiList}
            isVisible={isVisible}
          />
          <ComparisonCard
            tone="negative"
            icon={XCircle}
            title={otherTitle}
            points={otherList}
            isVisible={isVisible}
          />
        </div>
      </Container>
    </section>
  );
}
