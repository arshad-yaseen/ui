import { Badge } from "@arshad/ui/components/badge";

export function Colors() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <Badge color="neutral">Draft</Badge>
      <Badge color="accent">Sent</Badge>
      <Badge color="success">Paid</Badge>
      <Badge color="warning">Due soon</Badge>
      <Badge color="danger">Overdue</Badge>
    </div>
  );
}
