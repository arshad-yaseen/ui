import { Badge } from "@arshad/ui/components/badge";
import { Icon } from "@arshad/ui/components/icon";

export function Outline() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <Badge variant="outline">
        <Icon name="Circle" />
        Todo
      </Badge>
      <Badge variant="outline" color="warning">
        <Icon name="CircleHalf" />
        In progress
      </Badge>
      <Badge variant="outline" color="accent">
        <Icon name="CircleThreeQuarters" />
        In review
      </Badge>
      <Badge variant="outline" color="success">
        <Icon name="CircleCheck" />
        Done
      </Badge>
    </div>
  );
}
