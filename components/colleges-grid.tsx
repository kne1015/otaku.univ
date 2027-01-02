"use client"

import { useState } from "react"
import {
  AudioLines,
  Clapperboard,
  Gamepad2,
  Sparkles,
  BookMarked,
  Layers,
  Flower2,
  ChevronDown,
  ArrowRight,
  type LucideIcon,
} from "lucide-react"
import { colleges, type College } from "@/lib/data"
import {
  ANIME_DEPARTMENTS,
  ANIME_ELECTIVES,
  ANIME_PREVIEW_MAJORS,
  ANIME_TOTAL_COUNT,
} from "@/lib/anime-departments"
import { AnimeDepartmentModal } from "@/components/anime-department-modal"
import { cn } from "@/lib/utils"

const iconMap: Record<College["icon"], LucideIcon> = {
  audio: AudioLines,
  film: Clapperboard,
  gamepad: Gamepad2,
  sparkles: Sparkles,
  book: BookMarked,
  layers: Layers,
  flower: Flower2,
}

const VISIBLE_LIMIT = 5

function MajorList({ majors }: { majors: string[] }) {
  const [expanded, setExpanded] = useState(false)
  const hasMore = majors.length > VISIBLE_LIMIT
  const visibleMajors = hasMore && !expanded ? majors.slice(0, VISIBLE_LIMIT) : majors
  const hiddenCount = majors.length - VISIBLE_LIMIT

  return (
    <div className="mt-4 border-t border-border pt-3.5">
      <ul className="flex flex-wrap gap-1.5">
        {visibleMajors.map((major) => (
          <li
            key={major}
            className="border border-border bg-background px-2.5 py-1 text-xs font-medium text-secondary-foreground"
          >
            {major}
          </li>
        ))}
      </ul>
      {hasMore && (
        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          aria-expanded={expanded}
          className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-teal transition-colors hover:text-navy"
        >
          <span>{expanded ? "접기" : `외 ${hiddenCount}개 학과 더보기`}</span>
          <ChevronDown
            className={cn(
              "h-3.5 w-3.5 transition-transform",
              expanded && "rotate-180",
            )}
          />
        </button>
      )}
    </div>
  )
}

function collegesSummary(n: number, m: number) {
  return `${n}개 단과대학, ${m}개 학과에서 서브컬처를 학문의 언어로 탐구합니다.`
}

const ANIME_COLLEGE_NAME = "애니메이션대학"

/** 애니메이션대학 카드: 249개 학과를 쏟아 붓지 않고 대표 학과 + 팝업 버튼만 보여 준다 */
function AnimeDirectoryTrigger({ onOpen }: { onOpen: () => void }) {
  return (
    <div className="mt-4 border-t border-border pt-3.5">
      <ul className="flex flex-wrap gap-1.5">
        {ANIME_PREVIEW_MAJORS.map((major) => (
          <li
            key={major}
            className="border border-border bg-background px-2.5 py-1 text-xs font-medium text-secondary-foreground"
          >
            {major}
          </li>
        ))}
      </ul>
      <p className="mt-3 text-[11px] text-muted-foreground">
        전공 학과 {ANIME_DEPARTMENTS.length}개 · 선택교양 {ANIME_ELECTIVES.length}개 수록
      </p>
      <button
        type="button"
        onClick={onOpen}
        aria-haspopup="dialog"
        className="mt-2 inline-flex w-full items-center justify-between gap-2 border border-navy bg-navy px-3.5 py-2.5 text-left text-xs font-bold text-navy-foreground transition-colors hover:border-teal hover:bg-teal"
      >
        <span>전체 학과 · 선택교양 보기 ({ANIME_TOTAL_COUNT})</span>
        <ArrowRight aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />
      </button>
    </div>
  )
}

export function CollegesGrid() {
  const totalMajors = colleges.reduce((sum, c) => sum + c.majors.length, 0)
  const [directoryOpen, setDirectoryOpen] = useState(false)

  return (
    <>
    <section id="colleges" className="scroll-mt-28 border-b border-border bg-card py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col items-start justify-between gap-2 border-b-2 border-navy pb-4 sm:flex-row sm:items-end">
          <h2 className="font-serif text-2xl font-bold text-foreground sm:text-3xl">
            단과대학
          </h2>
          <p className="text-sm text-muted-foreground">
            {colleges.length}개 단과대학 · {totalMajors}개 학과
          </p>
        </div>

        <div className="grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {colleges.map((college, i) => {
            const Icon = iconMap[college.icon]
            return (
              <article
                key={college.name}
                id={`college-${i}`}
                className="group relative flex scroll-mt-28 flex-col bg-card p-6 transition-colors hover:bg-secondary/60"
              >
                <div className="mb-4 flex items-center justify-between">
                  <span className="inline-flex h-10 w-10 items-center justify-center border border-navy/10 bg-accent text-teal transition-colors group-hover:border-teal group-hover:bg-teal group-hover:text-teal-foreground">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span
                    aria-hidden="true"
                    className="font-mono text-xs font-semibold text-muted-foreground/60"
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="font-serif text-lg font-bold text-card-foreground">
                  {college.name}
                </h3>
                <p className="mt-1.5 text-sm text-muted-foreground">
                  {college.tagline}
                </p>
                {college.name === ANIME_COLLEGE_NAME ? (
                  <AnimeDirectoryTrigger onOpen={() => setDirectoryOpen(true)} />
                ) : (
                  <MajorList majors={college.majors} />
                )}
              </article>
            )
          })}
        </div>
      </div>
    </section>
    {directoryOpen && <AnimeDepartmentModal onClose={() => setDirectoryOpen(false)} />}
    </>
  )
}
