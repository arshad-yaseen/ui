import { Slider } from "@arshad/ui/components/slider";

const marks = [0, 25, 50, 75, 100];

export function Steps() {
  return (
    <Slider.Root defaultValue={50} step={25} className="w-64">
      <Slider.Label>Brightness</Slider.Label>
      <Slider.Value />
      <Slider.Control>
        <Slider.Track>
          <Slider.Indicator />
          <Slider.Thumb />
        </Slider.Track>
      </Slider.Control>
      <div aria-hidden className="col-span-full flex justify-between px-2.5">
        {marks.map((mark) => (
          <span key={mark} className="h-1 w-px bg-neutral-400 dark:bg-neutral-600" />
        ))}
      </div>
    </Slider.Root>
  );
}
