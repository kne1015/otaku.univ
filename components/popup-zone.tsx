"use client"

import { useCallback, useEffect, useMemo, useState } from "react"
import { CalendarDays, ChevronLeft, ChevronRight, X } from "lucide-react"
import { UniversityCrest } from "@/components/university-crest"
import { openNoticeModal } from "@/lib/nav-actions"
import { popups } from "@/lib/popups"
import { cn } from "@/lib/utils"

const STORAGE_KEY = "otaku-popup-zone:v1"

function todayKey() {
  try {
    return new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Seoul" }).format(new Date())
  } catch {
    return new Date().toISOString().slice(0, 10)
  }
}

function readHidden(): Record<string, string> {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return {}
    const parsed = JSON.parse(raw)
    return parsed && typeof parsed === "object"
      ? (parsed as Record<string, string>)
      : {}
  } catch {
    return {}
  }
}

function writeHidden(map: Record<string, string>) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(map))
  } catch {
    // 저장이 막힌 환경에서는 이번 방문 동안만 닫힘 상태를 유지한다
  }
}

export function PopupZone() {
  const [mounted, setMounted] = useState(false)
  const [open, setOpen] = useState(false)
  const [hidden, setHidden] = useState<Record<string, string>>({})
  const [index, setIndex] = useState(0)
  // footer의 "팝업존 다시 보기"로 열면 오늘 숨김을 무시하고 모든 팝업을 보여 준다
  const [showAll, setShowAll] = useState(false)

  useEffect(() => {
    const map = readHidden()
    const today = todayKey()
    setHidden(map)
    if (popups.some((popup) => map[popup.id] !== today)) {
      setOpen(true)
    }
    setMounted(true)

    const reopen = () => {
      setShowAll(true)
      setIndex(0)
      setOpen(true)
    }
    window.addEventListener("otaku:open-popup-zone", reopen)
    return () => window.removeEventListener("otaku:open-popup-zone", reopen)
  }, [])

  const today = todayKey()
  const visible = useMemo(() => {
    if (showAll) return popups
    return popups.filter((popup) => hidden[popup.id] !== today)
  }, [hidden, showAll, today])

  const safeIndex = visible.length > 0 ? ((index % visible.length) + visible.length) % visible.length : 0
  const slide = visible[safeIndex]

  const close = useCallback(() => {
    setOpen(false)
    setShowAll(false)
  }, [])

  const hideForToday = useCallback(() => {
    if (!slide) return
    const next = { ...hidden, [slide.id]: todayKey() }
    writeHidden(next)
    setHidden(next)
    setShowAll(false)
  }, [hidden, slide])

  if (!mounted || !open || !slide) return null

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="팝업존"
      className="fixed inset-0 z-[60] flex items-start justify-center bg-navy/65 px-4 pb-6 pt-14 backdrop-blur-[2px] sm:pt-20"
    >
      <button
        type="button"
        aria-label="팝업존 닫기"
        onClick={close}
        className="absolute inset-0 cursor-default"
      />

      <div className="relative z-10 w-full max-w-[380px] overflow-hidden rounded-[3px] bg-card text-navy shadow-2xl">
        {/* 팝업 상단 바 */}
        <div className="flex items-center justify-between bg-navy px-4 py-2.5 text-navy-foreground">
          <p className="flex items-center gap-2 text-[10px] font-bold tracking-[0.2em] text-teal">
            <UniversityCrest className="h-4 w-4" />
            POPUP ZONE
          </p>
          <button
            type="button"
            onClick={close}
            aria-label="팝업존 닫기"
            className="text-navy-foreground/70 transition-colors hover:text-white"
          >
            <X aria-hidden="true" className="h-4 w-4" />
          </button>
        </div>

        {/* 팝업 비주얼 */}
        <div className={cn("relative h-[132px] overflow-hidden px-5 pt-5 text-white", slide.accent)}>
          <p className="text-[11px] font-semibold tracking-wide text-teal">{slide.eyebrow}</p>
          <p className="mt-1.5 font-serif text-[26px] font-black leading-tight">{slide.title}</p>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-5 -right-2 select-none font-serif text-[82px] font-black leading-none text-white/10"
          >
            {slide.watermark}
          </span>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-5 top-5 h-16 w-16 rounded-full border border-white/15"
          />
        </div>

        {/* 팝업 내용 */}
        <div className="px-5 pb-5 pt-4">
          <p className="flex items-center gap-1.5 text-[12px] font-bold text-navy">
            <CalendarDays aria-hidden="true" className="h-4 w-4 shrink-0 text-teal" />
            {slide.period}
          </p>
          <ul className="mt-3 flex flex-col gap-1.5">
            {slide.bullets.map((bullet) => (
              <li key={bullet} className="flex gap-2 text-[13px] leading-snug text-navy/80">
                <span aria-hidden="true" className="mt-[7px] h-1 w-1 shrink-0 bg-teal" />
                {bullet}
              </li>
            ))}
          </ul>
          <button
            type="button"
            onClick={() => {
              close()
              openNoticeModal(slide.noticeId)
            }}
            className="mt-4 flex h-11 w-full items-center justify-center gap-1 bg-teal text-[13px] font-bold text-teal-foreground transition-all hover:brightness-110"
          >
            {slide.ctaLabel}
            <ChevronRight aria-hidden="true" className="h-4 w-4" />
          </button>
        </div>

        {/* 팝업 컨트롤 */}
        <div className="flex items-center justify-between gap-3 border-t border-border bg-secondary/60 px-4 py-2">
          <div className="flex items-center gap-1">
            <button
              type="button"
              aria-label="이전 팝업"
              onClick={() => setIndex(safeIndex - 1)}
              className="inline-flex h-7 w-7 items-center justify-center border border-border bg-card text-navy transition-colors hover:border-teal hover:text-teal"
            >
              <ChevronLeft aria-hidden="true" className="h-4 w-4" />
            </button>
            <span className="min-w-[44px] text-center font-mono text-[11px] text-muted-foreground">
              <span className="font-bold text-navy">{safeIndex + 1}</span> / {visible.length}
            </span>
            <button
              type="button"
              aria-label="다음 팝업"
              onClick={() => setIndex(safeIndex + 1)}
              className="inline-flex h-7 w-7 items-center justify-center border border-border bg-card text-navy transition-colors hover:border-teal hover:text-teal"
            >
              <ChevronRight aria-hidden="true" className="h-4 w-4" />
            </button>
          </div>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={hideForToday}
              className="border border-border bg-card px-2.5 py-1.5 text-[11px] text-muted-foreground transition-colors hover:text-navy"
            >
              오늘 하루 열지 않기
            </button>
            <button
              type="button"
              onClick={close}
              className="border border-navy bg-navy px-2.5 py-1.5 text-[11px] font-semibold text-navy-foreground transition-colors hover:border-teal hover:bg-teal"
            >
              닫기
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
