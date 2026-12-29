import type { SVGProps } from "react";
import { cn } from "@arshad/ui/lib/cn";

type SignatureProps = SVGProps<SVGSVGElement>;

const STROKE = cn(
  "[stroke-dasharray:1.02] starting:[stroke-dashoffset:1.03]",
  "motion-safe:transition-[stroke-dashoffset]!",
);

export function Signature({ className, ...props }: SignatureProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 802 174"
      fill="none"
      stroke="currentColor"
      strokeWidth="9.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={cn("h-7 shrink-0", className)}
      {...props}
    >
      <path
        d="M6 116c11-14 17-31 19-48 1-31 6-65 31-61 19 3 22 27 20 49-1 20 1 40 5 60"
        pathLength={1}
        className={cn(
          STROKE,
          "motion-safe:delay-1080 motion-safe:duration-366 motion-safe:ease-[cubic-bezier(0.369,0,0.698,0.378)]",
        )}
      />
      <path
        d="M6 87c7-5 15-9 23-10 11-3 23-2 32 5 10 8 20 21 30 14 6-5 4-21 15-20 4 0 6 3 9 5 4 1 8 0 12 3 6 4 1 13 2 20 1 6 6 12 12 11 6-1 10-6 13-11 6-10 11-20 16-31 7 6 11 14 11 22 1 8-2 16-8 20-6 3-13 2-18-3 5 5 12 6 18 3 6 0 12-2 17-6 12-8 15-23 19-37 4-13 9-26 14-38 6-13 4-27-6-28-11-1-14 13-13 26 1 15-2 31-3 46-2 12-2 25-2 37 3-8 5-16 9-24 3-8 8-15 15-14 8 1 11 9 11 17 0 10 1 22 10 22 8 0 10-11 10-20 1-11 9-19 19-20 6-1 13 2 17 7-4-5-11-8-17-7-10 1-18 9-19 20-1 10 4 20 13 20 9 0 15-8 18-17 2-6 4-13 5-20-1 8 0 17 2 25 2 6 5 12 11 12 9 0 11-11 11-20 1-11 9-19 19-20 6-1 13 2 17 7-4-5-11-8-17-7-10 1-18 9-19 20-1 10 4 19 13 20 12 1 19-12 22-24 5-19 10-38 18-56 7-14 6-30-6-30-10 0-12 13-10 26 3 19-1 39 0 59 0 10 3 20 12 24 10 4 21-3 21-14"
        pathLength={1}
        className={cn(
          STROKE,
          "motion-safe:delay-1446 motion-safe:duration-576 motion-safe:ease-[cubic-bezier(0.374,0.224,0.684,0.619)]",
        )}
      />
      <path
        d="M400 32c-8-8-2-22 9-21 7 0 11 6 12 13 2 9-1 18 1 27 2 9 8 17 17 18 11 0 19-10 23-21 6-13 9-26 11-40 0 20-2 40-4 60-3 21-7 42-5 64 1 18-3 37-18 37-9-1-14-9-14-19 0-12 9-23 19-30 10-7 21-12 32-16 5-2 10-4 10-8 1-11 9-19 19-20 6-1 12 2 16 7-4-5-10-8-16-7-10 1-18 9-19 20-2 10 4 20 13 20 9 0 14-8 18-17 2-6 4-13 5-20-1 8-1 17 2 25 2 6 5 12 11 12 7 0 11-6 13-12 6-10 11-21 16-31 7 6 11 14 12 22 1 8-2 16-9 20-6 3-13 2-17-3 4 5 11 6 17 3 7 0 12-5 18-6 5 0 9 2 14 2 9 0 16-7 21-15 2-5 4-12 0-16-3-4-8-5-13-3-7 3-10 11-11 19 0 8 2 16 9 19 6 3 12 0 19-2 7-1 15 0 23-2 9-2 16-7 21-15 3-5 4-12 0-16-3-4-8-5-13-3-7 3-10 11-11 19 0 8 3 16 9 19 6 3 13 1 19-2 14-7 24-20 27-36-1 12-2 25-3 38 3-8 6-17 9-25 4-7 9-15 17-13 8 1 10 10 10 19 1 9 4 18 12 19 6 1 11-5 16-10 5-3 10-6 16-6 5 0 10 2 14 6"
        pathLength={1}
        className={cn(
          STROKE,
          "motion-safe:delay-2022 motion-safe:duration-858 motion-safe:ease-[cubic-bezier(0.288,0.513,0.583,1)]",
        )}
      />
    </svg>
  );
}
