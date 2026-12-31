import { GraduationCap, FlaskConical, BookOpen } from "lucide-react"
import { InstagramIcon } from "@/components/instagram-icon"
import { INSTAGRAM_URL } from "@/lib/nav"

const courses = [
  "보컬로이드역사학개론",
  "MMD 고고학",
  "보컬로이드 노래의 이해",
]

export function FeaturedFaculty() {
  return (
    <section id="faculty" className="scroll-mt-28 bg-navy py-16 text-navy-foreground sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col items-start justify-between gap-4 border-b border-white/20 pb-5 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold tracking-widest text-teal">
              FEATURED FACULTY
            </p>
            <h2 className="mt-2 font-serif text-2xl font-bold sm:text-3xl">
              교수진 소개
            </h2>
            <p className="mt-3 text-sm text-navy-foreground/70">
              서브컬처의 역사와 이론을 이끄는 대표 교원을 소개합니다.
            </p>
          </div>
          <span className="font-mono text-xs text-navy-foreground/50">
            PRESIDENT&apos;S OFFICE
          </span>
        </div>

        <div className="grid border border-white/15 bg-white/[0.03] md:grid-cols-12">
          {/* Portrait */}
          <div className="relative border-b border-white/15 md:col-span-4 md:border-b-0 md:border-r">
            <img
              src="/images/prof-labmem.png"
              alt="라보멤 교수 초상"
              className="h-64 w-full object-cover object-top md:h-full"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-navy/70 to-transparent md:bg-gradient-to-r"
            />
            <span className="absolute left-4 top-4 border border-white/30 bg-navy/70 px-2.5 py-1 font-mono text-[11px] tracking-wider text-white backdrop-blur">
              NO. 01
            </span>
          </div>

          {/* Details */}
          <div className="flex flex-col p-7 md:col-span-8 md:p-10">
            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <h3 className="font-serif text-2xl font-bold">라보멤 교수</h3>
              <p className="text-sm tracking-wide text-teal">Prof. Labmem</p>
            </div>
            <div className="mt-1 h-px w-16 bg-teal" />

            <div className="mt-5 grid gap-2.5 text-sm text-navy-foreground/85 sm:grid-cols-2">
              <p className="flex items-center gap-2">
                <GraduationCap className="h-4 w-4 shrink-0 text-teal" />
                보컬로이드학과 주임교수 / 오타쿠대학교 총장
              </p>
              <p className="flex items-center gap-2">
                <FlaskConical className="h-4 w-4 shrink-0 text-teal" />
                미래 가젯 연구소 (Future Gadget Lab)
              </p>
            </div>

            <blockquote className="mt-6 border-l-2 border-teal pl-4 text-pretty text-sm leading-relaxed text-navy-foreground/75">
              &ldquo;최초의 보컬로이드 탄생부터 MMD 고고학까지, 서브컬처의 역사를
              탐구합니다.&rdquo;
            </blockquote>

            <div className="mt-6">
              <p className="mb-2.5 flex items-center gap-2 text-xs font-semibold tracking-wide text-navy-foreground/60">
                <BookOpen className="h-4 w-4" /> 주요 담당 강좌
              </p>
              <ul className="flex flex-wrap gap-1.5">
                {courses.map((course) => (
                  <li
                    key={course}
                    className="border border-teal/30 bg-teal/10 px-3 py-1 text-xs font-medium text-teal"
                  >
                    {course}
                  </li>
                ))}
              </ul>
            </div>

            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 inline-flex w-fit items-center gap-2 bg-teal px-5 py-2.5 text-sm font-bold text-teal-foreground transition-all hover:brightness-110"
            >
              <InstagramIcon className="h-4 w-4" />
              @otaku.univ
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
