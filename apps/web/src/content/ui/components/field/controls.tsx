import { Field } from "@arshad/ui/components/field";
import { Select } from "@arshad/ui/components/select";
import { Slider } from "@arshad/ui/components/slider";
import { Textarea } from "@arshad/ui/components/textarea";

const roles = [
  { label: "Designer", value: "designer" },
  { label: "Engineer", value: "engineer" },
  { label: "Writer", value: "writer" },
];

export function Controls() {
  return (
    <div className="flex w-full max-w-xs flex-col gap-7">
      <Field.Root>
        <Field.Label>Bio</Field.Label>
        <Textarea placeholder="A few words about you…" />
        <Field.Description>Shown beside your name.</Field.Description>
      </Field.Root>

      <Field.Root>
        <Select.Root items={roles}>
          <Select.Label>Role</Select.Label>
          <Select.Trigger>
            <Select.Value placeholder="Select a role" />
            <Select.Icon />
          </Select.Trigger>
          <Select.Portal>
            <Select.Positioner>
              <Select.Popup>
                <Select.List>
                  {roles.map((role) => (
                    <Select.Item key={role.value} value={role.value}>
                      <Select.ItemIndicator />
                      <Select.ItemText>{role.label}</Select.ItemText>
                    </Select.Item>
                  ))}
                </Select.List>
              </Select.Popup>
            </Select.Positioner>
          </Select.Portal>
        </Select.Root>
        <Field.Description>Decides what you can edit.</Field.Description>
      </Field.Root>

      <Field.Root>
        <Slider.Root variant="fill" defaultValue={40}>
          <Slider.Label>Volume</Slider.Label>
          <Slider.Value />
          <Slider.Control>
            <Slider.Track>
              <Slider.Indicator />
              <Slider.Thumb />
            </Slider.Track>
          </Slider.Control>
        </Slider.Root>
        <Field.Description>Applies to every sound.</Field.Description>
      </Field.Root>
    </div>
  );
}
