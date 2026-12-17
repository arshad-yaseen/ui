import { Menu as MenuPrimitive } from "@base-ui/react/menu";

export type MenuGroupProps = MenuPrimitive.Group.Props;

export function Group(props: MenuGroupProps) {
  return <MenuPrimitive.Group data-slot="menu-group" {...props} />;
}
