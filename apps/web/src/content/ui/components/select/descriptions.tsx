import { Field } from "@arshad/ui/components/field";
import { Select } from "@arshad/ui/components/select";

const roles = [
  { label: "Viewer", value: "viewer", description: "Reads and comments" },
  { label: "Editor", value: "editor", description: "Creates and edits projects" },
  { label: "Admin", value: "admin", description: "Manages members and billing" },
];

export function Descriptions() {
  return (
    <Field.Root className="max-w-3xs">
      <Select.Root items={roles} defaultValue="editor">
        <Select.Label>Role</Select.Label>
        <Select.Trigger>
          <Select.Value />
          <Select.Icon />
        </Select.Trigger>
        <Select.Portal>
          <Select.Positioner alignItemWithTrigger={false}>
            <Select.Popup>
              <Select.List>
                {roles.map((role) => (
                  <Select.Item key={role.value} value={role.value}>
                    <Select.ItemIndicator />
                    <Select.ItemText>{role.label}</Select.ItemText>
                    <Select.ItemDescription>{role.description}</Select.ItemDescription>
                  </Select.Item>
                ))}
              </Select.List>
            </Select.Popup>
          </Select.Positioner>
        </Select.Portal>
      </Select.Root>
    </Field.Root>
  );
}
