import { Badge } from "@arshad/ui/components/badge";
import { Icon } from "@arshad/ui/components/icon";

export function Sizes() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <Badge size="sm" color="accent">
        <Icon name="CircleThreeQuarters" />
        In review
      </Badge>
      <Badge size="md" color="accent">
        <Icon name="CircleThreeQuarters" />
        In review
      </Badge>
      <Badge size="lg" color="accent">
        <Icon name="CircleThreeQuarters" />
        In review
      </Badge>
    </div>
  );
}
