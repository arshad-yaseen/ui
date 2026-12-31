import type { Option } from "@/components/home/dashboard/issues";
import { Avatar } from "@arshad/ui/components/avatar";
import { Icon } from "@arshad/ui/components/icon";
import { cn } from "@arshad/ui/lib/cn";

type OptionVisualProps = {
  option: Option;
};

export function OptionVisual({ option }: OptionVisualProps) {
  if ("image" in option) {
    return (
      <Avatar.Root aria-hidden className="size-5">
        <Avatar.Image keepMounted src={option.image} alt="" />
      </Avatar.Root>
    );
  }

  return (
    <Icon
      name={option.icon}
      className={cn("size-4 shrink-0 text-neutral-500 dark:text-neutral-400", option.className)}
    />
  );
}
