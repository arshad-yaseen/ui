import { Field } from "@arshad/ui/components/field";
import { Input } from "@arshad/ui/components/input";

export function ReadOnly() {
  return (
    <Field.Root className="max-w-xs">
      <Field.Label>Project ID</Field.Label>
      <Input readOnly defaultValue="prj_8f3k2m9q" className="font-mono" />
      <Field.Description>Identifies this project in the API.</Field.Description>
    </Field.Root>
  );
}
