import { useSyncExternalStore } from "react";
import { Switch } from "@arshad/ui/components/switch";
import { useTheme } from "@arshad/ui/hooks/use-theme";

const subscribe = () => () => {};

export function Lights() {
  const { resolvedTheme, setTheme } = useTheme();
  const isHydrated = useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );

  return (
    <Switch.Root
      key={String(isHydrated)}
      aria-label="Lights"
      size="lg"
      checked={!isHydrated || resolvedTheme !== "dark"}
      onCheckedChange={(isOn) => setTheme(isOn ? "light" : "dark")}
      className={isHydrated ? undefined : "dark:invisible"}
    >
      <Switch.Thumb className="motion-safe:transition-[translate,scale]!" />
    </Switch.Root>
  );
}
