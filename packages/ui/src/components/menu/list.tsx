import { Menu as MenuPrimitive } from "@base-ui/react/menu";
import { cn } from "@arshad/ui/lib/cn";

export type MenuListProps = MenuPrimitive.List.Props;

export function List({ className, ...props }: MenuListProps) {
  return (
    <MenuPrimitive.List
      data-slot="menu-list"
      className={cn(
        "min-h-0 py-1 outline-none",
        "overflow-y-auto overscroll-contain",
        "not-has-[[role^=menuitem]]:py-0",
        className,
      )}
      {...props}
    />
  );
}
