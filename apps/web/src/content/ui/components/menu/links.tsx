import Link from "next/link";
import { buttonVariants } from "@arshad/ui/components/button";
import { Icon } from "@arshad/ui/components/icon";
import { Menu } from "@arshad/ui/components/menu";
import { site } from "@/lib/site";

export function Links() {
  return (
    <Menu.Root>
      <Menu.Trigger className={buttonVariants({ variant: "outline" })}>Help</Menu.Trigger>
      <Menu.Portal>
        <Menu.Positioner>
          <Menu.Popup>
            <Menu.LinkItem closeOnClick render={<Link href="/ui/" />}>
              Documentation
            </Menu.LinkItem>
            <Menu.LinkItem closeOnClick render={<Link href="/blog" />}>
              Blog
            </Menu.LinkItem>
            <Menu.Separator />
            <Menu.LinkItem closeOnClick href={`${site.repository}/issues`} target="_blank">
              <span>
                Report an issue<span className="sr-only"> (opens in a new tab)</span>
              </span>
              <Icon name="ArrowUpRight" className="ms-auto" />
            </Menu.LinkItem>
          </Menu.Popup>
        </Menu.Positioner>
      </Menu.Portal>
    </Menu.Root>
  );
}
