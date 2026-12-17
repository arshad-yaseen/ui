import { Menu as MenuPrimitive } from "@base-ui/react/menu";
import { cn } from "@arshad/ui/lib/cn";

export type MenuSeparatorProps = MenuPrimitive.Separator.Props;

export function Separator({ className, ...props }: MenuSeparatorProps) {
  return (
    <MenuPrimitive.Separator
      data-slot="menu-separator"
      className={cn(
        "mx-2.5 my-1 shrink-0 border-t-hairline border-black/10 dark:border-white/10",
        "not-has-[~:not([hidden],[data-slot=menu-separator])]:hidden first:hidden [[data-slot=menu-separator]+&]:hidden [[hidden]+&]:hidden",
        className,
      )}
      {...props}
    />
  );
}
