"use client";

import { Tabs as TabsPrimitive } from "@base-ui/react/tabs";
import { cva } from "class-variance-authority";
import { use } from "react";
import { VariantContext } from "@arshad/ui/components/tabs/variant";
import { cn } from "@arshad/ui/lib/cn";

const indicatorVariants = cva(
  [
    "pointer-events-none absolute top-0 left-0",
    "transition-[translate,scale] duration-200 ease-in-out motion-reduce:transition-none",
    "forced-colors:bg-[Highlight] forced-colors:bg-none forced-colors:forced-color-adjust-none",
  ],
  {
    variants: {
      variant: {
        fill: [
          "-z-10 h-(--active-tab-height) w-(--active-tab-width) translate-x-(--active-tab-left) translate-y-(--active-tab-top) rounded-[inherit]",
          "bg-background bg-linear-to-b from-white to-neutral-100/80",
          "shadow-[0_0.5px_1px_rgb(0_0_0/0.15),0_1px_2px_rgb(0_0_0/0.04)] ring ring-black/5",
          "dark:from-neutral-800 dark:to-neutral-800/75 dark:shadow-[0_0_0_1px_var(--color-background)] dark:ring-white/13",
          "data-[activation-direction=left]:origin-right data-[activation-direction=right]:origin-left",
          "group-has-[[data-active]~[role=tab]:active]/tabs-list:origin-left rtl:group-has-[[data-active]~[role=tab]:active]/tabs-list:origin-right",
          "group-has-[[role=tab]:active~[data-active]]/tabs-list:origin-right rtl:group-has-[[role=tab]:active~[data-active]]/tabs-list:origin-left",
          "motion-safe:data-[orientation=horizontal]:group-has-[[role=tab]:active:not([data-active],[data-disabled])]/tabs-list:scale-x-105",
        ],
        line: [
          "bg-foreground",
          "top-auto bottom-0 h-[1.5px] w-px origin-left",
          "translate-x-[calc(var(--active-tab-left)+var(--tab-inset))] scale-x-[tan(atan2(var(--active-tab-width)-2*var(--tab-inset),1px))]",
          "data-[orientation=vertical]:top-0 data-[orientation=vertical]:bottom-auto data-[orientation=vertical]:h-px data-[orientation=vertical]:w-[1.5px] data-[orientation=vertical]:origin-top rtl:data-[orientation=vertical]:right-0 rtl:data-[orientation=vertical]:left-auto",
          "data-[orientation=vertical]:translate-x-0 data-[orientation=vertical]:translate-y-[calc(var(--active-tab-top)+--spacing(2))] data-[orientation=vertical]:scale-x-100 data-[orientation=vertical]:scale-y-[tan(atan2(var(--active-tab-height)-2*--spacing(2),1px))]",
        ],
      },
    },
  },
);

export type TabsIndicatorProps = TabsPrimitive.Indicator.Props;

export function Indicator({
  renderBeforeHydration = true,
  className,
  ...props
}: TabsIndicatorProps) {
  const variant = use(VariantContext);

  return (
    <TabsPrimitive.Indicator
      data-slot="tabs-indicator"
      renderBeforeHydration={renderBeforeHydration}
      className={cn(indicatorVariants({ variant }), className)}
      {...props}
    />
  );
}
