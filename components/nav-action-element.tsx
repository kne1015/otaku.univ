"use client"

import type { ReactNode } from "react"
import type { NavAction } from "@/lib/nav"
import { filterNotices, openNoticeModal, openSearchOverlay } from "@/lib/nav-actions"

type NavActionElementProps = {
  action: NavAction
  className?: string
  onDone?: () => void
  children: ReactNode
  title?: string
}

/**
 * 메뉴 항목 하나를 의미에 맞는 요소로 렌더링한다.
 * 앵커는 실제 <a href="#...">, 외부 링크는 새 창 <a>, 나머지는 <button>.
 */
export function NavActionElement({
  action,
  className,
  onDone,
  children,
  title,
}: NavActionElementProps) {
  if (action.type === "anchor") {
    return (
      <a href={action.href} title={title} className={className} onClick={() => onDone?.()}>
        {children}
      </a>
    )
  }

  if (action.type === "link") {
    return (
      <a
        href={action.href}
        title={title}
        target="_blank"
        rel="noopener noreferrer"
        className={className}
        onClick={() => onDone?.()}
      >
        {children}
      </a>
    )
  }

  if (action.type === "filter-notice") {
    return (
      <a
        href={action.href ?? "#notices"}
        title={title}
        className={className}
        onClick={() => {
          filterNotices(action.category)
          onDone?.()
        }}
      >
        {children}
      </a>
    )
  }

  if (action.type === "notice") {
    return (
      <button
        type="button"
        title={title}
        className={className}
        onClick={() => {
          openNoticeModal(action.id)
          onDone?.()
        }}
      >
        {children}
      </button>
    )
  }

  return (
    <button
      type="button"
      title={title}
      className={className}
      onClick={() => {
        onDone?.()
        openSearchOverlay()
      }}
    >
      {children}
    </button>
  )
}
