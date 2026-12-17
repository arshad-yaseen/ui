import { Menu as MenuPrimitive } from "@base-ui/react/menu";
import { ITEM } from "@arshad/ui/components/menu/item";
import { cn } from "@arshad/ui/lib/cn";

export type MenuCheckboxItemProps = MenuPrimitive.CheckboxItem.Props;

export function CheckboxItem({ className, ...props }: MenuCheckboxItemProps) {
  return (
    <MenuPrimitive.CheckboxItem
      data-slot="menu-checkbox-item"
      className={cn(ITEM, "pe-9", className)}
      {...props}
    />
  );
}
