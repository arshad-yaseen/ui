import { Menu as MenuPrimitive } from "@base-ui/react/menu";
import { cn } from "@arshad/ui/lib/cn";

const OUTLINE =
  "M0 7.5C2.4 7.5 3.8 6.9 5.1 5.6L7.8 2.9C8.5 2.2 9.5 2.2 10.2 2.9L12.9 5.6C14.2 6.9 15.6 7.5 18 7.5";

export type MenuArrowProps = MenuPrimitive.Arrow.Props;

export function Arrow({ className, children, ...props }: MenuArrowProps) {
  return (
    <MenuPrimitive.Arrow
      data-slot="menu-arrow"
      className={cn(
        "pointer-events-none",
        "data-[side=bottom]:bottom-full data-[side=top]:top-full data-[side=top]:rotate-180",
        "data-[side=left]:left-[calc(100%-5px)] data-[side=left]:rotate-90",
        "data-[side=right]:right-[calc(100%-5px)] data-[side=right]:-rotate-90",
        "[--arrow-edge:var(--color-black)]/8 dark:[--arrow-edge:var(--color-white)]/8",
        "not-dark:data-[side=top]:[--arrow-edge:var(--color-black)]/25",
        "not-dark:data-[side=left]:[--arrow-edge:var(--color-black)]/16 not-dark:data-[side=right]:[--arrow-edge:var(--color-black)]/16",
        className,
      )}
      {...props}
    >
      {children ?? (
        <svg aria-hidden viewBox="0 0 18 8" width={18} height={8} fill="none" className="block">
          <path
            d={`${OUTLINE}V8H0Z`}
            className="fill-background stroke-background forced-colors:fill-[Canvas] forced-colors:stroke-[Canvas]"
          />
          <path d={OUTLINE} className="stroke-(--arrow-edge) forced-colors:stroke-[CanvasText]" />
        </svg>
      )}
    </MenuPrimitive.Arrow>
  );
}
