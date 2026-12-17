import { Menu as MenuPrimitive } from "@base-ui/react/menu";
import { Icon } from "@arshad/ui/components/icon";
import { cn } from "@arshad/ui/lib/cn";

export type MenuRadioItemIndicatorProps = MenuPrimitive.RadioItemIndicator.Props;

export function RadioItemIndicator({ className, children, ...props }: MenuRadioItemIndicatorProps) {
  return (
    <MenuPrimitive.RadioItemIndicator
      data-slot="menu-radio-item-indicator"
      className={cn("absolute end-2 flex h-6 items-center self-start", className)}
      {...props}
    >
      {children ?? <Icon name="Check" className="size-4" />}
    </MenuPrimitive.RadioItemIndicator>
  );
}
