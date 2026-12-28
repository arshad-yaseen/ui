import { Menu as MenuPrimitive } from "@base-ui/react/menu";
import { Icon } from "@arshad/ui/components/icon";
import { cn } from "@arshad/ui/lib/cn";

export type MenuClearProps = MenuPrimitive.Clear.Props;

export function Clear({ className, children, ...props }: MenuClearProps) {
  return (
    <MenuPrimitive.Clear
      data-slot="menu-clear"
      className={cn(
        "absolute end-0 top-0 flex h-10 w-8 items-center justify-center rounded-md pointer-coarse:h-13 pointer-coarse:w-13",
        "cursor-pointer text-neutral-500 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white",
        "transition-[color] duration-200 motion-reduce:transition-none",
        "data-disabled:cursor-not-allowed data-disabled:opacity-40",
        className,
      )}
      {...props}
    >
      {children ?? <Icon name="Close" className="size-4" />}
    </MenuPrimitive.Clear>
  );
}
