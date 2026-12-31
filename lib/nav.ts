import { colleges, type NoticeCategory } from "./data"

export const TIMETABLE_URL = "https://otaku-timetable.vercel.app/"
export const INSTAGRAM_URL = "https://instagram.com/otaku.univ"
export const YOUTUBE_URL = "https://youtube.com/@오타쿠대학교"
export const X_URL = "https://x.com/otakuuniv"

/**
 * 메가메뉴·모바일 메뉴·통합검색이 함께 쓰는 메뉴 동작.
 * - anchor: 페이지 안의 위치로 이동
 * - link: 외부(새 창) 링크
 * - notice: 학사공지 본문 모달 열기
 * - filter-notice: 학사공지 게시판의 분류 탭을 바꾸고 이동
 * - search: 통합검색 열기
 */
export type NavAction =
  | { type: "anchor"; href: string }
  | { type: "link"; href: string }
  | { type: "notice"; id: string }
  | { type: "filter-notice"; category: NoticeCategory; href?: string }
  | { type: "search" }

export type NavLink = {
  label: string
  meta?: string
  action: NavAction
}

export type NavColumn = {
  heading: string
  links: NavLink[]
}

export type MegaMenu = {
  id: string
  label: string
  eyebrow: string
  heading: string
  description: string
  entry: { label: string; action: NavAction }
  columns: NavColumn[]
}

const anchor = (href: string): NavAction => ({ type: "anchor", href })
const link = (href: string): NavAction => ({ type: "link", href })
const notice = (id: string): NavAction => ({ type: "notice", id })
const filter = (category: NoticeCategory): NavAction => ({
  type: "filter-notice",
  category,
  href: "#notices",
})

const collegeLinks: NavLink[] = colleges.map((college, index) => ({
  label: college.name,
  meta: `${college.majors.length}개 학과`,
  action: anchor(`#college-${index}`),
}))

export const megaMenus: MegaMenu[] = [
  {
    id: "about",
    label: "대학소개",
    eyebrow: "ABOUT OTAKU UNIVERSITY",
    heading: "덕질을 학문으로,\n열정을 학위로.",
    description:
      "서브컬쳐를 학문으로 진지하게 연구하는 가상의 캠퍼스, 오타쿠대학교를 소개합니다.",
    entry: { label: "대학소개 보기", action: anchor("#about") },
    columns: [
      {
        heading: "대학 안내",
        links: [
          { label: "오타쿠대학교 소개", meta: "ABOUT", action: anchor("#about") },
          { label: "이념·비전", meta: "Veritas in Otaku", action: anchor("#about-vision") },
          { label: "학교 현황", meta: "11개 단과대학 · 230개 학과", action: anchor("#about-status") },
          { label: "교표·상징", meta: "교표와 교훈", action: anchor("#about-symbol") },
        ],
      },
      {
        heading: "총장·교수진",
        links: [
          { label: "총장 인사말", meta: "라보멤 총장", action: anchor("#faculty") },
          { label: "교수진 소개", meta: "FEATURED FACULTY", action: anchor("#faculty") },
          { label: "부서별 안내", meta: "교무처 · 학생지원처 등", action: anchor("#departments") },
          { label: "캠퍼스 안내", meta: "오타쿠 캠퍼스", action: anchor("#top") },
        ],
      },
      {
        heading: "바로가기",
        links: [
          { label: "학사공지", meta: "공지사항 게시판", action: anchor("#notices") },
          { label: "학사일정", meta: "2027학년도 1학기", action: anchor("#calendar") },
          { label: "수강신청(학사정보시스템)", meta: "새 창 열림", action: link(TIMETABLE_URL) },
          { label: "오타쿠대학교 소식", meta: "CAMPUS NEWS", action: anchor("#news") },
        ],
      },
    ],
  },
  {
    id: "colleges",
    label: "단과대학·학과",
    eyebrow: "COLLEGES & DEPARTMENTS",
    heading: "11개 단과대학,\n230개 학과.",
    description:
      "보컬로이드부터 TCG, 동방프로젝트까지 — 모든 최애가 하나의 학문 분야가 됩니다.",
    entry: { label: "전체 단과대학 보기", action: anchor("#colleges") },
    columns: [
      {
        heading: "단과대학",
        links: collegeLinks,
      },
      {
        heading: "학과 안내",
        links: [
          { label: "전체 학과 목록", meta: "230개 학과", action: anchor("#colleges") },
          { label: "학과 검색", meta: "통합검색 열기", action: { type: "search" } },
          { label: "개설강좌(수강편람)", meta: "학점–이론–실습", action: anchor("#courses") },
          { label: "교수진 소개", meta: "FEATURED FACULTY", action: anchor("#faculty") },
        ],
      },
      {
        heading: "함께 보기",
        links: [
          { label: "학사공지", meta: "공지사항 게시판", action: anchor("#notices") },
          { label: "학사일정", meta: "2027학년도 1학기", action: anchor("#calendar") },
          { label: "수강신청(학사정보시스템)", meta: "새 창 열림", action: link(TIMETABLE_URL) },
          { label: "오타쿠대학교 소식", meta: "CAMPUS NEWS", action: anchor("#news") },
        ],
      },
    ],
  },
  {
    id: "academics",
    label: "입학·학사",
    eyebrow: "ADMISSIONS & ACADEMICS",
    heading: "입학·학사 안내,\n한곳에서.",
    description:
      "2027학년도 입학 전형과 학사 일정, 수강신청·장학 안내를 확인하세요.",
    entry: { label: "학사공지 보기", action: anchor("#notices") },
    columns: [
      {
        heading: "입학",
        links: [
          { label: "입학 공지", meta: "입학 분류 공지 모아보기", action: filter("입학") },
          { label: "2027학년도 정시모집 원서접수", meta: "2027. 1. 4. ~ 1. 7.", action: notice("2027-jeongsi-application") },
          { label: "2027학년도 수시 합격자 발표", meta: "입학관리본부", action: notice("2027-susi-first-round") },
          { label: "2027학년도 1학기 재입학 신청", meta: "~ 2027. 1. 8.", action: notice("2027-1-readmission") },
        ],
      },
      {
        heading: "학사",
        links: [
          { label: "학사공지", meta: "공지사항 게시판", action: anchor("#notices") },
          { label: "학사일정", meta: "2027학년도 1학기", action: anchor("#calendar") },
          { label: "수강신청(학사정보시스템)", meta: "새 창 열림", action: link(TIMETABLE_URL) },
          { label: "개설강좌(수강편람)", meta: "주요 개설 강좌", action: anchor("#courses") },
          { label: "2027-1학기 수강신청 안내", meta: "최대 21학점", action: notice("2027-1-course-registration") },
        ],
      },
      {
        heading: "장학",
        links: [
          { label: "장학 공지", meta: "장학 분류 공지 모아보기", action: filter("장학") },
          { label: "2027-1학기 교내장학금 신청", meta: "2027. 1. 11. ~ 1. 22.", action: notice("2027-1-scholarship-application") },
          { label: "2027-1학기 국가장학금 1차 신청", meta: "~ 2026. 12. 31.", action: notice("2027-1-national-scholarship-1st") },
        ],
      },
    ],
  },
  {
    id: "campus",
    label: "대학생활",
    eyebrow: "CAMPUS LIFE",
    heading: "오타쿠다운\n캠퍼스 생활.",
    description:
      "학사일정과 도서관 이용, 부서별 안내까지 캠퍼스 생활에 필요한 정보를 모았습니다.",
    entry: { label: "학사일정 보기", action: anchor("#calendar") },
    columns: [
      {
        heading: "학사·캠퍼스",
        links: [
          { label: "학사일정", meta: "2027학년도 1학기", action: anchor("#calendar") },
          { label: "학사공지", meta: "공지사항 게시판", action: anchor("#notices") },
          { label: "부서별 안내", meta: "교내 부서 연락처", action: anchor("#departments") },
          { label: "중앙도서관 운영시간", meta: "동계 방학 중", action: notice("winter-library-hours") },
          { label: "본관 정전 및 시설 점검", meta: "2027. 1. 7.", action: notice("winter-main-building-power-check") },
        ],
      },
      {
        heading: "커뮤니티",
        links: [
          { label: "오타쿠대학교 소식", meta: "CAMPUS NEWS", action: anchor("#news") },
          { label: "PEOPLE & STUDENTS", meta: "오타쿠대학교를 빛낸 사람들", action: anchor("#people") },
          { label: "공식 인스타그램", meta: "@otaku.univ", action: link(INSTAGRAM_URL) },
          { label: "공식 유튜브", meta: "@오타쿠대학교", action: link(YOUTUBE_URL) },
          { label: "공식 X", meta: "@otakuuniv", action: link(X_URL) },
          { label: "사이트맵", meta: "전체 메뉴", action: anchor("#sitemap") },
        ],
      },
      {
        heading: "주요 서비스",
        links: [
          { label: "수강신청(학사정보시스템)", meta: "새 창 열림", action: link(TIMETABLE_URL) },
          { label: "개설강좌(수강편람)", meta: "주요 개설 강좌", action: anchor("#courses") },
          { label: "학사공지", meta: "공지사항 게시판", action: anchor("#notices") },
          { label: "사이트맵", meta: "전체 메뉴", action: anchor("#sitemap") },
        ],
      },
    ],
  },
  {
    id: "square",
    label: "소식·광장",
    eyebrow: "NEWS & SQUARE",
    heading: "오타쿠대학교의\n새로운 소식.",
    description:
      "학사공지와 학술 소식, 교환학생·교원 초빙 등 새로운 소식을 전합니다.",
    entry: { label: "소식 전체 보기", action: anchor("#news") },
    columns: [
      {
        heading: "소식",
        links: [
          { label: "학사공지", meta: "공지사항 게시판", action: anchor("#notices") },
          { label: "오타쿠대학교 소식", meta: "CAMPUS NEWS", action: anchor("#news") },
          { label: "PEOPLE & STUDENTS", meta: "PEOPLE", action: anchor("#people") },
          { label: "2026-2 학술제 우수 발표팀", meta: "총장상 · 학장상", action: notice("2026-2-academic-festival-awards") },
        ],
      },
      {
        heading: "참여·모집",
        links: [
          { label: "글로벌 서브컬쳐 교환학생 모집", meta: "2027-2학기 파견", action: notice("global-exchange-program") },
          { label: "2027학년도 전임교원 공개 초빙(2차)", meta: "~ 2027. 1. 15.", action: notice("2027-faculty-recruitment-2") },
          { label: "2026학년도 신규 교원 공개 초빙", meta: "교무처", action: notice("2026-faculty-recruitment") },
          { label: "개설강좌(수강편람)", meta: "주요 개설 강좌", action: anchor("#courses") },
        ],
      },
      {
        heading: "커뮤니티",
        links: [
          { label: "공식 인스타그램", meta: "@otaku.univ", action: link(INSTAGRAM_URL) },
          { label: "공식 유튜브", meta: "@오타쿠대학교", action: link(YOUTUBE_URL) },
          { label: "공식 X", meta: "@otakuuniv", action: link(X_URL) },
          { label: "부서별 안내", meta: "교내 부서 연락처", action: anchor("#departments") },
        ],
      },
    ],
  },
]

/** 상단 유틸바 "자주 찾는 사이트" 드롭다운과 모바일 메뉴에서 쓴다. */
export const quickSites: NavLink[] = [
  { label: "학사정보시스템", meta: "수강신청 · 성적조회", action: link(TIMETABLE_URL) },
  { label: "학사일정", meta: "2027학년도 1학기", action: anchor("#calendar") },
  { label: "학사공지", meta: "공지사항 게시판", action: anchor("#notices") },
  { label: "개설강좌", meta: "수강편람 · 학점시수", action: anchor("#courses") },
  { label: "단과대학·학과", meta: "11개 단과대학 230개 학과", action: anchor("#colleges") },
  { label: "부서별 안내", meta: "교무처 · 학생지원처 등", action: anchor("#departments") },
  { label: "사이트맵", meta: "전체 메뉴", action: anchor("#sitemap") },
]
