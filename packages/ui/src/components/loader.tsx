import { useId, type ComponentProps, type CSSProperties } from "react";

const PATTERNS = [
  [0, 2, 4, 2, 4, 6, 4, 6, 8],
  [6, 3, 6, 3, 0, 3, 6, 3, 6],
  [0, 1, 2, 7, 8, 3, 6, 5, 4],
  [0, 1, 2, 5, 4, 3, 6, 7, 8],
  [0, 5, 2, 7, 3, 8, 4, 1, 6],
] as const;

export type LoaderProps = Omit<ComponentProps<"svg">, "children">;

export function Loader({ "aria-label": label = "Loading", ...props }: LoaderProps) {
  const seed = [...useId()].reduce((sum, character) => sum + character.charCodeAt(0), 0);
  const pattern = PATTERNS[seed % PATTERNS.length] ?? PATTERNS[0];

  return (
    <svg
      role="img"
      aria-label={label}
      viewBox="0 0 16 16"
      width={16}
      height={16}
      fill="currentColor"
      {...props}
      data-slot="icon"
    >
      {pattern.map((step, index) => {
        const cx = 3 + (index % 3) * 5;
        const cy = 3 + Math.floor(index / 3) * 5;
        const style = { "--step": step } as CSSProperties;

        return (
          <circle
            key={`${cx} ${cy}`}
            cx={cx}
            cy={cy}
            r={1.75}
            style={style}
            className="animate-loader [animation-delay:calc(var(--step)*150ms-1350ms)] motion-reduce:animate-none motion-reduce:opacity-60"
          />
        );
      })}
    </svg>
  );
}
