"use client"

import { useEffect, useMemo, useRef, useState, type FormEvent } from "react"
import { ExternalLink, GraduationCap, Menu, Search, X } from "lucide-react"
import { UniversityCrest } from "@/components/university-crest"
import { searchSite, type SearchEntry } from "@/lib/search"
import { cn } from "@/lib/utils"

const TIMETABLE_URL = "https://otaku-timetable.vercel.app/"

const menu = [
  { label: "대학소개", href: "#about" },
  { label: "단과대학 & 학과", href: "#colleges" },
  { label: "교수진", href: "#faculty" },
  { label: "강의/수강신청", href: "#courses" },
  { label: "학사공지", href: "#notices" },
]

const mobileMenu = [
  ...menu,
  { label: "학사일정", href: "#calendar" },
]

const popularKeywords = ["수강신청", "장학금", "학사일정", "교환학생", "보컬로이드", "졸업"]

export function Navbar() {
  const [open, setOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [query, setQuery] = useState("")
  const inputRef = useRef<HTMLInputElement>(null)

  const results = useMemo(() => searchSite(query), [query])
  const isSearching = query.trim().length > 0

  useEffect(() => {
    if (!searchOpen) return
    const timer = window.setTimeout(() => inputRef.current?.focus(), 30)
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSearchOpen(false)
    }
    window.addEventListener("keydown", onKey)
    return () => {
      window.clearTimeout(timer)
      window.removeEventListener("keydown", onKey)
    }
  }, [searchOpen])

  const openSearch = () => {
    setOpen(false)
    setSearchOpen(true)
  }

  const closeSearch = () => {
    setSearchOpen(false)
    setQuery("")
  }

  const openNotice = (id: string) => {
    closeSearch()
    window.dispatchEvent(new CustomEvent("otaku:open-notice", { detail: id }))
  }

  const activateEntry = (entry: SearchEntry) => {
    if (entry.action.type === "notice") {
      openNotice(entry.action.id)
    } else if (entry.action.type === "link") {
      window.open(entry.action.href, "_blank", "noopener,noreferrer")
      closeSearch()
    } else {
      const href = entry.action.href
      closeSearch()
      window.requestAnimationFrame(() => {
        window.location.hash = href
      })
    }
  }

  const submitSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const first = results[0]?.entries[0]
    if (first) activateEntry(first)
  }

  return (
    <header className="sticky top-0 z-50">
      {searchOpen && (
        <button
          type="button"
          aria-label="통합검색 닫기"
          onClick={closeSearch}
          className="fixed inset-0 z-0 cursor-default bg-navy/55"
        />
      )}

      {/* 상단 유틸바 */}
      <div className="relative z-10 border-b border-white/10 bg-[#071322]">
        <div className="mx-auto flex h-8 max-w-7xl items-center justify-between px-4 text-[11px] text-navy-foreground/65 sm:px-6 lg:px-8">
          <p className="hidden tracking-wide sm:block">
            세상의 모든 덕질이 학문이 되는 곳
          </p>
          <ul className="ml-auto flex h-full items-center divide-x divide-white/15">
            <li className="h-full px-3 first:pl-0">
              <a
                href={TIMETABLE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-full items-center gap-1 transition-colors hover:text-white"
              >
                학사정보시스템
                <ExternalLink aria-hidden="true" className="h-3 w-3" />
              </a>
            </li>
            <li className="h-full px-3">
              <a
                href="#calendar"
                className="flex h-full items-center transition-colors hover:text-white"
              >
                학사일정
              </a>
            </li>
            <li className="h-full px-3 last:pr-0">
              <a
                href="#sitemap"
                className="flex h-full items-center transition-colors hover:text-white"
              >
                사이트맵
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* 주 내비게이션 */}
      <div className="relative z-10 border-b border-white/10 bg-navy/95 backdrop-blur supports-[backdrop-filter]:bg-navy/80">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          {/* Logo */}
          <a href="#top" className="flex items-center gap-3">
            <UniversityCrest className="h-9 w-9 shrink-0" />
            <span className="flex flex-col leading-tight">
              <span className="font-serif text-base font-bold text-navy-foreground">
                오타쿠대학교
              </span>
              <span className="text-[10px] font-medium tracking-[0.18em] text-teal">
                OTAKU UNIVERSITY
              </span>
            </span>
          </a>

          {/* Desktop menu */}
          <nav className="hidden items-center gap-8 lg:flex" aria-label="주 메뉴">
            {menu.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="relative text-sm font-medium text-navy-foreground/80 transition-colors hover:text-teal"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => (searchOpen ? closeSearch() : openSearch())}
              aria-label="통합검색"
              aria-expanded={searchOpen}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-navy-foreground/25 bg-navy-foreground/5 text-navy-foreground transition-colors hover:border-teal hover:text-teal"
            >
              <Search className="h-4 w-4" />
            </button>

            <a
              href={TIMETABLE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-2 rounded-full bg-teal px-5 py-2.5 text-sm font-bold text-teal-foreground shadow-lg shadow-teal/20 transition-all hover:brightness-110 sm:inline-flex"
            >
              <GraduationCap className="h-4 w-4" />
              수강신청 바로가기
            </a>

            {/* Mobile toggle */}
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              className="inline-flex items-center justify-center rounded-md p-2 text-navy-foreground lg:hidden"
              aria-label={open ? "메뉴 닫기" : "메뉴 열기"}
              aria-expanded={open}
            >
              {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        <div
          className={cn(
            "overflow-hidden border-t border-white/10 bg-navy transition-all duration-300 lg:hidden",
            open ? "max-h-[28rem]" : "max-h-0",
          )}
        >
          <nav className="flex flex-col gap-1 px-4 py-4" aria-label="모바일 메뉴">
            {mobileMenu.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-3 text-sm font-medium text-navy-foreground/90 transition-colors hover:bg-white/5 hover:text-teal"
              >
                {item.label}
              </a>
            ))}
            <a
              href={TIMETABLE_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-teal px-5 py-3 text-sm font-bold text-teal-foreground"
            >
              <GraduationCap className="h-4 w-4" />
              수강신청 바로가기
            </a>
          </nav>
        </div>
      </div>

      {/* 통합검색 레이어 */}
      {searchOpen && (
        <div className="absolute inset-x-0 top-full z-20 border-b border-border bg-card shadow-[0_20px_30px_-16px_rgba(11,25,44,0.35)]">
          <div className="mx-auto max-w-7xl px-4 py-5 sm:px-6 lg:px-8">
            <div className="mb-3 flex items-center justify-between">
              <p className="text-xs font-semibold tracking-widest text-teal">
                통합검색
              </p>
              <button
                type="button"
                onClick={closeSearch}
                className="inline-flex items-center gap-1 text-xs font-medium text-muted-foreground transition-colors hover:text-navy"
              >
                닫기
                <X aria-hidden="true" className="h-3.5 w-3.5" />
              </button>
            </div>

            <form onSubmit={submitSearch} className="flex border border-navy">
              <input
                ref={inputRef}
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="검색어를 입력하세요. (예: 수강신청)"
                aria-label="통합검색 검색어"
                autoComplete="off"
                className="h-12 min-w-0 flex-1 bg-card px-4 text-[15px] text-navy outline-none placeholder:text-muted-foreground/70"
              />
              <button
                type="submit"
                className="inline-flex w-14 shrink-0 items-center justify-center bg-navy text-navy-foreground transition-colors hover:bg-teal"
              >
                <Search aria-hidden="true" className="h-5 w-5" />
                <span className="sr-only">검색</span>
              </button>
            </form>

            {!isSearching ? (
              <div className="mt-4 flex flex-wrap items-center gap-2">
                <span className="mr-1 text-xs font-semibold text-muted-foreground">
                  많이 찾는 검색어
                </span>
                {popularKeywords.map((keyword) => (
                  <button
                    key={keyword}
                    type="button"
                    onClick={() => setQuery(keyword)}
                    className="border border-border px-2.5 py-1 text-xs text-navy transition-colors hover:border-teal hover:text-teal"
                  >
                    {keyword}
                  </button>
                ))}
              </div>
            ) : results.length === 0 ? (
              <p className="mt-5 border-t border-border pt-5 text-sm text-muted-foreground">
                &lsquo;{query.trim()}&rsquo;에 대한 검색 결과가 없습니다. 다른 검색어를 입력해 주세요.
              </p>
            ) : (
              <div className="mt-5 grid max-h-[60vh] gap-x-8 gap-y-5 overflow-y-auto border-t border-border pt-5 md:grid-cols-2 lg:grid-cols-3">
                {results.map(({ group, entries }) => (
                  <div key={group}>
                    <p className="text-[11px] font-bold tracking-wide text-teal">
                      {group}
                    </p>
                    <ul className="mt-1.5 flex flex-col">
                      {entries.map((entry) => {
                        if (entry.action.type === "notice") {
                          const noticeId = entry.action.id
                          return (
                            <li key={entry.key}>
                              <button
                                type="button"
                                onClick={() => openNotice(noticeId)}
                                className="flex w-full items-baseline justify-between gap-4 border-b border-border/60 px-1.5 py-2 text-left transition-colors hover:bg-accent"
                              >
                                <span className="min-w-0 truncate text-[13px] font-medium text-navy">
                                  {entry.title}
                                </span>
                                <span className="shrink-0 text-[11px] text-muted-foreground">
                                  {entry.meta}
                                </span>
                              </button>
                            </li>
                          )
                        }
                        const isExternal = entry.action.type === "link"
                        return (
                          <li key={entry.key}>
                            <a
                              href={entry.action.href}
                              target={isExternal ? "_blank" : undefined}
                              rel={isExternal ? "noopener noreferrer" : undefined}
                              onClick={closeSearch}
                              className="flex w-full items-baseline justify-between gap-4 border-b border-border/60 px-1.5 py-2 transition-colors hover:bg-accent"
                            >
                              <span className="flex min-w-0 items-center gap-1 text-[13px] font-medium text-navy">
                                <span className="truncate">{entry.title}</span>
                                {isExternal && (
                                  <ExternalLink
                                    aria-hidden="true"
                                    className="h-3 w-3 shrink-0 text-muted-foreground"
                                  />
                                )}
                              </span>
                              <span className="shrink-0 text-[11px] text-muted-foreground">
                                {entry.meta}
                              </span>
                            </a>
                          </li>
                        )
                      })}
                    </ul>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  )
}
