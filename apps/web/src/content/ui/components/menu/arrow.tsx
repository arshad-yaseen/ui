import { buttonVariants } from "@arshad/ui/components/button";
import { Icon } from "@arshad/ui/components/icon";
import { Menu } from "@arshad/ui/components/menu";

export function Arrow() {
  return (
    <Menu.Root>
      <Menu.Trigger aria-label="Create" className={buttonVariants({ variant: "outline" })}>
        <Icon name="Plus" />
      </Menu.Trigger>
      <Menu.Portal>
        <Menu.Positioner align="center" sideOffset={8}>
          <Menu.Popup>
            <Menu.Arrow />
            <Menu.Item>New page</Menu.Item>
            <Menu.Item>New folder…</Menu.Item>
            <Menu.Separator />
            <Menu.Item>Import…</Menu.Item>
          </Menu.Popup>
        </Menu.Positioner>
      </Menu.Portal>
    </Menu.Root>
  );
}
