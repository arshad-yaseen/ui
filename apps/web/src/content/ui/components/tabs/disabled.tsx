import { Tabs } from "@arshad/ui/components/tabs";

export function Disabled() {
  return (
    <Tabs.Root defaultValue="edit">
      <Tabs.List aria-label="Editor">
        <Tabs.Tab value="edit">Edit</Tabs.Tab>
        <Tabs.Tab value="preview">Preview</Tabs.Tab>
        <Tabs.Tab value="history" disabled>
          History
        </Tabs.Tab>
        <Tabs.Indicator />
      </Tabs.List>
    </Tabs.Root>
  );
}
