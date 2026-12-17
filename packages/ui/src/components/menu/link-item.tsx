import { Menu as MenuPrimitive } from "@base-ui/react/menu";
import { ITEM } from "@arshad/ui/components/menu/item";
import { cn } from "@arshad/ui/lib/cn";

export type MenuLinkItemProps = MenuPrimitive.LinkItem.Props;

export function LinkItem({ className, ...props }: MenuLinkItemProps) {
  return (
    <MenuPrimitive.LinkItem data-slot="menu-link-item" className={cn(ITEM, className)} {...props} />
  );
}
