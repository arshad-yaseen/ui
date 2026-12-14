import { Slider } from "@arshad/ui/components/slider";

const variants = ["line", "fill"] as const;

export function Vertical() {
  return (
    <div className="flex h-40 gap-8">
      {variants.map((variant) => (
        <Slider.Root key={variant} variant={variant} orientation="vertical" defaultValue={50}>
          <Slider.Control>
            <Slider.Track>
              <Slider.Indicator />
              <Slider.Thumb aria-label="Volume" />
            </Slider.Track>
          </Slider.Control>
        </Slider.Root>
      ))}
    </div>
  );
}
