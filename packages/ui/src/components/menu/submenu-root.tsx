"use client";

import { createContext } from "react";
import { Menu as MenuPrimitive } from "@base-ui/react/menu";

export const SubmenuContext = createContext(false);

export type MenuSubmenuRootProps = MenuPrimitive.SubmenuRoot.Props;

export function SubmenuRoot(props: MenuSubmenuRootProps) {
  return (
    <SubmenuContext value={true}>
      <MenuPrimitive.SubmenuRoot {...props} />
    </SubmenuContext>
  );
}
