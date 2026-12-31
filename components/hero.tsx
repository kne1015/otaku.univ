"use client"

import { useCallback, useEffect, useState } from "react"
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react"
import { InstagramIcon } from "@/components/instagram-icon"
import { TwitterIcon } from "@/components/twitter-icon"
import { YoutubeIcon } from "@/components/youtube-icon"
import { INSTAGRAM_URL, TIMETABLE_URL, X_URL, YOUTUBE_URL } from "@/lib/nav"
import { openNoticeModal } from "@/lib/nav-actions"
import { cn } from "@/lib/utils"

type HeroAction = {
  label: string
  kind: "anchor" | "link" | "notice"
  target: string
}

type HeroSlide = {
  id: string
  eyebrow: string
  title: string
  subtitle: string
  description: string
  watermark?: string
  actions: HeroAction[]
  overlay: string
}

const slides: HeroSlide[] = [
  {
    id: "course-registration",
    eyebrow: "2027학년도 1학기 · 학사",
    title: "수강신청 안내",
    subtitle: "2027. 2. 3.(수) 09:00 ~ 2. 5.(금) 18:00",
    description: "재학생·복학생 및 재입학생 대상 · 최대 21학점 신청",
    watermark: "2027-1",
    actions: [
      { label: "수강신청 안내 보기", kind: "notice", target: "2027-1-course-registration" },
      { label: "학사정보시스템 바로가기", kind: "link", target: TIMETABLE_URL },
    ],
    overlay: "bg-gradient-to-br from-[#06284a]/95 via-[#0b192c]/90 to-[#008dda]/55",
  },
  {
    id: "jeongsi",
    eyebrow: "2027학년도 정시모집 · 입학",
    title: "원서접수 안내",
    subtitle: "2027. 1. 4.(월) 09:00 ~ 1. 7.(목) 18:00",
    description: "가군·나군·다군 분할 모집 · 입학안내 홈페이지 온라인 접수",
    watermark: "2027",
    actions: [
      { label: "정시모집 안내 보기", kind: "notice", target: "2027-jeongsi-application" },
      { label: "학사일정 보기", kind: "anchor", target: "#calendar" },
    ],
    overlay: "bg-gradient-to-tr from-[#071e36]/95 via-[#0b192c]/88 to-[#0b527a]/60",
  },
  {
    id: "scholarship",
    eyebrow: "2027학년도 1학기 · 장학",
    title: "교내장학금 신청",
    subtitle: "2027. 1. 11.(월) 09:00 ~ 1. 22.(금) 18:00",
    description: "성적우수 · 덕질활동 · 동아리활동 · 생활지원 장학금",
    watermark: "장학",
    actions: [
      { label: "장학금 안내 보기", kind: "notice", target: "2027-1-scholarship-application" },
      { label: "학사공지 보기", kind: "anchor", target: "#notices" },
    ],
    overlay: "bg-gradient-to-br from-[#0a2a45]/95 via-[#0b192c]/90 to-[#0e6b8c]/60",
  },
]

const AUTOPLAY_MS = 6500

export function Hero() {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const [hovered, setHovered] = useState(false)

  const goTo = useCallback((next: number) => {
    setIndex(((next % slides.length) + slides.length) % slides.length)
  }, [])

  const prev = useCallback(() => goTo(index - 1), [goTo, index])
  const next = useCallback(() => goTo(index + 1), [goTo, index])

  // 움직임 최소화 설정을 쓰는 사용자는 자동 재생을 끈다
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setPaused(true)
    }
  }, [])

  useEffect(() => {
    if (paused || hovered) return
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % slides.length)
    }, AUTOPLAY_MS)
    return () => window.clearInterval(timer)
  }, [paused, hovered])

  const actionClass = (primary: boolean) =>
    cn(
      "inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-bold transition-colors",
      primary
        ? "bg-teal text-teal-foreground shadow-lg shadow-teal/20 hover:brightness-110"
        : "border border-navy-foreground/30 bg-navy-foreground/5 text-navy-foreground backdrop-blur hover:bg-navy-foreground/10",
    )

  const renderAction = (action: HeroAction, primary: boolean) => {
    if (action.kind === "anchor") {
      return (
        <a key={action.label} href={action.target} className={actionClass(primary)}>
          {action.label}
        </a>
      )
    }
    if (action.kind === "link") {
      return (
        <a
          key={action.label}
          href={action.target}
          target="_blank"
          rel="noopener noreferrer"
          className={actionClass(primary)}
        >
          {action.label}
        </a>
      )
    }
    return (
      <button
        key={action.label}
        type="button"
        onClick={() => openNoticeModal(action.target)}
        className={actionClass(primary)}
      >
        {action.label}
      </button>
    )
  }

  const controlClass =
    "inline-flex h-8 w-8 items-center justify-center border border-white/25 text-navy-foreground/80 transition-colors hover:border-teal hover:text-teal"

  return (
    <section
      id="top"
      aria-roledescription="carousel"
      aria-label="오타쿠대학교 비주얼 슬라이드"
      className="relative isolate overflow-hidden bg-navy text-navy-foreground"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* 배경 레이어 */}
      {slides.map((slide, i) => (
        <div
          key={slide.id}
          aria-hidden="true"
          className={cn(
            "absolute inset-0 transition-opacity duration-700 ease-out",
            i === index ? "opacity-100" : "opacity-0",
          )}
        >
          <img
            src="/images/campus-hero.png"
            alt=""
            className="h-full w-full object-cover opacity-40 saturate-[0.8]"
          />
          <div className={cn("absolute inset-0", slide.overlay)} />
        </div>
      ))}

      <div className="relative mx-auto flex max-w-7xl flex-col px-4 pt-12 sm:px-6 sm:pt-16 lg:px-8 lg:pt-20">
        {/* 고정 슬로건: 슬라이드와 관계없이 늘 맨 위에 둔다 */}
        <div>
          <p className="mb-4 inline-flex w-fit items-center gap-2 rounded-full border border-teal/40 bg-teal/10 px-4 py-1.5 text-xs font-semibold tracking-wide text-teal">
            SINCE 2026 · OTAKU CAMPUS
          </p>
          <h1 className="max-w-3xl text-balance font-serif text-3xl font-black leading-tight sm:text-4xl lg:text-5xl">
            Veritas in Otaku
            <span className="mt-3 block text-xl font-bold text-teal sm:text-2xl lg:text-3xl">
              세상의 모든 덕질이 학문이 되는 곳
            </span>
          </h1>
          <p className="mt-5 max-w-2xl text-pretty text-[15px] leading-relaxed text-navy-foreground/80 sm:text-lg">
            애니 / 게임 / 보컬로이드 / 버츄얼 / 특촬 / 동방프로젝트 통합 캠퍼스
          </p>
          <div className="mt-7 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3">
            <a href="#about" className={actionClass(true)}>
              대학소개 보기
            </a>
            <a
              href={TIMETABLE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={actionClass(false)}
            >
              수강신청 바로가기
            </a>
          </div>
        </div>

        {/* 회전 무대: 학사 안내가 바뀌는 영역 */}
        <div className="mt-8 border-t border-white/15 pt-6 sm:mt-10 sm:pt-8">
          <div className="grid min-h-[150px] sm:min-h-[170px] lg:min-h-[185px]">
            {slides.map((slide, i) => {
              const active = i === index
              return (
                <div
                  key={slide.id}
                  role="group"
                  aria-roledescription="slide"
                  aria-label={`${i + 1} / ${slides.length} · ${slide.title}`}
                  aria-hidden={!active}
                  inert={!active}
                  className={cn(
                    "relative col-start-1 row-start-1 flex flex-col justify-center transition-all duration-700 ease-out",
                    active
                      ? "translate-y-0 opacity-100"
                      : "pointer-events-none translate-y-3 opacity-0",
                  )}
                >
                  {slide.watermark && (
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute right-0 top-1/2 hidden -translate-y-1/2 select-none font-serif text-[76px] font-black leading-none tracking-tight text-white/[0.07] lg:block"
                    >
                      {slide.watermark}
                    </span>
                  )}
                  <p className="mb-2.5 inline-flex w-fit items-center gap-2 rounded-full border border-teal/40 bg-teal/10 px-3 py-1 text-[11px] font-semibold tracking-wide text-teal">
                    {slide.eyebrow}
                  </p>
                  <h2 className="max-w-3xl text-balance font-serif text-xl font-black leading-tight sm:text-2xl lg:text-3xl">
                    {slide.title}
                    <span className="mt-1.5 block text-sm font-bold text-teal sm:text-base lg:text-lg">
                      {slide.subtitle}
                    </span>
                  </h2>
                  <p className="mt-3 max-w-2xl text-pretty text-[13px] leading-relaxed text-navy-foreground/80 sm:text-sm">
                    {slide.description}
                  </p>
                  <div className="mt-5 flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center sm:gap-2.5 [&>a]:px-4 [&>a]:py-2 [&>a]:text-[13px] [&>button]:px-4 [&>button]:py-2 [&>button]:text-[13px]">
                    {slide.actions.map((action, actionIndex) =>
                      renderAction(action, actionIndex === 0),
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* 하단 바: 공식 채널 + 슬라이드 컨트롤 */}
        <div className="mt-6 flex flex-col gap-4 border-t border-white/15 py-5 sm:mt-8 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center">
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 border border-navy-foreground/30 bg-navy-foreground/5 px-5 py-2.5 text-[13px] font-bold text-navy-foreground backdrop-blur transition-colors hover:bg-navy-foreground/10 sm:px-6"
            >
              <InstagramIcon className="h-4 w-4" />
              <span className="sm:hidden">인스타그램</span>
              <span className="hidden sm:inline">공식 인스타그램 (@otaku.univ)</span>
            </a>
            <a
              href={X_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 border border-navy-foreground/30 bg-navy-foreground/5 px-5 py-2.5 text-[13px] font-bold text-navy-foreground backdrop-blur transition-colors hover:bg-navy-foreground/10 sm:px-6"
            >
              <TwitterIcon className="h-4 w-4" />
              <span className="sm:hidden">X</span>
              <span className="hidden sm:inline">공식 X (@otakuuniv)</span>
            </a>
            <a
              href={YOUTUBE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 border border-navy-foreground/30 bg-navy-foreground/5 px-5 py-2.5 text-[13px] font-bold text-navy-foreground backdrop-blur transition-colors hover:bg-navy-foreground/10 sm:px-6"
            >
              <YoutubeIcon className="h-4 w-4" />
              <span className="sm:hidden">유튜브</span>
              <span className="hidden sm:inline">공식 유튜브 (@오타쿠대학교)</span>
            </a>
          </div>

          <div className="flex shrink-0 items-center justify-between gap-4 sm:justify-end">
            <span className="whitespace-nowrap font-mono text-[12px] text-navy-foreground/60">
              <span className="text-[15px] font-bold text-white">
                {String(index + 1).padStart(2, "0")}
              </span>
              {" / "}
              {String(slides.length).padStart(2, "0")}
            </span>
            <div className="flex items-center gap-1.5" role="tablist" aria-label="슬라이드 선택">
              {slides.map((slide, i) => (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={i === index}
                  aria-label={`${i + 1}번 슬라이드 보기: ${slide.title}`}
                  onClick={() => goTo(i)}
                  className={cn(
                    "h-1.5 transition-all duration-300",
                    i === index ? "w-7 bg-teal" : "w-3 bg-white/25 hover:bg-white/50",
                  )}
                />
              ))}
            </div>
            <div className="flex items-center gap-1">
              <button
                type="button"
                aria-label="이전 슬라이드"
                onClick={prev}
                className={controlClass}
              >
                <ChevronLeft aria-hidden="true" className="h-4 w-4" />
              </button>
              <button
                type="button"
                aria-label={paused ? "슬라이드 자동 재생" : "슬라이드 일시정지"}
                onClick={() => setPaused((value) => !value)}
                className={controlClass}
              >
                {paused ? (
                  <Play aria-hidden="true" className="h-4 w-4" />
                ) : (
                  <Pause aria-hidden="true" className="h-4 w-4" />
                )}
              </button>
              <button
                type="button"
                aria-label="다음 슬라이드"
                onClick={next}
                className={controlClass}
              >
                <ChevronRight aria-hidden="true" className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
