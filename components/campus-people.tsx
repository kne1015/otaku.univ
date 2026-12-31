"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import {
  ChevronLeft,
  ChevronRight,
  Globe,
  GraduationCap,
  Sparkles,
  Trophy,
  type LucideIcon,
} from "lucide-react"
import { NavActionElement } from "@/components/nav-action-element"
import type { NavAction } from "@/lib/nav"
import { cn } from "@/lib/utils"

type PersonCard = {
  id: string
  tag: string
  title: string
  subtitle: string
  description: string
  image?: string
  icon: LucideIcon
  accent: string
  cta: string
  action: NavAction
}

const people: PersonCard[] = [
  {
    id: "labmem",
    tag: "FACULTY",
    title: "라보멤 교수",
    subtitle: "보컬로이드학과 주임교수 · 오타쿠대학교 총장",
    description:
      "미래 가젯 연구소(Future Gadget Lab). 최초의 보컬로이드 탄생부터 MMD 고고학까지, 서브컬쳐의 역사를 탐구합니다.",
    image: "/images/prof-labmem.png",
    icon: GraduationCap,
    accent: "bg-gradient-to-br from-[#0b192c] to-[#008dda]",
    cta: "교수진 소개 보기",
    action: { type: "anchor", href: "#faculty" },
  },
  {
    id: "academic-festival",
    tag: "STUDENTS",
    title: "2026-2학기 학술제 총장상 수상팀",
    subtitle: "애니메이션대학",
    description:
      "〈장송의 프리렌에 나타난 시간 서사의 구조〉로 2026학년도 2학기 기말 학술제에서 총장상을 받았습니다.",
    icon: Trophy,
    accent: "bg-gradient-to-br from-[#071e36] via-[#123a5e] to-[#0e6b8c]",
    cta: "수상 결과 보기",
    action: { type: "notice", id: "2026-2-academic-festival-awards" },
  },
  {
    id: "exchange",
    tag: "STUDENTS",
    title: "글로벌 서브컬쳐 교환학생",
    subtitle: "2027학년도 2학기 파견 · 12명 모집",
    description:
      "일본·대만·프랑스 소재 협정 대학 6개교로 파견할 교환학생을 모집합니다. 접수는 2027. 1. 8.(금) 17:00까지입니다.",
    icon: Globe,
    accent: "bg-gradient-to-br from-[#0a2a45] via-[#0d3350] to-[#1a7fa8]",
    cta: "모집 안내 보기",
    action: { type: "notice", id: "global-exchange-program" },
  },
  {
    id: "orientation",
    tag: "FRESHMEN",
    title: "2027학년도 신입생 오리엔테이션",
    subtitle: "2027. 2. 22. ~ 2. 26.",
    description:
      "2027학년도 1학기 개강(3. 2.)을 앞두고 신입생 오리엔테이션이 진행됩니다. 자세한 일정은 학사일정에서 확인하세요.",
    icon: Sparkles,
    accent: "bg-gradient-to-br from-[#0b192c] via-[#0e3350] to-[#0b5f85]",
    cta: "학사일정 보기",
    action: { type: "anchor", href: "#calendar" },
  },
]

export function CampusPeople() {
  const trackRef = useRef<HTMLDivElement>(null)
  const [canPrev, setCanPrev] = useState(false)
  const [canNext, setCanNext] = useState(false)

  const update = useCallback(() => {
    const el = trackRef.current
    if (!el) return
    setCanPrev(el.scrollLeft > 4)
    setCanNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 4)
  }, [])

  useEffect(() => {
    update()
    window.addEventListener("resize", update)
    return () => window.removeEventListener("resize", update)
  }, [update])

  const scrollByCard = (direction: 1 | -1) => {
    const el = trackRef.current
    if (!el) return
    const first = el.querySelector<HTMLElement>("[data-card]")
    const step = first ? first.offsetWidth + 20 : el.clientWidth * 0.8
    el.scrollBy({ left: step * direction, behavior: "smooth" })
  }

  const navButtonClass =
    "inline-flex h-9 w-9 items-center justify-center border border-border bg-card text-navy transition-colors hover:border-teal hover:text-teal disabled:cursor-default disabled:opacity-35 disabled:hover:border-border disabled:hover:text-navy"

  return (
    <section id="people" className="scroll-mt-28 border-b border-border bg-card py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold tracking-widest text-teal">
              PEOPLE &amp; STUDENTS
            </p>
            <h2 className="mt-2 font-serif text-2xl font-bold text-foreground sm:text-3xl">
              오타쿠대학교를 빛낸 사람들
            </h2>
          </div>
          <div className="flex items-center gap-1">
            <button
              type="button"
              aria-label="이전 카드"
              disabled={!canPrev}
              onClick={() => scrollByCard(-1)}
              className={navButtonClass}
            >
              <ChevronLeft aria-hidden="true" className="h-4 w-4" />
            </button>
            <button
              type="button"
              aria-label="다음 카드"
              disabled={!canNext}
              onClick={() => scrollByCard(1)}
              className={navButtonClass}
            >
              <ChevronRight aria-hidden="true" className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div
          ref={trackRef}
          onScroll={update}
          className="no-scrollbar flex snap-x snap-mandatory gap-5 overflow-x-auto pb-2"
        >
          {people.map((person) => {
            const Icon = person.icon
            return (
              <article
                key={person.id}
                data-card
                className="flex w-[280px] shrink-0 snap-start flex-col overflow-hidden border border-border bg-card transition-all hover:-translate-y-1 hover:border-teal/40 hover:shadow-xl hover:shadow-navy/5 sm:w-[320px] lg:w-[350px]"
              >
                <div className="relative h-44 overflow-hidden bg-navy">
                  {person.image ? (
                    <img
                      src={person.image}
                      alt={person.title}
                      className="h-full w-full object-cover object-top"
                    />
                  ) : (
                    <div className={cn("relative flex h-full w-full items-center justify-center", person.accent)}>
                      <Icon aria-hidden="true" className="h-16 w-16 text-white/30" />
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_80%_15%,rgba(255,255,255,0.16),transparent_55%)]"
                      />
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute -bottom-5 right-2 select-none font-serif text-[72px] font-black leading-none text-white/[0.08]"
                      >
                        OU
                      </span>
                    </div>
                  )}
                  <span className="absolute left-4 top-4 inline-flex items-center gap-1 border border-teal/40 bg-navy/85 px-2.5 py-1 text-[10px] font-bold tracking-widest text-teal backdrop-blur">
                    {person.tag}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <p className="text-[12px] font-semibold text-teal">{person.subtitle}</p>
                  <h3 className="mt-1.5 font-serif text-lg font-bold leading-snug text-navy text-balance">
                    {person.title}
                  </h3>
                  <p className="mt-2 text-[13px] leading-relaxed text-muted-foreground">
                    {person.description}
                  </p>
                  <NavActionElement
                    action={person.action}
                    className="mt-auto inline-flex w-fit items-center gap-1 pt-4 text-[12px] font-semibold text-navy transition-colors hover:text-teal"
                  >
                    {person.cta}
                    <ChevronRight aria-hidden="true" className="h-3.5 w-3.5" />
                  </NavActionElement>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
