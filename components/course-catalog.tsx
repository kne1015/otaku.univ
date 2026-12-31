import { GraduationCap, Info } from "lucide-react"
import { courses, type Course } from "@/lib/data"
import { cn } from "@/lib/utils"

const typeStyles: Record<Course["type"], string> = {
  전공필수: "bg-navy text-navy-foreground",
  전공선택: "bg-teal/15 text-teal",
  전공심화: "bg-accent text-navy",
  교양: "bg-muted text-muted-foreground",
}

export function CourseCatalog() {
  return (
    <section id="courses" className="scroll-mt-28 border-b border-border bg-background py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col items-start justify-between gap-4 border-b-2 border-navy pb-5 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold tracking-widest text-teal">
              COURSE CATALOG
            </p>
            <h2 className="mt-2 font-serif text-2xl font-bold text-foreground sm:text-3xl">
              주요 개설 강좌
            </h2>
            <p className="mt-3 flex items-center gap-1.5 text-sm text-muted-foreground">
              <Info className="h-4 w-4" />
              학점시수 표기 · 학점–이론–실습
            </p>
          </div>
          <a
            href="https://otaku-timetable.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-teal px-5 py-2.5 text-sm font-bold text-teal-foreground shadow-lg shadow-teal/20 transition-all hover:brightness-110"
          >
            <GraduationCap className="h-4 w-4" />
            수강신청 바로가기
          </a>
        </div>

        <div className="grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {courses.map((course, i) => (
            <article
              key={course.title}
              className="group relative flex flex-col justify-between bg-card p-5 transition-colors hover:bg-secondary/60"
            >
              <span
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-0.5 scale-x-0 bg-teal transition-transform duration-300 group-hover:scale-x-100"
              />
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={cn(
                      "inline-block px-2.5 py-0.5 text-xs font-semibold",
                      typeStyles[course.type],
                    )}
                  >
                    {course.type}
                  </span>
                  <span
                    aria-hidden="true"
                    className="font-mono text-[11px] text-muted-foreground/60"
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="mt-3 font-serif text-lg font-bold leading-snug text-card-foreground text-balance">
                  {course.title}
                </h3>
                {course.note && (
                  <p className="mt-2 text-xs font-medium text-destructive">
                    {course.note}
                  </p>
                )}
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-border pt-3.5">
                <span className="text-xs text-muted-foreground">학점시수</span>
                <span className="font-mono text-lg font-bold tracking-wider text-teal">
                  {course.credits}
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
