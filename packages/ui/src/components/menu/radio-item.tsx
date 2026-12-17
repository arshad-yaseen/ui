import { Menu as MenuPrimitive } from "@base-ui/react/menu";
import { ITEM } from "@arshad/ui/components/menu/item";
import { cn } from "@arshad/ui/lib/cn";

export type MenuRadioItemProps = MenuPrimitive.RadioItem.Props;

export function RadioItem({ className, ...props }: MenuRadioItemProps) {
  return (
    <MenuPrimitive.RadioItem
      data-slot="menu-radio-item"
      className={cn(ITEM, "pe-9", className)}
      {...props}
    />
  );
}
