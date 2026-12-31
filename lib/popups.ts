export type PopupSlide = {
  id: string
  /** "자세히 보기"를 누르면 열리는 학사공지 id */
  noticeId: string
  eyebrow: string
  title: string
  period: string
  bullets: string[]
  ctaLabel: string
  watermark: string
  accent: string
}

/** 메인 상단 팝업존. 실제 학사공지의 내용만으로 구성한다. */
export const popups: PopupSlide[] = [
  {
    id: "popup-2027-1-course-registration",
    noticeId: "2027-1-course-registration",
    eyebrow: "2027학년도 1학기 · 학사",
    title: "수강신청 안내",
    period: "2027. 2. 3.(수) 09:00 ~ 2. 5.(금) 18:00",
    bullets: [
      "신청 대상: 재학생·복학생 및 재입학생",
      "최대 21학점까지 신청 가능",
    ],
    ctaLabel: "수강신청 안내 보기",
    watermark: "2027-1",
    accent: "bg-gradient-to-br from-[#0b192c] via-[#0b3a5c] to-[#008dda]",
  },
  {
    id: "popup-2027-jeongsi-application",
    noticeId: "2027-jeongsi-application",
    eyebrow: "2027학년도 정시모집 · 입학",
    title: "원서접수 안내",
    period: "2027. 1. 4.(월) 09:00 ~ 1. 7.(목) 18:00",
    bullets: [
      "모집군: 가군·나군·다군 분할 모집",
      "서류 제출: 2027. 1. 4.(월) ~ 1. 8.(금) 17:00",
    ],
    ctaLabel: "정시모집 안내 보기",
    watermark: "2027",
    accent: "bg-gradient-to-br from-[#071e36] via-[#123a5e] to-[#0e6b8c]",
  },
  {
    id: "popup-2027-1-scholarship-application",
    noticeId: "2027-1-scholarship-application",
    eyebrow: "2027학년도 1학기 · 장학",
    title: "교내장학금 신청 안내",
    period: "2027. 1. 11.(월) 09:00 ~ 1. 22.(금) 18:00",
    bullets: [
      "성적우수·덕질활동·동아리활동·생활지원 장학금",
      "학사정보시스템에서 신청서 작성 후 증빙서류 업로드",
    ],
    ctaLabel: "장학금 안내 보기",
    watermark: "장학",
    accent: "bg-gradient-to-br from-[#0a2a45] via-[#0d3350] to-[#1a7fa8]",
  },
]
