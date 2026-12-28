import { Menu as MenuPrimitive } from "@base-ui/react/menu";
import { cn } from "@arshad/ui/lib/cn";

export type MenuInputProps = MenuPrimitive.Input.Props;

export function Input({ className, ...props }: MenuInputProps) {
  return (
    <MenuPrimitive.Input
      data-slot="menu-input"
      className={cn(
        "h-10 w-64 max-w-full min-w-full shrink-0 ps-2.5 pe-8 pointer-coarse:h-13 pointer-coarse:pe-13",
        "border-b-hairline border-black/10 dark:border-white/10",
        "bg-transparent text-sm/6 text-foreground outline-none pointer-coarse:text-base",
        "placeholder:text-neutral-600 dark:placeholder:text-neutral-400",
        className,
      )}
      {...props}
    />
  );
}
