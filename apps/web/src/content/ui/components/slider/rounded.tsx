import { Slider } from "@arshad/ui/components/slider";

export function Rounded() {
  return (
    <Slider.Root defaultValue={40} className="w-64">
      <Slider.Label>Volume</Slider.Label>
      <Slider.Value />
      <Slider.Control>
        <Slider.Track className="rounded-full">
          <Slider.Indicator />
          <Slider.Thumb className="rounded-full" />
        </Slider.Track>
      </Slider.Control>
    </Slider.Root>
  );
}
