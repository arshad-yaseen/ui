import { Input } from "@arshad/ui/components/input";

const sizes = ["sm", "md", "lg"] as const;

export function Sizes() {
  return (
    <div className="flex w-full max-w-xs flex-col gap-3">
      {sizes.map((size) => (
        <Input
          key={size}
          type="search"
          size={size}
          aria-label={`Search, ${size}`}
          placeholder="Search projects…"
        />
      ))}
    </div>
  );
}
