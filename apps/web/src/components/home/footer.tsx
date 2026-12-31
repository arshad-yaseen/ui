import { Signature } from "@/components/home/footer/signature";
import { site } from "@/lib/site";
import { cn } from "@arshad/ui/lib/cn";

export function Footer() {
  return (
    <footer className="px-(--layout-padding) pb-10 text-center text-sm text-neutral-600 dark:text-neutral-400">
      Built by{" "}
      <a
        href={site.author.url}
        rel="author"
        aria-label={site.author.name}
        className={cn(
          "touch-target relative ms-1 inline-block rounded-sm align-[--spacing(-2.25)] transition-colors",
          "text-neutral-700 hover:text-foreground dark:text-neutral-300 dark:hover:text-foreground",
          "focus:not-focus-visible:outline-hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
        )}
      >
        <Signature />
      </a>
    </footer>
  );
}
