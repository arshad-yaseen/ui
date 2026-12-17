import { Icon } from "@arshad/ui/components/icon";
import { Tabs } from "@arshad/ui/components/tabs";

export function Icons() {
  return (
    <Tabs.Root defaultValue="files">
      <Tabs.List aria-label="Shared">
        <Tabs.Tab value="files">
          <Icon name="Folder" />
          Files
        </Tabs.Tab>
        <Tabs.Tab value="links">
          <Icon name="Link" />
          Links
        </Tabs.Tab>
        <Tabs.Tab value="people">
          <Icon name="User" />
          People
        </Tabs.Tab>
        <Tabs.Indicator />
      </Tabs.List>
    </Tabs.Root>
  );
}
