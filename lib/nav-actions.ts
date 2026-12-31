import type { NavAction } from "./nav"

/** 학사공지 본문 모달 열기 (NoticeBoard가 수신) */
export function openNoticeModal(id: string) {
  window.dispatchEvent(new CustomEvent("otaku:open-notice", { detail: id }))
}

/** 학사공지 게시판 분류 탭 변경 (NoticeBoard가 수신) */
export function filterNotices(category: string) {
  window.dispatchEvent(
    new CustomEvent("otaku:filter-notices", { detail: category }),
  )
}

/** 통합검색 열기 (Navbar가 수신) */
export function openSearchOverlay() {
  window.dispatchEvent(new CustomEvent("otaku:open-search"))
}

/** 팝업존 다시 열기 (PopupZone이 수신) */
export function openPopupZone() {
  window.dispatchEvent(new CustomEvent("otaku:open-popup-zone"))
}

/** 해시 앵커로 이동. 이미 같은 해시여도 다시 스크롤한다. */
export function goToAnchor(href: string) {
  const id = href.replace(/^#/, "")
  const el = document.getElementById(id)
  if (!el) return
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
  el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" })
  if (window.location.hash !== href) {
    window.history.replaceState(null, "", href)
  }
}

/** 메뉴 항목의 동작을 실행한다. (앵커·링크가 아닌 항목용) */
export function runNavAction(action: NavAction) {
  switch (action.type) {
    case "anchor":
      goToAnchor(action.href)
      break
    case "link":
      window.open(action.href, "_blank", "noopener,noreferrer")
      break
    case "notice":
      openNoticeModal(action.id)
      break
    case "filter-notice":
      filterNotices(action.category)
      goToAnchor(action.href ?? "#notices")
      break
    case "search":
      openSearchOverlay()
      break
  }
}
