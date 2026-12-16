import { Field as FieldPrimitive } from "@base-ui/react/field";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@arshad/ui/lib/cn";

const rootVariants = cva("flex w-full min-w-0", {
  variants: {
    orientation: {
      vertical: "flex-col gap-2.5",
      horizontal: [
        "flex-wrap items-center justify-between gap-x-8 gap-y-2.5",
        "*:data-[slot=field-content]:grow-999 *:data-[slot=field-content]:basis-40",
      ],
    },
  },
  defaultVariants: {
    orientation: "vertical",
  },
});

export type FieldRootProps = FieldPrimitive.Root.Props & VariantProps<typeof rootVariants>;

export function Root({ orientation, className, ...props }: FieldRootProps) {
  return (
    <FieldPrimitive.Root
      data-slot="field"
      className={cn(rootVariants({ orientation }), className)}
      {...props}
    />
  );
}
