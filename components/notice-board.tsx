"use client"

import { useCallback, useEffect, useMemo, useState } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { AcademicCalendar } from "@/components/academic-calendar"
import { NoticeModal } from "@/components/notice-modal"
import { notices, type Notice, type NoticeCategory } from "@/lib/data"
import { cn } from "@/lib/utils"

type CategoryFilter = "전체" | NoticeCategory

const CATEGORIES: CategoryFilter[] = [
  "전체",
  "학사",
  "장학",
  "입학",
  "교무",
  "국제",
  "일반",
]

const PAGE_SIZE = 4

export function NoticeBoard() {
  const [category, setCategory] = useState<CategoryFilter>("전체")
  const [page, setPage] = useState(1)
  const [openId, setOpenId] = useState<string | null>(null)

  const counts = useMemo(() => {
    const map: Partial<Record<CategoryFilter, number>> = {
      전체: notices.length,
    }
    for (const notice of notices) {
      map[notice.category] = (map[notice.category] ?? 0) + 1
    }
    return map
  }, [])

  const filtered = useMemo(
    () =>
      category === "전체"
        ? notices
        : notices.filter((notice) => notice.category === category),
    [category],
  )

  const pinned = filtered.filter((notice) => notice.pinned)
  const regular = filtered.filter((notice) => !notice.pinned)
  const totalPages = Math.max(1, Math.ceil(regular.length / PAGE_SIZE))
  const currentPage = Math.min(page, totalPages)
  const pageItems = regular.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE,
  )
  const rows: Notice[] = [...pinned, ...pageItems]

  useEffect(() => {
    const handler = (event: Event) => {
      const id = (event as CustomEvent<string>).detail
      if (notices.some((notice) => notice.id === id)) setOpenId(id)
    }
    window.addEventListener("otaku:open-notice", handler)
    return () => window.removeEventListener("otaku:open-notice", handler)
  }, [])

  // 메가메뉴의 "입학 공지", "장학 공지" 같은 항목에서 분류 탭을 바꾼다
  useEffect(() => {
    const handler = (event: Event) => {
      const next = (event as CustomEvent<CategoryFilter>).detail
      if (CATEGORIES.includes(next)) {
        setCategory(next)
        setPage(1)
      }
    }
    window.addEventListener("otaku:filter-notices", handler)
    return () => window.removeEventListener("otaku:filter-notices", handler)
  }, [])

  const selected = openId
    ? (notices.find((notice) => notice.id === openId) ?? null)
    : null
  const selectedIndex = selected
    ? notices.findIndex((notice) => notice.id === selected.id)
    : -1
  const previous =
    selectedIndex > 0 ? notices[selectedIndex - 1] : undefined
  const next =
    selectedIndex >= 0 && selectedIndex < notices.length - 1
      ? notices[selectedIndex + 1]
      : undefined

  const closeModal = useCallback(() => setOpenId(null), [])

  const selectCategory = (nextCategory: CategoryFilter) => {
    setCategory(nextCategory)
    setPage(1)
  }

  const pagerButtonClass =
    "inline-flex h-7 w-7 items-center justify-center border border-border text-navy transition-colors hover:border-teal hover:text-teal disabled:cursor-default disabled:opacity-35 disabled:hover:border-border disabled:hover:text-navy"

  return (
    <section id="notices" className="scroll-mt-28 bg-background py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold tracking-widest text-teal">
              NOTICE &amp; CALENDAR
            </p>
            <h2 className="mt-2 font-serif text-2xl font-bold text-foreground sm:text-3xl">
              학사공지 &amp; 학사일정
            </h2>
          </div>
        </div>

        <div className="grid items-start gap-6 lg:grid-cols-3">
          {/* 공지사항 게시판 */}
          <div className="min-w-0 rounded-[2px] border border-border bg-card lg:col-span-2">
            {/* 분류 탭 */}
            <div className="flex flex-wrap items-center gap-x-5 border-b border-border px-5">
              {CATEGORIES.map((item) => {
                const active = item === category
                return (
                  <button
                    key={item}
                    type="button"
                    onClick={() => selectCategory(item)}
                    aria-pressed={active}
                    className={cn(
                      "relative -mb-px border-b-2 py-3.5 text-[13px] transition-colors",
                      active
                        ? "border-navy font-bold text-navy"
                        : "border-transparent font-medium text-muted-foreground hover:text-navy",
                    )}
                  >
                    {item}
                    <span
                      className={cn(
                        "ml-1 font-mono text-[11px] font-normal",
                        active ? "text-teal" : "text-muted-foreground/70",
                      )}
                    >
                      {counts[item] ?? 0}
                    </span>
                  </button>
                )
              })}
            </div>

            {/* 게시글 목록 */}
            <div className="overflow-x-auto">
              <table className="w-full table-fixed border-collapse text-left">
                <thead>
                  <tr className="border-b border-border bg-secondary/70 text-[11px] text-muted-foreground">
                    <th
                      scope="col"
                      className="hidden w-[60px] px-3 py-2.5 text-center font-semibold md:table-cell"
                    >
                      번호
                    </th>
                    <th
                      scope="col"
                      className="hidden w-[66px] px-3 py-2.5 text-center font-semibold sm:table-cell"
                    >
                      분류
                    </th>
                    <th scope="col" className="px-4 py-2.5 font-semibold sm:px-3">
                      제목
                    </th>
                    <th
                      scope="col"
                      className="hidden w-[150px] px-3 py-2.5 font-semibold xl:table-cell"
                    >
                      담당부서
                    </th>
                    <th
                      scope="col"
                      className="hidden w-[92px] px-3 py-2.5 text-center font-semibold sm:table-cell"
                    >
                      등록일
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((notice) => (
                    <tr
                      key={notice.id}
                      className="border-b border-border last:border-b-0 hover:bg-accent/70"
                    >
                      <td className="hidden px-3 py-3.5 text-center align-middle md:table-cell">
                        {notice.pinned ? (
                          <span className="text-[12px] font-bold text-navy">
                            공지
                          </span>
                        ) : (
                          <span className="font-mono text-[12px] text-muted-foreground">
                            {notice.no}
                          </span>
                        )}
                      </td>
                      <td className="hidden px-3 py-3.5 text-center text-[12px] text-muted-foreground sm:table-cell">
                        {notice.category}
                      </td>
                      <td className="px-4 py-3 sm:px-3">
                        <button
                          type="button"
                          onClick={() => setOpenId(notice.id)}
                          className="group block w-full text-left"
                        >
                          <span
                            title={notice.title}
                            className="block truncate text-[13px] font-medium text-navy group-hover:text-teal group-hover:underline sm:text-[14px]"
                          >
                            {notice.title}
                          </span>
                          <span className="mt-1 flex items-center gap-1.5 text-[11px] text-muted-foreground sm:hidden">
                            {notice.pinned && (
                              <span className="border border-navy/20 bg-secondary px-1 py-px font-semibold text-navy">
                                공지
                              </span>
                            )}
                            <span className="font-semibold text-teal">
                              {notice.category}
                            </span>
                            <span className="font-mono">{notice.date}</span>
                          </span>
                        </button>
                      </td>
                      <td className="hidden truncate px-3 py-3.5 text-[12px] text-muted-foreground xl:table-cell">
                        {notice.department}
                      </td>
                      <td className="hidden whitespace-nowrap px-3 py-3.5 text-center font-mono text-[12px] text-muted-foreground sm:table-cell">
                        {notice.date}
                      </td>
                    </tr>
                  ))}
                  {rows.length === 0 && (
                    <tr>
                      <td
                        colSpan={5}
                        className="px-4 py-12 text-center text-[13px] text-muted-foreground"
                      >
                        등록된 공지사항이 없습니다.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            {/* 페이지 이동 */}
            <div className="flex items-center justify-between gap-4 border-t border-border px-5 py-3">
              <p className="text-xs text-muted-foreground">
                전체{" "}
                <span className="font-semibold text-navy">
                  {filtered.length}
                </span>
                건
                <span className="mx-1.5 text-border">|</span>
                {currentPage} / {totalPages} 페이지
              </p>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  disabled={currentPage === 1}
                  onClick={() => setPage(currentPage - 1)}
                  aria-label="이전 페이지"
                  className={pagerButtonClass}
                >
                  <ChevronLeft aria-hidden="true" className="h-4 w-4" />
                </button>
                {Array.from({ length: totalPages }, (_, index) => index + 1).map(
                  (pageNumber) => (
                    <button
                      key={pageNumber}
                      type="button"
                      onClick={() => setPage(pageNumber)}
                      aria-label={`${pageNumber} 페이지`}
                      aria-current={
                        pageNumber === currentPage ? "page" : undefined
                      }
                      className={cn(
                        "h-7 w-7 border text-xs font-medium transition-colors",
                        pageNumber === currentPage
                          ? "border-navy bg-navy text-navy-foreground"
                          : "border-border bg-card text-navy hover:border-teal hover:text-teal",
                      )}
                    >
                      {pageNumber}
                    </button>
                  ),
                )}
                <button
                  type="button"
                  disabled={currentPage === totalPages}
                  onClick={() => setPage(currentPage + 1)}
                  aria-label="다음 페이지"
                  className={pagerButtonClass}
                >
                  <ChevronRight aria-hidden="true" className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>

          {/* 학사일정 */}
          <AcademicCalendar />
        </div>
      </div>

      {selected && (
        <NoticeModal
          notice={selected}
          previous={previous}
          next={next}
          onClose={closeModal}
          onSelect={setOpenId}
        />
      )}
    </section>
  )
}
