import { Switch } from "@arshad/ui/components/switch";

const sizes = ["sm", "md", "lg"] as const;

export function Sizes() {
  return (
    <div className="flex items-center gap-5">
      {sizes.map((size) => (
        <Switch.Root key={size} size={size} defaultChecked aria-label={size}>
          <Switch.Thumb />
        </Switch.Root>
      ))}
    </div>
  );
}
