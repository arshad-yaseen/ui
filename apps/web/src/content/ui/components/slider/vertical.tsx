import { Slider } from "@arshad/ui/components/slider";

const bands = [
  { label: "60 Hz", gain: 6 },
  { label: "250 Hz", gain: 2 },
  { label: "1 kHz", gain: -3 },
  { label: "4 kHz", gain: 1 },
  { label: "16 kHz", gain: 5 },
];

export function Vertical() {
  return (
    <div className="flex h-48 gap-4">
      {bands.map((band) => (
        <Slider.Root
          key={band.label}
          orientation="vertical"
          defaultValue={band.gain}
          min={-12}
          max={12}
          className="w-12"
        >
          <Slider.Control>
            <Slider.Track>
              <Slider.Indicator />
              <Slider.Thumb />
            </Slider.Track>
          </Slider.Control>
          <Slider.Label className="text-xs font-normal tabular-nums">{band.label}</Slider.Label>
        </Slider.Root>
      ))}
    </div>
  );
}
