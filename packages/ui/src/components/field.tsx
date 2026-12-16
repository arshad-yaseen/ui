import { Field as FieldPrimitive } from "@base-ui/react/field";
import { Content } from "@arshad/ui/components/field/content";
import { Description } from "@arshad/ui/components/field/description";
import { Error } from "@arshad/ui/components/field/error";
import { Item } from "@arshad/ui/components/field/item";
import { Label } from "@arshad/ui/components/field/label";
import { Root } from "@arshad/ui/components/field/root";

export const Field = {
  Root,
  Item,
  Content,
  Label,
  Description,
  Error,
  Validity: FieldPrimitive.Validity,
};
