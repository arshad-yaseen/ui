import { Slider } from "@arshad/ui/components/slider";

type CornersProps = {
  value: number;
  onValueChange: (value: number) => void;
};

export function Corners({ value, onValueChange }: CornersProps) {
  return (
    <Slider.Root
      value={value}
      onValueChange={onValueChange}
      format={{ style: "unit", unit: "percent" }}
      thumbAlignment="edge-client-only"
      className="inline-grid w-30 align-middle sm:w-38"
    >
      <Slider.Control>
        <Slider.Track>
          <Slider.Indicator />
          <Slider.Thumb aria-label="Corner radius" />
        </Slider.Track>
      </Slider.Control>
    </Slider.Root>
  );
}
