import type { Route } from "next";
import Link from "next/link";
import { site } from "@/lib/site";
import { buttonVariants } from "@arshad/ui/components/button";
import { cn } from "@arshad/ui/lib/cn";

const ENTER = cn(
  "starting:translate-y-4 starting:opacity-1 starting:blur-[10px]",
  "motion-safe:transition-[opacity,filter,translate]! motion-safe:duration-1000",
);

export function Hero() {
  return (
    <section
      className={cn(
        "mx-auto grid max-w-(--layout-width) gap-8 pt-16 sm:pt-24",
        "md:grid-cols-2 md:gap-x-12",
      )}
    >
      <h1
        className={cn(
          "font-serif text-4xl/12 font-medium tracking-tight text-balance sm:text-5xl/16",
          "[text-box:trim-both_cap_alphabetic]",
          ENTER,
        )}
      >
        Build consistent interfaces.
      </h1>

      <div className="flex flex-col items-start gap-10 md:items-end md:justify-between md:gap-4">
        <p
          className={cn(
            "max-w-sm text-base text-pretty md:text-right",
            "[text-box:trim-both_cap_alphabetic]",
            "text-neutral-600 dark:text-neutral-400",
            ENTER,
            "motion-safe:delay-120",
          )}
        >
          {site.description}
        </p>

        <div className={cn("flex gap-2", ENTER, "motion-safe:delay-220")}>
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
      </div>
    </section>
  );
}
