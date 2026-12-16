import { Slider } from "@arshad/ui/components/slider";

export function Basic() {
  return (
    <Slider.Root defaultValue={40} className="max-w-xs">
      <Slider.Label>Volume</Slider.Label>
      <Slider.Value />
      <Slider.Control>
        <Slider.Track>
          <Slider.Indicator />
          <Slider.Thumb />
        </Slider.Track>
      </Slider.Control>
    </Slider.Root>
  );
}
