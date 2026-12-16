import { Checkbox } from "@arshad/ui/components/checkbox";

const sizes = ["sm", "md", "lg"] as const;

export function Sizes() {
  return (
    <div className="flex items-center gap-5">
      {sizes.map((size) => (
        <Checkbox.Root key={size} size={size} defaultChecked aria-label={size}>
          <Checkbox.Indicator />
        </Checkbox.Root>
      ))}
    </div>
  );
}
