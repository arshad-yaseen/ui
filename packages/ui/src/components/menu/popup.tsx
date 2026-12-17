import { Menu as MenuPrimitive } from "@base-ui/react/menu";
import { cn } from "@arshad/ui/lib/cn";

export type MenuPopupProps = MenuPrimitive.Popup.Props;

export function Popup({ className, ...props }: MenuPopupProps) {
  return (
    <MenuPrimitive.Popup
      data-slot="menu-popup"
      className={cn(
        "relative max-h-(--available-height) max-w-(--available-width) min-w-40 origin-(--transform-origin)",
        "overflow-y-auto overscroll-contain py-1 outline-none",
        "has-data-[slot=menu-list]:flex has-data-[slot=menu-list]:flex-col has-data-[slot=menu-list]:py-0",
        "has-data-[slot=menu-arrow]:overflow-visible not-has-data-[slot=menu-arrow]:has-data-[slot=menu-list]:overflow-hidden",
        "[--item-inset:0px] has-[[role^=menuitem]>:is([data-slot=icon],[data-slot=avatar]):first-child:not([data-slot=menu-submenu-trigger]>:last-child)]:[--item-inset:--spacing(6)]",
        "rounded-[calc(var(--radius-md)+(--spacing(1)))] bg-background bg-clip-padding text-foreground",
        "shadow-[0_0.5px_1px_rgb(0_0_0/0.15),0_2px_4px_rgb(0_0_0/0.08),0_12px_24px_-4px_rgb(0_0_0/0.1)]",
        "ring ring-black/8 dark:ring-white/8 dark:data-nested:ring-white/12 forced-colors:border",
        "transition-[scale,opacity] duration-100 ease-out data-instant:transition-none motion-reduce:transition-none",
        "data-starting-style:scale-[0.98] data-starting-style:opacity-0",
        "data-ending-style:scale-[0.98] data-ending-style:opacity-0 data-ending-style:duration-75",
        className,
      )}
      {...props}
    />
  );
}
