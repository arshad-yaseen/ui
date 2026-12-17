import { Menu as MenuPrimitive } from "@base-ui/react/menu";

export type MenuPortalProps = MenuPrimitive.Portal.Props;

export function Portal(props: MenuPortalProps) {
  return <MenuPrimitive.Portal data-slot="menu-portal" {...props} />;
}
