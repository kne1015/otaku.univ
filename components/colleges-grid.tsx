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
  type LucideIcon,
} from "lucide-react"
import { colleges, type College } from "@/lib/data"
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

export function CollegesGrid() {
  const totalMajors = colleges.reduce((sum, c) => sum + c.majors.length, 0)

  return (
    <section id="colleges" className="scroll-mt-28 border-b border-border bg-card py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col items-start justify-between gap-4 border-b-2 border-navy pb-5 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold tracking-widest text-teal">
              COLLEGES &amp; DEPARTMENTS
            </p>
            <h2 className="mt-2 font-serif text-2xl font-bold text-foreground sm:text-3xl">
              단과대학
            </h2>
            <p className="mt-3 text-sm text-muted-foreground">
              {collegesSummary(colleges.length, totalMajors)}
            </p>
          </div>
          <span className="font-mono text-xs text-muted-foreground">
            {String(colleges.length).padStart(2, "0")} COLLEGES · {totalMajors} DEPARTMENTS
          </span>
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
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-0.5 scale-x-0 bg-teal transition-transform duration-300 group-hover:scale-x-100"
                />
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
                <MajorList majors={college.majors} />
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
