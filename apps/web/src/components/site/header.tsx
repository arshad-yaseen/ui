import type { ComponentProps } from "react";
import { Logo } from "@/components/site/header/logo";
import { ParentLink } from "@/components/site/header/parent-link";
import type { NavItem } from "@/lib/content";
import { ThemeToggle } from "@arshad/ui/components/theme-toggle";
import { cn } from "@arshad/ui/lib/cn";

type HeaderProps = ComponentProps<"header"> & {
  /** The pages the logo can walk up through besides home. */
  pages?: NavItem[];
};

export function Header({ pages, className, ...props }: HeaderProps) {
  return (
    <header
      className={cn(
        "sticky top-0 z-10 border-b-hairline border-transparent bg-background px-(--layout-padding)",
        "after:absolute after:inset-x-0 after:top-full after:border-t-hairline after:border-current/10",
        className,
      )}
      {...props}
    >
      <div className="mx-auto flex h-(--header-height) max-w-(--layout-width) items-center justify-between">
        <ParentLink pages={pages} className="touch-target relative shrink-0">
          <Logo className="h-5.5" />
        </ParentLink>
        <ThemeToggle className="rounded-full" />
      </div>
    </header>
  );
}
