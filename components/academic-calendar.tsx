"use client"

import { useMemo, useState } from "react"
import { CalendarDays, ChevronLeft, ChevronRight } from "lucide-react"
import { semesterCalendars } from "@/lib/data"
import { cn } from "@/lib/utils"

const CAL_YEAR = 2027
const WEEKDAYS = ["일", "월", "화", "수", "목", "금", "토"]

type MonthEvent = {
  day: number
  endDay: number
  label: string
  important?: boolean
  dateText: string
}

function pad2(n: number) {
  return String(n).padStart(2, "0")
}

function parseMonthLabel(text: string) {
  const match = text.match(/(\d{4})\D+(\d{1,2})/)
  if (!match) return null
  return { year: Number(match[1]), month: Number(match[2]) }
}

function buildYearEvents() {
  const byMonth: Record<number, MonthEvent[]> = {}
  semesterCalendars.forEach((semester) => {
    semester.months.forEach((month) => {
      const parsed = parseMonthLabel(month.month)
      if (!parsed || parsed.year !== CAL_YEAR) return
      month.events.forEach((event) => {
        const m = event.date.match(
          /(\d{2})\.(\d{2})(?:\s*(?:[–~-]|부터)\s*(?:(\d{2})\.)?(\d{2}))?/,
        )
        if (!m) return
        const startMonth = Number(m[1])
        if (startMonth !== parsed.month) return
        const day = Number(m[2])
        const endDay = m[4] ? Number(m[4]) : day
        const list = byMonth[parsed.month] ?? []
        list.push({
          day,
          endDay,
          label: event.label,
          important: event.important,
          dateText: event.date,
        })
        byMonth[parsed.month] = list
      })
    })
  })
  return byMonth
}

export function AcademicCalendar() {
  const eventsByMonth = useMemo(buildYearEvents, [])
  const [month, setMonth] = useState(1)

  const firstWeekday = new Date(CAL_YEAR, month - 1, 1).getDay()
  const daysInMonth = new Date(CAL_YEAR, month, 0).getDate()
  const monthEvents = eventsByMonth[month] ?? []

  const dayHasEvent = (day: number) =>
    monthEvents.some((event) => day >= event.day && day <= event.endDay)

  const cells: (number | null)[] = [
    ...Array.from({ length: firstWeekday }, () => null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ]
  while (cells.length % 7 !== 0) cells.push(null)

  const navButtonClass =
    "inline-flex h-8 w-8 items-center justify-center border border-white/20 text-navy-foreground/80 transition-colors hover:border-teal hover:text-teal disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:border-white/20 disabled:hover:text-navy-foreground/80"

  return (
    <div
      id="calendar"
      className="scroll-mt-28 rounded-[2px] border border-navy bg-navy text-navy-foreground"
    >
      <div className="border-b border-white/10 px-5 pb-4 pt-5">
        <div className="flex items-center justify-between gap-3">
          <h3 className="flex items-center gap-2 font-serif text-lg font-bold">
            <CalendarDays aria-hidden="true" className="h-5 w-5 text-teal" />
            학사일정
          </h3>
          <span className="font-mono text-[11px] text-navy-foreground/50">
            {CAL_YEAR}. 1. ~ 12.
          </span>
        </div>

        <div className="mt-4 flex items-center justify-between gap-2 border border-white/15">
          <button
            type="button"
            onClick={() => setMonth((m) => Math.max(1, m - 1))}
            disabled={month === 1}
            aria-label="이전 달"
            className={cn(navButtonClass, "border-0 border-r border-white/15")}
          >
            <ChevronLeft aria-hidden="true" className="h-4 w-4" />
          </button>
          <p className="flex flex-1 items-baseline justify-center gap-1.5" aria-live="polite">
            <span className="font-serif text-lg font-bold text-white">{month}월</span>
            <span className="font-mono text-[11px] text-navy-foreground/50">{CAL_YEAR}</span>
          </p>
          <button
            type="button"
            onClick={() => setMonth((m) => Math.min(12, m + 1))}
            disabled={month === 12}
            aria-label="다음 달"
            className={cn(navButtonClass, "border-0 border-l border-white/15")}
          >
            <ChevronRight aria-hidden="true" className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="px-5 pb-6 pt-5">
        <div className="grid grid-cols-7 gap-y-1 text-center">
          {WEEKDAYS.map((w, i) => (
            <span
              key={w}
              className={cn(
                "pb-1 text-[11px] font-semibold",
                i === 0 ? "text-[#f08a7a]" : i === 6 ? "text-[#7fb4e8]" : "text-navy-foreground/55",
              )}
            >
              {w}
            </span>
          ))}
          {cells.map((day, i) => {
            if (day === null) {
              return <span key={`blank-${i}`} aria-hidden="true" className="h-8" />
            }
            const active = dayHasEvent(day)
            const weekday = i % 7
            return (
              <span
                key={`day-${day}`}
                className={cn(
                  "relative mx-auto flex h-8 w-8 items-center justify-center font-mono text-[12.5px]",
                  active
                    ? "bg-teal font-bold text-teal-foreground"
                    : weekday === 0
                      ? "text-[#f08a7a]/90"
                      : weekday === 6
                        ? "text-[#7fb4e8]/90"
                        : "text-navy-foreground/85",
                )}
                aria-label={active ? `${month}월 ${day}일, 학사일정 있음` : undefined}
              >
                {day}
              </span>
            )
          })}
        </div>

        <div className="mt-5 border-t border-white/10 pt-4">
          {monthEvents.length === 0 ? (
            <p className="text-[13px] text-navy-foreground/55">
              {month}월에는 등록된 학사일정이 없습니다.
            </p>
          ) : (
            <ul className="flex flex-col gap-2.5">
              {monthEvents.map((event) => (
                <li key={`${event.day}-${event.label}`} className="flex gap-3">
                  <span className="w-[100px] shrink-0 whitespace-nowrap pt-px font-mono text-[11px] leading-5 text-navy-foreground/55">
                    {event.dateText}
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
          )}
        </div>

        <p className="mt-4 font-mono text-[10.5px] text-navy-foreground/40">
          {pad2(month)} / 12 · {monthEvents.length} EVENTS
        </p>
      </div>
    </div>
  )
}
