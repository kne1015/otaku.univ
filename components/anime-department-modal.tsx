"use client"

import { useEffect, useMemo, useRef, useState } from "react"
import { Search, X } from "lucide-react"
import { UniversityCrest } from "@/components/university-crest"
import {
  ANIME_DEPARTMENTS,
  ANIME_ELECTIVES,
  CHOSUNG_ALL,
  CHOSUNG_FILTERS,
  getChosung,
  normalizeQuery,
  type ChosungFilter,
} from "@/lib/anime-departments"
import { cn } from "@/lib/utils"

type DirectoryTab = "majors" | "electives"

const TABS: { key: DirectoryTab; label: string; count: number }[] = [
  { key: "majors", label: "전공 학과", count: ANIME_DEPARTMENTS.length },
  { key: "electives", label: "선택교양 · 이름 긴 애니", count: ANIME_ELECTIVES.length },
]

export function AnimeDepartmentModal({ onClose }: { onClose: () => void }) {
  const [tab, setTab] = useState<DirectoryTab>("majors")
  const [query, setQuery] = useState("")
  const [chosung, setChosung] = useState<ChosungFilter>(CHOSUNG_ALL)
  const closeRef = useRef<HTMLButtonElement>(null)

  // 열림: 포커스 이동 · ESC 닫기 · 배경 스크롤 잠금
  useEffect(() => {
    const previousFocus = document.activeElement as HTMLElement | null
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"
    closeRef.current?.focus()

    return () => {
      document.body.style.overflow = previousOverflow
      previousFocus?.focus?.()
    }
  }, [])

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") onClose()
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [onClose])

  const source = tab === "majors" ? ANIME_DEPARTMENTS : ANIME_ELECTIVES
  const normalizedQuery = normalizeQuery(query)

  const filtered = useMemo(() => {
    return source.filter((item) => {
      if (chosung !== CHOSUNG_ALL && getChosung(item) !== chosung) return false
      if (normalizedQuery && !normalizeQuery(item).includes(normalizedQuery)) return false
      return true
    })
  }, [source, chosung, normalizedQuery])

  const isFiltering = normalizedQuery.length > 0 || chosung !== CHOSUNG_ALL

  function switchTab(next: DirectoryTab) {
    setTab(next)
    setQuery("")
    setChosung(CHOSUNG_ALL)
  }

  return (
    <div
      role="presentation"
      onClick={onClose}
      className="fixed inset-0 z-[80] flex items-end justify-center bg-navy/70 p-0 backdrop-blur-[1px] sm:items-center sm:p-6"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="anime-directory-title"
        onClick={(event) => event.stopPropagation()}
        className="flex max-h-[92dvh] w-full flex-col overflow-hidden rounded-none bg-card text-card-foreground shadow-2xl sm:max-h-[86vh] sm:max-w-[680px] lg:max-w-[840px]"
      >
        {/* 상단 바 */}
        <div className="flex shrink-0 items-center justify-between gap-3 bg-navy px-4 py-3 text-navy-foreground sm:px-5">
          <div className="flex min-w-0 items-center gap-2">
            <UniversityCrest className="h-5 w-5 shrink-0" />
            <div className="min-w-0 leading-none">
              <p id="anime-directory-title" className="truncate font-serif text-[14px] font-bold sm:text-[15px]">
                애니메이션대학 학과 디렉터리
              </p>
              <p className="mt-1 truncate text-[9px] font-semibold tracking-[0.18em] text-teal sm:text-[10px]">
                SCHOOL OF ANIMATION · {ANIME_DEPARTMENTS.length + ANIME_ELECTIVES.length} COURSES
              </p>
            </div>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="학과 디렉터리 닫기"
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center text-navy-foreground/70 transition-colors hover:text-white"
          >
            <X aria-hidden="true" className="h-5 w-5" />
          </button>
        </div>

        {/* 탭 */}
        <div className="grid shrink-0 grid-cols-2 border-b border-border bg-card">
          {TABS.map((item) => {
            const active = tab === item.key
            return (
              <button
                key={item.key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => switchTab(item.key)}
                className={cn(
                  "border-b-2 px-2 py-2.5 text-center text-[11px] font-bold leading-tight transition-colors sm:text-xs",
                  active
                    ? "border-teal bg-accent text-navy"
                    : "border-transparent bg-card text-muted-foreground hover:text-navy",
                )}
              >
                {item.label} ({item.count})
              </button>
            )
          })}
        </div>

        {/* 검색 · 초성 필터 */}
        <div className="shrink-0 space-y-2 border-b border-border bg-card px-3 py-3 sm:px-5">
          <div className="relative">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
            />
            <input
              type="text"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={
                tab === "majors" ? "학과명 검색 (예: 프리렌, 초카구야)" : "제목 검색 (예: 이세계, 소꿉친구)"
              }
              aria-label="학과 및 선택교양 검색"
              className="w-full border border-border bg-background py-2 pl-9 pr-9 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground/70 focus:border-teal"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="검색어 지우기"
                className="absolute right-2 top-1/2 inline-flex h-6 w-6 -translate-y-1/2 items-center justify-center text-muted-foreground transition-colors hover:text-navy"
              >
                <X aria-hidden="true" className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          <div className="flex flex-wrap gap-1">
            {CHOSUNG_FILTERS.map((item) => {
              const active = chosung === item.key
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => setChosung(item.key)}
                  aria-pressed={active}
                  className={cn(
                    "min-w-[30px] border px-2 py-1 text-[11px] font-semibold leading-none transition-colors",
                    active
                      ? "border-teal bg-teal text-teal-foreground"
                      : "border-border bg-background text-secondary-foreground hover:border-teal hover:text-navy",
                  )}
                >
                  {item.label}
                </button>
              )
            })}
          </div>

          <div className="flex items-center justify-between gap-2 text-[11px] text-muted-foreground">
            <span>
              {isFiltering ? (
                <>
                  검색 결과 <strong className="font-bold text-navy">{filtered.length}건</strong>
                </>
              ) : (
                <>
                  전체 <strong className="font-bold text-navy">{source.length}개</strong>
                </>
              )}
            </span>
            {isFiltering && (
              <button
                type="button"
                onClick={() => {
                  setQuery("")
                  setChosung(CHOSUNG_ALL)
                }}
                className="font-semibold text-teal transition-colors hover:text-navy"
              >
                필터 초기화
              </button>
            )}
          </div>
        </div>

        {/* 목록 */}
        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain bg-background p-3 sm:p-5">
          {filtered.length === 0 ? (
            <div className="flex flex-col items-center justify-center gap-3 border border-dashed border-border bg-card px-4 py-12 text-center">
              <p className="text-sm font-semibold text-navy">검색 결과가 없습니다.</p>
              <p className="text-xs text-muted-foreground">
                다른 검색어를 입력하거나 초성 필터를 초기화해 보세요.
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery("")
                  setChosung(CHOSUNG_ALL)
                }}
                className="border border-navy px-3 py-1.5 text-xs font-bold text-navy transition-colors hover:bg-navy hover:text-navy-foreground"
              >
                필터 초기화
              </button>
            </div>
          ) : tab === "majors" ? (
            <ul className="grid grid-cols-2 gap-1.5 sm:grid-cols-3 lg:grid-cols-4">
              {filtered.map((major) => (
                <li
                  key={major}
                  className="flex min-w-0 items-center border border-border bg-card px-2.5 py-2 text-[12px] font-medium leading-snug text-secondary-foreground break-words"
                >
                  {major}
                </li>
              ))}
            </ul>
          ) : (
            <ul className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
              {filtered.map((title) => (
                <li
                  key={title}
                  className="flex min-w-0 items-start gap-2 border border-border bg-card px-3 py-2.5 text-[12px] font-medium leading-relaxed text-secondary-foreground sm:text-[13px]"
                >
                  <span aria-hidden="true" className="mt-0.5 shrink-0 font-serif text-[11px] font-bold text-teal">
                    교양
                  </span>
                  <span className="min-w-0 break-words">{title}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  )
}
