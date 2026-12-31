import { notices, colleges, courses, semesterCalendars } from "./data"
import { megaMenus, type NavAction } from "./nav"

export type SearchGroup =
  | "메뉴"
  | "바로가기"
  | "공지사항"
  | "학사일정"
  | "단과대학·학과"
  | "개설강좌"

export type SearchAction = NavAction

export type SearchEntry = {
  key: string
  group: SearchGroup
  title: string
  meta: string
  haystack: string
  action: SearchAction
}

const shortcuts: SearchEntry[] = [
  {
    key: "shortcut-timetable",
    group: "바로가기",
    title: "수강신청",
    meta: "학사정보시스템",
    haystack: "수강신청 학사정보시스템 수강 시간표 수강편람",
    action: { type: "link", href: "https://otaku-timetable.vercel.app/" },
  },
  {
    key: "shortcut-calendar",
    group: "바로가기",
    title: "학사일정",
    meta: "2027-1학기",
    haystack: "학사일정 달력 일정 개강 종강 수강신청",
    action: { type: "anchor", href: "#calendar" },
  },
  {
    key: "shortcut-notices",
    group: "바로가기",
    title: "학사공지",
    meta: "공지사항 게시판",
    haystack: "학사공지 공지사항 게시판",
    action: { type: "anchor", href: "#notices" },
  },
  {
    key: "shortcut-colleges",
    group: "바로가기",
    title: "단과대학·학과",
    meta: "11개 단과대학 230개 학과",
    haystack: "단과대학 학과 전공 모집단위",
    action: { type: "anchor", href: "#colleges" },
  },
  {
    key: "shortcut-courses",
    group: "바로가기",
    title: "개설강좌",
    meta: "수강편람 · 학점시수",
    haystack: "개설강좌 강좌 강의 수강편람 학점시수",
    action: { type: "anchor", href: "#courses" },
  },
  {
    key: "shortcut-faculty",
    group: "바로가기",
    title: "교수진",
    meta: "라보멤 교수",
    haystack: "교수진 교수 라보멤",
    action: { type: "anchor", href: "#faculty" },
  },
  {
    key: "shortcut-sitemap",
    group: "바로가기",
    title: "사이트맵",
    meta: "부서별 안내 · 전체 메뉴",
    haystack: "사이트맵 부서 안내 개인정보처리방침 이용약관 이메일무단수집거부",
    action: { type: "anchor", href: "#sitemap" },
  },
]

/** 메가메뉴에 있는 모든 메뉴 항목을 통합검색 "메뉴" 분류로 노출한다. */
const menuEntries: SearchEntry[] = (() => {
  const seen = new Set<string>()
  const entries: SearchEntry[] = []

  const push = (entry: SearchEntry) => {
    const signature = `${entry.title}|${JSON.stringify(entry.action)}`
    if (seen.has(signature)) return
    seen.add(signature)
    entries.push(entry)
  }

  for (const menu of megaMenus) {
    push({
      key: `menu-${menu.id}-entry`,
      group: "메뉴",
      title: `${menu.label} · ${menu.entry.label}`,
      meta: menu.eyebrow,
      haystack: `${menu.label} ${menu.entry.label} ${menu.heading} ${menu.description}`,
      action: menu.entry.action,
    })

    for (const column of menu.columns) {
      column.links.forEach((item, index) => {
        if (item.action.type === "search") return
        push({
          key: `menu-${menu.id}-${column.heading}-${index}`,
          group: "메뉴",
          title: item.label,
          meta: `${menu.label} · ${column.heading}`,
          haystack: `${item.label} ${item.meta ?? ""} ${column.heading} ${menu.label}`,
          action: item.action,
        })
      })
    }
  }

  return entries
})()

export const searchEntries: SearchEntry[] = [
  ...menuEntries,
  ...shortcuts,
  ...notices.map((notice) => ({
    key: `notice-${notice.id}`,
    group: "공지사항" as const,
    title: notice.title,
    meta: `${notice.category} · ${notice.date}`,
    haystack: `${notice.title} ${notice.category} ${notice.department}`,
    action: { type: "notice" as const, id: notice.id },
  })),
  ...semesterCalendars.flatMap((semester) =>
    semester.months.flatMap((month) =>
      month.events.map((event) => ({
        key: `calendar-${semester.id}-${month.month}-${event.label}`,
        group: "학사일정" as const,
        title: event.label,
        meta: `${semester.label} · ${event.date}`,
        haystack: `${event.label} ${event.date} ${semester.label} 학사일정`,
        action: { type: "anchor" as const, href: "#calendar" },
      })),
    ),
  ),
  ...colleges.flatMap((college) => [
    {
      key: `college-${college.name}`,
      group: "단과대학·학과" as const,
      title: college.name,
      meta: college.tagline,
      haystack: `${college.name} ${college.tagline} ${college.majors.join(" ")}`,
      action: { type: "anchor" as const, href: "#colleges" },
    },
    ...college.majors.map((major) => ({
      key: `major-${college.name}-${major}`,
      group: "단과대학·학과" as const,
      title: major,
      meta: college.name,
      haystack: `${major} ${college.name}`,
      action: { type: "anchor" as const, href: "#colleges" },
    })),
  ]),
  ...courses.map((course) => ({
    key: `course-${course.title}`,
    group: "개설강좌" as const,
    title: course.title,
    meta: `${course.type} · ${course.credits}`,
    haystack: `${course.title} ${course.type} ${course.credits}`,
    action: { type: "anchor" as const, href: "#courses" },
  })),
]

export const SEARCH_GROUP_ORDER: SearchGroup[] = [
  "메뉴",
  "바로가기",
  "공지사항",
  "학사일정",
  "단과대학·학과",
  "개설강좌",
]

export type SearchGroupResult = {
  group: SearchGroup
  entries: SearchEntry[]
}

export function searchSite(query: string, limitPerGroup = 4): SearchGroupResult[] {
  const q = query.trim().toLowerCase().replace(/\s+/g, " ")
  if (!q) return []
  const terms = q.split(" ")

  const scored: { entry: SearchEntry; score: number }[] = []
  for (const entry of searchEntries) {
    const haystack = entry.haystack.toLowerCase()
    if (!terms.every((term) => haystack.includes(term))) continue
    const title = entry.title.toLowerCase()
    const meta = entry.meta.toLowerCase()
    let score = 1
    if (title === q) score = 100
    else if (title.startsWith(q)) score = 80
    else if (title.includes(q)) score = 60
    else if (meta.includes(q)) score = 40
    scored.push({ entry, score })
  }

  scored.sort((a, b) => b.score - a.score)

  const results: SearchGroupResult[] = []
  for (const group of SEARCH_GROUP_ORDER) {
    const entries = scored
      .filter((item) => item.entry.group === group)
      .slice(0, limitPerGroup)
      .map((item) => item.entry)
    if (entries.length > 0) results.push({ group, entries })
  }
  return results
}
