"use client";

import { Slider as SliderPrimitive } from "@base-ui/react/slider";
import { cva } from "class-variance-authority";
import { use } from "react";
import { VariantContext } from "@arshad/ui/components/slider/variant";
import { cn } from "@arshad/ui/lib/cn";

const thumbVariants = cva(
  [
    "h-(--slider-size) w-(--slider-thumb)",
    "data-[orientation=vertical]:h-(--slider-thumb) data-[orientation=vertical]:w-(--slider-size)",
    "cursor-grab data-disabled:cursor-not-allowed data-dragging:cursor-grabbing",
    "after:absolute after:inset-0 after:rounded-full",
    "after:transition-[scale,background-color] after:duration-150 motion-reduce:after:transition-none",
    "not-data-disabled:data-dragging:has-focus:after:scale-110",
  ],
  {
    variants: {
      variant: {
        line: [
          "[--slider-eraser-end:calc(var(--slider-gap)*-1)] [--slider-eraser-start:50%]",
          "has-[~[data-slot=slider-thumb]]:[--slider-eraser-end:50%] data-[index='0']:has-[~[data-slot=slider-thumb]]:[--slider-eraser-start:calc(var(--slider-gap)*-1)]",
          "not-data-disabled:has-focus-visible:[--slider-eraser-end:calc(var(--slider-gap)*-1)] not-data-disabled:has-focus-visible:[--slider-eraser-start:calc(var(--slider-gap)*-1)]",
          "before:absolute before:inset-y-[calc(50%-var(--slider-rail)/2)] before:inset-s-(--slider-eraser-start) before:inset-e-(--slider-eraser-end) before:bg-(--slider-surface)",
          "data-[orientation=vertical]:before:inset-x-[calc(50%-var(--slider-rail)/2)] data-[orientation=vertical]:before:top-(--slider-eraser-end) data-[orientation=vertical]:before:bottom-(--slider-eraser-start)",
          "after:bg-foreground forced-colors:after:bg-[ButtonText]",
          "has-focus-visible:after:outline-2 has-focus-visible:after:outline-offset-(--slider-gap) has-focus-visible:after:outline-ring",
          "group-data-invalid/slider:has-focus-visible:after:outline-danger-500",
          "not-forced-colors:group-data-invalid/slider:after:bg-danger-600 dark:not-forced-colors:group-data-invalid/slider:after:bg-danger-500",
        ],
        fill: [
          "after:m-auto after:h-2/5 after:w-1",
          "data-[orientation=vertical]:after:h-1 data-[orientation=vertical]:after:w-2/5",
          "after:bg-foreground/20 forced-colors:after:bg-[HighlightText]",
          "not-data-disabled:group-hover/slider-control:after:bg-foreground/35",
          "has-focus-visible:after:bg-foreground/60 data-dragging:has-focus:after:bg-foreground/60",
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
