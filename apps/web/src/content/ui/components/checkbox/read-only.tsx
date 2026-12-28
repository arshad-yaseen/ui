import { Checkbox } from "@arshad/ui/components/checkbox";
import { Field } from "@arshad/ui/components/field";

const permissions = [
  { label: "View projects", value: "view" },
  { label: "Edit projects", value: "edit" },
  { label: "Manage billing", value: "billing" },
];

export function ReadOnly() {
  return (
    <Field.Root className="w-auto">
      <Field.Label>Your permissions</Field.Label>
      <Checkbox.Group defaultValue={["view", "edit"]}>
        {permissions.map((permission) => (
          <Field.Item key={permission.value}>
            <Checkbox.Root readOnly value={permission.value}>
              <Checkbox.Indicator />
            </Checkbox.Root>
            <Field.Label className="font-normal">{permission.label}</Field.Label>
          </Field.Item>
        ))}
      </Checkbox.Group>
    </Field.Root>
  );
}
