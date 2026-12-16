import { Field } from "@arshad/ui/components/field";
import { Slider } from "@arshad/ui/components/slider";

export function Invalid() {
  return (
    <Field.Root invalid className="max-w-xs">
      <Slider.Root defaultValue={64}>
        <Slider.Label>Seats</Slider.Label>
        <Slider.Value />
        <Slider.Control>
          <Slider.Track>
            <Slider.Indicator />
            <Slider.Thumb />
          </Slider.Track>
        </Slider.Control>
      </Slider.Root>
      <Field.Error match>Your plan includes up to 50 seats.</Field.Error>
    </Field.Root>
  );
}
