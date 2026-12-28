import { Switch as SwitchPrimitive } from "@base-ui/react/switch";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@arshad/ui/lib/cn";

const rootVariants = cva(
  [
    "group/switch relative inline-flex h-(--switch-height) w-(--switch-width) shrink-0 rounded-sm align-middle",
    "cursor-pointer touch-manipulation select-none",
    "before:absolute before:-inset-2 pointer-coarse:before:-inset-5",
    "bg-linear-to-b from-accent-500 to-accent-600 inset-shadow-2xs inset-shadow-white/30",
    "dark:from-accent-600 dark:to-accent-700 dark:inset-shadow-transparent",
    "data-unchecked:from-neutral-200/60 data-unchecked:to-neutral-200/60 data-unchecked:inset-shadow-transparent",
    "dark:data-unchecked:from-neutral-800/60 dark:data-unchecked:to-neutral-800/60",
    "after:absolute after:inset-0 after:rounded-[inherit] after:ring after:ring-accent-700 dark:after:ring-accent-500",
    "data-unchecked:after:ring-black/8 dark:data-unchecked:after:ring-white/15",
    "contrast-more:data-unchecked:after:ring-black/50 dark:contrast-more:data-unchecked:after:ring-white/50",
    "inset-ring-[100vmax] inset-ring-transparent hover-label:inset-ring-black/10 data-unchecked:hover-label:inset-ring-black/4 dark:hover-label:inset-ring-white/8",
    "focus:not-focus-visible:outline-hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring data-invalid:focus-visible:outline-danger-500",
    "data-checked:data-invalid:from-danger-500 data-checked:data-invalid:to-danger-600 data-checked:data-invalid:after:ring-danger-700",
    "dark:data-checked:data-invalid:from-danger-600 dark:data-checked:data-invalid:to-danger-700 dark:data-checked:data-invalid:after:ring-danger-500",
    "data-unchecked:data-invalid:after:ring-danger-500/50 dark:data-unchecked:data-invalid:after:ring-danger-500/50",
    "data-disabled:cursor-not-allowed data-disabled:opacity-40",
    "readonly:cursor-default readonly:inset-shadow-transparent",
    "readonly:data-checked:from-neutral-500 readonly:data-checked:to-neutral-500 readonly:data-checked:after:ring-neutral-600 dark:readonly:data-checked:after:ring-neutral-400",
    "readonly:data-invalid:after:ring-danger-500/50 dark:readonly:data-invalid:after:ring-danger-500/50",
    "forced-colors:after:border forced-colors:data-checked:bg-[Highlight]",
    "transition-[box-shadow,--tw-gradient-from,--tw-gradient-to] duration-200 motion-reduce:transition-none",
    "after:transition-shadow after:duration-200 motion-reduce:after:transition-none",
  ],
  {
    variants: {
      size: {
        sm: "[--switch-height:--spacing(4)] [--switch-width:--spacing(7)]",
        md: "[--switch-height:--spacing(5)] [--switch-width:--spacing(9)]",
        lg: "[--switch-height:--spacing(6)] [--switch-width:--spacing(11)]",
      },
    },
    defaultVariants: {
      size: "md",
    },
  },
);

export type SwitchRootProps = SwitchPrimitive.Root.Props & VariantProps<typeof rootVariants>;

export function Root({ size, className, ...props }: SwitchRootProps) {
  return (
    <SwitchPrimitive.Root
      data-slot="switch"
      className={cn(rootVariants({ size }), className)}
      {...props}
    />
  );
}
