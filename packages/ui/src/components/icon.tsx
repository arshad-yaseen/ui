import type { ComponentProps, ReactNode } from "react";

const icons = {
  Moon: <path d="M6.1 2.05A5.25 5.25 0 1 0 11.95 7.9 4.6 4.6 0 0 1 6.1 2.05Z" />,
  Sun: (
    <>
      <circle cx="7" cy="7" r="2.5" />
      <path d="M7 1.1v.5M7 12.4v.5M12.9 7h-.5M1.6 7h-.5M11.17 2.83l-.35.35M3.18 10.82l-.35.35M11.17 11.17l-.35-.35M3.18 3.18l-.35-.35" />
    </>
  ),
  Monitor: (
    <>
      <rect x="1.75" y="2.25" width="10.5" height="7" rx="1.75" />
      <path d="M5 11.75h4" />
    </>
  ),
  Contrast: (
    <>
      <circle cx="7" cy="7" r="5.25" />
      <path d="M7 1.75a5.25 5.25 0 0 1 0 10.5Z" fill="currentColor" stroke="none" />
    </>
  ),
  ArrowUpDown: <path d="M4.25 11.5v-9M1.75 5l2.5-2.5L6.75 5M9.75 2.5v9M7.25 9l2.5 2.5L12.25 9" />,
  ArrowUpRight: <path d="M3.75 10.25l6.5-6.5M5 3.75h5.25V9" />,
  ChevronLeft: <path d="M8.5 4l-3 3 3 3" />,
  ChevronRight: <path d="M5.5 4l3 3-3 3" />,
  ChevronUp: <path d="M4 8.5l3-3 3 3" />,
  ChevronDown: <path d="M4 5.5l3 3 3-3" />,
  ChevronUpDown: <path d="M4.5 5 7 2.5 9.5 5M4.5 9 7 11.5 9.5 9" />,
  Check: <path d="M3 7.5l2.75 2.75L11 4" />,
  Plus: <path d="M7 2.5v9M2.5 7h9" />,
  Minus: <path d="M3.25 7h7.5" />,
  Close: <path d="M3.5 3.5l7 7M10.5 3.5l-7 7" />,
  Ellipsis: (
    <g fill="currentColor" stroke="none">
      <circle cx="2.75" cy="7" r="1.25" />
      <circle cx="7" cy="7" r="1.25" />
      <circle cx="11.25" cy="7" r="1.25" />
    </g>
  ),
  Link: (
    <path d="M6.1 3.9 7.6 2.4a2.83 2.83 0 0 1 4 4L10.1 7.9M7.9 10.1 6.4 11.6a2.83 2.83 0 0 1-4-4L3.9 6.1M5.4 8.6l3.2-3.2" />
  ),
  Copy: (
    <>
      <rect x="4.75" y="4.75" width="7.5" height="7.5" rx="1.75" />
      <path d="M1.75 8.75V3.5c0-.97.78-1.75 1.75-1.75h5.25" />
    </>
  ),
  Pencil: (
    <path d="M2 12l.6-2.9 6.55-6.55a1.4 1.4 0 0 1 1.98 0l.32.32a1.4 1.4 0 0 1 0 1.98L4.9 11.4 2 12Z" />
  ),
  Folder: (
    <path d="M1.75 4A1.5 1.5 0 0 1 3.25 2.5h1.6c.45 0 .87.2 1.16.54L7 4.25h3.5c.97 0 1.75.78 1.75 1.75v3.75c0 .97-.78 1.75-1.75 1.75h-7c-.97 0-1.75-.78-1.75-1.75Z" />
  ),
  Archive: (
    <>
      <rect x="1.75" y="2" width="10.5" height="3" rx=".75" />
      <path d="M2.75 5v5.25c0 .97.78 1.75 1.75 1.75h5c.97 0 1.75-.78 1.75-1.75V5M5.75 8h2.5" />
    </>
  ),
  Trash: (
    <path d="M2 3.75h10M5 3.75V3c0-.69.56-1.25 1.25-1.25h1.5C8.44 1.75 9 2.31 9 3v.75M3.25 3.75l.47 6.87c.06.92.82 1.63 1.74 1.63h3.08c.92 0 1.68-.71 1.74-1.63l.47-6.87" />
  ),
  Filter: <path d="M1.75 3.75h10.5M3.75 7h6.5M5.75 10.25h2.5" />,
  Sliders: (
    <>
      <path d="M1.75 4.25h4M11.75 4.25h.5M1.75 9.75h.5M8.25 9.75h4" />
      <circle cx="8.75" cy="4.25" r="1.75" />
      <circle cx="5.25" cy="9.75" r="1.75" />
    </>
  ),
  User: (
    <>
      <circle cx="7" cy="4.5" r="2.75" />
      <path d="M2.25 12.25C2.6 10.4 4.5 9.5 7 9.5s4.4.9 4.75 2.75" />
    </>
  ),
  Tag: (
    <>
      <path d="M3.5 3h4.65c.5 0 .98.21 1.31.59l2.4 2.72c.35.4.35.98 0 1.38l-2.4 2.72c-.33.38-.8.59-1.31.59H3.5c-.97 0-1.75-.78-1.75-1.75v-4.5C1.75 3.78 2.53 3 3.5 3Z" />
      <circle cx="4.75" cy="7" r="1" fill="currentColor" stroke="none" />
    </>
  ),
  Book: (
    <path d="M2.75 10.75V3.5c0-.97.78-1.75 1.75-1.75h6c.41 0 .75.34.75.75v9c0 .41-.34.75-.75.75H4.25a1.5 1.5 0 0 1 0-3h7" />
  ),
  LogOut: (
    <path d="M5.25 1.75H4c-.97 0-1.75.78-1.75 1.75v7c0 .97.78 1.75 1.75 1.75h1.25M5.75 7h6.5M9.5 4.25 12.25 7 9.5 9.75" />
  ),
  SignalHigh: (
    <g fill="currentColor" stroke="none">
      <rect x="1.5" y="8" width="3" height="4" rx=".75" />
      <rect x="5.5" y="5" width="3" height="7" rx=".75" />
      <rect x="9.5" y="2" width="3" height="10" rx=".75" />
    </g>
  ),
  SignalMedium: (
    <g fill="currentColor" stroke="none">
      <rect x="1.5" y="8" width="3" height="4" rx=".75" />
      <rect x="5.5" y="5" width="3" height="7" rx=".75" />
      <rect x="9.5" y="2" width="3" height="10" rx=".75" opacity=".35" />
    </g>
  ),
  SignalLow: (
    <g fill="currentColor" stroke="none">
      <rect x="1.5" y="8" width="3" height="4" rx=".75" />
      <rect x="5.5" y="5" width="3" height="7" rx=".75" opacity=".35" />
      <rect x="9.5" y="2" width="3" height="10" rx=".75" opacity=".35" />
    </g>
  ),
  Dot: <circle cx="7" cy="7" r="3.75" fill="currentColor" stroke="none" />,
  Circle: <circle cx="7" cy="7" r="5.25" />,
  CircleQuarter: (
    <>
      <circle cx="7" cy="7" r="5.25" />
      <path d="M7 3.75V7h3.25A3.25 3.25 0 0 0 7 3.75Z" fill="currentColor" stroke="none" />
    </>
  ),
  CircleHalf: (
    <>
      <circle cx="7" cy="7" r="5.25" />
      <path d="M7 3.75a3.25 3.25 0 0 1 0 6.5Z" fill="currentColor" stroke="none" />
    </>
  ),
  CircleThreeQuarters: (
    <>
      <circle cx="7" cy="7" r="5.25" />
      <path d="M7 3.75A3.25 3.25 0 1 1 3.75 7H7Z" fill="currentColor" stroke="none" />
    </>
  ),
  CircleCheck: (
    <path
      d="M7 1a6 6 0 1 0 0 12A6 6 0 0 0 7 1ZM10.05 5.5a.75.75 0 0 0-1.1-1L6.2 7.5 5 6.35a.75.75 0 0 0-1.04 1.08L5.72 9.1a.75.75 0 0 0 1.07-.03Z"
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
      viewBox="0 0 14 14"
      width={14}
      height={14}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
      data-slot="icon"
    >
      {icons[name]}
    </svg>
  );
}
