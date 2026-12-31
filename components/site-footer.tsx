"use client"

import { useState, type ChangeEvent } from "react"
import { ExternalLink, RotateCcw } from "lucide-react"
import { YoutubeIcon } from "@/components/youtube-icon"
import { InstagramIcon } from "@/components/instagram-icon"
import { PolicyModal } from "@/components/policy-modal"
import { TwitterIcon } from "@/components/twitter-icon"
import { UniversityCrest } from "@/components/university-crest"
import { departments, legalDocuments, type LegalDocument } from "@/lib/data"
import { LOUNGE_URL, TIMETABLE_URL } from "@/lib/nav"
import { openPopupZone } from "@/lib/nav-actions"

const relatedSites: {
  group: string
  items: { label: string; href: string }[]
}[] = [
  {
    group: "교내 시스템",
    items: [
      { label: "학사정보시스템 (수강신청)", href: TIMETABLE_URL },
      { label: "오타쿠대학교 라운지 (네이버 카페)", href: LOUNGE_URL },
    ],
  },
  {
    group: "공식 채널",
    items: [
      { label: "인스타그램 @otaku.univ", href: "https://instagram.com/otaku.univ" },
      { label: "유튜브 @오타쿠대학교", href: "https://youtube.com/@오타쿠대학교" },
      { label: "X @otakuuniv", href: "https://x.com/otakuuniv" },
    ],
  },
]

const siteMap: {
  heading: string
  links: { label: string; href: string; external?: boolean }[]
}[] = [
  {
    heading: "대학 안내",
    links: [
      { label: "대학소개", href: "#about" },
      { label: "단과대학·학과", href: "#colleges" },
      { label: "교수진", href: "#faculty" },
      { label: "개설강좌", href: "#courses" },
      { label: "오타쿠대학교 소식", href: "#news" },
    ],
  },
  {
    heading: "학사 안내",
    links: [
      { label: "학사공지", href: "#notices" },
      { label: "학사일정", href: "#calendar" },
      { label: "수강신청", href: TIMETABLE_URL, external: true },
      { label: "부서별 안내", href: "#departments" },
    ],
  },
]

export function SiteFooter() {
  const [openDoc, setOpenDoc] = useState<LegalDocument | null>(null)

  const handleRelatedChange = (event: ChangeEvent<HTMLSelectElement>) => {
    const href = event.target.value
    if (href) window.open(href, "_blank", "noopener,noreferrer")
    event.target.value = ""
  }

  return (
    <footer id="sitemap" className="scroll-mt-28 bg-navy text-navy-foreground">
      {/* 사이트맵 */}
      <div className="border-b border-white/10">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-14">
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1.3fr]">
            {/* Brand */}
            <div>
              <div className="flex items-center gap-3">
                <UniversityCrest className="h-10 w-10" />
                <div className="leading-tight">
                  <p className="font-serif text-base font-bold">오타쿠대학교</p>
                  <p className="text-[10px] font-medium tracking-[0.18em] text-teal">
                    OTAKU UNIVERSITY
                  </p>
                </div>
              </div>
              <p className="mt-4 text-[13px] leading-relaxed text-navy-foreground/65">
                Veritas in Otaku
                <br />
                세상의 모든 덕질이 학문이 되는 곳
              </p>
              <p className="mt-4 text-[13px] text-navy-foreground/70">
                총장: 라보멤 (Labmem)
              </p>
              <p className="text-[13px] text-navy-foreground/70">
                미래 가젯 연구소 · Future Gadget Lab
              </p>
            </div>

            {/* 사이트맵 열 */}
            {siteMap.map((column) => (
              <div key={column.heading}>
                <h3 className="mb-4 text-[13px] font-bold tracking-wide text-navy-foreground/85">
                  {column.heading}
                </h3>
                <ul className="flex flex-col gap-3">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        {...(link.external
                          ? { target: "_blank", rel: "noopener noreferrer" }
                          : {})}
                        className="inline-flex items-center gap-1 text-[13px] text-navy-foreground/80 transition-colors hover:text-teal"
                      >
                        {link.label}
                        {link.external && (
                          <ExternalLink
                            aria-hidden="true"
                            className="h-3 w-3"
                          />
                        )}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            {/* 공식 채널 */}
            <div>
              <h3 className="mb-4 text-[13px] font-bold tracking-wide text-navy-foreground/85">
                공식 채널
              </h3>
              <ul className="flex flex-col gap-3">
                <li>
                  <a
                    href="https://instagram.com/otaku.univ"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-[13px] text-navy-foreground/80 transition-colors hover:text-teal"
                  >
                    <InstagramIcon className="h-4 w-4" />
                    @otaku.univ
                  </a>
                </li>
                <li>
                  <a
                    href="https://youtube.com/@오타쿠대학교"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-[13px] text-navy-foreground/80 transition-colors hover:text-teal"
                  >
                    <YoutubeIcon className="h-4 w-4" />
                    @오타쿠대학교
                  </a>
                </li>
                <li>
                  <a
                    href="https://x.com/otakuuniv"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-[13px] text-navy-foreground/80 transition-colors hover:text-teal"
                  >
                    <TwitterIcon className="h-4 w-4" />
                    @otakuuniv
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* 부서별 안내 */}
      <div id="departments" className="scroll-mt-28 border-b border-white/10">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <h3 className="text-[13px] font-bold text-navy-foreground/85">
            부서별 안내
          </h3>
          <ul className="mt-4 grid gap-x-8 gap-y-3.5 sm:grid-cols-2 lg:grid-cols-3">
            {departments.map((department) => (
              <li
                key={department.name}
                className="flex flex-col gap-0.5 border-l border-white/10 pl-3"
              >
                <span className="text-[13px] font-semibold text-navy-foreground/90">
                  {department.name}
                  <span className="ml-2 text-[11px] font-normal text-navy-foreground/55">
                    {department.office}
                  </span>
                </span>
                <span className="text-[12px] text-navy-foreground/60">
                  {department.teams} · 내선 {department.ext}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* 약관 및 저작권 */}
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center divide-x divide-white/15 text-[12px]">
            {legalDocuments.map((doc) => (
              <button
                key={doc.id}
                type="button"
                onClick={() => setOpenDoc(doc)}
                className={
                  doc.id === "privacy"
                    ? "px-3 pl-0 font-bold text-navy-foreground transition-colors hover:text-teal"
                    : "px-3 text-navy-foreground/70 transition-colors hover:text-teal"
                }
              >
                {doc.title}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={openPopupZone}
              className="inline-flex h-9 items-center gap-1.5 border border-white/20 px-3 text-[12px] text-navy-foreground/80 transition-colors hover:border-teal hover:text-teal"
            >
              <RotateCcw aria-hidden="true" className="h-3.5 w-3.5" />
              팝업존 다시 보기
            </button>
            <label htmlFor="related-sites" className="sr-only">
              관련 사이트
            </label>
            <select
              id="related-sites"
              defaultValue=""
              onChange={handleRelatedChange}
              className="h-9 min-w-[190px] cursor-pointer border border-white/20 bg-[#071322] px-3 text-[12px] text-navy-foreground/85 outline-none transition-colors hover:border-teal focus:border-teal"
            >
              <option value="" disabled>
                관련 사이트 바로가기
              </option>
              {relatedSites.map((site) => (
                <optgroup key={site.group} label={site.group}>
                  {site.items.map((item) => (
                    <option key={item.href} value={item.href}>
                      {item.label}
                    </option>
                  ))}
                </optgroup>
              ))}
            </select>
          </div>
        </div>

        <div className="mt-4 flex flex-col gap-1.5 text-[12px] leading-relaxed text-navy-foreground/55">
          <p>
            서울특별시 마포구 오타쿠대학로 1 (본관) · 교내 문의는 부서별 내선 번호를 이용해 주세요.
          </p>
          <p>Copyright &copy; 2026 Otaku University. All rights reserved.</p>
        </div>

        <p className="mt-4 inline-block bg-white/5 px-3 py-1.5 text-[11px] text-navy-foreground/70">
          본 사이트는 가상의 서브컬처 학술 캠퍼스 프로젝트입니다.
        </p>
      </div>

      {openDoc && (
        <PolicyModal doc={openDoc} onClose={() => setOpenDoc(null)} />
      )}
    </footer>
  )
}
