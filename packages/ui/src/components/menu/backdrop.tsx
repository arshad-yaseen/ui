import { Menu as MenuPrimitive } from "@base-ui/react/menu";
import { cn } from "@arshad/ui/lib/cn";

export type MenuBackdropProps = MenuPrimitive.Backdrop.Props;

export function Backdrop({ className, ...props }: MenuBackdropProps) {
  return (
    <MenuPrimitive.Backdrop
      data-slot="menu-backdrop"
      className={cn(
        "fixed inset-0 z-50 min-h-dvh",
        "supports-[-webkit-touch-callout:none]:absolute",
        "bg-black/20 dark:bg-black/50",
        "transition-opacity duration-100 ease-out motion-reduce:transition-none",
        "data-starting-style:opacity-0",
        "data-ending-style:opacity-0 data-ending-style:duration-75",
        className,
      )}
      {...props}
    />
  );
}
