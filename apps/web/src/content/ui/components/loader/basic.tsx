import { Loader } from "@arshad/ui/components/loader";

export function Basic() {
  return (
    <div className="flex items-center gap-10">
      <Loader />
      <Loader />
      <Loader />
      <Loader />
      <Loader />
    </div>
  );
}
