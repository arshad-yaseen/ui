import { Tabs as TabsPrimitive } from "@base-ui/react/tabs";
import { cn } from "@arshad/ui/lib/cn";

export type TabsPanelProps = TabsPrimitive.Panel.Props;

export function Panel({ className, ...props }: TabsPanelProps) {
  return (
    <TabsPrimitive.Panel
      data-slot="tabs-panel"
      className={cn(
        "min-w-0 rounded-md",
        "focus:not-focus-visible:outline-hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
        className,
      )}
      {...props}
    />
  );
}
