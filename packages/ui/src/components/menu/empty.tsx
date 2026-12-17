import { Menu as MenuPrimitive } from "@base-ui/react/menu";
import { cn } from "@arshad/ui/lib/cn";

export type MenuEmptyProps = MenuPrimitive.Empty.Props;

export function Empty({ className, ...props }: MenuEmptyProps) {
  return (
    <MenuPrimitive.Empty
      data-slot="menu-empty"
      className={cn(
        "cursor-default px-2.5 py-2 select-none",
        "text-sm/6 text-neutral-600 dark:text-neutral-400",
        className,
      )}
      {...props}
    />
  );
}
