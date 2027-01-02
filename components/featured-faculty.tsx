import { GraduationCap, FlaskConical, BookOpen, Quote } from "lucide-react"
import { InstagramIcon } from "@/components/instagram-icon"

const courses = [
  "보컬로이드역사학개론",
  "MMD 고고학",
  "보컬로이드 노래의 이해",
]

const presidentMessage = [
  "오타쿠대학교에 오신 여러분을 진심으로 환영합니다.",
  "우리 학교는 흩어져 있던 모든 서브컬쳐 팬들을 하나의 캠퍼스로 모으고 화합하고자 설립된 국내 최초 서브컬쳐 종합 대학입니다. 보컬로이드와 애니메이션, 게임, 특촬물, 굿즈에 이르기까지, 누군가가 진심으로 사랑한 세계라면 그 어떤 장르도 작지 않다고 믿기 때문입니다.",
  "이곳에서 학우 여러분은 자신이 가장 좋아하는 것을 눈치 보지 않고 진지하게 배우고 탐구할 수 있습니다. 그리고 저는 그보다 한 걸음 더 나아가, 나와는 조금 다른 장르를 사랑하는 이웃 학우의 이야기에도 거리낌 없이 귀 기울이고 기꺼이 맞이하는 여러분의 캠퍼스 생활을 기대하고 응원합니다.",
  "최초의 보컬로이드 탄생부터 MMD 고고학까지 이어져 온 저의 작은 탐구가 그러했듯, 여러분의 애정이 이곳에서 새로운 배움과 연결로 피어나길 바랍니다. 좋아하는 마음을 부끄러워하지 않는 모든 이들을 위해, 오타쿠대학교의 문은 언제나 열려 있습니다.",
]

export function FeaturedFaculty() {
  return (
    <section id="faculty" className="scroll-mt-28 bg-navy py-16 text-navy-foreground sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 border-b border-white/20 pb-4">
          <h2 className="font-serif text-2xl font-bold sm:text-3xl">
            총장소개
          </h2>
        </div>

        <div className="border border-white/15 bg-white/[0.03]">
          <div className="grid md:grid-cols-12">
            {/* Portrait */}
            <div className="relative border-b border-white/15 md:col-span-4 md:border-b-0 md:border-r">
              <img
                src="/images/prof-labmem.png"
                alt="라보멤 교수 초상"
                className="h-64 w-full object-cover object-top sm:h-80 md:h-full"
              />
            </div>

            {/* Details */}
            <div className="flex flex-col justify-center p-7 md:col-span-8 md:p-10">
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
                href="https://instagram.com/oshmkufa.2010"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-7 inline-flex w-fit items-center gap-2 bg-teal px-5 py-2.5 text-sm font-bold text-teal-foreground transition-all hover:brightness-110"
              >
                <InstagramIcon className="h-4 w-4" />
                @oshmkufa.2010
              </a>
            </div>
          </div>

          {/* President's message */}
          <div className="border-t border-white/15 p-7 md:p-10">
            <p className="flex items-center gap-2 text-xs font-semibold tracking-wide text-navy-foreground/60">
              <Quote className="h-4 w-4 text-teal" /> 총장의 말
            </p>

            <div className="mt-5 max-w-3xl space-y-3 text-pretty text-[15px] leading-relaxed text-navy-foreground/85 sm:leading-7">
              {presidentMessage.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-7 flex items-center justify-end gap-3 font-serif text-sm font-semibold tracking-wide text-navy-foreground sm:text-base">
              <span aria-hidden="true" className="h-px w-8 bg-teal" />
              <p>오타쿠대학교 총장 라보멤 올림</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
