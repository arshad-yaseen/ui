import { Menu as MenuPrimitive } from "@base-ui/react/menu";
import { Icon } from "@arshad/ui/components/icon";
import { cn } from "@arshad/ui/lib/cn";

export type MenuCheckboxItemIndicatorProps = MenuPrimitive.CheckboxItemIndicator.Props;

export function CheckboxItemIndicator({
  className,
  children,
  ...props
}: MenuCheckboxItemIndicatorProps) {
  return (
    <MenuPrimitive.CheckboxItemIndicator
      data-slot="menu-checkbox-item-indicator"
      className={cn("absolute inset-y-0 end-2.5 flex items-center", className)}
      {...props}
    >
      {children ?? <Icon name="Check" className="size-4" />}
    </MenuPrimitive.CheckboxItemIndicator>
  );
}
