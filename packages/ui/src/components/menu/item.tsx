import { Menu as MenuPrimitive } from "@base-ui/react/menu";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@arshad/ui/lib/cn";

export const ITEM = cn(
  "relative isolate flex scroll-my-1 items-center gap-2 py-1 pe-2.5 pointer-coarse:py-3.5",
  "has-[>:is([data-slot=icon],[data-slot=avatar]):first-child:not([data-slot=menu-submenu-trigger]>:last-child)]:[--item-inset:0px] [:where(&)]:ps-[calc(--spacing(2.5)+var(--item-inset,0px))]",
  "cursor-pointer text-sm/6 text-foreground select-none",
  "before:absolute before:inset-x-[calc(--spacing(1)-1px)] before:-inset-y-px before:-z-10 before:rounded-[calc(var(--radius-md)+1px)]",
  "data-highlighted:before:bg-neutral-200 dark:data-highlighted:before:bg-neutral-800/50",
  "outline-hidden -outline-offset-2 not-data-highlighted:outline-none",
  "[--item-icon:var(--color-neutral-500)] dark:[--item-icon:var(--color-neutral-400)]",
  "data-highlighted:[--item-icon:var(--color-neutral-700)] dark:data-highlighted:[--item-icon:var(--color-neutral-200)]",
  "[:where(&>[data-slot=icon])]:my-1 [:where(&>[data-slot=icon])]:size-4 [:where(&>[data-slot=icon])]:shrink-0 [:where(&>[data-slot=icon])]:self-start [:where(&>[data-slot=icon])]:text-(--item-icon)",
  "*:data-[slot=avatar]:-mx-0.5 *:data-[slot=avatar]:my-0.5 *:data-[slot=avatar]:size-5 *:data-[slot=avatar]:self-start",
  "data-disabled:cursor-not-allowed data-disabled:opacity-40 data-disabled:hover:before:hidden",
);

const itemVariants = cva(ITEM, {
  variants: {
    color: {
      neutral: "",
      danger: [
        "text-danger-700 dark:text-danger-400",
        "data-highlighted:before:bg-danger-500/10 dark:data-highlighted:before:bg-danger-500/15",
        "[--item-icon:var(--color-danger-500)] dark:[--item-icon:var(--color-danger-500)]",
        "data-highlighted:[--item-icon:var(--color-danger-600)] dark:data-highlighted:[--item-icon:var(--color-danger-400)]",
      ],
    },
  },
  defaultVariants: {
    color: "neutral",
  },
});

export type MenuItemProps = MenuPrimitive.Item.Props & VariantProps<typeof itemVariants>;

export function Item({ color, className, ...props }: MenuItemProps) {
  return (
    <MenuPrimitive.Item
      data-slot="menu-item"
      className={cn(itemVariants({ color }), className)}
      {...props}
    />
  );
}
