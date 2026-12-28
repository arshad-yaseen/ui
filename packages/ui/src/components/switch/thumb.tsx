import { Switch as SwitchPrimitive } from "@base-ui/react/switch";
import { cn } from "@arshad/ui/lib/cn";

export type SwitchThumbProps = SwitchPrimitive.Thumb.Props;

export function Thumb({ className, ...props }: SwitchThumbProps) {
  return (
    <SwitchPrimitive.Thumb
      data-slot="switch-thumb"
      className={cn(
        "size-(--switch-height) rounded-[inherit]",
        "bg-linear-to-b from-white to-neutral-100",
        "shadow-[0_0.5px_1px_rgb(0_0_0/0.15),0_2px_4px_rgb(0_0_0/0.08)] ring ring-transparent",
        "data-unchecked:ring-black/15 data-unchecked:data-invalid:ring-danger-500/50 contrast-more:data-unchecked:ring-black/50",
        "origin-left data-checked:origin-right data-checked:translate-x-[calc(var(--switch-width)-var(--switch-height))]",
        "rtl:origin-right rtl:data-checked:origin-left rtl:data-checked:translate-x-[calc(var(--switch-height)-var(--switch-width))]",
        "not-data-disabled:not-data-readonly:group-active/switch:scale-x-115",
        "readonly:shadow-none",
        "forced-colors:bg-[ButtonText] forced-colors:data-checked:bg-[HighlightText]",
        "transition-[translate,scale,transform-origin,box-shadow] duration-200 ease-in-out motion-reduce:transition-none",
        className,
      )}
      {...props}
    />
  );
}
