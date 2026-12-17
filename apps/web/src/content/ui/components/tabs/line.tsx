import { Tabs } from "@arshad/ui/components/tabs";

export function Line() {
  return (
    <Tabs.Root defaultValue="overview">
      <Tabs.List variant="line" aria-label="Project">
        <Tabs.Tab value="overview">Overview</Tabs.Tab>
        <Tabs.Tab value="activity">Activity</Tabs.Tab>
        <Tabs.Tab value="members">Members</Tabs.Tab>
        <Tabs.Tab value="settings">Settings</Tabs.Tab>
        <Tabs.Indicator />
      </Tabs.List>
    </Tabs.Root>
  );
}
