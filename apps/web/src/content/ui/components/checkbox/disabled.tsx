import { Checkbox } from "@arshad/ui/components/checkbox";
import { Field } from "@arshad/ui/components/field";

const emails = [
  { label: "Security alerts", value: "security", isRequired: true },
  { label: "Weekly summary", value: "summary" },
  { label: "Product news", value: "news" },
];

export function Disabled() {
  return (
    <Field.Root className="w-auto">
      <Field.Label>Emails</Field.Label>
      <Checkbox.Group defaultValue={["security", "summary"]}>
        {emails.map((email) => (
          <Field.Item key={email.value} disabled={email.isRequired}>
            <Checkbox.Root value={email.value}>
              <Checkbox.Indicator />
            </Checkbox.Root>
            <Field.Label className="font-normal">{email.label}</Field.Label>
          </Field.Item>
        ))}
      </Checkbox.Group>
    </Field.Root>
  );
}
