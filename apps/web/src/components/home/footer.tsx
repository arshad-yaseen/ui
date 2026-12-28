import { site } from "@/lib/site";
import { cn } from "@arshad/ui/lib/cn";

export function Footer() {
  return (
    <footer className="px-(--layout-padding) pb-10 text-center text-sm text-neutral-600 dark:text-neutral-400">
      Built by{" "}
      <a
        href={site.author.url}
        rel="author"
        className={cn(
          "touch-target relative rounded-sm font-serif text-base text-foreground",
          "underline-offset-4 hover:underline",
          "focus:not-focus-visible:outline-hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
        )}
      >
        {site.author.name}
      </a>
    </footer>
  );
}
