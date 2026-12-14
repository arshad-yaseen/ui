import { Slider } from "@arshad/ui/components/slider";

const variants = ["line", "fill"] as const;

export function Disabled() {
  return (
    <div className="flex w-64 flex-col gap-8">
      {variants.map((variant) => (
        <Slider.Root key={variant} variant={variant} defaultValue={40} disabled>
          <Slider.Label>Volume</Slider.Label>
          <Slider.Value />
          <Slider.Control>
            <Slider.Track>
              <Slider.Indicator />
              <Slider.Thumb />
            </Slider.Track>
          </Slider.Control>
        </Slider.Root>
      ))}
    </div>
  );
}
