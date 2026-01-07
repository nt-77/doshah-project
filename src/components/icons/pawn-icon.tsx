import { cn } from "@/lib/utils";

type PawnIconProps = React.SVGProps<SVGSVGElement>;

export function PawnIcon({ className, ...props }: PawnIconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 45 45"
      className={cn("w-8 h-8", className)}
      {...props}
    >
      <g
        fill="none"
        fillRule="evenodd"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M22.5 30c-5.523 0-10-4.477-10-10 0-5.523 4.477-10 10-10s10 4.477 10 10c0 5.523-4.477 10-10 10z" />
        <path d="M12.5 38.5v-3c0-2.21 1.79-4 4-4h12c2.21 0 4 1.79 4 4v3" />
        <path d="M12.5 38.5h20" />
      </g>
    </svg>
  );
}
