"use client"

import { useEffect, useRef } from "react"
import { X } from "lucide-react"
import type { LegalDocument } from "@/lib/data"

type PolicyModalProps = {
  doc: LegalDocument
  onClose: () => void
}

export function PolicyModal({ doc, onClose }: PolicyModalProps) {
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    closeRef.current?.focus()
  }, [])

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
        aria-labelledby="policy-title"
        onClick={(event) => event.stopPropagation()}
        className="flex max-h-[92vh] w-full max-w-2xl flex-col rounded-[2px] bg-card text-card-foreground sm:max-h-[85vh]"
      >
        <div className="flex items-center justify-between bg-navy px-5 py-3 text-navy-foreground">
          <p className="text-xs font-semibold tracking-widest text-teal">
            오타쿠대학교
          </p>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label={`${doc.title} 닫기`}
            className="inline-flex h-7 w-7 items-center justify-center text-navy-foreground/70 transition-colors hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="overflow-y-auto px-5 py-6 sm:px-7">
          <h3
            id="policy-title"
            className="font-serif text-xl font-bold text-navy"
          >
            {doc.title}
          </h3>
          <p className="mt-1 text-[12px] text-muted-foreground">
            {doc.updated}
          </p>

          {doc.intro && (
            <p className="mt-4 text-[13px] leading-6 text-navy/85">
              {doc.intro}
            </p>
          )}

          <div className="mt-5 flex flex-col gap-5">
            {doc.sections.map((section) => (
              <section key={section.heading}>
                <h4 className="text-[13px] font-bold text-navy">
                  {section.heading}
                </h4>
                <div className="mt-1.5 flex flex-col gap-1 text-[13px] leading-6 text-navy/80">
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>

        <div className="border-t border-border px-5 py-3 text-right sm:px-7">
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
