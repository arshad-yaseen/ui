import { Field } from "@arshad/ui/components/field";
import { Switch } from "@arshad/ui/components/switch";

const settings = [
  {
    name: "public",
    label: "Public bucket",
    description: "Anyone can read files without signing in.",
    defaultChecked: true,
  },
  {
    name: "fileSize",
    label: "Restrict file size",
    description: "Uploads above the limit are rejected.",
    defaultChecked: false,
  },
  {
    name: "fileTypes",
    label: "Restrict file types",
    description: "Only the types you list can be uploaded.",
    defaultChecked: false,
  },
];

export function Settings() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-6">
      {settings.map((setting) => (
        <Field.Root key={setting.name} name={setting.name} orientation="horizontal">
          <Field.Content>
            <Field.Label>{setting.label}</Field.Label>
            <Field.Description>{setting.description}</Field.Description>
          </Field.Content>
          <Switch.Root defaultChecked={setting.defaultChecked}>
            <Switch.Thumb />
          </Switch.Root>
        </Field.Root>
      ))}
    </div>
  );
}
