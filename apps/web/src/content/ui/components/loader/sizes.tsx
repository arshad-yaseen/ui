import { Loader } from "@arshad/ui/components/loader";

export function Sizes() {
  return (
    <div className="flex items-center gap-10">
      <Loader />
      <Loader className="size-6" />
      <Loader className="size-8" />
      <Loader className="size-12" />
    </div>
  );
}
