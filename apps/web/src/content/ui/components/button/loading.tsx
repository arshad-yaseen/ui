import { Button } from "@arshad/ui/components/button";
import { Loader } from "@arshad/ui/components/loader";

export function Loading() {
  return (
    <Button variant="outline" disabled>
      <Loader aria-hidden />
      Generating…
    </Button>
  );
}
