"use client";

import { Slider as SliderPrimitive } from "@base-ui/react/slider";
import { cva } from "class-variance-authority";
import { use } from "react";
import { VariantContext } from "@arshad/ui/components/slider/variant";
import { cn } from "@arshad/ui/lib/cn";

const thumbVariants = cva(
  [
    "cursor-grab data-disabled:cursor-not-allowed data-dragging:cursor-grabbing",
    "after:absolute after:inset-0",
    "after:transition-[scale,background-color] after:duration-150 motion-reduce:after:transition-none",
  ],
  {
    variants: {
      variant: {
        line: [
          "size-(--slider-thumb) rounded-sm after:rounded-[inherit]",
          "after:bg-linear-to-b after:from-white after:to-neutral-100 forced-colors:after:bg-[ButtonText]",
          "after:ring after:ring-black/15 group-data-invalid/slider:after:ring-danger-500/50 contrast-more:after:ring-black/50",
          "after:shadow-[0_0.5px_1px_rgb(0_0_0/0.15),0_2px_4px_rgb(0_0_0/0.08)]",
          "has-focus-visible:after:outline-2 has-focus-visible:after:outline-ring group-data-invalid/slider:has-focus-visible:after:outline-danger-500",
          "not-data-disabled:data-dragging:has-focus:after:scale-115",
        ],
        fill: [
          "h-(--slider-size) w-(--slider-thumb)",
          "data-[orientation=vertical]:h-(--slider-thumb) data-[orientation=vertical]:w-(--slider-size)",
          "after:m-auto after:h-2/5 after:w-1 after:rounded-full",
          "data-[orientation=vertical]:after:h-1 data-[orientation=vertical]:after:w-2/5",
          "after:bg-foreground/20 forced-colors:after:bg-[HighlightText]",
          "not-data-disabled:group-hover/slider-control:after:bg-foreground/35",
          "has-focus-visible:after:bg-foreground/60 data-dragging:has-focus:after:bg-foreground/60",
          "not-data-disabled:data-dragging:has-focus:after:scale-110",
        ],
      },
    },
  },
);

export type SliderThumbProps = SliderPrimitive.Thumb.Props;

export function Thumb({ className, ...props }: SliderThumbProps) {
  const variant = use(VariantContext);

  return (
    <SliderPrimitive.Thumb
      data-slot="slider-thumb"
      className={cn(thumbVariants({ variant }), className)}
      {...props}
    />
  );
}
