"use client"

import { useEffect } from "react"
import { createPortal } from "react-dom"
import { ChevronRight, X } from "lucide-react"
import { UniversityCrest } from "@/components/university-crest"
import { totalColleges, totalMajors } from "@/lib/data"
import { openNoticeModal } from "@/lib/nav-actions"

const guideLinks: { label: string; description: string; href: string }[] = [
  { label: "About the University", description: "Idea & vision, school at a glance", href: "#about" },
  { label: "Colleges & Departments", description: `${totalColleges} colleges · ${totalMajors} departments`, href: "#colleges" },
  { label: "Featured Faculty", description: "Prof. Labmem, President", href: "#faculty" },
  { label: "Academic Notices", description: "Notice board & announcements", href: "#notices" },
  { label: "Academic Calendar", description: "Spring semester 2027", href: "#calendar" },
  { label: "Course Catalog", description: "Credit · theory · practice", href: "#courses" },
]

export function EnglishGuideModal({
  open,
  onClose,
}: {
  open: boolean
  onClose: () => void
}) {
  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose()
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [open, onClose])

  if (!open || typeof document === "undefined") return null

  return createPortal(
    <div
      role="presentation"
      onClick={onClose}
      className="fixed inset-0 z-[115] flex items-end justify-center bg-navy/75 p-0 sm:items-center sm:p-6"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="english-guide-title"
        onClick={(event) => event.stopPropagation()}
        className="flex max-h-[92vh] w-full max-w-2xl flex-col overflow-hidden rounded-t-[4px] bg-card text-navy sm:rounded-[4px]"
      >
        <div className="flex items-center justify-between gap-4 bg-navy px-5 py-3.5 text-navy-foreground">
          <p className="flex items-center gap-2 text-[11px] font-semibold tracking-[0.18em] text-teal">
            <UniversityCrest className="h-5 w-5" />
            OTAKU UNIVERSITY · ENGLISH GUIDE
          </p>
          <button
            type="button"
            onClick={onClose}
            aria-label="English guide 닫기"
            className="inline-flex h-7 w-7 items-center justify-center text-navy-foreground/70 transition-colors hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="overflow-y-auto px-5 py-6 sm:px-8">
          <p className="text-[11px] font-semibold tracking-widest text-teal">ENGLISH GUIDE</p>
          <h2
            id="english-guide-title"
            className="mt-1.5 font-serif text-2xl font-black leading-tight"
          >
            Veritas in Otaku
          </h2>
          <p className="mt-1 text-sm font-medium text-navy/70">
            Where every fandom becomes a discipline.
          </p>

          <p className="mt-4 text-[13.5px] leading-relaxed text-navy/80">
            Otaku University is a virtual campus that studies subculture as an academic
            field &mdash; from anime, games and vocaloid to virtual streamers,
            tokusatsu and Touhou Project.
          </p>
          <p className="mt-2 text-[13px] leading-relaxed text-muted-foreground">
            This homepage is currently provided in Korean only. An official English
            site is not yet available; this guide offers a quick overview and links
            to the key sections of the Korean site.
          </p>

          <div className="mt-5 border-t border-border pt-5">
            <p className="text-[11px] font-bold tracking-wide text-navy">Quick links</p>
            <ul className="mt-2 grid gap-px overflow-hidden border border-border bg-border sm:grid-cols-2">
              {guideLinks.map((item) => (
                <li key={item.href + item.label} className="bg-card">
                  <a
                    href={item.href}
                    onClick={onClose}
                    className="group flex h-full items-center justify-between gap-3 px-4 py-3 transition-colors hover:bg-accent"
                  >
                    <span className="min-w-0">
                      <span className="block text-[13px] font-semibold text-navy group-hover:text-teal">
                        {item.label}
                      </span>
                      <span className="mt-0.5 block text-[11px] text-muted-foreground">
                        {item.description}
                      </span>
                    </span>
                    <ChevronRight
                      aria-hidden="true"
                      className="h-4 w-4 shrink-0 text-muted-foreground transition-colors group-hover:text-teal"
                    />
                  </a>
                </li>
              ))}
            </ul>
            <button
              type="button"
              onClick={() => {
                onClose()
                openNoticeModal("2027-jeongsi-application")
              }}
              className="mt-3 inline-flex items-center gap-1 text-[12px] font-semibold text-teal hover:underline"
            >
              Admissions 2027 · Jeongsi application notice
              <ChevronRight aria-hidden="true" className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="mt-5 border-t border-border pt-4 text-[12px] leading-relaxed text-muted-foreground">
            <p>
              Address: 1 Otaku Daehak-ro, Mapo-gu, Seoul, Republic of Korea (Main Hall)
            </p>
            <p className="mt-0.5">
              본 홈페이지는 한국어로 제공되며, 공식 영문 사이트는 준비 중입니다.
            </p>
          </div>
        </div>

        <div className="flex items-center justify-between gap-4 border-t border-border px-5 py-3 sm:px-8">
          <p className="text-[11px] text-muted-foreground">Otaku University · Official Portal</p>
          <button
            type="button"
            onClick={onClose}
            className="h-9 border border-navy bg-navy px-4 text-[13px] font-semibold text-navy-foreground transition-colors hover:border-teal hover:bg-teal"
          >
            한국어 페이지로 돌아가기
          </button>
        </div>
      </div>
    </div>,
    document.body,
  )
}
