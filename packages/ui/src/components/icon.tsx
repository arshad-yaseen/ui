import type { ComponentProps, ReactNode } from "react";

const icons = {
  Moon: <path d="M9.44 4.26A8 8 0 1 0 19.74 14.56 8 8 0 0 1 9.44 4.26Z" />,
  Sun: (
    <>
      <circle cx="12" cy="12" r="4.5" />
      <path d="M12 2.25V4.75M12 19.25v2.5M21.75 12H19.25M4.75 12H2.25M18.89 5.11 17.13 6.87M6.87 17.13 5.11 18.89M18.89 18.89 17.13 17.13M6.87 6.87 5.11 5.11" />
    </>
  ),
  Monitor: (
    <>
      <rect x="3" y="4.5" width="18" height="12.5" rx="3" />
      <path d="M12 17v2.5M8 19.5h8" />
    </>
  ),
  ArrowUpRight: <path d="M7.5 16.5 16.5 7.5M9.5 7.5h7v7" />,
  ChevronLeft: <path d="M14 6 9 12l5 6" />,
  ChevronRight: <path d="M10 6l5 6-5 6" />,
  ChevronUp: <path d="M6 14l6-5 6 5" />,
  ChevronDown: <path d="M6 10l6 5 6-5" />,
  ChevronUpDown: <path d="M7 8.5 12 3.5l5 5M7 15.5l5 5 5-5" />,
  Check: <path d="M6 12.75 10.5 17.25 18 6.75" />,
  Plus: <path d="M12 5.5v13M5.5 12h13" />,
  Minus: <path d="M5.5 12h13" />,
  Dot: <circle cx="12" cy="12" r="6.5" fill="currentColor" stroke="none" />,
  Circle: <circle cx="12" cy="12" r="9" />,
  CircleQuarter: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 6.5V12h5.5A5.5 5.5 0 0 0 12 6.5Z" fill="currentColor" stroke="none" />
    </>
  ),
  CircleHalf: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 6.5a5.5 5.5 0 0 1 0 11Z" fill="currentColor" stroke="none" />
    </>
  ),
  CircleThreeQuarters: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 6.5A5.5 5.5 0 1 1 6.5 12H12Z" fill="currentColor" stroke="none" />
    </>
  ),
  CircleCheck: (
    <path
      d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20ZM8.88 11.57 10.81 13.5 15.08 8.76a1.1 1.1 0 0 1 1.63 1.47L11.67 15.84a1.1 1.1 0 0 1 -1.59 0.04L7.32 13.13a1.1 1.1 0 0 1 1.56 -1.56Z"
      fill="currentColor"
      fillRule="evenodd"
      stroke="none"
    />
  ),
} satisfies Record<string, ReactNode>;

export type IconName = keyof typeof icons;

export type IconProps = Omit<ComponentProps<"svg">, "children"> & {
  name: IconName;
};

export function Icon({ name, ...props }: IconProps) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      width={24}
      height={24}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
      data-slot="icon"
    >
      {icons[name]}
    </svg>
  );
}
