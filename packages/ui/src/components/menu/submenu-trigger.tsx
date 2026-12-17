import { Menu as MenuPrimitive } from "@base-ui/react/menu";
import { ITEM } from "@arshad/ui/components/menu/item";
import { cn } from "@arshad/ui/lib/cn";

export type MenuSubmenuTriggerProps = MenuPrimitive.SubmenuTrigger.Props;

export function SubmenuTrigger({ className, ...props }: MenuSubmenuTriggerProps) {
  return (
    <MenuPrimitive.SubmenuTrigger
      data-slot="menu-submenu-trigger"
      className={cn(
        ITEM,
        "data-popup-open:not-data-highlighted:before:bg-neutral-200/60 dark:data-popup-open:not-data-highlighted:before:bg-neutral-800/30",
        "*:data-[slot=icon]:last:ms-auto *:data-[slot=icon]:last:-me-1 rtl:*:data-[slot=icon]:last:rotate-180",
        className,
      )}
      {...props}
    />
  );
}
