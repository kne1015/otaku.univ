"use client"

import {
  ArrowRight,
  Award,
  DoorOpen,
  GraduationCap,
  Newspaper,
  type LucideIcon,
} from "lucide-react"
import { notices, type Notice } from "@/lib/data"
import { openNoticeModal } from "@/lib/nav-actions"
import { cn } from "@/lib/utils"

const featuredIds = [
  "2027-1-course-registration",
  "2027-jeongsi-application",
  "2027-1-scholarship-application",
  "2026-2-academic-festival-awards",
]

const categoryVisual: Record<string, { icon: LucideIcon; accent: string }> = {
  학사: {
    icon: GraduationCap,
    accent: "bg-gradient-to-br from-[#0b192c] via-[#0c3d63] to-[#008dda]",
  },
  입학: {
    icon: DoorOpen,
    accent: "bg-gradient-to-br from-[#071e36] via-[#123a5e] to-[#0e6b8c]",
  },
  장학: {
    icon: Award,
    accent: "bg-gradient-to-br from-[#0a2a45] via-[#0d3350] to-[#1a7fa8]",
  },
  일반: {
    icon: Newspaper,
    accent: "bg-gradient-to-br from-[#0b192c] via-[#0e3350] to-[#0b5f85]",
  },
}

function excerptOf(body: string[]) {
  const line = body.find((text) => !/^[○·※붙임]/.test(text)) ?? body[0] ?? ""
  return line
}

export function CampusNews() {
  const cards = featuredIds
    .map((id) => notices.find((notice) => notice.id === id))
    .filter((notice): notice is Notice => Boolean(notice))

  return (
    <section id="news" className="scroll-mt-28 border-b border-border bg-card py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold tracking-widest text-teal">CAMPUS NEWS</p>
            <h2 className="mt-2 font-serif text-2xl font-bold text-foreground sm:text-3xl">
              오타쿠대학교 소식
            </h2>
            <p className="mt-3 text-sm text-muted-foreground">
              학사공지와 입학·장학 소식을 카드로 빠르게 확인하세요.
            </p>
          </div>
          <a
            href="#notices"
            className="inline-flex items-center gap-1 text-[13px] font-semibold text-navy transition-colors hover:text-teal"
          >
            학사공지 전체 보기
            <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </a>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map((notice, index) => {
            const visual = categoryVisual[notice.category] ?? categoryVisual["일반"]
            const Icon = visual.icon
            return (
              <article
                key={notice.id}
                className="group flex border border-border bg-card transition-all hover:-translate-y-1 hover:border-teal/40 hover:shadow-xl hover:shadow-navy/5"
              >
                <button
                  type="button"
                  onClick={() => openNoticeModal(notice.id)}
                  className="flex h-full w-full flex-col text-left"
                >
                  <div className={cn("relative h-36 overflow-hidden px-4 pt-4 text-white", visual.accent)}>
                    <span className="inline-flex items-center gap-1 border border-white/25 bg-white/10 px-2 py-0.5 text-[10px] font-bold tracking-wide text-white backdrop-blur">
                      {notice.category}
                    </span>
                    <Icon
                      aria-hidden="true"
                      className="absolute bottom-3 right-4 h-12 w-12 text-white/25"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -bottom-4 -left-1 select-none font-serif text-[64px] font-black leading-none text-white/[0.07]"
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col px-5 pb-5 pt-4">
                    <p className="flex items-center gap-2 font-mono text-[11px] text-muted-foreground">
                      <span>{notice.date}</span>
                      <span aria-hidden="true" className="text-border">
                        |
                      </span>
                      <span className="truncate font-sans">{notice.department}</span>
                    </p>
                    <h3 className="mt-2 line-clamp-2 font-serif text-[17px] font-bold leading-snug text-navy transition-colors group-hover:text-teal">
                      {notice.title}
                    </h3>
                    <p className="mt-2 line-clamp-3 text-[12.5px] leading-relaxed text-muted-foreground">
                      {excerptOf(notice.body)}
                    </p>
                    <span className="mt-auto inline-flex items-center gap-1 pt-4 text-[12px] font-semibold text-teal">
                      자세히 보기
                      <ArrowRight
                        aria-hidden="true"
                        className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                      />
                    </span>
                  </div>
                </button>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
