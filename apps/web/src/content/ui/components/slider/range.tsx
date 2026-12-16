import { Slider } from "@arshad/ui/components/slider";

export function Range() {
  return (
    <Slider.Root
      defaultValue={[80, 240]}
      max={400}
      step={10}
      locale="en-US"
      format={{ style: "currency", currency: "USD", maximumFractionDigits: 0 }}
      className="max-w-xs"
    >
      <Slider.Label>Price per night</Slider.Label>
      <Slider.Value />
      <Slider.Control>
        <Slider.Track>
          <Slider.Indicator />
          <Slider.Thumb index={0} aria-label="Lowest price" />
          <Slider.Thumb index={1} aria-label="Highest price" />
        </Slider.Track>
      </Slider.Control>
    </Slider.Root>
  );
}
