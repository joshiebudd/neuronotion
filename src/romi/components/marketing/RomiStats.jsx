import { useEffect, useRef, useState } from "react";
import { Badge } from "../ui/Badge";
import { Container } from "../layout/Container";

/*
 * "Built on science and experience" stats section.
 * Animated supported-count headline + six clinical stat tiles in a soft
 * surface card. Sits in the beige flow below RomiInAction.
 */

const SUPPORTED_COUNT = 15241;

// `order` is mobile-only (2-up). `lg:order-none` resets to natural DOM order
// so desktop (3-up) stays 83/62/59 - 36/16/32. Mobile sorts to the order Josh
// wants: 83/36 - 59/62 - 16/32.
const stats = [
  { value: "83%", label: "improved daily functioning", order: "order-none lg:order-none" },
  { value: "62%", label: "felt more in control of life", order: "order-3 lg:order-none" },
  { value: "59%", label: "felt less overwhelmed", order: "order-2 lg:order-none" },
  {
    value: "36%",
    label: "improvement in task execution & organisation",
    mobileLabel: "improvement in execution and organisation",
    order: "order-1 lg:order-none",
  },
  { value: "16%", label: "reduction in ADHD symptoms", order: "order-4 lg:order-none" },
  { value: "32%", label: "improvement in mood", order: "order-5 lg:order-none" },
];

function useCountOnVisible(end, durationMs = 1800) {
  const [value, setValue] = useState(0);
  const ref = useRef(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return undefined;

    let raf;
    let startedAt = null;
    let started = false;

    const tick = (now) => {
      if (startedAt === null) startedAt = now;
      const progress = Math.min(1, (now - startedAt) / durationMs);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(end * eased));
      if (progress < 1) raf = requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && !started) {
            started = true;
            raf = requestAnimationFrame(tick);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(node);
    return () => {
      observer.disconnect();
      if (raf) cancelAnimationFrame(raf);
    };
  }, [end, durationMs]);

  return [value, ref];
}

// Copy can be overridden per page (/adhd-app); the defaults are the homepage copy.
// The figures and their labels are study results, so they are not overridable.
export function RomiStats({
  badge = (
    <>
      Shaped by lived experience <span className="italic">and</span> science.
    </>
  ),
  headline = "ADHDers already have Romi in their corner",
} = {}) {
  const [count, countRef] = useCountOnVisible(SUPPORTED_COUNT);

  return (
    <section className="relative z-10 bg-[var(--romi-color-bg)] pb-24 pt-12 rounded-b-[40px] shadow-[0_28px_50px_-20px_rgb(79_46_18_/_0.16)] md:pb-32 md:pt-14 md:rounded-b-[64px]">
      <Container>
        <div className="mb-10 flex justify-center">
          <Badge avatar="/romi/landing/badge-window-stats.svg">
            <span>{badge}</span>
          </Badge>
        </div>

        <h2
          ref={countRef}
          className="text-center font-bold tracking-[-0.01em] text-[var(--romi-color-heading)]"
          style={{
            fontFamily: "var(--romi-font-display)",
            fontSize: "clamp(1.8rem, 6vw, var(--romi-display-md))",
            lineHeight: "clamp(2.2rem, 7.3vw, var(--romi-line-display-md))",
          }}
        >
          <span className="text-[var(--romi-purple)]" style={{ fontSize: "1.12em", letterSpacing: "-0.03em" }}>
            {count.toLocaleString()}
          </span>{" "}
          <span>{headline}</span>
        </h2>

        <div className="mx-auto mt-14 grid max-w-[1040px] grid-cols-2 gap-x-4 gap-y-12 md:grid-cols-3 md:gap-x-10 md:gap-y-14">
            {stats.map((stat) => (
              <div key={stat.label} className={`flex flex-col items-center text-center ${stat.order}`}>
                <div
                  className="font-bold text-[var(--romi-indigo)]"
                  style={{
                    fontFamily: "var(--romi-font-display)",
                    fontSize: "clamp(2.1rem, 7vw, var(--romi-display-lg))",
                    lineHeight: "clamp(2.6rem, 8.7vw, var(--romi-line-display-lg))",
                  }}
                >
                  {stat.value}
                </div>
                <p
                  className="mt-2 max-w-[230px] text-[var(--romi-color-ink-muted)]"
                  style={{
                    fontSize: "var(--romi-text-md)",
                    lineHeight: "var(--romi-line-md)",
                  }}
                >
                  {stat.mobileLabel ? (
                    <>
                      <span className="lg:hidden">{stat.mobileLabel}</span>
                      <span className="hidden lg:inline">{stat.label}</span>
                    </>
                  ) : (
                    stat.label
                  )}
                </p>
              </div>
            ))}
        </div>
        <p className="mt-10 text-center text-[11px] leading-snug text-[var(--romi-color-ink-soft)]">
          Figures from a two-week study of 29 Romi users (2026).
        </p>
      </Container>
    </section>
  );
}
