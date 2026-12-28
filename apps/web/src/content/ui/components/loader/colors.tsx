import { Loader } from "@arshad/ui/components/loader";

export function Colors() {
  return (
    <div className="flex items-center gap-10">
      <Loader className="text-accent-500" />
      <Loader className="text-success-500" />
      <Loader className="text-danger-500" />
    </div>
  );
}
