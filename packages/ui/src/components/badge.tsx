"use client";

import { useRender } from "@base-ui/react/use-render";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@arshad/ui/lib/cn";

const badgeVariants = cva(
  [
    "inline-flex max-w-full shrink-0 items-center justify-center align-middle",
    "font-medium whitespace-nowrap tabular-nums",
    "shadow-[0_0.5px_1px_rgb(0_0_0/0.1)] ring inset-shadow-2xs inset-shadow-white/80",
    "dark:shadow-[0_-1px_0_rgb(255_255_255/0.08)] dark:inset-shadow-transparent",
    "forced-colors:border forced-colors:bg-none",
    "[:where(&>[data-slot=icon])]:-mx-0.5 [:where(&>[data-slot=icon])]:shrink-0 [:where(&>[data-slot=icon])]:text-(--badge-tint)",
  ],
  {
    variants: {
      variant: {
        soft: [
          "bg-white bg-linear-to-b from-(--badge-tint)/5 to-(--badge-tint)/11 text-(--badge-text) ring-(--badge-tint)/25",
          "dark:bg-transparent dark:from-(--badge-tint)/14 dark:to-(--badge-tint)/10 dark:ring-(--badge-tint)/20",
        ],
        outline: [
          "bg-white text-neutral-800 ring-black/8",
          "dark:bg-white/4 dark:text-neutral-200 dark:ring-white/10",
        ],
      },
      color: {
        neutral:
          "[--badge-text:var(--color-neutral-700)] [--badge-tint:var(--color-neutral-500)] dark:[--badge-text:var(--color-neutral-300)] dark:[--badge-tint:var(--color-neutral-400)]",
        accent:
          "[--badge-text:var(--color-accent-700)] [--badge-tint:var(--color-accent-500)] dark:[--badge-text:var(--color-accent-300)] dark:[--badge-tint:var(--color-accent-400)]",
        success:
          "[--badge-text:var(--color-success-800)] [--badge-tint:var(--color-success-600)] dark:[--badge-text:var(--color-success-300)] dark:[--badge-tint:var(--color-success-400)]",
        warning:
          "[--badge-text:var(--color-warning-800)] [--badge-tint:var(--color-warning-600)] dark:[--badge-text:var(--color-warning-300)] dark:[--badge-tint:var(--color-warning-400)]",
        danger:
          "[--badge-text:var(--color-danger-700)] [--badge-tint:var(--color-danger-500)] dark:[--badge-text:var(--color-danger-300)] dark:[--badge-tint:var(--color-danger-400)]",
      },
      size: {
        sm: "h-5 min-w-5 gap-1.5 rounded-sm px-1.5 text-2xs [:where(&>[data-slot=icon])]:size-3",
        md: "h-6 min-w-6 gap-1.5 rounded-md px-2 text-xs [:where(&>[data-slot=icon])]:size-3.5",
        lg: "h-7 min-w-7 gap-2 rounded-md px-2.5 text-sm [:where(&>[data-slot=icon])]:size-4",
      },
    },
    defaultVariants: {
      variant: "soft",
      color: "neutral",
      size: "md",
    },
  },
);

export type BadgeProps = useRender.ComponentProps<"span"> & VariantProps<typeof badgeVariants>;

export function Badge({ variant, color, size, render, className, ...props }: BadgeProps) {
  return useRender({
    defaultTagName: "span",
    render,
    props: {
      "data-slot": "badge",
      ...props,
      className: cn(badgeVariants({ variant, color, size }), className),
    },
  });
}
