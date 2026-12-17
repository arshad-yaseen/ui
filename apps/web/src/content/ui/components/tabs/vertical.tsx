import { Tabs } from "@arshad/ui/components/tabs";

export function Vertical() {
  return (
    <Tabs.Root defaultValue="general" orientation="vertical">
      <Tabs.List variant="line" aria-label="Settings">
        <Tabs.Tab value="general">General</Tabs.Tab>
        <Tabs.Tab value="notifications">Notifications</Tabs.Tab>
        <Tabs.Tab value="billing">Billing</Tabs.Tab>
        <Tabs.Indicator />
      </Tabs.List>
    </Tabs.Root>
  );
}
