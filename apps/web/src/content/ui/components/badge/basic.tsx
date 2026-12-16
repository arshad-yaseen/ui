import { Badge } from "@arshad/ui/components/badge";
import { Icon } from "@arshad/ui/components/icon";

export function Basic() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <Badge>
        <Icon name="Circle" />
        Todo
      </Badge>
      <Badge color="warning">
        <Icon name="CircleHalf" />
        In progress
      </Badge>
      <Badge color="accent">
        <Icon name="CircleThreeQuarters" />
        In review
      </Badge>
      <Badge color="success">
        <Icon name="CircleCheck" />
        Done
      </Badge>
    </div>
  );
}
