import { Field } from "@arshad/ui/components/field";
import { Form } from "@arshad/ui/components/form";
import { Input } from "@arshad/ui/components/input";
import { Select } from "@arshad/ui/components/select";

const themes = [
  { label: "System", value: "system" },
  { label: "Light", value: "light" },
  { label: "Dark", value: "dark" },
];

export function Settings() {
  return (
    <Form className="max-w-lg gap-0 *:border-current/10 *:py-5 *:not-first:border-t-hairline">
      <Field.Root name="workspace" orientation="horizontal">
        <Field.Content>
          <Field.Label>Workspace</Field.Label>
          <Field.Description>Shown in the sidebar and in invites.</Field.Description>
        </Field.Content>
        <Input defaultValue="Acme" className="flex-1 basis-52" />
      </Field.Root>
      <Field.Root name="theme" orientation="horizontal">
        <Select.Root items={themes} defaultValue="system">
          <Field.Content>
            <Select.Label>Theme</Select.Label>
            <Field.Description>Follows your device by default.</Field.Description>
          </Field.Content>
          <Select.Trigger className="flex-1 basis-52">
            <Select.Value />
            <Select.Icon />
          </Select.Trigger>
          <Select.Portal>
            <Select.Positioner>
              <Select.Popup>
                <Select.List>
                  {themes.map((theme) => (
                    <Select.Item key={theme.value} value={theme.value}>
                      <Select.ItemIndicator />
                      <Select.ItemText>{theme.label}</Select.ItemText>
                    </Select.Item>
                  ))}
                </Select.List>
              </Select.Popup>
            </Select.Positioner>
          </Select.Portal>
        </Select.Root>
      </Field.Root>
      <Field.Root name="domain" orientation="horizontal" disabled>
        <Field.Content>
          <Field.Label>Domain</Field.Label>
          <Field.Description>Contact us to change it.</Field.Description>
        </Field.Content>
        <Input defaultValue="acme.example" className="flex-1 basis-52" />
      </Field.Root>
    </Form>
  );
}
