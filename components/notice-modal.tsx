"use client"

import { useEffect, useRef } from "react"
import { ChevronDown, ChevronUp, X } from "lucide-react"
import type { Notice } from "@/lib/data"
import { cn } from "@/lib/utils"

type NoticeModalProps = {
  notice: Notice
  previous?: Notice
  next?: Notice
  onClose: () => void
  onSelect: (id: string) => void
}

function renderWithLinks(text: string) {
  const parts = text.split(/(https?:\/\/[^\s)]+)/g)
  return parts.map((part, index) =>
    /^https?:\/\//.test(part) ? (
      <a
        key={index}
        href={part}
        target="_blank"
        rel="noopener noreferrer"
        className="font-semibold text-teal underline underline-offset-2 transition-colors hover:text-navy break-all"
      >
        {part}
      </a>
    ) : (
      part
    )
  )
}

function BodyLine({ line }: { line: string }) {
  if (line.startsWith("※")) {
    return (
      <p className="mt-2 text-[13px] leading-6 text-muted-foreground">
        {renderWithLinks(line)}
      </p>
    )
  }
  if (line.startsWith("·")) {
    return (
      <p className="mt-1 pl-4 text-[14px] leading-6 text-navy/85">
        {renderWithLinks(line)}
      </p>
    )
  }
  if (line.startsWith("○")) {
    return (
      <p className="mt-2 text-[14px] leading-7 text-navy">
        {renderWithLinks(line)}
      </p>
    )
  }
  if (line.startsWith("붙임")) {
    return (
      <p className="mt-5 border-t border-border pt-4 text-[13px] leading-6 text-navy/85">
        {renderWithLinks(line)}
      </p>
    )
  }
  return <p className="text-[14px] leading-7 text-navy">{renderWithLinks(line)}</p>
}

export function NoticeModal({
  notice,
  previous,
  next,
  onClose,
  onSelect,
}: NoticeModalProps) {
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    closeRef.current?.focus()
  }, [notice.id])

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose()
    }
    window.addEventListener("keydown", onKey)
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"
    return () => {
      window.removeEventListener("keydown", onKey)
      document.body.style.overflow = previousOverflow
    }
  }, [onClose])

  return (
    <div
      role="presentation"
      onClick={onClose}
      className="fixed inset-0 z-[70] flex items-end justify-center bg-navy/70 sm:items-center sm:p-6"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="notice-title"
        onClick={(event) => event.stopPropagation()}
        className="flex max-h-[92vh] w-full max-w-2xl flex-col rounded-[2px] bg-card text-card-foreground sm:max-h-[85vh]"
      >
        {/* 모달 상단 바 */}
        <div className="flex items-center justify-between bg-navy px-5 py-3 text-navy-foreground">
          <p className="text-xs font-semibold tracking-widest text-teal">
            학사공지
          </p>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="공지사항 닫기"
            className="inline-flex h-7 w-7 items-center justify-center text-navy-foreground/70 transition-colors hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* 본문 */}
        <div className="overflow-y-auto px-5 py-5 sm:px-7 sm:py-6">
          <p className="text-[11px] font-semibold text-teal">
            {notice.category}
          </p>
          <h3
            id="notice-title"
            className="mt-1.5 font-serif text-xl font-bold leading-snug text-navy text-balance"
          >
            {notice.title}
          </h3>

          <dl className="mt-4 flex flex-wrap gap-x-5 gap-y-1 border-y border-border py-2.5 text-[12px]">
            <div className="flex gap-1.5">
              <dt className="text-muted-foreground">등록일</dt>
              <dd className="font-medium text-navy">{notice.date}</dd>
            </div>
            <div className="flex gap-1.5">
              <dt className="text-muted-foreground">조회</dt>
              <dd className="font-mono text-navy">
                {notice.views.toLocaleString()}
              </dd>
            </div>
            <div className="flex gap-1.5">
              <dt className="text-muted-foreground">담당부서</dt>
              <dd className="font-medium text-navy">{notice.department}</dd>
            </div>
          </dl>

          <div className="mt-5">
            {notice.body.map((line, index) => (
              <BodyLine key={`${notice.id}-${index}`} line={line} />
            ))}
          </div>

          {/* 이전 글 / 다음 글 */}
          <div className="mt-7 flex flex-col border-t border-border">
            <button
              type="button"
              disabled={!previous}
              onClick={() => previous && onSelect(previous.id)}
              className="group flex items-baseline gap-3 border-b border-border py-2.5 text-left disabled:cursor-default"
            >
              <span className="flex w-14 shrink-0 items-center gap-0.5 text-[11px] font-semibold text-muted-foreground">
                <ChevronUp aria-hidden="true" className="h-3.5 w-3.5" />
                이전 글
              </span>
              {previous ? (
                <span className="min-w-0 truncate text-[13px] text-navy group-hover:text-teal group-hover:underline">
                  {previous.title}
                </span>
              ) : (
                <span className="text-[13px] text-muted-foreground">
                  이전 글이 없습니다.
                </span>
              )}
            </button>
            <button
              type="button"
              disabled={!next}
              onClick={() => next && onSelect(next.id)}
              className="group flex items-baseline gap-3 py-2.5 text-left disabled:cursor-default"
            >
              <span className="flex w-14 shrink-0 items-center gap-0.5 text-[11px] font-semibold text-muted-foreground">
                <ChevronDown aria-hidden="true" className="h-3.5 w-3.5" />
                다음 글
              </span>
              {next ? (
                <span className="min-w-0 truncate text-[13px] text-navy group-hover:text-teal group-hover:underline">
                  {next.title}
                </span>
              ) : (
                <span className="text-[13px] text-muted-foreground">
                  다음 글이 없습니다.
                </span>
              )}
            </button>
          </div>
        </div>

        {/* 하단 바 */}
        <div className="flex items-center justify-between gap-4 border-t border-border px-5 py-3 sm:px-7">
          <p className="text-[11px] text-muted-foreground">
            오타쿠대학교 학사공지
          </p>
          <button
            type="button"
            onClick={onClose}
            className="h-9 min-w-[84px] border border-navy bg-navy px-4 text-[13px] font-semibold text-navy-foreground transition-colors hover:border-teal hover:bg-teal"
          >
            닫기
          </button>
        </div>
      </div>
    </div>
  )
}
