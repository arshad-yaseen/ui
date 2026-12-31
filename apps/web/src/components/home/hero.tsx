import type { Route } from "next";
import Link from "next/link";
import { Dashboard } from "@/components/home/dashboard";
import { site } from "@/lib/site";
import { buttonVariants } from "@arshad/ui/components/button";
import { cn } from "@arshad/ui/lib/cn";

export function Hero() {
  return (
    <section className="pt-14 pb-20 [--window-width:--spacing(344)] sm:pt-20">
      <div
        aria-hidden
        className={cn(
          "pointer-events-none fixed inset-x-(--layout-padding) inset-y-0 z-10 max-lg:hidden",
          "mx-auto max-w-(--window-width) border-x-hairline border-current/10",
        )}
      />

      <h1
        className={cn(
          "mx-auto max-w-(--layout-width)",
          "font-serif text-4xl/12 font-medium tracking-tight text-balance sm:text-5xl/16",
        )}
      >
        Build consistent interfaces
      </h1>

      <div className="mx-auto mt-8 flex max-w-(--layout-width) gap-2">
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

      <div className="-mx-(--layout-padding) mt-14 border-y-hairline border-current/10 sm:mt-16 lg:px-(--layout-padding)">
        <div className="mx-auto max-w-(--window-width)">
          <Dashboard />
        </div>
      </div>
    </section>
  );
}
