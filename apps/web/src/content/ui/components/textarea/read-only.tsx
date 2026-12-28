import { Field } from "@arshad/ui/components/field";
import { Textarea } from "@arshad/ui/components/textarea";

export function ReadOnly() {
  return (
    <Field.Root className="max-w-xs">
      <Field.Label>Delivery note</Field.Label>
      <Textarea readOnly rows={3} defaultValue="Leave the parcel at the front desk." />
      <Field.Description>Added by the customer at checkout.</Field.Description>
    </Field.Root>
  );
}
