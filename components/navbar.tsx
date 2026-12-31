"use client"

import { useCallback, useEffect, useMemo, useRef, useState, type FormEvent } from "react"
import { createPortal } from "react-dom"
import {
  Bell,
  ChevronDown,
  ChevronRight,
  ExternalLink,
  GraduationCap,
  Languages,
  LogIn,
  Menu,
  Search,
  X,
} from "lucide-react"
import { UniversityCrest } from "@/components/university-crest"
import { NavActionElement } from "@/components/nav-action-element"
import { EnglishGuideModal } from "@/components/english-guide-modal"
import { InstagramIcon } from "@/components/instagram-icon"
import { TwitterIcon } from "@/components/twitter-icon"
import { YoutubeIcon } from "@/components/youtube-icon"
import { notices } from "@/lib/data"
import {
  INSTAGRAM_URL,
  TIMETABLE_URL,
  X_URL,
  YOUTUBE_URL,
  megaMenus,
  quickSites,
} from "@/lib/nav"
import { filterNotices, goToAnchor, openNoticeModal } from "@/lib/nav-actions"
import { searchSite, type SearchEntry, type SearchGroup } from "@/lib/search"
import { cn } from "@/lib/utils"

type SearchTab = "전체" | SearchGroup
type UtilityPanel = "notify" | "sites" | null

const popularKeywords = ["수강신청", "장학금", "학사일정", "교환학생", "보컬로이드", "졸업"]

const latestNotices = [...notices]
  .sort((a, b) => b.date.localeCompare(a.date))
  .slice(0, 4)

export function Navbar() {
  const [megaOpen, setMegaOpen] = useState<string | null>(null)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [mobileSection, setMobileSection] = useState<string | null>(null)
  const [searchOpen, setSearchOpen] = useState(false)
  const [query, setQuery] = useState("")
  const [activeTab, setActiveTab] = useState<SearchTab>("전체")
  const [utilityOpen, setUtilityOpen] = useState<UtilityPanel>(null)
  const [langOpen, setLangOpen] = useState(false)

  const inputRef = useRef<HTMLInputElement>(null)
  const utilityRef = useRef<HTMLDivElement>(null)

  const allResults = useMemo(() => searchSite(query, 999), [query])
  const isSearching = query.trim().length > 0
  const totalCount = allResults.reduce((sum, group) => sum + group.entries.length, 0)
  const effectiveTab: SearchTab =
    activeTab !== "전체" && allResults.some((group) => group.group === activeTab)
      ? activeTab
      : "전체"

  const displayed = useMemo(() => {
    if (!isSearching) return []
    if (effectiveTab === "전체") {
      return allResults
        .map((group) => ({ group: group.group, entries: group.entries.slice(0, 4) }))
        .filter((group) => group.entries.length > 0)
    }
    const match = allResults.find((group) => group.group === effectiveTab)
    return match ? [{ group: match.group, entries: match.entries.slice(0, 12) }] : []
  }, [allResults, effectiveTab, isSearching])

  const openSearch = useCallback(() => {
    setMegaOpen(null)
    setUtilityOpen(null)
    setMobileOpen(false)
    setSearchOpen(true)
  }, [])

  const closeSearch = useCallback(() => {
    setSearchOpen(false)
    setQuery("")
    setActiveTab("전체")
  }, [])

  const closeMobile = useCallback(() => {
    setMobileOpen(false)
    setMobileSection(null)
  }, [])

  // 검색창이 열리면 입력창에 포커스
  useEffect(() => {
    if (!searchOpen) return
    const timer = window.setTimeout(() => inputRef.current?.focus(), 30)
    return () => window.clearTimeout(timer)
  }, [searchOpen])

  // 전체화면 레이어가 열려 있는 동안 배경 스크롤 잠금
  useEffect(() => {
    if (!mobileOpen && !searchOpen && !langOpen) return
    const previous = document.body.style.overflow
    document.body.style.overflow = "hidden"
    return () => {
      document.body.style.overflow = previous
    }
  }, [mobileOpen, searchOpen, langOpen])

  // 키보드: Esc로 레이어 닫기, Ctrl/⌘+K로 통합검색 열기
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        if (searchOpen) {
          closeSearch()
        } else if (langOpen) {
          setLangOpen(false)
        } else if (utilityOpen) {
          setUtilityOpen(null)
        } else if (megaOpen) {
          setMegaOpen(null)
        } else if (mobileOpen) {
          closeMobile()
        }
        return
      }
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault()
        openSearch()
      }
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [searchOpen, langOpen, utilityOpen, megaOpen, mobileOpen, closeSearch, closeMobile, openSearch])

  // 다른 메뉴에서 "통합검색 열기" 이벤트를 보내면 검색창을 연다
  useEffect(() => {
    const handler = () => openSearch()
    window.addEventListener("otaku:open-search", handler)
    return () => window.removeEventListener("otaku:open-search", handler)
  }, [openSearch])

  // 유틸바 드롭다운 바깥을 클릭하면 닫기
  useEffect(() => {
    if (!utilityOpen) return
    const onPointerDown = (event: MouseEvent) => {
      if (!utilityRef.current?.contains(event.target as Node)) {
        setUtilityOpen(null)
      }
    }
    document.addEventListener("mousedown", onPointerDown)
    return () => document.removeEventListener("mousedown", onPointerDown)
  }, [utilityOpen])

  const toggleUtility = (panel: Exclude<UtilityPanel, null>) => {
    setUtilityOpen((current) => (current === panel ? null : panel))
  }

  const activateEntry = (entry: SearchEntry) => {
    const action = entry.action
    if (action.type === "notice") {
      closeSearch()
      openNoticeModal(action.id)
    } else if (action.type === "link") {
      window.open(action.href, "_blank", "noopener,noreferrer")
      closeSearch()
    } else if (action.type === "anchor") {
      closeSearch()
      window.requestAnimationFrame(() => goToAnchor(action.href))
    } else if (action.type === "filter-notice") {
      closeSearch()
      filterNotices(action.category)
      window.requestAnimationFrame(() => goToAnchor(action.href ?? "#notices"))
    } else {
      closeSearch()
    }
  }

  const submitSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const first = displayed[0]?.entries[0]
    if (first) activateEntry(first)
  }

  const openMenu = megaMenus.find((item) => item.id === megaOpen) ?? null

  const searchOverlay =
    searchOpen && typeof document !== "undefined"
      ? createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label="통합검색"
            className="fixed inset-0 z-[110] flex items-start justify-center bg-navy/70 px-3 pt-[4vh] backdrop-blur-sm sm:px-6 sm:pt-[8vh]"
          >
            <button
              type="button"
              aria-label="통합검색 닫기"
              onClick={closeSearch}
              className="absolute inset-0 cursor-default"
            />
            <div className="relative z-10 flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-[3px] bg-card text-navy shadow-2xl">
              {/* 검색창 헤더 */}
              <div className="flex items-center justify-between bg-navy px-4 py-3 text-navy-foreground sm:px-6">
                <p className="flex items-center gap-2 text-xs font-semibold tracking-widest text-teal">
                  <Search aria-hidden="true" className="h-3.5 w-3.5" />
                  통합검색
                </p>
                <button
                  type="button"
                  onClick={closeSearch}
                  className="inline-flex items-center gap-1 text-xs font-medium text-navy-foreground/70 transition-colors hover:text-white"
                >
                  닫기
                  <X aria-hidden="true" className="h-3.5 w-3.5" />
                </button>
              </div>

              <div className="px-4 pt-4 sm:px-6">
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

                {/* 메뉴검색 포함 분류 탭 */}
                {isSearching && (
                  <div
                    role="tablist"
                    aria-label="검색 분류"
                    className="no-scrollbar mt-3 flex items-center gap-1 overflow-x-auto border-b border-border"
                  >
                    {[
                      { key: "전체" as SearchTab, label: "전체", count: totalCount },
                      ...allResults.map((group) => ({
                        key: group.group as SearchTab,
                        label: group.group,
                        count: group.entries.length,
                      })),
                    ].map((tab) => {
                      const selected = effectiveTab === tab.key
                      return (
                        <button
                          key={tab.key}
                          type="button"
                          role="tab"
                          aria-selected={selected}
                          onClick={() => setActiveTab(tab.key)}
                          className={cn(
                            "relative -mb-px shrink-0 whitespace-nowrap border-b-2 px-3 py-2.5 text-[12px] transition-colors",
                            selected
                              ? "border-navy font-bold text-navy"
                              : "border-transparent font-medium text-muted-foreground hover:text-navy",
                          )}
                        >
                          {tab.label}
                          <span
                            className={cn(
                              "ml-1 font-mono text-[11px] font-normal",
                              selected ? "text-teal" : "text-muted-foreground/70",
                            )}
                          >
                            {tab.count}
                          </span>
                        </button>
                      )
                    })}
                  </div>
                )}
              </div>

              <div className="min-h-0 flex-1 overflow-y-auto px-4 pb-6 pt-4 sm:px-6">
                {!isSearching ? (
                  <>
                    <div className="flex flex-wrap items-center gap-2">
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
                    <div className="mt-5 border-t border-border pt-4">
                      <p className="text-xs font-semibold text-muted-foreground">추천 메뉴</p>
                      <div className="mt-2 flex flex-wrap gap-2">
                        {megaMenus.map((item) => (
                          <NavActionElement
                            key={item.id}
                            action={item.entry.action}
                            onDone={closeSearch}
                            className="inline-flex items-center gap-1 border border-border px-3 py-1.5 text-xs font-medium text-navy transition-colors hover:border-teal hover:text-teal"
                          >
                            {item.label}
                            <ChevronRight aria-hidden="true" className="h-3 w-3" />
                          </NavActionElement>
                        ))}
                      </div>
                    </div>
                    <p className="mt-4 text-[11px] text-muted-foreground">
                      메뉴, 바로가기, 공지사항, 학사일정, 단과대학·학과, 개설강좌를 한 번에 검색합니다.
                      <span className="ml-1 hidden sm:inline">단축키 Ctrl / ⌘ + K</span>
                    </p>
                  </>
                ) : displayed.length === 0 ? (
                  <p className="border-t border-border pt-5 text-sm text-muted-foreground">
                    &lsquo;{query.trim()}&rsquo;에 대한 검색 결과가 없습니다. 다른 검색어를 입력해 주세요.
                  </p>
                ) : (
                  <div className="grid gap-x-8 gap-y-5 md:grid-cols-2 lg:grid-cols-3">
                    {displayed.map(({ group, entries }) => (
                      <div key={group}>
                        <p className="text-[11px] font-bold tracking-wide text-teal">
                          {group}
                        </p>
                        <ul className="mt-1.5 flex flex-col">
                          {entries.map((entry) => (
                            <li key={entry.key}>
                              <NavActionElement
                                action={entry.action}
                                onDone={closeSearch}
                                className="flex w-full flex-col gap-0.5 border-b border-border/60 px-1.5 py-2 text-left transition-colors hover:bg-accent"
                              >
                                <span className="flex items-start gap-1 text-[13px] font-medium leading-snug text-navy">
                                  <span className="line-clamp-2">{entry.title}</span>
                                  {entry.action.type === "link" && (
                                    <ExternalLink
                                      aria-hidden="true"
                                      className="mt-0.5 h-3 w-3 shrink-0 text-muted-foreground"
                                    />
                                  )}
                                </span>
                                <span className="text-[11px] leading-tight text-muted-foreground">
                                  {entry.meta}
                                </span>
                              </NavActionElement>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>,
          document.body,
        )
      : null

  return (
    <header className="sticky top-0 z-50">
      {/* 상단 유틸바 */}
      <div className="relative z-20 border-b border-white/10 bg-[#071322]">
        <div
          ref={utilityRef}
          className="mx-auto flex h-9 max-w-7xl items-center justify-between gap-2 px-3 text-[11px] text-navy-foreground/70 sm:px-6 lg:px-8"
        >
          <p className="hidden truncate tracking-wide lg:block">
            세상의 모든 덕질이 학문이 되는 곳 · OTAKU UNIVERSITY
          </p>
          <ul className="ml-auto flex h-full min-w-0 items-center divide-x divide-white/15">
            <li className="hidden h-full px-3 pl-0 lg:block">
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
            <li className="hidden h-full px-3 lg:block">
              <a href="#calendar" className="flex h-full items-center transition-colors hover:text-white">
                학사일정
              </a>
            </li>
            <li className="hidden h-full px-3 lg:block">
              <a href="#sitemap" className="flex h-full items-center transition-colors hover:text-white">
                사이트맵
              </a>
            </li>

            {/* 알림 */}
            <li className="relative flex h-full items-center px-2.5 sm:px-3">
              <button
                type="button"
                onClick={() => toggleUtility("notify")}
                aria-expanded={utilityOpen === "notify"}
                aria-haspopup="true"
                className={cn(
                  "flex h-full items-center gap-1 transition-colors hover:text-white",
                  utilityOpen === "notify" && "text-white",
                )}
              >
                <Bell aria-hidden="true" className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">알림</span>
                <span className="ml-0.5 inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-teal px-1 font-mono text-[10px] font-bold leading-none text-white">
                  {latestNotices.length}
                </span>
              </button>
              {utilityOpen === "notify" && (
                <div className="fixed left-3 right-3 top-9 z-30 w-auto border border-border bg-card text-navy sm:absolute sm:left-auto sm:right-0 sm:top-full sm:w-[min(88vw,340px)] shadow-[0_18px_30px_-16px_rgba(11,25,44,0.4)]">
                  <div className="flex items-center justify-between border-b border-border bg-navy px-4 py-2.5 text-navy-foreground">
                    <p className="flex items-center gap-1.5 text-[11px] font-bold tracking-widest text-teal">
                      <Bell aria-hidden="true" className="h-3.5 w-3.5" />
                      알림 · 최신 학사공지
                    </p>
                    <button
                      type="button"
                      onClick={() => setUtilityOpen(null)}
                      aria-label="알림 닫기"
                      className="text-navy-foreground/70 transition-colors hover:text-white"
                    >
                      <X aria-hidden="true" className="h-4 w-4" />
                    </button>
                  </div>
                  <ul className="flex flex-col">
                    {latestNotices.map((notice) => (
                      <li key={notice.id}>
                        <button
                          type="button"
                          onClick={() => {
                            setUtilityOpen(null)
                            openNoticeModal(notice.id)
                          }}
                          className="flex w-full flex-col gap-0.5 border-b border-border/70 px-4 py-2.5 text-left transition-colors hover:bg-accent"
                        >
                          <span className="flex items-center gap-1.5 text-[10px] font-semibold">
                            <span className="text-teal">{notice.category}</span>
                            <span className="font-mono font-normal text-muted-foreground">
                              {notice.date}
                            </span>
                          </span>
                          <span className="line-clamp-2 text-[12px] font-medium leading-snug text-navy">
                            {notice.title}
                          </span>
                        </button>
                      </li>
                    ))}
                  </ul>
                  <a
                    href="#notices"
                    onClick={() => setUtilityOpen(null)}
                    className="flex items-center justify-center gap-1 px-4 py-2.5 text-[12px] font-semibold text-navy transition-colors hover:text-teal"
                  >
                    학사공지 전체 보기
                    <ChevronRight aria-hidden="true" className="h-3.5 w-3.5" />
                  </a>
                </div>
              )}
            </li>

            {/* 자주 찾는 사이트 */}
            <li className="relative flex h-full items-center px-2.5 sm:px-3">
              <button
                type="button"
                onClick={() => toggleUtility("sites")}
                aria-expanded={utilityOpen === "sites"}
                aria-haspopup="true"
                className={cn(
                  "flex h-full items-center gap-1 transition-colors hover:text-white",
                  utilityOpen === "sites" && "text-white",
                )}
              >
                <span className="sm:hidden">사이트</span>
                <span className="hidden sm:inline">자주 찾는 사이트</span>
                <ChevronDown
                  aria-hidden="true"
                  className={cn("h-3 w-3 transition-transform", utilityOpen === "sites" && "rotate-180")}
                />
              </button>
              {utilityOpen === "sites" && (
                <div className="fixed left-3 right-3 top-9 z-30 w-auto border border-border bg-card p-1.5 text-navy sm:absolute sm:left-auto sm:right-0 sm:top-full sm:w-[min(88vw,280px)] shadow-[0_18px_30px_-16px_rgba(11,25,44,0.4)]">
                  <p className="px-2.5 pb-1.5 pt-1 text-[10px] font-bold tracking-widest text-teal">
                    QUICK SITES
                  </p>
                  <ul className="flex flex-col">
                    {quickSites.map((site, index) => (
                      <li key={`${site.label}-${index}`}>
                        <NavActionElement
                          action={site.action}
                          onDone={() => setUtilityOpen(null)}
                          className="flex w-full items-baseline justify-between gap-3 px-2.5 py-2 text-left text-[12.5px] font-medium text-navy transition-colors hover:bg-accent hover:text-teal"
                        >
                          <span className="flex items-center gap-1">
                            {site.label}
                            {site.action.type === "link" && (
                              <ExternalLink aria-hidden="true" className="h-3 w-3 text-muted-foreground" />
                            )}
                          </span>
                          {site.meta && (
                            <span className="shrink-0 text-[10.5px] text-muted-foreground">
                              {site.meta}
                            </span>
                          )}
                        </NavActionElement>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </li>

            {/* ENG */}
            <li className="flex h-full items-center px-2.5 sm:px-3">
              <button
                type="button"
                onClick={() => {
                  setUtilityOpen(null)
                  setLangOpen(true)
                }}
                className="flex h-full items-center gap-1 transition-colors hover:text-white"
              >
                <Languages aria-hidden="true" className="h-3.5 w-3.5" />
                ENG
              </button>
            </li>

            {/* 로그인 (학사정보시스템) */}
            <li className="flex h-full items-center px-2.5 last:pr-0 sm:px-3">
              <a
                href={TIMETABLE_URL}
                target="_blank"
                rel="noopener noreferrer"
                title="학사정보시스템 로그인 (새 창)"
                className="flex h-full items-center gap-1 font-semibold text-navy-foreground/85 transition-colors hover:text-white"
              >
                <LogIn aria-hidden="true" className="h-3.5 w-3.5" />
                로그인
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* 주 내비게이션 + 메가메뉴 */}
      <div
        className="relative z-10 border-b border-white/10 bg-navy/95 backdrop-blur supports-[backdrop-filter]:bg-navy/85"
        onMouseLeave={() => setMegaOpen(null)}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
          {/* 로고 */}
          <a href="#top" className="flex shrink-0 items-center gap-3" aria-label="오타쿠대학교 홈">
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

          {/* 데스크톱 메가메뉴 */}
          <nav className="hidden h-full items-stretch lg:flex" aria-label="주 메뉴">
            {megaMenus.map((item) => {
              const active = megaOpen === item.id
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-expanded={active}
                  aria-haspopup="true"
                  onMouseEnter={() => setMegaOpen(item.id)}
                  onFocus={() => setMegaOpen(item.id)}
                  onClick={() => setMegaOpen(active ? null : item.id)}
                  className={cn(
                    "relative flex items-center gap-1 px-3 text-[15px] font-semibold transition-colors xl:px-5",
                    active ? "text-teal" : "text-navy-foreground/85 hover:text-teal",
                  )}
                >
                  {item.label}
                  <ChevronDown
                    aria-hidden="true"
                    className={cn("h-3.5 w-3.5 transition-transform", active && "rotate-180")}
                  />
                  <span
                    aria-hidden="true"
                    className={cn(
                      "absolute inset-x-2 bottom-0 h-0.5 bg-teal transition-opacity xl:inset-x-4",
                      active ? "opacity-100" : "opacity-0",
                    )}
                  />
                </button>
              )
            })}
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

            {/* 모바일 메뉴 토글 */}
            <button
              type="button"
              onClick={() => setMobileOpen((value) => !value)}
              className="inline-flex items-center justify-center rounded-md p-2 text-navy-foreground lg:hidden"
              aria-label={mobileOpen ? "메뉴 닫기" : "메뉴 열기"}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* 메가메뉴 패널 */}
        {openMenu && (
          <div
            role="region"
            aria-label={`${openMenu.label} 메뉴`}
            className="absolute inset-x-0 top-full z-30 hidden border-t-2 border-teal bg-card text-navy shadow-[0_30px_50px_-20px_rgba(11,25,44,0.55)] lg:block"
          >
            <div className="mx-auto grid max-w-7xl gap-8 px-4 py-8 sm:px-6 lg:grid-cols-[250px_minmax(0,1fr)] lg:px-8">
              {/* 메뉴 브랜드 영역 */}
              <div className="relative overflow-hidden bg-navy p-6 text-navy-foreground">
                <UniversityCrest className="h-8 w-8" />
                <p className="mt-4 text-[10px] font-semibold tracking-[0.2em] text-teal">
                  {openMenu.eyebrow}
                </p>
                <h3 className="mt-2 whitespace-pre-line font-serif text-xl font-bold leading-snug">
                  {openMenu.heading}
                </h3>
                <p className="mt-3 text-[12px] leading-relaxed text-navy-foreground/70">
                  {openMenu.description}
                </p>
                <NavActionElement
                  action={openMenu.entry.action}
                  onDone={() => setMegaOpen(null)}
                  className="mt-5 inline-flex items-center gap-1 border-b border-teal pb-0.5 text-[12px] font-semibold text-teal transition-colors hover:text-white"
                >
                  {openMenu.entry.label}
                  <ChevronRight aria-hidden="true" className="h-3.5 w-3.5" />
                </NavActionElement>
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-9 -right-3 font-serif text-[104px] font-black leading-none text-white/[0.05]"
                >
                  OU
                </span>
              </div>

              {/* 메뉴 열 */}
              <div className="grid content-start gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
                {openMenu.columns.map((column) => (
                  <div key={column.heading}>
                    <p className="flex items-center gap-2 border-b border-navy/15 pb-2 text-[13px] font-bold tracking-wide text-navy">
                      <span aria-hidden="true" className="h-1.5 w-1.5 bg-teal" />
                      {column.heading}
                    </p>
                    <ul className="mt-2 flex flex-col">
                      {column.links.map((link, index) => (
                        <li key={`${column.heading}-${index}-${link.label}`}>
                          <NavActionElement
                            action={link.action}
                            title={link.label}
                            onDone={() => setMegaOpen(null)}
                            className="group flex w-full items-baseline justify-between gap-3 px-1 py-[7px] text-left text-[13px] text-navy/85 transition-colors hover:text-teal"
                          >
                            <span className="flex min-w-0 items-start gap-1">
                              <span className="font-medium leading-snug group-hover:underline">
                                {link.label}
                              </span>
                              {link.action.type === "link" && (
                                <ExternalLink
                                  aria-hidden="true"
                                  className="mt-0.5 h-3 w-3 shrink-0 text-muted-foreground"
                                />
                              )}
                            </span>
                            {link.meta && (
                              <span className="hidden shrink-0 text-[11px] text-muted-foreground xl:inline">
                                {link.meta}
                              </span>
                            )}
                          </NavActionElement>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
            <div className="border-t border-border bg-secondary/60">
              <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-2.5 text-[11px] text-muted-foreground sm:px-6 lg:px-8">
                <span>오타쿠대학교 통합메뉴 · {openMenu.label}</span>
                <button
                  type="button"
                  onClick={() => {
                    setMegaOpen(null)
                    openSearch()
                  }}
                  className="inline-flex items-center gap-1 font-semibold text-navy transition-colors hover:text-teal"
                >
                  <Search aria-hidden="true" className="h-3.5 w-3.5" />
                  통합검색으로 메뉴 찾기
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* 모바일 메뉴 (아코디언 드로어) */}
      {mobileOpen && (
        <div className="fixed inset-x-0 bottom-0 top-[100px] z-40 overflow-y-auto overscroll-contain bg-navy text-navy-foreground lg:hidden">
          <nav aria-label="모바일 메뉴" className="px-4 pb-12 pt-4 sm:px-6">
            <div className="grid grid-cols-2 gap-2">
              <a
                href={TIMETABLE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="col-span-2 inline-flex items-center justify-center gap-2 bg-teal px-4 py-3 text-sm font-bold text-teal-foreground"
              >
                <GraduationCap aria-hidden="true" className="h-4 w-4" />
                수강신청 바로가기
              </a>
              <a
                href="#calendar"
                onClick={closeMobile}
                className="flex items-center justify-center gap-1 border border-white/15 px-3 py-2.5 text-[13px] font-medium text-navy-foreground/85"
              >
                학사일정
              </a>
              <a
                href="#notices"
                onClick={closeMobile}
                className="flex items-center justify-center gap-1 border border-white/15 px-3 py-2.5 text-[13px] font-medium text-navy-foreground/85"
              >
                학사공지
              </a>
              <a
                href="#sitemap"
                onClick={closeMobile}
                className="flex items-center justify-center gap-1 border border-white/15 px-3 py-2.5 text-[13px] font-medium text-navy-foreground/85"
              >
                사이트맵
              </a>
              <button
                type="button"
                onClick={() => {
                  closeMobile()
                  setLangOpen(true)
                }}
                className="flex items-center justify-center gap-1.5 border border-white/15 px-3 py-2.5 text-[13px] font-medium text-navy-foreground/85"
              >
                <Languages aria-hidden="true" className="h-3.5 w-3.5" />
                ENG
              </button>
            </div>

            <ul className="mt-4 divide-y divide-white/10 border-y border-white/10">
              {megaMenus.map((item) => {
                const expanded = mobileSection === item.id
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      aria-expanded={expanded}
                      onClick={() => setMobileSection(expanded ? null : item.id)}
                      className="flex w-full items-center justify-between py-3.5 text-left text-[15px] font-semibold text-navy-foreground"
                    >
                      {item.label}
                      <ChevronDown
                        aria-hidden="true"
                        className={cn(
                          "h-4 w-4 text-teal transition-transform",
                          expanded && "rotate-180",
                        )}
                      />
                    </button>
                    {expanded && (
                      <div className="pb-4">
                        {item.columns.map((column) => (
                          <div key={column.heading} className="mt-3 first:mt-0">
                            <p className="text-[11px] font-bold tracking-wider text-teal">
                              {column.heading}
                            </p>
                            <ul className="mt-1 flex flex-col">
                              {column.links.map((link, index) => (
                                <li key={`${column.heading}-${index}-${link.label}`}>
                                  <NavActionElement
                                    action={link.action}
                                    onDone={closeMobile}
                                    className="flex w-full items-baseline justify-between gap-3 border-b border-white/5 py-2.5 text-left text-[13px] text-navy-foreground/85 transition-colors hover:text-teal"
                                  >
                                    <span className="flex min-w-0 items-start gap-1">
                                      <span className="leading-snug">{link.label}</span>
                                      {link.action.type === "link" && (
                                        <ExternalLink
                                          aria-hidden="true"
                                          className="mt-0.5 h-3 w-3 shrink-0 text-navy-foreground/50"
                                        />
                                      )}
                                    </span>
                                    {link.meta && (
                                      <span className="shrink-0 text-[11px] text-navy-foreground/45">
                                        {link.meta}
                                      </span>
                                    )}
                                  </NavActionElement>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    )}
                  </li>
                )
              })}
            </ul>

            <div className="mt-5">
              <p className="text-[11px] font-bold tracking-wider text-teal">자주 찾는 사이트</p>
              <ul className="mt-2 grid grid-cols-2 gap-x-4">
                {quickSites.map((site, index) => (
                  <li key={`${site.label}-${index}`}>
                    <NavActionElement
                      action={site.action}
                      onDone={closeMobile}
                      className="flex w-full items-center gap-1 border-b border-white/5 py-2 text-left text-[13px] text-navy-foreground/80 transition-colors hover:text-teal"
                    >
                      {site.label}
                      {site.action.type === "link" && (
                        <ExternalLink aria-hidden="true" className="h-3 w-3" />
                      )}
                    </NavActionElement>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex items-center gap-2">
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="공식 인스타그램"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-navy-foreground/80 transition-colors hover:border-teal hover:text-teal"
              >
                <InstagramIcon className="h-4 w-4" />
              </a>
              <a
                href={YOUTUBE_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="공식 유튜브"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-navy-foreground/80 transition-colors hover:border-teal hover:text-teal"
              >
                <YoutubeIcon className="h-4 w-4" />
              </a>
              <a
                href={X_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="공식 X"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-navy-foreground/80 transition-colors hover:border-teal hover:text-teal"
              >
                <TwitterIcon className="h-4 w-4" />
              </a>
              <a
                href={TIMETABLE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="ml-auto inline-flex items-center gap-1.5 text-[12px] font-semibold text-navy-foreground/80 transition-colors hover:text-teal"
              >
                <LogIn aria-hidden="true" className="h-3.5 w-3.5" />
                학사정보시스템 로그인
              </a>
            </div>
          </nav>
        </div>
      )}

      {/* 통합검색 오버레이 */}
      {searchOverlay}

      {/* ENG 안내 */}
      <EnglishGuideModal open={langOpen} onClose={() => setLangOpen(false)} />
    </header>
  )
}
