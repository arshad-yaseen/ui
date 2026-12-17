import { Tabs } from "@arshad/ui/components/tabs";

export function Rounded() {
  return (
    <Tabs.Root defaultValue="all">
      <Tabs.List className="rounded-full" aria-label="Notifications">
        <Tabs.Tab value="all">All</Tabs.Tab>
        <Tabs.Tab value="unread">Unread</Tabs.Tab>
        <Tabs.Tab value="mentions">Mentions</Tabs.Tab>
        <Tabs.Indicator />
      </Tabs.List>
    </Tabs.Root>
  );
}
