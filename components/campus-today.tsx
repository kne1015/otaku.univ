"use client"

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react"
import {
  Award,
  CalendarCheck,
  Check,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  Maximize2,
  RefreshCw,
  Stamp,
  Tv,
  UtensilsCrossed,
  X,
  type LucideIcon,
} from "lucide-react"
import { UniversityCrest } from "@/components/university-crest"
import {
  ATTENDANCE_STORAGE_KEY,
  CAFETERIA_MENUS,
  type AnimeRecommendation,
  type AttendanceData,
  type CafeteriaMenu,
  computeStreak,
  emptyAttendance,
  formatDateKey,
  getAnimeIndex,
  getAnimeRecommendation,
  getCafeteriaIndex,
  getCafeteriaMenu,
  getTitleProgress,
  getWeekStamps,
  kstDateKey,
  kstDayIndex,
  normalizeAttendance,
  stampAttendance,
} from "@/lib/campus-today"
import { cn } from "@/lib/utils"

type ModalKind = "attendance" | "cafeteria" | "anime"

type ModalState = {
  kind: ModalKind
  /** 데스크톱 '크게 보기'는 넓은 2단 레이아웃 */
  wide?: boolean
}

/* ------------------------------------------------------------------ */
/* 1️⃣ 출석체크 카드                                                     */
/* ------------------------------------------------------------------ */

function AttendanceCard({
  todayKey,
  attendance,
  checkedToday,
  onStamp,
  variant = "rail",
}: {
  todayKey: string
  attendance: AttendanceData
  checkedToday: boolean
  onStamp: () => void
  variant?: "rail" | "modal"
}) {
  const big = variant === "modal"
  const progress = getTitleProgress(attendance.totalDays)
  const week = getWeekStamps(todayKey, attendance.checkedDates)

  return (
    <div className="flex flex-col">
      <div className="flex items-center justify-between gap-2">
        <h3 className="flex items-center gap-1.5 text-[13px] font-bold text-navy">
          <CalendarCheck aria-hidden="true" className="h-4 w-4 shrink-0 text-teal" />
          오늘의 출석 · 학생증
        </h3>
        {big && (
          <span className="font-mono text-[11px] text-muted-foreground">
            {formatDateKey(todayKey)}
          </span>
        )}
      </div>

      <div className="mt-2.5 flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1 rounded-full bg-accent px-2.5 py-1 text-[11px] font-bold text-navy">
          <Award aria-hidden="true" className="h-3.5 w-3.5 text-teal" />
          {progress.current.title}
        </span>
        <span className="text-[11px] text-muted-foreground">
          연속 <strong className="font-bold text-navy">{attendance.streak}일</strong> · 누적{" "}
          <strong className="font-bold text-navy">{attendance.totalDays}일</strong>
        </span>
      </div>

      {/* 주간 도장판 (월~일) */}
      <div className="mt-3 grid grid-cols-7 gap-1">
        {week.map((slot) => (
          <div key={slot.date} className="flex flex-col items-center gap-1">
            <span
              className={cn(
                "text-[10px] font-semibold leading-none",
                slot.isToday ? "text-teal" : "text-muted-foreground",
              )}
            >
              {slot.label}
            </span>
            {slot.checked ? (
              <span
                aria-label={`${slot.date} 출석 완료`}
                className={cn(
                  "flex items-center justify-center rounded-full border-2 border-navy bg-navy font-serif font-black leading-none text-white shadow-[inset_0_0_0_2px_#ffffff]",
                  big ? "h-10 w-10 text-[13px]" : "h-8 w-8 text-[11px]",
                  slot.isToday && "animate-in zoom-in-50 ring-2 ring-teal ring-offset-1 duration-300",
                )}
              >
                OU
              </span>
            ) : (
              <span
                aria-label={`${slot.date} 미출석`}
                className={cn(
                  "flex items-center justify-center rounded-full border border-dashed font-serif text-[10px] font-bold leading-none text-transparent",
                  slot.isToday ? "border-teal" : "border-border",
                  big ? "h-10 w-10" : "h-8 w-8",
                )}
              >
                OU
              </span>
            )}
          </div>
        ))}
      </div>

      {/* 다음 직함까지 진행도 */}
      <div className="mt-3">
        <div className="flex items-center justify-between gap-2 text-[11px]">
          <span className="text-muted-foreground">
            {progress.next ? (
              <>
                다음 직함 <strong className="font-bold text-navy">{progress.next.title}</strong>까지{" "}
                <strong className="font-bold text-teal">{progress.remaining}일</strong>
              </>
            ) : (
              "최고 직함 달성!"
            )}
          </span>
          <span className="font-mono text-[10px] text-muted-foreground">
            {Math.round(progress.percent)}%
          </span>
        </div>
        <div
          role="progressbar"
          aria-label="다음 직함까지 진행률"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(progress.percent)}
          className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-secondary"
        >
          <div
            className="h-full rounded-full bg-teal transition-[width] duration-500"
            style={{ width: `${progress.percent}%` }}
          />
        </div>
      </div>

      <button
        type="button"
        onClick={onStamp}
        disabled={checkedToday}
        className={cn(
          "mt-3 flex h-10 w-full items-center justify-center gap-1.5 text-[13px] font-bold transition-colors",
          checkedToday
            ? "cursor-default bg-secondary text-muted-foreground"
            : "bg-navy text-navy-foreground hover:bg-teal active:brightness-95",
        )}
      >
        {checkedToday ? (
          <>
            <Check aria-hidden="true" className="h-4 w-4" />
            오늘 출석 완료!
          </>
        ) : (
          <>
            <Stamp aria-hidden="true" className="h-4 w-4" />
            출석 도장 찍기
          </>
        )}
      </button>

      {big && (
        <p className="mt-2 text-[11px] leading-relaxed text-muted-foreground">
          칭호는 누적 출석일 기준이라 하루 빠져도 진행도가 사라지지 않아요.{" "}
          {progress.current.blurb}
        </p>
      )}
      <p className="mt-2 text-center text-[10px] leading-none text-muted-foreground">
        현재 기기 브라우저에 저장됩니다.
      </p>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* 2️⃣ 오늘의 학식 카드                                                  */
/* ------------------------------------------------------------------ */

function DishList({ menu }: { menu: CafeteriaMenu }) {
  return (
    <div>
      <p className="text-[11px] font-bold tracking-wide text-navy">
        오늘의 식단 ({menu.dishes.length}가지)
      </p>
      <ul className="mt-2 flex flex-col gap-1.5">
        {menu.dishes.map((dish) => (
          <li key={dish} className="flex gap-1.5 text-[12.5px] leading-snug text-navy/85">
            <span aria-hidden="true" className="mt-[6px] h-1 w-1 shrink-0 rounded-full bg-teal" />
            <span className="break-keep">{dish}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

function CafeteriaCard({
  menu,
  todayKey,
  menuNumber,
  onOpen,
  onPrev,
  onNext,
  variant = "rail",
}: {
  menu: CafeteriaMenu
  todayKey: string
  menuNumber: number
  onOpen?: () => void
  onPrev?: () => void
  onNext?: () => void
  variant?: "rail" | "popup" | "wide"
}) {
  if (variant === "rail") {
    return (
      <div className="flex flex-col">
        <div className="flex items-center justify-between gap-2">
          <h3 className="flex items-center gap-1.5 text-[13px] font-bold text-navy">
            <UtensilsCrossed aria-hidden="true" className="h-4 w-4 shrink-0 text-teal" />
            오늘의 학식
          </h3>
          <span className="font-mono text-[10px] text-muted-foreground">
            {formatDateKey(todayKey)}
          </span>
        </div>

        <button
          type="button"
          onClick={onOpen}
          aria-label={`${menu.name} 식단 크게 보기`}
          className="group relative mt-2.5 block w-full overflow-hidden border border-border bg-white"
        >
          <img
            src={menu.image}
            alt={menu.name}
            loading="lazy"
            className="h-[112px] w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
          />
        </button>

        <p className="mt-2 break-keep font-serif text-[14px] font-bold leading-snug text-navy">
          {menu.name}
        </p>
        <p className="mt-0.5 text-[11px] text-muted-foreground">
          <span className="font-semibold text-teal">오늘의 정식 {menuNumber} / {CAFETERIA_MENUS.length}</span>
          <span aria-hidden="true"> · </span>
          총 {menu.dishes.length}가지
        </p>

        <button
          type="button"
          onClick={onOpen}
          className="mt-2.5 flex h-9 w-full items-center justify-center gap-1.5 border border-navy bg-card text-[12px] font-bold text-navy transition-colors hover:border-teal hover:bg-teal hover:text-teal-foreground"
        >
          <Maximize2 aria-hidden="true" className="h-3.5 w-3.5" />
          크게 보기
        </button>
      </div>
    )
  }

  const wide = variant === "wide"

  return (
    <div className="flex flex-col">
      <div className="flex items-center justify-between gap-2">
        <h3 className="flex items-center gap-1.5 text-[13px] font-bold text-navy">
          <UtensilsCrossed aria-hidden="true" className="h-4 w-4 shrink-0 text-teal" />
          오늘의 학식 · 제1학생식당
        </h3>
        <span className="font-mono text-[11px] text-muted-foreground">
          {formatDateKey(todayKey)}
        </span>
      </div>

      <div
        className={cn(
          wide && "mt-3 grid gap-5 sm:grid-cols-[minmax(0,320px)_minmax(0,1fr)] sm:items-start",
        )}
      >
        <img
          src={menu.image}
          alt={`${menu.name} 식단표`}
          className={cn(
            "border border-border bg-white object-contain",
            wide
              ? "w-full"
              : "mx-auto mt-3 block max-h-[44dvh] w-auto max-w-full",
          )}
        />

        <div className={cn(!wide && "mt-3")}>
          <p className="text-[11px] font-semibold text-teal">
            오늘의 정식 {menuNumber} / {CAFETERIA_MENUS.length}
          </p>
          <h4 className="mt-1 break-keep font-serif text-[20px] font-bold leading-tight text-navy">
            {menu.name}
          </h4>
          <p className="mt-1 text-[12px] text-muted-foreground">{menu.tagline}</p>
          <div className="mt-3 border-t border-border pt-3">
            <DishList menu={menu} />
          </div>

          <div className="mt-4 flex items-center gap-2">
            <button
              type="button"
              onClick={onPrev}
              className="inline-flex h-10 flex-1 items-center justify-center gap-0.5 border border-border bg-card text-[12px] font-bold text-navy transition-colors hover:border-teal hover:text-teal"
            >
              <ChevronLeft aria-hidden="true" className="h-4 w-4" />
              이전 정식
            </button>
            <button
              type="button"
              onClick={onNext}
              className="inline-flex h-10 flex-1 items-center justify-center gap-0.5 bg-navy text-[12px] font-bold text-navy-foreground transition-colors hover:bg-teal"
            >
              다른 정식 보기
              <ChevronRight aria-hidden="true" className="h-4 w-4" />
            </button>
          </div>
          <p className="mt-2 text-center text-[10px] text-muted-foreground">
            정식은 날짜에 따라 매일 자동으로 바뀝니다.
          </p>
        </div>
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* 3️⃣ 오늘의 추천 애니 카드                                             */
/* ------------------------------------------------------------------ */

function AnimeCard({
  anime,
  animeNumber,
  onNext,
  variant = "rail",
}: {
  anime: AnimeRecommendation
  animeNumber: number
  onNext: () => void
  variant?: "rail" | "modal"
}) {
  return (
    <div className="flex flex-col">
      <div className="flex items-center justify-between gap-2">
        <h3 className="flex items-center gap-1.5 text-[13px] font-bold text-navy">
          <Tv aria-hidden="true" className="h-4 w-4 shrink-0 text-teal" />
          오늘의 추천 애니
        </h3>
        <span className="font-mono text-[10px] text-muted-foreground">
          {animeNumber} / 30
        </span>
      </div>

      <div className="mt-2.5 flex flex-wrap gap-1">
        {anime.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-full bg-accent px-2 py-0.5 text-[10px] font-semibold leading-relaxed text-navy"
          >
            {tag}
          </span>
        ))}
      </div>

      <h4 className="mt-2 break-keep font-serif text-[19px] font-black leading-tight text-navy">
        {anime.title}
      </h4>
      <p className="mt-1.5 break-keep text-[12px] leading-relaxed text-muted-foreground">
        {anime.summary}
      </p>

      <div className="mt-2.5 border border-border bg-secondary/50 px-2.5 py-2">
        <p className="text-[10px] font-bold tracking-wide text-teal">오늘의 포인트</p>
        <p className="mt-0.5 break-keep text-[12px] leading-snug text-navy">{anime.point}</p>
      </div>

      <button
        type="button"
        onClick={onNext}
        className="mt-2.5 flex h-9 w-full items-center justify-center gap-1.5 border border-navy bg-card text-[12px] font-bold text-navy transition-colors hover:border-teal hover:bg-teal hover:text-teal-foreground"
      >
        <RefreshCw aria-hidden="true" className="h-3.5 w-3.5" />
        다른 추천 보기
      </button>

      {variant === "modal" && (
        <p className="mt-2 text-center text-[10px] text-muted-foreground">
          추천 목록은 날짜에 따라 매일 자동으로 바뀝니다.
        </p>
      )}
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* 모바일 동그라미 버튼                                                  */
/* ------------------------------------------------------------------ */

function MobileFab({
  label,
  icon: Icon,
  badge,
  onClick,
  disabled,
}: {
  label: string
  icon: LucideIcon
  badge?: boolean
  onClick: () => void
  disabled?: boolean
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={badge ? `${label} (오늘 출석 전)` : label}
      className="relative flex h-[58px] w-[58px] flex-col items-center justify-center gap-0.5 rounded-full border border-navy/15 bg-white text-navy shadow-[0_8px_20px_-6px_rgba(11,25,44,0.38)] transition-transform active:scale-95"
    >
      <Icon aria-hidden="true" className="h-[18px] w-[18px]" />
      <span className="text-[10px] font-bold leading-none">{label}</span>
      {badge && (
        <span
          aria-hidden="true"
          className="absolute right-0.5 top-0.5 h-3 w-3 rounded-full bg-red-500 ring-2 ring-white"
        />
      )}
    </button>
  )
}

/* ------------------------------------------------------------------ */
/* 메인 컴포넌트                                                        */
/* ------------------------------------------------------------------ */

export function CampusToday() {
  const [mounted, setMounted] = useState(false)
  const [todayKey, setTodayKey] = useState("")
  const [dayIndex, setDayIndex] = useState(0)
  const [attendance, setAttendance] = useState<AttendanceData>(() => emptyAttendance())
  const [collapsed, setCollapsed] = useState(false)
  const [foodOffset, setFoodOffset] = useState(0)
  const [animeOffset, setAnimeOffset] = useState(0)
  const [modal, setModal] = useState<ModalState | null>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const todayKeyRef = useRef("")

  // 첫 마운트: KST 날짜 확정 + localStorage 출석 기록 불러오기 (SSR 불일치 방지)
  useEffect(() => {
    const key = kstDateKey()
    todayKeyRef.current = key
    setTodayKey(key)
    setDayIndex(kstDayIndex())
    try {
      const raw = window.localStorage.getItem(ATTENDANCE_STORAGE_KEY)
      if (raw) setAttendance(normalizeAttendance(JSON.parse(raw)))
    } catch {
      // 저장소를 읽을 수 없는 환경에서는 이번 방문 동안만 기록한다
    }
    setMounted(true)
  }, [])

  // 데스크톱 접기 상태를 페이지 여백(.site-shell)에 반영
  useEffect(() => {
    document.body.classList.toggle("campus-rail-collapsed", collapsed)
    return () => document.body.classList.remove("campus-rail-collapsed")
  }, [collapsed])

  // 페이지를 열어 둔 채 한국 시간 자정을 넘기면 날짜를 다시 계산
  useEffect(() => {
    if (!mounted) return
    const id = window.setInterval(() => {
      const nextKey = kstDateKey()
      if (nextKey === todayKeyRef.current) return
      todayKeyRef.current = nextKey
      setTodayKey(nextKey)
      setDayIndex(kstDayIndex())
      setAttendance((prev) => ({
        ...prev,
        streak: computeStreak(new Set(prev.checkedDates), nextKey),
      }))
    }, 30_000)
    return () => window.clearInterval(id)
  }, [mounted])

  // 모달 열림: 포커스 이동 · ESC/배경 클릭 닫기 · 배경 스크롤 잠금
  useEffect(() => {
    if (!modal) return
    closeRef.current?.focus()
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setModal(null)
    }
    window.addEventListener("keydown", onKey)
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"
    return () => {
      window.removeEventListener("keydown", onKey)
      document.body.style.overflow = previousOverflow
    }
  }, [modal])

  const checkedToday = mounted && todayKey !== "" && attendance.checkedDates.includes(todayKey)

  const handleStamp = useCallback(() => {
    if (!todayKey) return
    setAttendance((prev) => {
      if (prev.checkedDates.includes(todayKey)) return prev
      const next = stampAttendance(prev, todayKey)
      try {
        window.localStorage.setItem(ATTENDANCE_STORAGE_KEY, JSON.stringify(next))
      } catch {
        // 저장이 막힌 환경에서는 이번 방문 동안만 기록을 유지한다
      }
      return next
    })
  }, [todayKey])

  const menu = getCafeteriaMenu(dayIndex, foodOffset)
  const menuNumber = getCafeteriaIndex(dayIndex, foodOffset) + 1
  const anime = getAnimeRecommendation(dayIndex, animeOffset)
  const animeNumber = getAnimeIndex(dayIndex, animeOffset) + 1

  const modalLabel =
    modal?.kind === "attendance"
      ? "출석체크"
      : modal?.kind === "cafeteria"
        ? "오늘의 학식"
        : "오늘의 추천 애니"

  const renderModalCard = (): ReactNode => {
    if (!modal || !mounted) return null
    if (modal.kind === "attendance") {
      return (
        <AttendanceCard
          todayKey={todayKey}
          attendance={attendance}
          checkedToday={checkedToday}
          onStamp={handleStamp}
          variant="modal"
        />
      )
    }
    if (modal.kind === "cafeteria") {
      return (
        <CafeteriaCard
          menu={menu}
          todayKey={todayKey}
          menuNumber={menuNumber}
          variant={modal.wide ? "wide" : "popup"}
          onPrev={() => setFoodOffset((v) => v - 1)}
          onNext={() => setFoodOffset((v) => v + 1)}
        />
      )
    }
    return (
      <AnimeCard
        anime={anime}
        animeNumber={animeNumber}
        onNext={() => setAnimeOffset((v) => v + 1)}
        variant="modal"
      />
    )
  }

  return (
    <>
      {/* ---------- 데스크톱 (xl ≥ 1280px): 오른쪽 세로 고정 레일 ---------- */}
      <aside
        aria-label="오늘의 캠퍼스"
        className={cn(
          "fixed right-0 top-0 z-40 hidden h-screen flex-col border-l border-border bg-card transition-[width] duration-200 xl:flex",
          collapsed ? "w-[52px]" : "w-[300px]",
        )}
      >
        {collapsed ? (
          <button
            type="button"
            onClick={() => setCollapsed(false)}
            aria-label="오늘의 캠퍼스 펼치기"
            className="group flex h-full w-full flex-col items-center gap-3 pt-4"
          >
            <span className="flex h-9 w-9 items-center justify-center border border-border bg-secondary text-navy transition-colors group-hover:border-teal group-hover:text-teal">
              <ChevronsLeft aria-hidden="true" className="h-4 w-4" />
            </span>
            <span
              className="font-serif text-[12px] font-bold tracking-[0.22em] text-navy"
              style={{ writingMode: "vertical-rl" }}
            >
              오늘의 캠퍼스
            </span>
            {mounted && !checkedToday && (
              <span aria-hidden="true" className="h-2 w-2 rounded-full bg-red-500" />
            )}
          </button>
        ) : (
          <>
            <div className="flex shrink-0 items-center justify-between gap-2 bg-navy px-4 py-3 text-navy-foreground">
              <div className="flex items-center gap-2">
                <UniversityCrest className="h-5 w-5 shrink-0" />
                <div className="leading-none">
                  <p className="font-serif text-[14px] font-bold">오늘의 캠퍼스</p>
                  <p className="mt-1 text-[9px] font-semibold tracking-[0.18em] text-teal">
                    TODAY ON CAMPUS
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setCollapsed(true)}
                aria-label="오늘의 캠퍼스 접기"
                className="inline-flex h-7 w-7 items-center justify-center text-navy-foreground/70 transition-colors hover:text-white"
              >
                <ChevronsRight aria-hidden="true" className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 space-y-3 overflow-y-auto bg-background p-3">
              {mounted ? (
                <>
                  <section className="border border-border bg-card p-3.5">
                    <AttendanceCard
                      todayKey={todayKey}
                      attendance={attendance}
                      checkedToday={checkedToday}
                      onStamp={handleStamp}
                    />
                  </section>
                  <section className="border border-border bg-card p-3.5">
                    <CafeteriaCard
                      menu={menu}
                      todayKey={todayKey}
                      menuNumber={menuNumber}
                      onOpen={() => setModal({ kind: "cafeteria", wide: true })}
                    />
                  </section>
                  <section className="border border-border bg-card p-3.5">
                    <AnimeCard
                      anime={anime}
                      animeNumber={animeNumber}
                      onNext={() => setAnimeOffset((v) => v + 1)}
                    />
                  </section>
                </>
              ) : (
                <div aria-hidden="true" className="space-y-3">
                  <div className="h-[248px] border border-border bg-card" />
                  <div className="h-[232px] border border-border bg-card" />
                  <div className="h-[236px] border border-border bg-card" />
                </div>
              )}
            </div>
          </>
        )}
      </aside>

      {/* ---------- 모바일 (< xl): 우하단 동그라미 3개 ---------- */}
      <div className="fixed bottom-4 right-3 z-30 flex flex-col gap-2.5 xl:hidden">
        <MobileFab
          label="출첵"
          icon={CalendarCheck}
          badge={mounted && !checkedToday}
          disabled={!mounted}
          onClick={() => setModal({ kind: "attendance" })}
        />
        <MobileFab
          label="학식"
          icon={UtensilsCrossed}
          disabled={!mounted}
          onClick={() => setModal({ kind: "cafeteria" })}
        />
        <MobileFab
          label="애니"
          icon={Tv}
          disabled={!mounted}
          onClick={() => setModal({ kind: "anime" })}
        />
      </div>

      {/* ---------- 팝업 모달 ---------- */}
      {modal && mounted && (
        <div
          role="presentation"
          onClick={() => setModal(null)}
          className="fixed inset-0 z-[80] flex items-end justify-center bg-navy/70 backdrop-blur-[1px] sm:items-center sm:p-6"
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`오늘의 캠퍼스 · ${modalLabel}`}
            onClick={(event) => event.stopPropagation()}
            className={cn(
              "flex max-h-[90dvh] w-full flex-col bg-card text-card-foreground shadow-2xl sm:max-h-[88vh]",
              modal.wide ? "sm:max-w-[780px]" : "sm:max-w-[440px]",
            )}
          >
            <div className="flex shrink-0 items-center justify-between bg-navy px-5 py-3 text-navy-foreground">
              <p className="flex items-center gap-2 text-[11px] font-bold tracking-[0.16em] text-teal">
                <UniversityCrest className="h-4 w-4" />
                오늘의 캠퍼스 · {modalLabel}
              </p>
              <button
                ref={closeRef}
                type="button"
                onClick={() => setModal(null)}
                aria-label="팝업 닫기"
                className="inline-flex h-7 w-7 items-center justify-center text-navy-foreground/70 transition-colors hover:text-white"
              >
                <X aria-hidden="true" className="h-4 w-4" />
              </button>
            </div>
            <div className="min-h-0 flex-1 overflow-y-auto p-4 sm:p-5">{renderModalCard()}</div>
          </div>
        </div>
      )}
    </>
  )
}
