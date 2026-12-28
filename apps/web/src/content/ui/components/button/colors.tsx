import { Button } from "@arshad/ui/components/button";

export function Colors() {
  return (
    <div className="flex flex-wrap items-center gap-3 pointer-coarse:gap-y-5">
      <Button color="dark/white">Dark/white</Button>
      <Button color="neutral">Neutral</Button>
      <Button color="accent">Accent</Button>
      <Button color="success">Success</Button>
      <Button color="danger">Danger</Button>
    </div>
  );
}
