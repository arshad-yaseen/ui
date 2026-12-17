import { Menu as MenuPrimitive } from "@base-ui/react/menu";
import { cn } from "@arshad/ui/lib/cn";

export type MenuGroupLabelProps = MenuPrimitive.GroupLabel.Props;

export function GroupLabel({ className, ...props }: MenuGroupLabelProps) {
  return (
    <MenuPrimitive.GroupLabel
      data-slot="menu-group-label"
      className={cn(
        "cursor-default px-2.5 py-1.5 select-none",
        "text-xs font-medium text-neutral-600 dark:text-neutral-400",
        className,
      )}
      {...props}
    />
  );
}
