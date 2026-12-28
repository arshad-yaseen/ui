"use client";

import { useState } from "react";
import { buttonVariants } from "@arshad/ui/components/button";
import { Icon } from "@arshad/ui/components/icon";
import { Menu } from "@arshad/ui/components/menu";
import { cn } from "@arshad/ui/lib/cn";

const pages = ["Pricing", "About us", "Careers"];

const pageMenu = Menu.createHandle<string>();

export function MultipleTriggers() {
  const [published, setPublished] = useState(["Pricing", "About us"]);

  function handleToggle(page: string) {
    setPublished(
      published.includes(page) ? published.filter((other) => other !== page) : [...published, page],
    );
  }

  return (
    <>
      <ul className="w-full max-w-xs text-sm/6">
        {pages.map((page) => (
          <li
            key={page}
            className="flex items-center gap-2 border-black/10 py-1 not-first:border-t-hairline dark:border-white/10 pointer-coarse:py-2.5"
          >
            <span className="min-w-0 flex-1 truncate">{page}</span>
            <span className="text-neutral-600 dark:text-neutral-400">
              {published.includes(page) ? "Published" : "Draft"}
            </span>
            <Menu.Trigger
              handle={pageMenu}
              payload={page}
              aria-label={`Actions for ${page}`}
              className={cn(buttonVariants({ variant: "plain" }), "-me-2")}
            >
              <Icon name="Ellipsis" />
            </Menu.Trigger>
          </li>
        ))}
      </ul>

      <Menu.Root handle={pageMenu}>
        {({ payload: page }) =>
          page && (
            <Menu.Portal>
              <Menu.Positioner align="end">
                <Menu.Popup>
                  <Menu.Item>Edit</Menu.Item>
                  <Menu.Item>Duplicate</Menu.Item>
                  <Menu.Item onClick={() => handleToggle(page)}>
                    {published.includes(page) ? "Unpublish" : "Publish"}
                  </Menu.Item>
                  <Menu.Separator />
                  <Menu.Item color="danger">Delete…</Menu.Item>
                </Menu.Popup>
              </Menu.Positioner>
            </Menu.Portal>
          )
        }
      </Menu.Root>
    </>
  );
}
