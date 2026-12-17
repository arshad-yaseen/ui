"use client";

import { use } from "react";
import { Menu as MenuPrimitive } from "@base-ui/react/menu";
import { SubmenuContext } from "@arshad/ui/components/menu/submenu-root";
import { cn } from "@arshad/ui/lib/cn";

export type MenuPositionerProps = MenuPrimitive.Positioner.Props;

type OffsetFunction = Extract<MenuPositionerProps["sideOffset"], (...args: never[]) => unknown>;

const ALIGN = "start";
const SIDE_OFFSET = 4;
const SUBMENU_OVERLAP = 3.5;

const submenuSideOffset: OffsetFunction = ({ side }) =>
  side === "top" || side === "bottom" ? SIDE_OFFSET : -SUBMENU_OVERLAP;

const submenuAlignOffset: OffsetFunction = ({ side }) =>
  side === "top" || side === "bottom" ? 0 : -SUBMENU_OVERLAP;

export function Positioner({
  align = ALIGN,
  sideOffset,
  alignOffset,
  className,
  ...props
}: MenuPositionerProps) {
  const isSubmenu = use(SubmenuContext);

  return (
    <MenuPrimitive.Positioner
      data-slot="menu-positioner"
      align={align}
      sideOffset={sideOffset ?? (isSubmenu ? submenuSideOffset : SIDE_OFFSET)}
      alignOffset={alignOffset ?? (isSubmenu ? submenuAlignOffset : undefined)}
      className={cn("z-50 max-w-(--available-width) outline-none select-none", className)}
      {...props}
    />
  );
}
