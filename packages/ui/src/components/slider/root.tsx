"use client";

import { Slider as SliderPrimitive } from "@base-ui/react/slider";
import { cva, type VariantProps } from "class-variance-authority";
import {
  DEFAULT_VARIANT,
  VariantContext,
  type SliderVariant,
} from "@arshad/ui/components/slider/variant";
import { cn } from "@arshad/ui/lib/cn";

const rootVariants = cva(
  [
    "group/slider grid w-full min-w-0 grid-cols-[1fr_auto] items-baseline gap-x-4 gap-y-1.5",
    "[--slider-gap:2px] [--slider-surface:var(--color-background)]",
    "data-[orientation=vertical]:inline-flex data-[orientation=vertical]:w-auto data-[orientation=vertical]:flex-col data-[orientation=vertical]:items-center data-[orientation=vertical]:gap-y-2",
  ],
  {
    variants: {
      variant: {
        line: "[--slider-rail:--spacing(1)] [--slider-thumb:--spacing(2)]",
        fill: "[--slider-rail:var(--slider-size)] [--slider-thumb:--spacing(4)]",
      },
      size: {
        sm: "[--slider-size:--spacing(7)]",
        md: "[--slider-size:--spacing(8)]",
        lg: "[--slider-size:--spacing(9)]",
      },
    },
    defaultVariants: {
      size: "md",
    },
  },
);

const DEFAULT_THUMB_ALIGNMENT_BY_VARIANT = {
  line: "center",
  fill: "edge",
} as const;

export type SliderRootProps<Value extends number | readonly number[] = number | readonly number[]> =
  SliderPrimitive.Root.Props<Value> &
    Omit<VariantProps<typeof rootVariants>, "variant"> & {
      variant?: SliderVariant;
    };

export function Root<Value extends number | readonly number[]>({
  variant = DEFAULT_VARIANT,
  size,
  thumbAlignment = DEFAULT_THUMB_ALIGNMENT_BY_VARIANT[variant],
  className,
  ...props
}: SliderRootProps<Value>) {
  return (
    <VariantContext value={variant}>
      <SliderPrimitive.Root
        data-slot="slider"
        thumbAlignment={thumbAlignment}
        className={cn(rootVariants({ variant, size }), className)}
        {...props}
      />
    </VariantContext>
  );
}
