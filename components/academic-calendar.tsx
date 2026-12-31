"use client"

import { useState } from "react"
import { CalendarDays } from "lucide-react"
import { semesterCalendars } from "@/lib/data"
import { cn } from "@/lib/utils"

const DEFAULT_SEMESTER = "2027-1"

export function AcademicCalendar() {
  const [activeId, setActiveId] = useState(DEFAULT_SEMESTER)
  const semester =
    semesterCalendars.find((item) => item.id === activeId) ?? semesterCalendars[0]

  return (
    <div
      id="calendar"
      className="scroll-mt-24 rounded-[2px] border border-navy bg-navy text-navy-foreground"
    >
      <div className="border-b border-white/10 px-5 pb-4 pt-5">
        <div className="flex items-center justify-between gap-3">
          <h3 className="flex items-center gap-2 font-serif text-lg font-bold">
            <CalendarDays aria-hidden="true" className="h-5 w-5 text-teal" />
            학사일정
          </h3>
          <span className="font-mono text-[11px] text-navy-foreground/50">
            {semester.note}
          </span>
        </div>

        <div
          role="tablist"
          aria-label="학기 선택"
          className={cn("mt-4 grid border border-white/15", semesterCalendars.length > 1 ? "grid-cols-2" : "grid-cols-1")}
        >
          {semesterCalendars.map((item) => {
            const selected = item.id === activeId
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveId(item.id)}
                className={cn(
                  "h-9 text-xs font-semibold transition-colors",
                  selected
                    ? "bg-teal text-teal-foreground"
                    : "text-navy-foreground/65 hover:bg-white/5 hover:text-navy-foreground",
                )}
              >
                {item.label}
              </button>
            )
          })}
        </div>
      </div>

      <div role="tabpanel" className="px-5 pb-6 pt-5">
        <div className="flex flex-col gap-5">
          {semester.months.map((month) => (
            <div key={month.month}>
              <p className="flex items-center gap-3 text-[11px] font-bold tracking-wide text-teal">
                <span className="font-mono">{month.month}</span>
                <span aria-hidden="true" className="h-px flex-1 bg-white/10" />
              </p>
              <ul className="mt-2.5 flex flex-col gap-2.5">
                {month.events.map((event) => (
                  <li key={event.label} className="flex gap-3">
                    <span className="w-[100px] shrink-0 whitespace-nowrap pt-px font-mono text-[11px] leading-5 text-navy-foreground/55">
                      {event.date}
                    </span>
                    <span
                      className={cn(
                        "text-[13px] leading-5",
                        event.important
                          ? "font-semibold text-white"
                          : "text-navy-foreground/85",
                      )}
                    >
                      {event.label}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
