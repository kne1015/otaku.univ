"use client"

import { useEffect, useState } from "react"
import { ExternalLink, MapPin, Maximize2, X } from "lucide-react"

const TAKUMI_CHZZK_URL = "https://chzzk.naver.com/0fef560cee186c77f7e276ef61ea9e86"

const facilityGroups = [
  {
    label: "행정 · 도서관",
    items: "대학본부 · 입학본부 · 도서관(본관, 바게트관) · 산학협력관",
  },
  {
    label: "단과대학",
    items:
      "애니메이션대학(1~4호관) · 음성합성엔진대학 · 게임대학 · 버츄얼대학 · 아동만화대학 · TCG대학 · 특촬물대학 · 서브컬처문학대학 · 서브컬쳐굿즈대학 · Jpop대학 · 동방프로젝트대학",
  },
  {
    label: "학생 · 문화시설",
    items:
      "제1·2학생회관(학생식당) · 학생생활관 · 콘서트홀 · 노천극장 · 동아리회관 · 박물관 · 오와콘 추모관 · 서점 · 기념품샵",
  },
]

export function CampusMap() {
  const [zoomed, setZoomed] = useState(false)

  useEffect(() => {
    if (!zoomed) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setZoomed(false)
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [zoomed])

  return (
    <section
      id="campus"
      className="scroll-mt-28 border-b border-border bg-card py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col items-start justify-between gap-2 border-b-2 border-navy pb-4 sm:flex-row sm:items-end">
          <h2 className="font-serif text-2xl font-bold text-foreground sm:text-3xl">
            캠퍼스 안내
          </h2>
          <p className="flex items-center gap-1.5 text-sm text-muted-foreground">
            <MapPin aria-hidden="true" className="h-4 w-4 text-teal" />
            서울특별시 마포구 오타쿠대학로 1 (본관)
          </p>
        </div>

        <div className="grid items-start gap-8 lg:grid-cols-12">
          {/* 캠퍼스맵 */}
          <div className="lg:col-span-7">
            <button
              type="button"
              onClick={() => setZoomed(true)}
              aria-label="오타쿠대학교 캠퍼스맵 크게 보기"
              className="group relative block w-full overflow-hidden border border-border bg-background text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-teal"
            >
              <img
                src="/images/campus-map.jpg"
                alt="오타쿠대학교 캠퍼스맵 — 도서관(바게트관·본관), 학생생활관, 콘서트홀, 단과대학관, 노천극장, 오와콘 추모관 등 안내"
                className="w-full object-cover transition-transform duration-300 group-hover:scale-[1.01]"
              />
              <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 border border-white/25 bg-navy/85 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur">
                <Maximize2 aria-hidden="true" className="h-3.5 w-3.5" />
                크게 보기
              </span>
            </button>
            <p className="mt-2.5 text-xs text-muted-foreground">
              지도를 클릭하면 전체 화면으로 크게 확인할 수 있습니다.
            </p>
          </div>

          {/* 마스코트 타쿠미 + 시설 안내 */}
          <div className="flex flex-col gap-5 lg:col-span-5">
            <div className="border border-sky-200 bg-sky-50/60 p-5 sm:p-6">
              <div className="flex items-end gap-4">
                <img
                  src="/images/mascot-takumi.png"
                  alt="오타쿠대학교 공식 마스코트 타쿠미"
                  className="h-28 w-28 shrink-0 object-contain sm:h-32 sm:w-32"
                />
                <div className="min-w-0 pb-1">
                  <p className="text-[11px] font-bold tracking-wide text-sky-700">
                    공식 마스코트 · 버튜버
                  </p>
                  <h3 className="mt-1 font-serif text-xl font-bold text-navy">
                    타쿠미
                  </h3>
                  <a
                    href={TAKUMI_CHZZK_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center gap-1.5 bg-navy px-3.5 py-2 text-xs font-bold text-white transition-colors hover:bg-teal"
                  >
                    치지직 채널 바로가기
                    <ExternalLink aria-hidden="true" className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
              <p className="mt-3.5 border-t border-sky-200/80 pt-3 text-xs leading-relaxed text-muted-foreground">
                우파루파 별에서 지구 오타쿠들의 열정을 보러 왔다가 총장 동상을 부순 뒤, 수리비를 갚기 위해 마스코트 겸 버튜버로 활동하고 있습니다.
              </p>
            </div>

            <div className="border border-border bg-background p-5 sm:p-6">
              <h3 className="text-sm font-bold text-navy">주요 시설 안내</h3>
              <dl className="mt-4 divide-y divide-border text-[13px]">
                {facilityGroups.map((group) => (
                  <div key={group.label} className="py-3 first:pt-0 last:pb-0">
                    <dt className="font-semibold text-foreground">{group.label}</dt>
                    <dd className="mt-1 leading-relaxed text-muted-foreground">
                      {group.items}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </div>

      {/* 확대 모달 */}
      {zoomed && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="오타쿠대학교 캠퍼스맵 확대 보기"
          className="fixed inset-0 z-50 flex items-center justify-center bg-navy/85 p-4 backdrop-blur-sm"
          onClick={() => setZoomed(false)}
        >
          <div
            className="relative max-h-[92vh] max-w-4xl overflow-auto border border-white/20 bg-card"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="sticky top-0 flex items-center justify-between border-b border-border bg-navy px-4 py-2.5 text-white">
              <span className="text-xs font-semibold">
                오타쿠대학교 캠퍼스맵
              </span>
              <button
                type="button"
                onClick={() => setZoomed(false)}
                aria-label="확대 창 닫기"
                className="inline-flex h-7 w-7 items-center justify-center text-white/80 transition-colors hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <img
              src="/images/campus-map.jpg"
              alt="오타쿠대학교 캠퍼스맵 확대 이미지"
              className="block h-auto w-full"
            />
          </div>
        </div>
      )}
    </section>
  )
}
