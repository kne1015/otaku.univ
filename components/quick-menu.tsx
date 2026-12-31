"use client"

import {
  BookOpen,
  CalendarDays,
  ClipboardList,
  GraduationCap,
  Landmark,
  MessagesSquare,
  Zap,
  type LucideIcon,
} from "lucide-react"
import { NavActionElement } from "@/components/nav-action-element"
import { totalMajors } from "@/lib/data"
import { LOUNGE_URL, TIMETABLE_URL, type NavAction } from "@/lib/nav"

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
    href: TIMETABLE_URL,
    external: true,
    icon: GraduationCap,
  },
  {
    label: "학사일정",
    description: "2027-1학기",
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
    description: `${totalMajors}개 학과`,
    href: "#colleges",
    icon: Landmark,
  },
  {
    label: "개설강좌",
    description: "학사정보시스템 · 수강신청",
    href: "#courses",
    icon: BookOpen,
  },
  {
    label: "라운지",
    description: "학생 커뮤니티 · 네이버 카페",
    href: LOUNGE_URL,
    external: true,
    icon: MessagesSquare,
  },
]

const hotlinks: { label: string; action: NavAction }[] = [
  { label: "2027-1학기 수강신청 안내", action: { type: "notice", id: "2027-1-course-registration" } },
  { label: "2027학년도 정시모집 원서접수", action: { type: "notice", id: "2027-jeongsi-application" } },
  { label: "2027-1학기 교내장학금 신청", action: { type: "notice", id: "2027-1-scholarship-application" } },
  { label: "동계 방학 중 중앙도서관 운영시간", action: { type: "notice", id: "winter-library-hours" } },
  { label: "학사일정", action: { type: "anchor", href: "#calendar" } },
  { label: "개설강좌", action: { type: "anchor", href: "#courses" } },
]

export function QuickMenu() {
  return (
    <section aria-label="빠른 메뉴" className="relative z-10 border-b border-border bg-card">
      <h2 className="sr-only">빠른 메뉴</h2>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4 border-b border-border py-3">
          <p className="flex items-center gap-2 text-[11px] font-bold tracking-[0.18em] text-teal">
            <span aria-hidden="true" className="h-1.5 w-1.5 bg-teal" />
            QUICK MENU
          </p>
          <p className="hidden text-[11px] text-muted-foreground sm:block">
            자주 찾는 서비스를 빠르게 이용하세요
          </p>
        </div>

        <ul className="grid grid-cols-3 gap-px bg-border sm:grid-cols-6">
          {items.map((item) => {
            const Icon = item.icon
            return (
              <li key={item.label} className="bg-card">
                <a
                  href={item.href}
                  {...(item.external
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                  className="group flex h-full flex-col items-center gap-2 px-2 py-5 text-center transition-colors hover:bg-accent/70"
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-full border border-navy/15 bg-secondary text-navy transition-colors group-hover:border-teal group-hover:bg-teal group-hover:text-teal-foreground">
                    <Icon aria-hidden="true" className="h-5 w-5" />
                  </span>
                  <span className="text-[13px] font-bold leading-tight text-navy transition-colors group-hover:text-teal">
                    {item.label}
                  </span>
                  <span className="text-[11px] leading-tight text-muted-foreground">
                    {item.description}
                  </span>
                </a>
              </li>
            )
          })}
        </ul>

        {/* HOTLINK */}
        <div className="flex items-center gap-3 border-t border-border py-3 sm:gap-4">
          <p className="flex shrink-0 items-center gap-1 text-[11px] font-bold tracking-[0.15em] text-navy">
            <Zap aria-hidden="true" className="h-3.5 w-3.5 text-teal" />
            HOTLINK
          </p>
          <ul className="no-scrollbar flex min-w-0 flex-1 items-center gap-4 overflow-x-auto whitespace-nowrap text-[12px] text-navy/80">
            {hotlinks.map((link) => (
              <li key={link.label} className="flex items-center gap-4">
                <NavActionElement
                  action={link.action}
                  className="transition-colors hover:text-teal hover:underline"
                >
                  {link.label}
                </NavActionElement>
                <span aria-hidden="true" className="h-3 w-px shrink-0 bg-border" />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
