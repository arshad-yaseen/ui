import { buttonVariants } from "@arshad/ui/components/button";
import { Icon } from "@arshad/ui/components/icon";
import { Menu } from "@arshad/ui/components/menu";

const SHORTCUT =
  "ms-auto self-start ps-6 font-sans text-xs/6 text-neutral-600 dark:text-neutral-400";

const folders = ["Marketing", "Product", "Research"];

export function Basic() {
  return (
    <Menu.Root>
      <Menu.Trigger aria-label="Actions" className={buttonVariants({ variant: "outline" })}>
        <Icon name="Ellipsis" />
      </Menu.Trigger>
      <Menu.Portal>
        <Menu.Positioner>
          <Menu.Popup>
            <Menu.Item>
              <Icon name="Link" />
              Copy link
              <kbd className={SHORTCUT}>⌘L</kbd>
            </Menu.Item>
            <Menu.Item>
              <Icon name="Copy" />
              Duplicate
              <kbd className={SHORTCUT}>⌘D</kbd>
            </Menu.Item>
            <Menu.Item>
              <Icon name="Pencil" />
              Rename…
              <kbd className={SHORTCUT}>⇧⌘R</kbd>
            </Menu.Item>
            <Menu.SubmenuRoot>
              <Menu.SubmenuTrigger>
                <Icon name="Folder" />
                Move to
                <Icon name="ChevronRight" />
              </Menu.SubmenuTrigger>
              <Menu.Portal>
                <Menu.Positioner>
                  <Menu.Popup>
                    {folders.map((folder) => (
                      <Menu.Item key={folder}>
                        <Icon name="Folder" />
                        {folder}
                      </Menu.Item>
                    ))}
                    <Menu.Separator />
                    <Menu.Item>
                      <Icon name="Plus" />
                      New folder…
                    </Menu.Item>
                  </Menu.Popup>
                </Menu.Positioner>
              </Menu.Portal>
            </Menu.SubmenuRoot>
            <Menu.Separator />
            <Menu.Item>
              <Icon name="Archive" />
              Archive
              <kbd className={SHORTCUT}>⌘E</kbd>
            </Menu.Item>
            <Menu.Item color="danger">
              <Icon name="Trash" />
              Delete…
              <kbd className={SHORTCUT}>⌘⌫</kbd>
            </Menu.Item>
          </Menu.Popup>
        </Menu.Positioner>
      </Menu.Portal>
    </Menu.Root>
  );
}
