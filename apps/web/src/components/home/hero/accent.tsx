import type { RefObject } from "react";
import { Select } from "@arshad/ui/components/select";
import { cn } from "@arshad/ui/lib/cn";

export const ACCENTS = {
  blue: { label: "Blue", className: "" },
  violet: {
    label: "Violet",
    className:
      "[--color-accent-100:var(--color-violet-100)] [--color-accent-500:var(--color-violet-500)] [--color-accent-600:var(--color-violet-600)] [--color-accent-700:var(--color-violet-700)]",
  },
  pink: {
    label: "Pink",
    className:
      "[--color-accent-100:var(--color-pink-100)] [--color-accent-500:var(--color-pink-500)] [--color-accent-600:var(--color-pink-600)] [--color-accent-700:var(--color-pink-700)]",
  },
  orange: {
    label: "Orange",
    className:
      "[--color-accent-100:var(--color-orange-100)] [--color-accent-500:var(--color-orange-600)] [--color-accent-600:var(--color-orange-700)] [--color-accent-700:var(--color-orange-800)]",
  },
  green: {
    label: "Green",
    className:
      "[--color-accent-100:var(--color-green-100)] [--color-accent-500:var(--color-green-600)] [--color-accent-600:var(--color-green-700)] [--color-accent-700:var(--color-green-800)]",
  },
};

export type AccentName = keyof typeof ACCENTS;

const items = Object.entries(ACCENTS).map(([value, { label, className }]) => ({
  value,
  label: (
    <>
      <span
        data-slot="icon"
        className={cn(
          "rounded-sm bg-linear-to-b from-accent-500 to-accent-600 forced-color-adjust-none",
          className,
        )}
      />
      {label}
    </>
  ),
}));

type AccentProps = {
  value: AccentName;
  onValueChange: (value: AccentName) => void;
  popupContainer: RefObject<HTMLElement | null>;
};

export function Accent({ value, onValueChange, popupContainer }: AccentProps) {
  return (
    <Select.Root items={items} value={value} onValueChange={(next) => next && onValueChange(next)}>
      <Select.Trigger
        aria-label="Accent color"
        className="w-30 min-w-0 align-middle font-sans tracking-normal sm:w-44"
      >
        <Select.Value />
        <Select.Icon />
      </Select.Trigger>
      <Select.Portal container={popupContainer}>
        <Select.Positioner>
          <Select.Popup>
            <Select.List>
              {items.map((item) => (
                <Select.Item key={item.value} value={item.value}>
                  <Select.ItemIndicator />
                  <Select.ItemText>{item.label}</Select.ItemText>
                </Select.Item>
              ))}
            </Select.List>
          </Select.Popup>
        </Select.Positioner>
      </Select.Portal>
    </Select.Root>
  );
}
