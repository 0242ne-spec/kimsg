/**
 * 경기도의회 김승기 의원 홈페이지 데이터
 * 출처: 경기도의회 공식 의원 홈페이지 (https://www.ggc.go.kr/site/lwmkr/blog/12031/12)
 * 수집일: 2026-08-19
 */

export const SOURCE_URL = "https://www.ggc.go.kr/site/lwmkr/blog/12031/12";
export const SITE_NAME = "경기도의회 김승기 의원";
export const SITE_DESCRIPTION =
  "경기도의회 문화체육관광위원회 김승기 의원(더불어민주당, 남양주시 제3선거구) 의정활동 안내";

export const member = {
  name: "김승기",
  hanja: "金承基",
  title: "경기도의회 의원",
  birthYear: 1972,
  party: "더불어민주당",
  district: "남양주시 제3선거구",
  districtDetail: "진접읍",
  negotiationGroup: "더불어민주당",
  committee: "문화체육관광위원회 위원",
  term: "제12대 경기도의회",
  photo: "/images/profile.jpg",
  career: [
    { period: "前", text: "더불어민주당 정책위원회 부의장" },
    { period: "現", text: "민주평화통일 자문회의 남양주지회 부회장" },
  ],
} as const;

export const contact = {
  office: "911호",
  phone: "031-8008-7770",
  policyPhone: "031-8008-7192",
  policyPhoneLabel: "정책지원관",
  mobile: "010-5343-0815",
  fax: "031-8008-7467",
  email: "withkimseunggi@naver.com",
  counselingCenter: "남양주 지역상담소",
  counselingPhone: "031-595-9425",
  assemblyAddress: "(우 16508) 경기도 수원시 영통구 도청로 32(이의동)",
  assemblyPhone: "031-8008-7000",
} as const;

export const greeting = {
  title: "인사말",
  signature: "경기도의원 김승기",
  paragraphs: [
    "존경하는 경기도민 여러분!",
    "경기도의회 홈페이지 방문을 진심으로 환영합니다. 경기도의회는 1956년 초대의회가 출범한 이래 현재 제12대에 이르고 있으며, 도민의 뜻을 대변하는 저희 167명의 의원들이 여러분의 고견을 도정에 반영하기 위해 열심히 일하고 있습니다.",
    "도의회 홈페이지는 도민 여러분의 고견을 듣고 도의원과 대화를 하는 정보 공유의 장입니다. 도의원으로서 도민 여러분의 의견을 수렴하고 이를 의정에 적극 반영하겠으며, 창의적이고 헌신적인 자세로 일하겠습니다.",
    "1,400만 도민의 뜻과 지혜를 모아 도민 여러분의 삶의 질을 높이도록 노력하겠습니다. 특히 어려운 이웃에 사랑과 정성을 다하고 현장에서 봉사하고 실천하는 경기도의원이 되겠습니다.",
    "여러분의 건강과 행복을 기원합니다.",
  ],
} as const;

export type PressRelease = {
  id: string;
  title: string;
  date: string;
  author: string;
  views: number;
  image: string;
  imageAlt: string;
  summary: string;
  body: string[];
  sourceUrl: string;
};

export const pressReleases: PressRelease[] = [
  {
    id: "296119",
    title: "김승기·안시현 의원, 경기북부 체육과 관광 해법 찾는다",
    date: "2026-08-03",
    author: "언론홍보과",
    views: 212,
    image: "/images/press-296119.jpg",
    imageAlt:
      "김승기·안시현 의원이 경기도체육회 등과 간담회를 진행하는 모습",
    summary:
      "경기도체육회·경기도장애인체육회·경기도 관광산업과로부터 남양주·동두천 지역 사업 현황을 보고받고 경기북부 체육·관광 발전 방안을 논의했다.",
    body: [
      "경기도의회 문화체육관광위원회 김승기 의원(더불어민주당, 남양주3)과 안시현 의원(더불어민주당, 동두천1)이 경기도체육회와 경기도장애인체육회, 경기도 관광산업과로부터 남양주·동두천 지역 사업 현황을 보고받고 체육·관광 발전 방안을 논의했다.",
      "이번 간담회는 지난 제392회 임시회 제1·2차 문화체육관광위원회 회의에서의 첫 업무보고에 이어 지역 현안을 보다 구체적으로 살피기 위해 마련됐다.",
      "지난달 16일 문화체육관광위원회 위원으로 선임된 두 의원은 체육 지원 규모와 사업의 지속성, 경기북부 특성을 반영한 프로그램 발굴 등을 집중적으로 점검했다.",
      "관광 분야에서는 동두천자연휴양림과 지역 상권·공방을 연계한 로컬관광 사업을 살펴보고, 관광객의 체류와 소비가 지역경제 활성화로 이어질 수 있는 운영 방안을 주문했다.",
      "김승기 의원은 “지역마다 체육 기반과 주민 수요가 다른 만큼 획일적인 지원에서 벗어나야 한다”면서, “경기북부 주민의 생활체육 참여를 넓히고 유망선수가 안정적으로 성장할 수 있는 실효성 있는 정책을 마련하겠다”고 밝혔다.",
      "안시현 의원은 “동두천의 자연과 지역 콘텐츠를 연결해 관광객이 머물고 다시 찾는 로컬관광 모델을 만들어야 한다”며, “체육과 관광이 동두천의 새로운 매력을 발견하고 시민의 일상을 풍성하게 만드는 힘이 되도록 참신한 정책을 펼치겠다”고 말했다.",
      "두 의원은 앞으로도 지역 현안을 지속적으로 점검하고 경기북부의 체육·관광 자원이 지역 경쟁력과 주민 삶의 질 향상으로 이어지도록 협력할 계획이다.",
    ],
    sourceUrl:
      "https://www.ggc.go.kr/site/lwmkr/board/lawmakerpressrelease/296119",
  },
  {
    id: "295683",
    title:
      "김승기 의원, “아시안게임 유치, 업무보고에 끼워 넣을 가벼운 사안 아냐”",
    date: "2026-07-22",
    author: "언론홍보과",
    views: 130,
    image: "/images/press-295528.jpg",
    imageAlt:
      "제392회 임시회 제2차 문화체육관광위원회에서 질의하는 김승기 의원",
    summary:
      "제392회 임시회 제2차 문화체육관광위원회에서 경기도체육회의 국제종합대회 유치계획이 구체성과 추진 근거가 부족하다고 지적했다.",
    body: [
      "경기도의회 김승기 의원(더불어민주당, 남양주3)은 21일 열린 제392회 임시회 제2차 문화체육관광위원회 회의에서 경기도체육회의 국제종합대회 유치계획이 구체성과 추진 근거가 부족하다고 지적했다.",
      "김승기 의원은 “경기도체육회의 3대 주요 현안사항 중 2027년 전국체전 성공 개최와 1,597억 원 규모의 경기도선수촌 건립은 일정과 사업비가 구체적이지만, 국제대회 유치는 아시안게임·올림픽 등을 나열했을 뿐 대상과 개최년도, 예산조차 없다”고 말했다.",
      "이어 “아시안게임 유치는 막대한 재정과 장기간의 준비가 필요한 중대한 정책인데, 구체적인 계획 없이 업무보고 현안에 끼워 넣었다”며, “아이디어 수준의 구상을 경기도의 공식 정책인 것처럼 제시해서는 안 된다”고 비판했다.",
      "특히 도 체육진흥과 업무보고에는 국제대회 유치 내용이 없다는 점을 짚으며, 체육회만의 자체 구상인지 경기도와 합의된 정책인지 그리고 대한체육회에 유치 의사를 공식적으로 전달했는지를 밝힐 것을 요구했다.",
      "김 의원은 “국제대회 유치는 선언보다 타당성 검증이 먼저”라며, “유치 대상 대회를 명확히 정하고 재정부담과 경제효과, 시설의 사후 활용을 검토한 뒤 경기도·도의회·도민과 충분히 논의해야 한다”고 강조했다.",
      "한편, 김 의원은 추가 질의를 통해 최근 청룡기 고교야구 경기에서 논란이 된 부적절한 응원 구호를 언급하며 학교운동부와 학교스포츠클럽 선수에 대한 인성·성인지교육 및 관리체계도 점검했다.",
      "김 의원은 “일부 운동부의 불법 합숙 운영과 온라인 의무교육 대리 수강 등 관리 사각지대가 우려된다”며, “무분별한 학교스포츠클럽 운영을 막기 위한 관리·감독 강화 및 인증제 도입과 함께 오프라인 인성·성인지교육, 멘탈코칭과 스포츠심리교육을 확대해야 한다”고 강조했다.",
    ],
    sourceUrl:
      "https://www.ggc.go.kr/site/lwmkr/board/lawmakerpressrelease/295683",
  },
  {
    id: "295528",
    title: "김승기 의원, 문체위 첫 질의부터 도립 뮤지엄 운영체계 개편 촉구",
    date: "2026-07-21",
    author: "언론홍보과",
    views: 160,
    image: "/images/press-295528.jpg",
    imageAlt:
      "제392회 임시회 제1차 문화체육관광위원회에서 질의하는 김승기 의원",
    summary:
      "경기도박물관·경기도미술관 등 도립 뮤지엄 통합운영의 한계를 지적하고, 운영체계 개편을 위한 구체적인 로드맵 마련을 촉구했다.",
    body: [
      "경기도의회 김승기 의원(더불어민주당, 남양주3)은 20일 열린 제392회 임시회 제1차 문화체육관광위원회 회의에서 경기도박물관·경기도미술관 등 도립 뮤지엄 통합운영의 한계를 지적하고, 운영체계 개편을 위한 구체적인 로드맵 마련을 촉구했다.",
      "이번 문화체육관광국 소관 업무보고 청취와 질의는 김승기 의원이 문화체육관광위원회 위원으로서 시작한 첫 공식 의정활동으로, 도립 뮤지엄 운영체계의 구조적 문제와 지역 문화공간 확충 방안을 함께 제기하며 향후 활동에 기대를 모았다.",
      "김 의원은 최근 도립 뮤지엄을 ‘생존 위기’로 진단한 언론보도를 언급하며 “경기도는 광역자치단체 가운데 유일하게 문화재단이 공립 뮤지엄을 통합 운영하고 있다”며, “2008년 경기문화재단 위탁 당시의 목적인 효율성과 전문성이 현재까지 제대로 달성되고 있는지 점검해야 한다”고 밝혔다.",
      "이어 경기문화재단 대표이사가 도립 뮤지엄의 분리를 경기도에 공식 제안했다는 보도의 사실 여부를 확인하고, 제안에 대해 경기도가 어떤 입장을 밝혔는지 따져 물었다.",
      "또한 2019년 경기도와 경기도의회, 전문가, 경기문화재단이 참여한 발전 TF와 2024년 조직체계 연구에서도 뮤지엄 독립경영 요구와 통합운영 재검토 필요성이 제기됐지만, 실행으로 이어지지 않은 점을 지적했다.",
      "김 의원은 “문제점을 파악하고 대안 연구까지 마쳤는데 더 이상 검토만 반복해서는 안 된다”면서, “경기도 직영과 별도 재단 설립 등 대안을 놓고 검토 주체와 공론화 일정, 최종 의사결정 시점을 구체적으로 밝혀야 한다”고 강조했다.",
      "한편, 김 의원은 추가 질의를 통해 남양주시 진접읍의 군 유휴지인 85정비대대 부지를 도민과 지역 주민을 위한 문화공간으로 전환하는 방안을 적극 추진할 것을 촉구했다.",
    ],
    sourceUrl:
      "https://www.ggc.go.kr/site/lwmkr/board/lawmakerpressrelease/295528",
  },
];

export type Minute = {
  session: string;
  date: string;
  url: string;
};

export const minutes: Minute[] = [
  {
    session: "제392회 제2차 문화체육관광위원회",
    date: "2026-07-21",
    url: "https://kms.ggc.go.kr/cms/mntsViewer.do?mntsId=15628&spkrId=12031",
  },
  {
    session: "제392회 제1차 문화체육관광위원회",
    date: "2026-07-20",
    url: "https://kms.ggc.go.kr/cms/mntsViewer.do?mntsId=15624&spkrId=12031",
  },
];

export type GalleryItem = {
  id: string;
  title: string;
  date: string;
  image: string;
  url: string;
};

export const gallery: GalleryItem[] = [
  {
    id: "3765898",
    title: "제392회 임시회 제1차 문화체육관광위원회",
    date: "2026-07-24",
    image: "/images/gallery-3765898.jpg",
    url: "https://www.ggc.go.kr/site/lwmkr/blog/app/photoGallery/3765898",
  },
  {
    id: "3765643",
    title: "제12대 전반기 문화체육관광위원회 단체사진",
    date: "2026-07-24",
    image: "/images/gallery-3765643.jpg",
    url: "https://www.ggc.go.kr/site/lwmkr/blog/app/photoGallery/3765643",
  },
  {
    id: "3762767",
    title: "제392회 임시회 제2차 문화체육관광위원회",
    date: "2026-07-22",
    image: "/images/gallery-3762767.jpg",
    url: "https://www.ggc.go.kr/site/lwmkr/blog/app/photoGallery/3762767",
  },
];

/** 경기도의회 공식 홈페이지의 원문 바로가기 */
export const officialLinks = [
  {
    label: "발의의안",
    href: "https://www.ggc.go.kr/site/lwmkr/blog/app/motionBillList",
    description: "대표·공동 발의한 조례안 및 안건",
  },
  {
    label: "대집행부질문",
    href: "https://www.ggc.go.kr/site/lwmkr/board/provincialquestion/list",
    description: "본회의 도정질문 원문",
  },
  {
    label: "5분 자유발언",
    href: "https://www.ggc.go.kr/site/lwmkr/board/fiveminutefreespeech",
    description: "본회의 5분 자유발언 기록",
  },
  {
    label: "언론보도",
    href: "https://www.ggc.go.kr/site/lwmkr/board/lawmakerpressreport",
    description: "의정활동 관련 언론 보도 모음",
  },
  {
    label: "영상회의록",
    href: "https://www.ggc.go.kr/site/lwmkr/blog/app/parliamentaryActivityVideo",
    description: "회의 발언 영상 다시보기",
  },
  {
    label: "의정갤러리",
    href: "https://www.ggc.go.kr/site/lwmkr/blog/app/photoGallery/imgList",
    description: "현장 활동 사진 전체보기",
  },
] as const;
