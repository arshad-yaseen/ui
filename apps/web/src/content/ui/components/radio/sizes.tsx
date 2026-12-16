import { Radio } from "@arshad/ui/components/radio";

const sizes = ["sm", "md", "lg"] as const;

export function Sizes() {
  return (
    <Radio.Group defaultValue="md" aria-label="Size" className="flex-row items-center gap-5">
      {sizes.map((size) => (
        <Radio.Root key={size} size={size} value={size} aria-label={size}>
          <Radio.Indicator />
        </Radio.Root>
      ))}
    </Radio.Group>
  );
}
