import { Slider } from "@arshad/ui/components/slider";

export function Variants() {
  return (
    <div className="flex w-full max-w-xs flex-col gap-8">
      <Slider.Root defaultValue={50}>
        <Slider.Label>Line</Slider.Label>
        <Slider.Value />
        <Slider.Control>
          <Slider.Track>
            <Slider.Indicator />
            <Slider.Thumb />
          </Slider.Track>
        </Slider.Control>
      </Slider.Root>

      <Slider.Root variant="fill" defaultValue={50}>
        <Slider.Label>Fill</Slider.Label>
        <Slider.Value />
        <Slider.Control>
          <Slider.Track>
            <Slider.Indicator />
            <Slider.Thumb />
          </Slider.Track>
        </Slider.Control>
      </Slider.Root>
    </div>
  );
}
