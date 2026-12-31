import { cn } from "@/lib/utils"

export function UniversityCrest({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      className={cn("h-10 w-10", className)}
      role="img"
      aria-label="오타쿠대학교 교표"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* shield */}
      <path
        d="M32 4 L57 12 V31 C57 46.5 46.5 55.5 32 60 C17.5 55.5 7 46.5 7 31 V12 Z"
        fill="currentColor"
        className="text-navy"
      />
      <path
        d="M32 8.5 L52.5 15.2 V31 C52.5 43.2 43.5 51 32 55 C20.5 51 11.5 43.2 11.5 31 V15.2 Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
        className="text-teal"
      />
      {/* balanced monogram O + U */}
      <ellipse
        cx="24"
        cy="28.5"
        rx="5.4"
        ry="7.2"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.8"
        className="text-teal"
      />
      <path
        d="M34.6 21.3 V30.3 A5.4 5.4 0 0 0 45.4 30.3 V21.3"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.8"
        strokeLinecap="round"
        className="text-navy-foreground"
      />
      {/* bottom ornament */}
      <line
        x1="26.5"
        y1="45.8"
        x2="29.2"
        y2="45.8"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
        className="text-teal"
      />
      <polygon
        points="32,44.2 33.6,45.8 32,47.4 30.4,45.8"
        fill="currentColor"
        className="text-teal"
      />
      <line
        x1="34.8"
        y1="45.8"
        x2="37.5"
        y2="45.8"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
        className="text-teal"
      />
    </svg>
  )
}
