import { Tabs } from "@arshad/ui/components/tabs";

const sizes = ["sm", "md", "lg"] as const;

export function Sizes() {
  return (
    <div className="flex flex-col items-center gap-6">
      {sizes.map((size) => (
        <Tabs.Root key={size} defaultValue="preview">
          <Tabs.List size={size} aria-label={`Size ${size}`}>
            <Tabs.Tab value="preview">Preview</Tabs.Tab>
            <Tabs.Tab value="code">Code</Tabs.Tab>
            <Tabs.Indicator />
          </Tabs.List>
        </Tabs.Root>
      ))}
    </div>
  );
}
