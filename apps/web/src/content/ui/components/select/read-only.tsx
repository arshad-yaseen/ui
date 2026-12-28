import { Field } from "@arshad/ui/components/field";
import { Select } from "@arshad/ui/components/select";

const roles = [
  { label: "Owner", value: "owner" },
  { label: "Editor", value: "editor" },
  { label: "Viewer", value: "viewer" },
];

export function ReadOnly() {
  return (
    <Field.Root className="max-w-3xs">
      <Select.Root readOnly items={roles} defaultValue="editor">
        <Select.Label>Role</Select.Label>
        <Select.Trigger>
          <Select.Value />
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
      <Field.Description>Only an owner can change your role.</Field.Description>
    </Field.Root>
  );
}
