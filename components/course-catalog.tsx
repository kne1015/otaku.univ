import { GraduationCap, ExternalLink, Info } from "lucide-react"
import { TIMETABLE_URL } from "@/lib/nav"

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
          </div>
        </div>

        <div className="flex flex-col items-start gap-6 border border-border bg-card p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div className="max-w-2xl">
            <p className="text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
              오타쿠대학교의 개설 교과목과 학점, 담당교수, 강의시간은 학사정보시스템에서
              확인하고 수강신청할 수 있습니다. 검색과 단과대학별 분류로 과목을 찾아보고,
              시간표가 겹치지 않게 나만의 시간표를 구성해 보세요.
            </p>
            <p className="mt-3 flex items-center gap-1.5 text-xs text-muted-foreground">
              <Info aria-hidden="true" className="h-3.5 w-3.5" />
              2027학년도 1학기 수강신청 · 최대 21학점
            </p>
          </div>
          <a
            href={TIMETABLE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-fit shrink-0 items-center gap-2 bg-teal px-5 py-2.5 text-sm font-bold text-teal-foreground shadow-lg shadow-teal/20 transition-all hover:brightness-110"
          >
            <GraduationCap className="h-4 w-4" />
            수강신청 바로가기
            <ExternalLink aria-hidden="true" className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </section>
  )
}
