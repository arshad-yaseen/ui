import { Slider } from "@arshad/ui/components/slider";

const variants = ["line", "fill"] as const;

export function Range() {
  return (
    <div className="flex w-64 flex-col gap-8">
      {variants.map((variant) => (
        <Slider.Root key={variant} variant={variant} defaultValue={[25, 75]}>
          <Slider.Label>Range</Slider.Label>
          <Slider.Value />
          <Slider.Control>
            <Slider.Track>
              <Slider.Indicator />
              <Slider.Thumb index={0} aria-label="Minimum" />
              <Slider.Thumb index={1} aria-label="Maximum" />
            </Slider.Track>
          </Slider.Control>
        </Slider.Root>
      ))}
    </div>
  );
}
