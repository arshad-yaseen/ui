import { Form as FormPrimitive } from "@base-ui/react/form";
import { cn } from "@arshad/ui/lib/cn";

export type FormProps<FormValues extends Record<string, unknown> = Record<string, unknown>> =
  FormPrimitive.Props<FormValues>;

export function Form<FormValues extends Record<string, unknown>>({
  className,
  ...props
}: FormProps<FormValues>) {
  return (
    <FormPrimitive
      data-slot="form"
      className={cn("flex w-full min-w-0 flex-col gap-7", className)}
      {...props}
    />
  );
}
