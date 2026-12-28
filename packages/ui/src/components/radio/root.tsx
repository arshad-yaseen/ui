import { Radio as RadioPrimitive } from "@base-ui/react/radio";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@arshad/ui/lib/cn";

const rootVariants = cva(
  [
    "relative inline-flex shrink-0 items-center justify-center rounded-full align-middle",
    "cursor-pointer touch-manipulation select-none",
    "before:absolute before:-inset-2 pointer-coarse:before:-inset-5",
    "bg-linear-to-b from-accent-500 to-accent-600 text-white ring inset-shadow-2xs ring-accent-700 inset-shadow-white/30",
    "dark:from-accent-600 dark:to-accent-700 dark:ring-accent-500 dark:inset-shadow-transparent",
    "data-unchecked:from-white data-unchecked:to-neutral-100/80 data-unchecked:ring-black/15 data-unchecked:inset-shadow-transparent",
    "dark:data-unchecked:from-neutral-800/28 dark:data-unchecked:to-neutral-900/25 dark:data-unchecked:ring-white/25",
    "contrast-more:data-unchecked:ring-black/50 dark:contrast-more:data-unchecked:ring-white/50",
    "not-data-disabled:shadow-[0_0.5px_1px_rgb(0_0_0/0.15),0_1px_2px_rgb(0_0_0/0.04)]",
    "inset-ring-[100vmax] inset-ring-transparent hover-label:inset-ring-black/10 data-unchecked:hover-label:inset-ring-black/4 dark:hover-label:inset-ring-white/8",
    "focus:not-focus-visible:outline-hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring data-invalid:focus-visible:outline-danger-500",
    "not-data-unchecked:data-invalid:from-danger-500 not-data-unchecked:data-invalid:to-danger-600 not-data-unchecked:data-invalid:ring-danger-700",
    "dark:not-data-unchecked:data-invalid:from-danger-600 dark:not-data-unchecked:data-invalid:to-danger-700 dark:not-data-unchecked:data-invalid:ring-danger-500",
    "data-unchecked:data-invalid:ring-danger-500/50 dark:data-unchecked:data-invalid:ring-danger-500/50",
    "data-disabled:cursor-not-allowed data-disabled:opacity-40",
    "readonly:cursor-default readonly:bg-neutral-200/50 readonly:bg-none readonly:text-foreground readonly:shadow-none readonly:inset-shadow-transparent dark:readonly:bg-black/30",
    "readonly:ring-black/15 contrast-more:readonly:ring-black/50 dark:readonly:ring-white/25 dark:contrast-more:readonly:ring-white/50",
    "readonly:data-invalid:ring-danger-500/50 dark:readonly:data-invalid:ring-danger-500/50",
    "forced-colors:border forced-colors:bg-none",
    "transition-[box-shadow,--tw-gradient-from,--tw-gradient-to] duration-150 motion-reduce:transition-none",
  ],
  {
    variants: {
      size: {
        sm: "size-3.5",
        md: "size-4",
        lg: "size-4.5",
      },
    },
    defaultVariants: {
      size: "md",
    },
  },
);

export type RadioRootProps<Value = unknown> = RadioPrimitive.Root.Props<Value> &
  VariantProps<typeof rootVariants>;

export function Root<Value>({ size, className, ...props }: RadioRootProps<Value>) {
  return (
    <RadioPrimitive.Root
      data-slot="radio"
      className={cn(rootVariants({ size }), className)}
      {...props}
    />
  );
}
