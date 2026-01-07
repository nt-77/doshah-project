import { cn } from "@/lib/utils";

type KingIconProps = React.SVGProps<SVGSVGElement>;

export function KingIcon({ className, ...props }: KingIconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 45 45"
      className={cn("w-12 h-12", className)}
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
        <path d="M22.5 11.63V6M20 8h5" />
        <path
          d="M22.5 25s4.5-7.5 3-10.5c0 0-1-2.5-3-2.5s-3 2.5-3 2.5c-1.5 3 3 10.5 3 10.5"
          strokeLinecap="butt"
        />
        <path
          d="M11.5 37c5.5 3.5 15.5 3.5 21 0v-7s-4.5 4-10.5 4-10.5-4-10.5-4v7"
          strokeLinecap="butt"
        />
        <path d="M11.5 30c5.5-3 15.5-3 21 0m-21 4v-4m21 4v-4" />
        <path d="M32.5 30C32.5 24 28 16 22.5 16S12.5 24 12.5 30" />
        <path d="M11.5 37a23.5 23.5 0 0 1 21 0" />
      </g>
    </svg>
  );
}
