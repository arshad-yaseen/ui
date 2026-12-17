import { Menu as MenuPrimitive } from "@base-ui/react/menu";

export type MenuRadioGroupProps = MenuPrimitive.RadioGroup.Props;

export function RadioGroup(props: MenuRadioGroupProps) {
  return <MenuPrimitive.RadioGroup data-slot="menu-radio-group" {...props} />;
}
