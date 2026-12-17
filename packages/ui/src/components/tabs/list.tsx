"use client";

import { Tabs as TabsPrimitive } from "@base-ui/react/tabs";
import { cva, type VariantProps } from "class-variance-authority";
import {
  DEFAULT_VARIANT,
  VariantContext,
  type TabsVariant,
} from "@arshad/ui/components/tabs/variant";
import { cn } from "@arshad/ui/lib/cn";

const listVariants = cva("group/tabs-list relative isolate select-none", {
  variants: {
    variant: {
      fill: [
        "grid w-fit auto-cols-fr grid-flow-col rounded-md data-[orientation=vertical]:grid-flow-row data-[orientation=vertical]:self-start",
        "bg-neutral-200/50 ring ring-black/8 dark:bg-black/30 dark:ring-white/10",
        "forced-colors:outline forced-colors:outline-[ButtonBorder]",
      ],
      line: [
        "-mx-(--tab-inset) flex [scrollbar-width:none] gap-1 overflow-x-auto pb-1.5 pointer-coarse:pb-0",
        "[--tabs-edge:var(--color-black)]/12 dark:[--tabs-edge:var(--color-white)]/12",
        "bg-[linear-gradient(var(--tabs-edge),var(--tabs-edge))] bg-size-[calc(100%-2*var(--tab-inset))_var(--hairline-width)] bg-bottom bg-no-repeat",
        "data-[orientation=vertical]:mx-0 data-[orientation=vertical]:shrink-0 data-[orientation=vertical]:flex-col data-[orientation=vertical]:ps-1.5 data-[orientation=vertical]:pb-0",
        "data-[orientation=vertical]:bg-size-[var(--hairline-width)_100%] data-[orientation=vertical]:bg-left rtl:data-[orientation=vertical]:bg-right",
      ],
    },
    size: {
      sm: "[--tab-height:--spacing(7)] [--tab-inset:--spacing(2.5)]",
      md: "[--tab-height:--spacing(8)] [--tab-inset:--spacing(3)]",
      lg: "[--tab-height:--spacing(9)] [--tab-inset:--spacing(3.5)]",
    },
  },
  defaultVariants: {
    size: "md",
  },
});

export type TabsListProps = TabsPrimitive.List.Props &
  Omit<VariantProps<typeof listVariants>, "variant"> & {
    variant?: TabsVariant;
  };

export function List({ variant = DEFAULT_VARIANT, size, className, ...props }: TabsListProps) {
  return (
    <VariantContext value={variant}>
      <TabsPrimitive.List
        data-slot="tabs-list"
        className={cn(listVariants({ variant, size }), className)}
        {...props}
      />
    </VariantContext>
  );
}
