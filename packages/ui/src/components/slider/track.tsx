"use client";

import { Slider as SliderPrimitive } from "@base-ui/react/slider";
import { cva } from "class-variance-authority";
import { use } from "react";
import { VariantContext } from "@arshad/ui/components/slider/variant";
import { cn } from "@arshad/ui/lib/cn";

const trackVariants = cva(
  [
    "isolate h-(--slider-rail) w-full",
    "data-[orientation=vertical]:h-full data-[orientation=vertical]:w-(--slider-rail)",
    "inset-shadow-[0_0_0_100vmax] inset-shadow-transparent",
    "transition-shadow duration-200 motion-reduce:transition-none",
    "forced-colors:outline forced-colors:-outline-offset-1 forced-colors:outline-[ButtonBorder]",
  ],
  {
    variants: {
      variant: {
        line: [
          "rounded-full bg-neutral-200 dark:bg-neutral-800",
          "not-data-disabled:group-hover/slider-control:inset-shadow-black/8 dark:not-data-disabled:group-hover/slider-control:inset-shadow-white/8",
        ],
        fill: [
          "rounded-md bg-neutral-200/50 ring ring-black/8 dark:bg-black/30 dark:ring-white/10",
          "data-disabled:ring-black/12 dark:data-disabled:ring-white/16",
          "not-data-disabled:group-hover/slider-control:inset-shadow-black/2 dark:not-data-disabled:group-hover/slider-control:inset-shadow-white/1.25",
          "after:pointer-events-none after:absolute after:inset-0 after:rounded-[inherit]",
          "has-focus-visible:after:outline-2 has-focus-visible:after:-outline-offset-1 has-focus-visible:after:outline-ring",
          "group-data-invalid/slider:after:ring group-data-invalid/slider:after:ring-danger-500/50 group-data-invalid/slider:has-focus-visible:after:outline-danger-500",
        ],
      },
    },
  },
);

export type SliderTrackProps = SliderPrimitive.Track.Props;

export function Track({ className, ...props }: SliderTrackProps) {
  const variant = use(VariantContext);

  return (
    <SliderPrimitive.Track
      data-slot="slider-track"
      className={cn(trackVariants({ variant }), className)}
      {...props}
    />
  );
}
