"use client";

import { Tabs as TabsPrimitive } from "@base-ui/react/tabs";
import { cva } from "class-variance-authority";
import { use } from "react";
import { VariantContext } from "@arshad/ui/components/tabs/variant";
import { cn } from "@arshad/ui/lib/cn";

const tabVariants = cva(
  [
    "relative flex h-(--tab-height) shrink-0 items-center justify-center gap-2 px-(--tab-inset)",
    "text-sm/6 font-medium whitespace-nowrap",
    "cursor-pointer touch-manipulation",
    "text-neutral-600 dark:text-neutral-400",
    "hover:not-data-disabled:text-neutral-900 dark:hover:not-data-disabled:text-white",
    "data-active:text-neutral-900 dark:data-active:text-white",
    "focus:not-focus-visible:outline-hidden focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-ring",
    "data-disabled:cursor-not-allowed data-disabled:opacity-40",
    "transition-[color,background-color] duration-200 motion-reduce:transition-none",
    "data-[orientation=vertical]:justify-start pointer-coarse:data-[orientation=vertical]:h-13",
    "[:where(&>[data-slot=icon])]:-mx-0.5 [:where(&>[data-slot=icon])]:size-4 [:where(&>[data-slot=icon])]:shrink-0",
    "[:where(&>[data-slot=icon])]:text-neutral-500 data-active:[:where(&>[data-slot=icon])]:text-neutral-700 dark:[:where(&>[data-slot=icon])]:text-neutral-400 dark:data-active:[:where(&>[data-slot=icon])]:text-neutral-200",
    "forced-colors:text-[ButtonText] forced-colors:forced-color-adjust-none forced-colors:data-active:text-[HighlightText] forced-colors:data-disabled:text-[GrayText]",
  ],
  {
    variants: {
      variant: {
        fill: [
          "rounded-[inherit]",
          "pointer-coarse:after:absolute pointer-coarse:after:inset-x-0 pointer-coarse:after:top-1/2 pointer-coarse:after:h-13 pointer-coarse:after:-translate-y-1/2",
          "before:absolute before:inset-y-2 before:start-0 before:-z-20 before:border-s-hairline before:border-black/15 dark:before:border-white/15",
          "before:opacity-0 data-[orientation=vertical]:before:hidden [[role=tab]:not([data-active])+&:not([data-active])]:before:opacity-100",
          "before:transition-opacity before:duration-200 motion-reduce:before:transition-none",
        ],
        line: "rounded-md hover:not-data-disabled:bg-neutral-200/60 focus-visible:-outline-offset-2 dark:hover:not-data-disabled:bg-neutral-800/60 forced-colors:data-active:text-[ButtonText] pointer-coarse:h-13",
      },
    },
  },
);

export type TabsTabProps = TabsPrimitive.Tab.Props;

export function Tab({ className, ...props }: TabsTabProps) {
  const variant = use(VariantContext);

  return (
    <TabsPrimitive.Tab
      data-slot="tabs-tab"
      className={cn(tabVariants({ variant }), className)}
      {...props}
    />
  );
}
