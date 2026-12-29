"use client";

import type { Route } from "next";
import Link from "next/link";
import { useRef, useState, type CSSProperties } from "react";
import { Dashboard } from "@/components/home/dashboard";
import { ACCENTS, Accent, type AccentName } from "@/components/home/hero/accent";
import { Corners } from "@/components/home/hero/corners";
import { Lights } from "@/components/home/hero/lights";
import { site } from "@/lib/site";
import { buttonVariants } from "@arshad/ui/components/button";
import { cn } from "@arshad/ui/lib/cn";

const ENTER = cn(
  "starting:translate-y-4 starting:opacity-1 starting:blur-[10px]",
  "motion-safe:transition-[opacity,filter,translate]! motion-safe:duration-1000",
);

const LINE = cn(
  "absolute inset-x-0 border-t-hairline border-current/10",
  "starting:scale-x-0 starting:opacity-0",
  "motion-safe:transition-[scale,opacity]! motion-safe:duration-1000",
);

const RADII =
  "[--radius-md:calc(--spacing(4)*var(--corners))] [--radius-sm:calc(--spacing(2.5)*var(--corners))] [--radius-xs:calc(--spacing(0.75)*var(--corners))]";

const DEFAULT_CORNERS = 35;

export function Hero() {
  const [accent, setAccent] = useState<AccentName>("blue");
  const [corners, setCorners] = useState(DEFAULT_CORNERS);
  const popupContainer = useRef<HTMLDivElement>(null);

  const style = { "--corners": corners / 100 } as CSSProperties;

  return (
    <section
      style={style}
      className={cn(
        "pt-14 pb-20 [--window-width:--spacing(344)] sm:pt-20",
        "[--ring:var(--color-accent-500)]",
        ACCENTS[accent].className,
      )}
    >
      <div
        aria-hidden
        className={cn(
          "pointer-events-none fixed inset-x-(--layout-padding) inset-y-0 z-10 max-lg:hidden",
          "mx-auto max-w-(--window-width) origin-top border-x-hairline border-current/10",
          "starting:scale-y-0 starting:opacity-0",
          "motion-safe:transition-[scale,opacity]! motion-safe:delay-120 motion-safe:duration-1000",
        )}
      />

      <div
        ref={popupContainer}
        className={cn(
          "mx-auto max-w-(--layout-width)",
          "[--spacing:0.25rem] sm:[--spacing:0.375rem]",
          "[--text-base:--spacing(3.75)] [--text-sm:--spacing(3.75)]",
          RADII,
        )}
      >
        <div
          className={cn("font-serif text-4xl/12 font-medium tracking-tight sm:text-5xl/12", ENTER)}
        >
          <h1 className="inline">Build consistent interfaces</h1> in{" "}
          <span className="whitespace-nowrap">
            <Accent value={accent} onValueChange={setAccent} popupContainer={popupContainer} />
            {"\u200a,"}
          </span>{" "}
          with <Corners value={corners} onValueChange={setCorners} /> corners and the{" "}
          <span className="whitespace-nowrap">
            lights <Lights />
            {"\u200a."}
          </span>
        </div>
      </div>

      <div
        className={cn(
          "mx-auto mt-8 flex max-w-(--layout-width) gap-2",
          ENTER,
          "motion-safe:delay-360",
        )}
      >
        <Link href={"/ui" as Route} className={cn(buttonVariants(), "rounded-full")}>
          Explore UI
        </Link>
        <a
          href={site.repository}
          className={cn(buttonVariants({ variant: "outline" }), "rounded-full")}
        >
          GitHub
        </a>
      </div>

      <div className="relative -mx-(--layout-padding) mt-14 border-y-hairline border-transparent sm:mt-16 lg:px-(--layout-padding)">
        <div aria-hidden className={cn(LINE, "bottom-full motion-safe:delay-240")} />
        <div aria-hidden className={cn(LINE, "top-full motion-safe:delay-360")} />
        <div
          className={cn(
            "mx-auto max-w-(--window-width)",
            ENTER,
            "motion-safe:delay-900 starting:translate-y-0",
          )}
        >
          <Dashboard className={RADII} />
        </div>
      </div>
    </section>
  );
}
