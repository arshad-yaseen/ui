import { Field } from "@arshad/ui/components/field";
import { Slider } from "@arshad/ui/components/slider";

export function Disabled() {
  return (
    <Field.Root disabled className="max-w-xs">
      <Slider.Root defaultValue={25} locale="en-US" format={{ style: "unit", unit: "megabyte" }}>
        <Slider.Label>Upload limit</Slider.Label>
        <Slider.Value />
        <Slider.Control>
          <Slider.Track>
            <Slider.Indicator />
            <Slider.Thumb />
          </Slider.Track>
        </Slider.Control>
      </Slider.Root>
      <Field.Description>Set by your plan.</Field.Description>
    </Field.Root>
  );
}
