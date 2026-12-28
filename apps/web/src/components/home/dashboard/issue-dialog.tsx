import { useState, type RefObject } from "react";
import {
  FIELD_NAMES,
  FIELDS,
  type Draft,
  type FieldName,
  type Option,
} from "@/components/home/dashboard/issues";
import { OptionVisual } from "@/components/home/dashboard/option-visual";
import { Button, buttonVariants } from "@arshad/ui/components/button";
import { Dialog } from "@arshad/ui/components/dialog";
import { Field } from "@arshad/ui/components/field";
import { Form } from "@arshad/ui/components/form";
import { Input } from "@arshad/ui/components/input";
import { Select } from "@arshad/ui/components/select";
import { Switch } from "@arshad/ui/components/switch";

type IssueDialogProps = {
  draft: Draft;
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  onSave: (draft: Draft) => void;
  popupContainer: RefObject<HTMLElement | null>;
};

export function IssueDialog({
  draft,
  isOpen,
  onOpenChange,
  onSave,
  popupContainer,
}: IssueDialogProps) {
  const [isRepeating, setIsRepeating] = useState(false);
  const [round, setRound] = useState(0);

  function handleSave(values: Draft) {
    if (isRepeating && values.id === undefined) {
      setRound(round + 1);
    } else {
      onOpenChange(false);
    }

    onSave(values);
  }

  return (
    <Dialog.Root open={isOpen} onOpenChange={onOpenChange}>
      <Dialog.Portal container={popupContainer}>
        <Dialog.Backdrop />
        <Dialog.Viewport>
          <Dialog.Popup className="rounded-(--card-radius)">
            <IssueForm
              key={round}
              draft={draft}
              onSave={handleSave}
              isRepeating={isRepeating}
              onRepeatingChange={setIsRepeating}
            />
          </Dialog.Popup>
        </Dialog.Viewport>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

type IssueFormProps = Pick<IssueDialogProps, "draft" | "onSave"> & {
  isRepeating: boolean;
  onRepeatingChange: (isRepeating: boolean) => void;
};

function IssueForm({ draft, onSave, isRepeating, onRepeatingChange }: IssueFormProps) {
  const [values, setValues] = useState(draft);
  const isNew = draft.id === undefined;

  return (
    <Form className="contents" onFormSubmit={() => onSave(values)}>
      <Dialog.Header>
        <Dialog.Title>{isNew ? "New issue" : "Edit issue"}</Dialog.Title>
      </Dialog.Header>
      <Dialog.Body className="grid gap-5 sm:grid-cols-2">
        <Field.Root name="title" className="sm:col-span-2">
          <Field.Label>Title</Field.Label>
          <Input
            autoFocus
            required
            autoComplete="off"
            value={values.title}
            onValueChange={(title) => setValues({ ...values, title })}
          />
          <Field.Error match="valueMissing">Give the issue a title.</Field.Error>
        </Field.Root>
        {FIELD_NAMES.map((name) => (
          <FieldSelect key={name} name={name} values={values} onValuesChange={setValues} />
        ))}
      </Dialog.Body>
      <Dialog.Footer>
        {isNew && (
          <Field.Root className="me-auto w-auto justify-center">
            <Field.Item>
              <Switch.Root size="sm" checked={isRepeating} onCheckedChange={onRepeatingChange}>
                <Switch.Thumb />
              </Switch.Root>
              <Field.Label>Create another</Field.Label>
            </Field.Item>
          </Field.Root>
        )}
        <Dialog.Close className={buttonVariants({ variant: "outline" })}>Cancel</Dialog.Close>
        <Button type="submit" color="accent">
          {isNew ? "Create issue" : "Save"}
        </Button>
      </Dialog.Footer>
    </Form>
  );
}

type FieldSelectProps = {
  name: FieldName;
  values: Draft;
  onValuesChange: (values: Draft) => void;
};

function FieldSelect({ name, values, onValuesChange }: FieldSelectProps) {
  const { label, options } = FIELDS[name];

  return (
    <Field.Root>
      <Select.Root<Option>
        itemToStringLabel={(option) => option.name}
        value={values[name]}
        onValueChange={(next) => next && onValuesChange({ ...values, [name]: next })}
      >
        <Select.Label>{label}</Select.Label>
        <Select.Trigger className="min-w-0">
          <Select.Value>
            {(option: Option) => (
              <>
                <OptionVisual option={option} />
                {option.name}
              </>
            )}
          </Select.Value>
          <Select.Icon />
        </Select.Trigger>
        <Select.Portal>
          <Select.Positioner>
            <Select.Popup>
              <Select.List>
                {options.map((option) => (
                  <Select.Item key={option.name} value={option}>
                    <Select.ItemIndicator />
                    <Select.ItemText>
                      <OptionVisual option={option} />
                      {option.name}
                    </Select.ItemText>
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
