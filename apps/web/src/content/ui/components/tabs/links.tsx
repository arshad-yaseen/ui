"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Tabs } from "@arshad/ui/components/tabs";

const pages = [
  { href: "/ui/components/dialog", label: "Dialog" },
  { href: "/ui/components/menu", label: "Menu" },
  { href: "/ui/components/tabs", label: "Tabs" },
] as const;

export function Links() {
  const pathname = usePathname();

  return (
    <Tabs.Root value={pathname}>
      <Tabs.List variant="line" aria-label="Components">
        {pages.map(({ href, label }) => (
          <Tabs.Tab key={href} value={href} nativeButton={false} render={<Link href={href} />}>
            {label}
          </Tabs.Tab>
        ))}
        <Tabs.Indicator />
      </Tabs.List>
    </Tabs.Root>
  );
}
