import { Tabs } from "@arshad/ui/components/tabs";

const PANEL = "text-sm/6 text-neutral-600 dark:text-neutral-400";

export function Basic() {
  return (
    <Tabs.Root defaultValue="profile" className="flex flex-col items-center gap-4">
      <Tabs.List aria-label="Account">
        <Tabs.Tab value="profile">Profile</Tabs.Tab>
        <Tabs.Tab value="password">Password</Tabs.Tab>
        <Tabs.Tab value="devices">Devices</Tabs.Tab>
        <Tabs.Indicator />
      </Tabs.List>
      <Tabs.Panel value="profile" className={PANEL}>
        Change your name and photo.
      </Tabs.Panel>
      <Tabs.Panel value="password" className={PANEL}>
        Choose a new password.
      </Tabs.Panel>
      <Tabs.Panel value="devices" className={PANEL}>
        See where you’re signed in.
      </Tabs.Panel>
    </Tabs.Root>
  );
}
