"use client";

import { Slider as SliderPrimitive } from "@base-ui/react/slider";
import { cva } from "class-variance-authority";
import { use } from "react";
import { VariantContext } from "@arshad/ui/components/slider/variant";
import { cn } from "@arshad/ui/lib/cn";

const indicatorVariants = cva("forced-colors:bg-[Highlight]", {
  variants: {
    variant: {
      line: [
        "rounded-[inherit] bg-linear-to-b from-accent-500 to-accent-600 data-[orientation=vertical]:bg-linear-to-r",
        "group-data-invalid/slider:from-danger-500 group-data-invalid/slider:to-danger-600",
      ],
      fill: [
        "box-content rounded-md pe-[calc(var(--slider-thumb)/2)]",
        "[--slider-lead:0px] has-[~[data-index='1']]:[--slider-lead:calc(var(--slider-thumb)/2)]",
        "-ms-(--slider-lead) ps-(--slider-lead)",
        "data-[orientation=vertical]:ms-0 data-[orientation=vertical]:-mb-(--slider-lead) data-[orientation=vertical]:px-0 data-[orientation=vertical]:pt-[calc(var(--slider-thumb)/2)] data-[orientation=vertical]:pb-(--slider-lead)",
        "bg-background bg-linear-to-b from-white to-neutral-100/80",
        "ring ring-black/5 not-data-disabled:shadow-[0_0.5px_1px_rgb(0_0_0/0.15),0_1px_2px_rgb(0_0_0/0.04)]",
        "dark:from-neutral-800/28 dark:to-neutral-900/25 dark:shadow-[0_0_0_1px_var(--color-background)] dark:ring-white/13",
        "data-disabled:bg-neutral-200/50 dark:data-disabled:bg-neutral-800/50 dark:data-disabled:ring-white/19",
      ],
    },
  },
});

export type SliderIndicatorProps = SliderPrimitive.Indicator.Props;

export function Indicator({ className, ...props }: SliderIndicatorProps) {
  const variant = use(VariantContext);

  return (
    <SliderPrimitive.Indicator
      data-slot="slider-indicator"
      className={cn(indicatorVariants({ variant }), className)}
      {...props}
    />
  );
}
