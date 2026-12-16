import { Checkbox } from "@arshad/ui/components/checkbox";
import { Field } from "@arshad/ui/components/field";

const channels = [
  { label: "Email", value: "email" },
  { label: "Push", value: "push" },
  { label: "Text message", value: "sms" },
];

export function Group() {
  return (
    <Field.Root className="w-auto">
      <Field.Label>Notify me by</Field.Label>
      <Checkbox.Group defaultValue={["email", "push"]}>
        {channels.map((channel) => (
          <Field.Item key={channel.value}>
            <Checkbox.Root value={channel.value}>
              <Checkbox.Indicator />
            </Checkbox.Root>
            <Field.Label className="font-normal">{channel.label}</Field.Label>
          </Field.Item>
        ))}
      </Checkbox.Group>
    </Field.Root>
  );
}
