import {
  ArrowUpRight,
  BookOpen,
  CalendarDays,
  ClipboardList,
  GraduationCap,
  Landmark,
  Users,
  type LucideIcon,
} from "lucide-react"

type QuickMenuItem = {
  label: string
  description: string
  href: string
  external?: boolean
  icon: LucideIcon
}

const items: QuickMenuItem[] = [
  {
    label: "수강신청",
    description: "학사정보시스템",
    href: "https://otaku-timetable.vercel.app/",
    external: true,
    icon: GraduationCap,
  },
  {
    label: "학사일정",
    description: "2026-2 · 2027-1",
    href: "#calendar",
    icon: CalendarDays,
  },
  {
    label: "학사공지",
    description: "공지사항 게시판",
    href: "#notices",
    icon: ClipboardList,
  },
  {
    label: "단과대학·학과",
    description: "230개 학과",
    href: "#colleges",
    icon: Landmark,
  },
  {
    label: "개설강좌",
    description: "수강편람 · 학점시수",
    href: "#courses",
    icon: BookOpen,
  },
  {
    label: "교수진",
    description: "라보멤 교수",
    href: "#faculty",
    icon: Users,
  },
]

export function QuickMenu() {
  return (
    <section aria-label="빠른 메뉴" className="border-b border-border bg-card">
      <h2 className="sr-only">빠른 메뉴</h2>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ul className="grid grid-cols-2 gap-px border-x border-border bg-border sm:grid-cols-3 lg:grid-cols-6">
          {items.map((item) => {
            const Icon = item.icon
            return (
              <li key={item.label} className="bg-card">
                <a
                  href={item.href}
                  {...(item.external
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                  className="group flex h-full items-center gap-3 px-4 py-4 transition-colors hover:bg-accent"
                >
                  <Icon
                    aria-hidden="true"
                    className="h-5 w-5 shrink-0 text-navy transition-colors group-hover:text-teal"
                  />
                  <span className="flex min-w-0 flex-col">
                    <span className="flex items-center gap-1 text-[14px] font-bold leading-tight text-navy transition-colors group-hover:text-teal">
                      {item.label}
                      {item.external && (
                        <ArrowUpRight
                          aria-hidden="true"
                          className="h-3.5 w-3.5 text-muted-foreground"
                        />
                      )}
                    </span>
                    <span className="mt-1 truncate text-[11px] leading-tight text-muted-foreground">
                      {item.description}
                    </span>
                  </span>
                </a>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
