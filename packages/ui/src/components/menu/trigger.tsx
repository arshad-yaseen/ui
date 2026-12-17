import { Menu as MenuPrimitive } from "@base-ui/react/menu";

export type MenuTriggerProps<Payload = unknown> = MenuPrimitive.Trigger.Props<Payload>;

export function Trigger<Payload>(props: MenuTriggerProps<Payload>) {
  return <MenuPrimitive.Trigger data-slot="menu-trigger" {...props} />;
}
