import { NavList } from "@/components/book/sidebar/nav-list";
import type { NavGroup } from "@/lib/content";
import { cn } from "@arshad/ui/lib/cn";

type SidebarProps = {
  nav: NavGroup[];
};

export function Sidebar({ nav }: SidebarProps) {
  return (
    <aside
      className={cn(
        "sticky top-(--header-height) hidden md:block",
        "h-[calc(100dvh-var(--header-height))] w-(--sidebar-width) shrink-0",
        "self-start overflow-y-auto overscroll-contain py-8 pr-6",
      )}
    >
      <nav className="flex flex-col gap-8">
        {nav.map((group) => (
          <div key={group.title ?? group.items[0]?.href} className="flex flex-col gap-2">
            {group.title && <p className="text-sm font-medium">{group.title}</p>}
            <NavList label={group.title ?? "Overview"} items={group.items} />
          </div>
        ))}
      </nav>
    </aside>
  );
}
