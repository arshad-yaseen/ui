import { Tabs as TabsPrimitive } from "@base-ui/react/tabs";
import { cn } from "@arshad/ui/lib/cn";

export type TabsRootProps = TabsPrimitive.Root.Props;

export function Root({ className, ...props }: TabsRootProps) {
  return (
    <TabsPrimitive.Root
      data-slot="tabs"
      className={cn("min-w-0 data-[orientation=vertical]:flex", className)}
      {...props}
    />
  );
}
