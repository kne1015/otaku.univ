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
        cx="23.3"
        cy="28.2"
        rx="6.6"
        ry="8.8"
        fill="none"
        stroke="currentColor"
        strokeWidth="3.2"
        className="text-teal"
      />
      <path
        d="M34.1 19.4 V30.4 A6.6 6.6 0 0 0 47.3 30.4 V19.4"
        fill="none"
        stroke="currentColor"
        strokeWidth="3.2"
        strokeLinecap="round"
        className="text-navy-foreground"
      />
      {/* bottom ornament */}
      <line
        x1="26.5"
        y1="47"
        x2="29.2"
        y2="47"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
        className="text-teal"
      />
      <polygon
        points="32,45.4 33.6,47 32,48.6 30.4,47"
        fill="currentColor"
        className="text-teal"
      />
      <line
        x1="34.8"
        y1="47"
        x2="37.5"
        y2="47"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
        className="text-teal"
      />
    </svg>
  )
}
