import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@arshad/ui/lib/cn";
import { Input as InputPrimitive } from "@base-ui/react/input";

const inputVariants = cva(
  [
    "block w-full rounded-md",
    "bg-background text-foreground",
    "bg-linear-to-b from-white to-neutral-100/80 dark:from-neutral-800/28 dark:to-neutral-900/25",
    "ring ring-black/8 not-data-disabled:shadow-[0_0.5px_1px_rgb(0_0_0/0.15),0_1px_2px_rgb(0_0_0/0.04)] dark:ring-white/10 forced-colors:border",
    "inset-shadow-[0_0_0_100vmax] inset-shadow-transparent not-data-disabled:not-readonly:hover:inset-shadow-black/2 dark:not-data-disabled:not-readonly:hover:inset-shadow-white/1.25",
    "placeholder:text-neutral-600 dark:placeholder:text-neutral-400",
    "transition-[color,box-shadow] duration-200 motion-reduce:transition-none",
    "focus:not-focus-visible:outline-hidden focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-ring",
    "data-invalid:ring-danger-500/50 data-invalid:focus-visible:outline-danger-500 dark:data-invalid:ring-danger-500/50",
    "data-disabled:cursor-not-allowed data-disabled:bg-neutral-200/50 data-disabled:opacity-40 data-disabled:ring-black/12 dark:data-disabled:bg-neutral-800/50 dark:data-disabled:ring-white/16",
    "readonly:cursor-default readonly:bg-neutral-200/50 readonly:bg-none readonly:shadow-none dark:readonly:bg-black/30",
  ],
  {
    variants: {
      size: {
        sm: "min-h-7 px-2 py-0.5 text-sm/6",
        md: "min-h-8 px-2.5 py-1 text-sm/6",
        lg: "min-h-9 px-3 py-1.5 text-sm/6",
      },
    },
    defaultVariants: {
      size: "md",
    },
  },
);

export type InputProps = Omit<InputPrimitive.Props, "size"> & VariantProps<typeof inputVariants>;

export function Input({ size, className, ...props }: InputProps) {
  return <InputPrimitive className={cn(inputVariants({ size }), className)} {...props} />;
}
