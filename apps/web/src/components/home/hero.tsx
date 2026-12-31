import type { Route } from "next";
import Link from "next/link";
import { Dashboard } from "@/components/home/dashboard";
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

export function Hero() {
  return (
    <section className="pt-14 pb-20 [--window-width:--spacing(344)] sm:pt-20">
      <div
        aria-hidden
        className={cn(
          "pointer-events-none fixed inset-x-(--layout-padding) inset-y-0 z-10 max-lg:hidden",
          "mx-auto max-w-(--window-width) origin-top border-x-hairline border-current/10",
          "starting:scale-y-0 starting:opacity-0",
          "motion-safe:transition-[scale,opacity]! motion-safe:delay-120 motion-safe:duration-1000",
        )}
      />

      <h1
        className={cn(
          "mx-auto max-w-(--layout-width)",
          "font-serif text-4xl/12 font-medium tracking-tight text-balance sm:text-5xl/16",
          ENTER,
        )}
      >
        Build consistent interfaces
      </h1>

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
          <Dashboard />
        </div>
      </div>
    </section>
  );
}
