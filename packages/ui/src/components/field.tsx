import { Field as FieldPrimitive } from "@base-ui/react/field";
import { Content } from "@arshad/ui/components/field/content";
import { Description } from "@arshad/ui/components/field/description";
import { Error } from "@arshad/ui/components/field/error";
import { Label } from "@arshad/ui/components/field/label";
import { Root } from "@arshad/ui/components/field/root";

export const Field = {
  Root,
  Content,
  Label,
  Description,
  Error,
  Item: FieldPrimitive.Item,
  Validity: FieldPrimitive.Validity,
};
