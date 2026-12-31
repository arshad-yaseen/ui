import { projectViews, views, type View } from "@/components/home/dashboard/issues";
import { buttonVariants } from "@arshad/ui/components/button";
import { Icon } from "@arshad/ui/components/icon";
import { Menu } from "@arshad/ui/components/menu";
import { cn } from "@arshad/ui/lib/cn";

type ViewMenuProps = {
  value: View;
  onValueChange: (value: View) => void;
  className?: string;
};

export function ViewMenu({ value, onValueChange, className }: ViewMenuProps) {
  function renderViews(shown: View[]) {
    return shown.map((view) => (
      <Menu.RadioItem key={view.name} value={view} closeOnClick>
        <Icon name={view.icon} />
        {view.name}
        <Menu.RadioItemIndicator />
      </Menu.RadioItem>
    ));
  }

  return (
    <Menu.Root>
      <Menu.Trigger
        className={cn(buttonVariants({ variant: "plain", size: "sm" }), "-ms-2", className)}
      >
        {value.name}
        <Icon name="ChevronUpDown" />
      </Menu.Trigger>
      <Menu.Portal>
        <Menu.Positioner>
          <Menu.Popup>
            <Menu.RadioGroup value={value} onValueChange={onValueChange}>
              {renderViews(views)}
              <Menu.Separator />
              <Menu.GroupLabel>Projects</Menu.GroupLabel>
              {renderViews(projectViews)}
            </Menu.RadioGroup>
          </Menu.Popup>
        </Menu.Positioner>
      </Menu.Portal>
    </Menu.Root>
  );
}
