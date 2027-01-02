/**
 * 오늘의 캠퍼스 (출석체크 · 오늘의 학식 · 오늘의 추천 애니)
 * 날짜 기준은 모두 한국 시간(Asia/Seoul) 자정 00:00에 맞춰 바뀐다.
 */

export const KST_TIME_ZONE = "Asia/Seoul"

/* ------------------------------------------------------------------ */
/* KST 날짜 helpers                                                     */
/* ------------------------------------------------------------------ */

export function kstDateKey(date: Date = new Date()): string {
  try {
    return new Intl.DateTimeFormat("en-CA", {
      timeZone: KST_TIME_ZONE,
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    }).format(date)
  } catch {
    const shifted = new Date(date.getTime() + 9 * 60 * 60 * 1000)
    return shifted.toISOString().slice(0, 10)
  }
}

export function dateKeyToDayIndex(key: string): number {
  const [year, month, day] = key.split("-").map(Number)
  return Math.floor(Date.UTC(year, month - 1, day) / 86_400_000)
}

export function dayIndexToDateKey(dayIndex: number): string {
  const d = new Date(dayIndex * 86_400_000)
  const year = d.getUTCFullYear()
  const month = String(d.getUTCMonth() + 1).padStart(2, "0")
  const day = String(d.getUTCDate()).padStart(2, "0")
  return `${year}-${month}-${day}`
}

export function kstDayIndex(date: Date = new Date()): number {
  return dateKeyToDayIndex(kstDateKey(date))
}

/** 2027-01-03 → 2027.01.03 */
export function formatDateKey(key: string): string {
  return key.replaceAll("-", ".")
}

/* ------------------------------------------------------------------ */
/* 1️⃣ 출석체크 · 학생증 도장판                                           */
/* ------------------------------------------------------------------ */

export const ATTENDANCE_STORAGE_KEY = "otaku-campus-attendance:v1"
export const ATTENDANCE_HISTORY_LIMIT = 180

export type AttendanceData = {
  /** 마지막으로 도장을 찍은 날 (KST YYYY-MM-DD) */
  lastDate: string
  /** 누적 출석일 (칭호 진행 기준) */
  totalDays: number
  /** 현재 연속 출석일 */
  streak: number
  /** 최근 출석 날짜 목록 (주간 도장판 · 연속일 계산용) */
  checkedDates: string[]
}

export type TitleStep = {
  days: number
  title: string
  blurb: string
}

/** 1일 → 새내기, 조교(50일)부터는 크게 빡세진다 */
export const TITLE_LADDER: TitleStep[] = [
  { days: 1, title: "새내기", blurb: "오타쿠대학교 입학 완료!" },
  { days: 3, title: "학부생", blurb: "캠퍼스에 슬슬 적응 중" },
  { days: 7, title: "학과 수석", blurb: "출석 하나는 1등" },
  { days: 14, title: "대학원생", blurb: "연구실에 상주 중" },
  { days: 50, title: "조교", blurb: "이제부터가 진짜다" },
  { days: 100, title: "명예 교수", blurb: "캠퍼스의 전설" },
]

export const NO_TITLE_STEP: TitleStep = {
  days: 0,
  title: "예비 새내기",
  blurb: "첫 도장을 찍고 입학하세요",
}

export type TitleProgress = {
  current: TitleStep
  next: TitleStep | null
  remaining: number
  percent: number
  isMax: boolean
}

export function getTitleProgress(totalDays: number): TitleProgress {
  const current =
    [...TITLE_LADDER].reverse().find((step) => totalDays >= step.days) ?? NO_TITLE_STEP
  const next = TITLE_LADDER.find((step) => step.days > totalDays) ?? null

  if (!next) {
    return { current, next: null, remaining: 0, percent: 100, isMax: true }
  }

  return {
    current,
    next,
    remaining: Math.max(next.days - totalDays, 0),
    percent: next.days > 0 ? Math.min(Math.max(totalDays / next.days, 0), 1) * 100 : 0,
    isMax: false,
  }
}

export function emptyAttendance(): AttendanceData {
  return { lastDate: "", totalDays: 0, streak: 0, checkedDates: [] }
}

export function normalizeAttendance(raw: unknown): AttendanceData {
  if (!raw || typeof raw !== "object") return emptyAttendance()
  const value = raw as Partial<AttendanceData>
  const checkedDates = Array.isArray(value.checkedDates)
    ? [...new Set(value.checkedDates.filter((d): d is string => typeof d === "string" && /^\d{4}-\d{2}-\d{2}$/.test(d)))]
        .sort()
        .slice(-ATTENDANCE_HISTORY_LIMIT)
    : []
  const totalDays = Number.isFinite(value.totalDays)
    ? Math.max(Math.floor(value.totalDays as number), checkedDates.length)
    : checkedDates.length
  const lastDate =
    typeof value.lastDate === "string" && /^\d{4}-\d{2}-\d{2}$/.test(value.lastDate)
      ? value.lastDate
      : (checkedDates[checkedDates.length - 1] ?? "")
  return {
    lastDate,
    totalDays,
    streak: computeStreak(new Set(checkedDates), lastDate || kstDateKey()),
    checkedDates,
  }
}

export function computeStreak(checked: Set<string>, todayKey: string): number {
  let cursor = dateKeyToDayIndex(todayKey)
  if (!checked.has(todayKey)) {
    cursor -= 1
    if (!checked.has(dayIndexToDateKey(cursor))) return 0
  }
  let streak = 0
  while (checked.has(dayIndexToDateKey(cursor))) {
    streak += 1
    cursor -= 1
  }
  return streak
}

/** 오늘 도장을 찍은 상태로 갱신한 데이터를 돌려준다 (이미 찍었으면 그대로). */
export function stampAttendance(data: AttendanceData, todayKey: string): AttendanceData {
  const checked = new Set(data.checkedDates)
  if (checked.has(todayKey)) {
    return {
      ...data,
      lastDate: data.lastDate || todayKey,
      streak: computeStreak(checked, todayKey),
    }
  }
  checked.add(todayKey)
  const checkedDates = [...checked].sort().slice(-ATTENDANCE_HISTORY_LIMIT)
  const totalDays = Math.max(data.totalDays, data.checkedDates.length) + 1
  return {
    lastDate: todayKey,
    totalDays,
    streak: computeStreak(new Set(checkedDates), todayKey),
    checkedDates,
  }
}

export type WeekStamp = {
  date: string
  label: string
  checked: boolean
  isToday: boolean
}

const WEEK_LABELS = ["월", "화", "수", "목", "금", "토", "일"]

/** 오늘이 속한 주(월~일) 7칸 도장판 */
export function getWeekStamps(todayKey: string, checkedDates: string[]): WeekStamp[] {
  const checked = new Set(checkedDates)
  const todayIndex = dateKeyToDayIndex(todayKey)
  const weekday = new Date(todayIndex * 86_400_000).getUTCDay() // 0=일 ~ 6=토
  const mondayIndex = todayIndex - ((weekday + 6) % 7)
  return WEEK_LABELS.map((label, i) => {
    const date = dayIndexToDateKey(mondayIndex + i)
    return { date, label, checked: checked.has(date), isToday: date === todayKey }
  })
}

/* ------------------------------------------------------------------ */
/* 2️⃣ 오늘의 학식 — 오타쿠대학교 정식 4종 (실제 이미지)                   */
/* ------------------------------------------------------------------ */

export type CafeteriaMenu = {
  id: string
  /** 이미지 상단 제목 그대로 */
  name: string
  shortName: string
  image: string
  tagline: string
  /** 학생식당 정식 가격 (원) */
  price: number
  dishes: string[]
}

export const CAFETERIA_MENUS: CafeteriaMenu[] = [
  {
    id: "vocaloid",
    name: "오타쿠대학교 보컬로이드정식",
    shortName: "보컬로이드정식",
    image: "/cafeteria/vocaloid.jpg",
    tagline: "노래하는 보컬로이드들의 한 상",
    price: 6500,
    dishes: [
      "카이토의 아이스크림",
      "시유의 홍시",
      "린의 귤",
      "렌의 바나나",
      "테토의 바게트",
      "가쿠포의 가지",
      "미쿠의 대파",
      "즌코의 완두콩",
      "타코루카(어쨌든 문어임)",
      "메이코의 사케",
      "유니의 딸기우유",
    ],
  },
  {
    id: "touhou",
    name: "오타쿠대학교 동방프로젝트정식",
    shortName: "동방프로젝트정식",
    image: "/cafeteria/touhou.jpg",
    tagline: "환상향에서 차려 낸 한 상",
    price: 6900,
    dishes: [
      "키리사메 마리사의 버섯",
      "치르노의 비프스튜파이",
      "아키 미노리코의 고구마",
      "히나나위 텐시의 복숭아",
      "아키 미노리코의 포도",
      "야쿠모 란의 유부",
      "카와시로 니토리의 오이",
      "미스티아 로렐라이의 칠성장어",
      "클라운피스의 햄버거",
      "하쿠레이 레이무의 차",
      "BAD APPLE",
    ],
  },
  {
    id: "onepiece",
    name: "오타쿠대학교 원피스정식",
    shortName: "원피스정식",
    image: "/cafeteria/onepiece.jpg",
    tagline: "밀짚모자 일당의 한 상",
    price: 8500,
    dishes: [
      "거프의 과자",
      "고무고무열매",
      "나미의 귤",
      "조로의 흙주먹밥",
      "시저의 스마일",
      "티치의 체리파이",
      "상디의 해산물 볶음밥",
      "루피의 고기",
      "히루루크의 버섯",
      "쵸파의 솜사탕",
      "빅맘의 웨딩케이크",
    ],
  },
  {
    id: "steinsgate",
    name: "오타쿠대학교 슈타인즈게이트정식",
    shortName: "슈타인즈게이트정식",
    image: "/cafeteria/steinsgate.jpg",
    tagline: "미래 가젯 연구소의 한 상",
    price: 5900,
    dishes: [
      "미래 가젯 연구소의 겔바나",
      "마유리의 쥬시 가라아게 넘버원!!",
      "크리스의 괴식 낫토 자몽 소고기 샐러드",
      "스즈하의 고고카레 월드 챔피언 클래스",
      "스즈하의 옥수수",
      "페이리스의 메이퀸냥냥 오므라이스",
      "호오인 쿄우마의 닥터페퍼",
    ],
  },
]

export function getCafeteriaMenu(dayIndex: number, offset = 0): CafeteriaMenu {
  const len = CAFETERIA_MENUS.length
  const index = (((dayIndex + offset) % len) + len) % len
  return CAFETERIA_MENUS[index]
}

export function getCafeteriaIndex(dayIndex: number, offset = 0): number {
  const len = CAFETERIA_MENUS.length
  return (((dayIndex + offset) % len) + len) % len
}

/* ------------------------------------------------------------------ */
/* 3️⃣ 오늘의 추천 애니 30편 (검수 완료)                                  */
/* ------------------------------------------------------------------ */

export type AnimeRecommendation = {
  title: string
  tags: string[]
  /** 스포일러 없는 한 줄 소개 */
  summary: string
  /** 오늘의 포인트 */
  point: string
}

export const ANIME_RECOMMENDATIONS: AnimeRecommendation[] = [
  {
    title: "진격의 거인",
    tags: ["판타지", "액션", "2013~2023 · 4기"],
    summary: "거인에게 둘러싸인 벽 안에서 살아가는 소년 에렌이 인류의 자유를 되찾기 위해 맞서는 이야기.",
    point: "1화부터 압도적인 스케일 — 2013년 1기부터 2023년 완결까지 이어지는 대서사시.",
  },
  {
    title: "슈타인즈 게이트",
    tags: ["SF", "서스펜스", "2011 · 24화"],
    summary: "미래 가젯 연구소의 오카베 린타로가 과거로 문자를 보내는 기계를 우연히 만들면서 시작되는 이야기.",
    point: "1화부터 쌓인 복선이 후반에 전부 회수되는 완성도 높은 SF 서스펜스.",
  },
  {
    title: "마법소녀 마도카 마기카",
    tags: ["판타지", "마법소녀", "2011 · 12화"],
    summary: "중학생 카나메 마도카가 수수께끼의 생명체에게 소원을 들어주겠다는 계약을 제안받으며 시작되는 이야기.",
    point: "샤프트의 실험적 연출로 마법소녀물의 상식을 뒤흔든 12화.",
  },
  {
    title: "쵸비츠",
    tags: ["SF", "로맨스", "2002 · 26화"],
    summary: "예비 대학생 모토스와 히데키가 버려진 퍼스콘(인간형 컴퓨터) '치이'를 집에 들이면서 시작되는 이야기.",
    point: "CLAMP 원작을 매드하우스가 정감 있게 옮긴 로봇 소녀와의 이야기.",
  },
  {
    title: "신세기 에반게리온",
    tags: ["SF", "메카", "1995~1996 · 26화"],
    summary: "정체불명의 적 '사도'에 맞서 제3신도쿄시의 에반게리온 파일럿이 된 소년 이카리 신지의 이야기.",
    point: "90년대 애니메이션의 상징이 된 연출과 섬세한 심리 묘사.",
  },
  {
    title: "스즈미야 하루히의 우울",
    tags: ["학원", "SF", "2006 · 14화"],
    summary: "지루한 일상을 싫어하는 스즈미야 하루히가 평범한 학생 쿈을 끌어들여 'SOS단'을 만드는 이야기.",
    point: "방영 순서가 뒤섞인 2006년판보다, 시간순으로 재편집된 2009년 완전판(28화)이 입문에 좋다.",
  },
  {
    title: "강철의 연금술사",
    tags: ["판타지", "액션", "64화 (BROTHERHOOD 기준)"],
    summary: "금기인 인체 연성을 시도했다가 몸을 잃은 에드워드와 알폰스 형제가 '현자의 돌'을 찾아 여행을 떠나는 이야기.",
    point: "2003년 오리지널(51화)과 2009년 BROTHERHOOD(64화)가 있다 — 원작 완결을 다룬 BROTHERHOOD가 입문용.",
  },
  {
    title: "초(超) 가구야 공주!",
    tags: ["음악", "SF", "2026 · 142분 영화"],
    summary: "공부와 아르바이트에 쫓기는 고등학생 사카요리 이로하가 수수께끼의 소녀 '가구야'를 만나, 가상 공간 '츠쿠요미'에서 라이버로 무대에 서는 음악 판타지.",
    point: "2026년 1월 22일 넷플릭스 공개 — 야마시타 감독, 스튜디오 콜로리도×스튜디오 크로마토 제작, ryo(supercell)·kz(livetune)·40mP·HoneyWorks·Aqu3ra·yuigot 참여.",
  },
  {
    title: "은혼",
    tags: ["코미디", "액션", "2006~ · TV 시리즈"],
    summary: "외계인 '천인'에게 점령된 에도, 오리지널 무사 사카타 긴토키가 의뢰 해결소 '요로즈야'를 꾸리며 벌어지는 이야기.",
    point: "시대를 넘어온 패러디·개그와 진지한 장편 서사의 온도차가 매력.",
  },
  {
    title: "죠죠의 기묘한 모험",
    tags: ["액션", "모험", "2012 · 26화"],
    summary: "조스타 가문의 피를 이은 주인공들이 초능력 '파문'과 '스탠드'를 무기로 대대로 이어지는 싸움을 그린 이야기.",
    point: "2012년 TV 애니메이션(26화)을 시작으로 6부까지 이어지는 세대교체 서사.",
  },
  {
    title: "Re:제로부터 시작하는 이세계 생활",
    tags: ["판타지", "스릴러", "2016 · 25화 (1기)"],
    summary: "편의점에서 나오던 중 이세계로 소환된 나츠키 스바루가, 죽으면 시간이 되감기는 능력을 알게 되며 곤경을 헤쳐 나가는 이야기.",
    point: "실패를 거듭하며 성장하는 주인공 — 1기 25화 이후 2기·3기로 이어진다.",
  },
  {
    title: "도쿄 리벤저스",
    tags: ["액션", "타임리프", "2021 · 24화 (1기)"],
    summary: "12년 전 과거로 돌아가게 된 타케미치가 거칠어진 친구들을 구하기 위해 도쿄 맨지 갱의 1부대장이 되어 과거를 바꾸려는 이야기.",
    point: "과거를 바꿀 때마다 뒤바뀌는 현재 — 1기 24화부터.",
  },
  {
    title: "나의 지구를 지켜줘",
    tags: ["SF", "순정", "OVA 6화 (1993~1994)"],
    summary: "식물의 마음을 읽는 여고생 사카구치 아리스가 어린 이웃 소년 링과의 사고를 계기로, 전생의 달 기지에서 보낸 기억을 꿈꾸기 시작하는 이야기.",
    point: "히와타리 사키 원작 — 프로덕션 I.G 제작, 원작 전반부를 압축한 OVA 6부작.",
  },
  {
    title: "나츠메 우인장",
    tags: ["판타지", "일상", "2008~2017 · 6기"],
    summary: "요괴를 볼 수 있는 소년 나츠메가 요괴들의 이름이 적힌 '우인장'을 물려받아 이름을 돌려주러 다니는 이야기.",
    point: "잔잔한 에피소드마다 쌓이는 인연과 여름의 분위기.",
  },
  {
    title: "시리얼 익스페리먼츠 레인",
    tags: ["SF", "사이버펑크", "1998 · 13화"],
    summary: "네트워크 '와이어드'에 접속한 소녀 이와쿠라 레인이 자신과 세계의 경계를 파고들며 벌어지는 심리 SF.",
    point: "1998년 13화 완결 — 자아와 네트워크를 다룬 사이버펑크의 이정표.",
  },
  {
    title: "건어물 여동생! 우마루쨩",
    tags: ["코미디", "일상", "2015 · 12화"],
    summary: "은둔형 오타쿠 소녀 도마 우마루가 집에서 게임과 애니에 파묻혀 지내는 나날을 그린 일상 코미디.",
    point: "우마루와 오빠 타이헤이의 티격태격 케미.",
  },
  {
    title: "학교생활!",
    tags: ["서스펜스", "학원", "2015 · 12화"],
    summary: "폐교를 앞둔 고등학교에서 '학교생활부'를 꾸리며 지내는 유리와 친구들의 이야기.",
    point: "제목 그대로의 학원물로 시작해 마지막까지 긴장을 늦출 수 없는 12화.",
  },
  {
    title: "케이온!",
    tags: ["음악", "일상", "2009 · 13화 (1기)"],
    summary: "경음악부에 들어온 히라사와 유이와 친구들이 어설픈 연주와 방과 후 티타임을 즐기는 이야기.",
    point: "교토 애니메이션 특유의 생활감 있는 연출 — 1기 13화, 2기 26화, 극장판까지.",
  },
  {
    title: "사이버펑크: 엣지러너",
    tags: ["사이버펑크", "액션", "2022 · 10화"],
    summary: "나이트 시티의 거리에서 자란 소년 데이비드가 엣지러너가 되어 거대 도시에 맞서는 이야기.",
    point: "트리거 제작, 2022년 넷플릭스 공개 — 단 10화로 완결되는 강렬한 속도감.",
  },
  {
    title: "러키☆스타",
    tags: ["코미디", "일상", "2007 · 24화"],
    summary: "고등학교에 입학한 이즈미 카가미와 친구들의 별일 없는 나날을 그린 일상 개그.",
    point: "작은 사건들에 웃음이 터지는, 교토 애니메이션 일상물의 교과서.",
  },
  {
    title: "페이트 스테이 나이트",
    tags: ["판타지", "액션", "2006 TVA · 24화"],
    summary: "마술사 호시자키 시로가 세이버와 만나, 일곱 마스터가 벌이는 '성배전쟁'에 참가하게 되는 이야기.",
    point: "2006년 스튜디오 DEEN판 24화, 2014년 ufotable판 UBW 26화, 극장판 Heaven's Feel 3부작 등 적응작이 여럿이라 버전 확인이 포인트.",
  },
  {
    title: "페이트 제로",
    tags: ["판타지", "액션", "2011~2012 · 25화"],
    summary: "성배전쟁 10년 전, 제4차 성배전쟁에 참가한 마술사 에미야 키리츠구와 일곱 마스터·서번트들의 싸움을 그린 프리퀄.",
    point: "ufotable 제작 25화 — Fate/stay night의 10년 전 이야기를 다룬 프리퀄.",
  },
  {
    title: "페이트 그랜드 오더",
    tags: ["판타지", "액션", "TV 바빌로니아 · 21화"],
    summary: "인류의 미래를 지키는 기관 '칼데아'의 마지막 마스터 후지마루 리츠카와 마슈 키리에라이트가 역사 속 특이점을 복구하러 떠나는 이야기.",
    point: "TVA '절대마수전선 바빌로니아'(2019~2020, 본편 21화+0화), 극장판 '신성 원탁 영역 카멜롯' 전후편, '종국특이점 관위시간신전 솔로몬'이 이어진다.",
  },
  {
    title: "코드 기아스: 반역의 를르슈",
    tags: ["SF", "메카", "전 50화 (2006~2008)"],
    summary: "브리타니아에 점령된 일본을 뒤집기 위해, 황자였던 를르슈가 가면의 반역자 '제로'가 되어 세상에 맞서는 이야기.",
    point: "1기 25화 + R2 25화, 총 50화로 완결되는 전략·정치 대서사시.",
  },
  {
    title: "어떤 과학의 초전자포",
    tags: ["SF", "액션", "2009 · 24화 (1기)"],
    summary: "학원도시의 레벨 5 전기 능력자 미사카 미코토와 친구들이 거리의 사건에 휘말리는 이야기.",
    point: "'어떤 마술의 금서목록'의 스핀오프 — 1기 24화, 2기 'S' 24화, 3기 'T' 25화.",
  },
  {
    title: "소녀종말여행",
    tags: ["SF", "일상", "2017 · 12화"],
    summary: "인간이 사라진 세계, 유리와 치토 두 소녀가 오토바이를 타고 각지의 문명의 흔적을 찾아 떠나는 이야기.",
    point: "치토의 총과 유리의 반짝이는 눈, 그리고 조용히 쌓이는 여운.",
  },
  {
    title: "서머타임 렌더",
    tags: ["미스터리", "서스펜스", "2022 · 25화"],
    summary: "오랜만에 고향 섬으로 돌아온 신페이가 어릴 적 친구의 죽음을 둘러싼 이상한 사건에 휘말리는 이야기.",
    point: "OLM 제작 25화 — 한 번의 반전으로 끝나지 않는 밀도 높은 추리.",
  },
  {
    title: "데스노트",
    tags: ["서스펜스", "심리", "2006~2007 · 37화"],
    summary: "이름을 적으면 죽는 노트를 주운 천재 고등학생 야가미 라이트와, 그를 추적하는 명탐정 L의 두뇌전.",
    point: "앉아서 벌이는 싸움의 긴장감 — 37화 완결.",
  },
  {
    title: "요괴워치",
    tags: ["판타지", "코미디", "2014~2018 · 214화"],
    summary: "숲에서 봉인된 요괴 위스퍼를 깨운 초등학생 케이타가 요괴워치를 받아 요괴들을 만나며 벌어지는 이야기.",
    point: "LEVEL-5 게임 원작 — 짧은 에피소드가 이어지는 판타지 코미디.",
  },
  {
    title: "장송의 프리렌",
    tags: ["판타지", "모험", "2023~2024 · 28화"],
    summary: "마왕을 물리친 용사 일행의 마법사 프리렌이, 동료 힘멜의 죽음을 계기로 인간을 다시 알아 가기 위해 떠나는 이야기.",
    point: "용사 이후의 시간을 그린 여운의 판타지 — 28화.",
  },
]

export function getAnimeRecommendation(dayIndex: number, offset = 0): AnimeRecommendation {
  const len = ANIME_RECOMMENDATIONS.length
  const index = (((dayIndex + offset) % len) + len) % len
  return ANIME_RECOMMENDATIONS[index]
}

export function getAnimeIndex(dayIndex: number, offset = 0): number {
  const len = ANIME_RECOMMENDATIONS.length
  return (((dayIndex + offset) % len) + len) % len
}
