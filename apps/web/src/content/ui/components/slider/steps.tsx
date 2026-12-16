import { Slider } from "@arshad/ui/components/slider";

const marks = [0, 15, 30, 45, 60];

export function Steps() {
  return (
    <Slider.Root
      defaultValue={30}
      max={60}
      step={15}
      locale="en-US"
      format={{ style: "unit", unit: "minute" }}
      className="max-w-xs"
    >
      <Slider.Label>Remind me before</Slider.Label>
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
