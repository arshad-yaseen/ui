import { Menu as MenuPrimitive } from "@base-ui/react/menu";
import { Arrow } from "@arshad/ui/components/menu/arrow";
import { Backdrop } from "@arshad/ui/components/menu/backdrop";
import { CheckboxItem } from "@arshad/ui/components/menu/checkbox-item";
import { CheckboxItemIndicator } from "@arshad/ui/components/menu/checkbox-item-indicator";
import { Clear } from "@arshad/ui/components/menu/clear";
import { Empty } from "@arshad/ui/components/menu/empty";
import { Group } from "@arshad/ui/components/menu/group";
import { GroupLabel } from "@arshad/ui/components/menu/group-label";
import { Input } from "@arshad/ui/components/menu/input";
import { Item } from "@arshad/ui/components/menu/item";
import { LinkItem } from "@arshad/ui/components/menu/link-item";
import { List } from "@arshad/ui/components/menu/list";
import { Popup } from "@arshad/ui/components/menu/popup";
import { Portal } from "@arshad/ui/components/menu/portal";
import { Positioner } from "@arshad/ui/components/menu/positioner";
import { RadioGroup } from "@arshad/ui/components/menu/radio-group";
import { RadioItem } from "@arshad/ui/components/menu/radio-item";
import { RadioItemIndicator } from "@arshad/ui/components/menu/radio-item-indicator";
import { Separator } from "@arshad/ui/components/menu/separator";
import { SubmenuRoot } from "@arshad/ui/components/menu/submenu-root";
import { SubmenuTrigger } from "@arshad/ui/components/menu/submenu-trigger";
import { Trigger } from "@arshad/ui/components/menu/trigger";

export type MenuRootProps<Payload = unknown> = MenuPrimitive.Root.Props<Payload>;

export type MenuHandle<Payload = unknown> = MenuPrimitive.Handle<Payload>;

export type MenuFilterProviderProps = MenuPrimitive.FilterProvider.Props;

export const Menu = {
  Root: MenuPrimitive.Root,
  Trigger,
  Portal,
  Backdrop,
  Positioner,
  Popup,
  Arrow,
  List,
  Item,
  LinkItem,
  CheckboxItem,
  CheckboxItemIndicator,
  RadioGroup,
  RadioItem,
  RadioItemIndicator,
  Group,
  GroupLabel,
  Separator,
  SubmenuRoot,
  SubmenuTrigger,
  FilterProvider: MenuPrimitive.FilterProvider,
  Input,
  Clear,
  Empty,
  createHandle: MenuPrimitive.createHandle,
  useFilter: MenuPrimitive.useFilter,
};
