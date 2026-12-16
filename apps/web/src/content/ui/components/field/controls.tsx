import { Checkbox } from "@arshad/ui/components/checkbox";
import { Field } from "@arshad/ui/components/field";
import { Radio } from "@arshad/ui/components/radio";
import { Select } from "@arshad/ui/components/select";
import { Slider } from "@arshad/ui/components/slider";
import { Switch } from "@arshad/ui/components/switch";
import { Textarea } from "@arshad/ui/components/textarea";

const roles = [
  { label: "Designer", value: "designer" },
  { label: "Engineer", value: "engineer" },
  { label: "Writer", value: "writer" },
];

const visibilities = [
  { label: "Everyone", value: "everyone" },
  { label: "Teammates", value: "teammates" },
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

      <Field.Root>
        <Field.Label>Who can see this</Field.Label>
        <Radio.Group defaultValue="everyone">
          {visibilities.map((visibility) => (
            <Field.Item key={visibility.value}>
              <Radio.Root value={visibility.value}>
                <Radio.Indicator />
              </Radio.Root>
              <Field.Label className="font-normal">{visibility.label}</Field.Label>
            </Field.Item>
          ))}
        </Radio.Group>
      </Field.Root>

      <Field.Root>
        <Field.Item>
          <Checkbox.Root defaultChecked>
            <Checkbox.Indicator />
          </Checkbox.Root>
          <Field.Content>
            <Field.Label>Show my status</Field.Label>
            <Field.Description>Teammates see when you are online.</Field.Description>
          </Field.Content>
        </Field.Item>
      </Field.Root>

      <Field.Root orientation="horizontal">
        <Field.Content>
          <Field.Label>Quiet hours</Field.Label>
          <Field.Description>Mutes sounds at night.</Field.Description>
        </Field.Content>
        <Switch.Root defaultChecked>
          <Switch.Thumb />
        </Switch.Root>
      </Field.Root>
    </div>
  );
}
