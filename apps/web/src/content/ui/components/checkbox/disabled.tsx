import { Checkbox } from "@arshad/ui/components/checkbox";
import { Field } from "@arshad/ui/components/field";

const plugins = [
  { label: "Formatter", value: "formatter" },
  { label: "Linter", value: "linter" },
];

export function Disabled() {
  return (
    <Field.Root disabled className="w-auto">
      <Field.Label>Plugins</Field.Label>
      <Checkbox.Group defaultValue={["formatter"]}>
        {plugins.map((plugin) => (
          <Field.Item key={plugin.value}>
            <Checkbox.Root value={plugin.value}>
              <Checkbox.Indicator />
            </Checkbox.Root>
            <Field.Label className="font-normal">{plugin.label}</Field.Label>
          </Field.Item>
        ))}
      </Checkbox.Group>
    </Field.Root>
  );
}
