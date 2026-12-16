import { Textarea } from "@arshad/ui/components/textarea";

const sizes = ["sm", "md", "lg"] as const;

export function Sizes() {
  return (
    <div className="flex w-full max-w-xs flex-col gap-3">
      {sizes.map((size) => (
        <Textarea
          key={size}
          rows={2}
          size={size}
          aria-label={`Comment, ${size}`}
          placeholder="Leave a comment…"
        />
      ))}
    </div>
  );
}
