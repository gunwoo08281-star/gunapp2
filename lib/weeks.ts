// 1~15주차 학습 기록. 수업 레포(websecprog)의 주차별 README를 바탕으로 정리했습니다.
// repoUrl / deployUrl 은 본인의 과제 레포·배포 주소로 바꿔 넣으면 학습 기록 페이지에 링크로 표시됩니다.

export type Phase = "foundation" | "data-auth" | "project" | "security" | "wrap-up";

export type Week = {
  week: number;
  title: string;
  phase: Phase;
  summary: string;
  learned: string[];
  keywords: string[];
  repoUrl?: string;
  deployUrl?: string;
};

export const phaseLabels: Record<Phase, { label: string; description: string }> = {
  foundation: { label: "기초 다지기", description: "1~5주차 · 스택 이해와 첫 화면" },
  "data-auth": { label: "데이터 & 인증", description: "6~9주차 · MongoDB, 로그인, 권한" },
  project: { label: "실전 프로젝트", description: "10~11주차 · 쇼핑몰과 SNS 과제" },
  security: { label: "웹 보안", description: "12~14주차 · OWASP 5종 취약점" },
  "wrap-up": { label: "마무리", description: "15주차 · 최종 발표와 총정리" },
};

export const weeks: Week[] = [
  {
    week: 1,
    title: "강의 개요 & 풀스택 웹의 발전 방향",
    phase: "foundation",
    summary: "한 학기 동안 만들 결과물과 풀스택 웹이 어떻게 발전해 왔는지 큰 그림을 잡았습니다.",
    learned: ["프론트엔드/백엔드가 하나의 프레임워크로 합쳐지는 흐름", "한 학기 로드맵과 평가 방식"],
    keywords: ["풀스택", "로드맵"],
  },
  {
    week: 2,
    title: "주요 테크스택 심층 소개",
    phase: "foundation",
    summary: "Next.js, React, TypeScript, Tailwind, MongoDB, Auth.js 가 각각 어떤 문제를 푸는지 정리했습니다.",
    learned: ["각 기술의 역할 분담", "왜 이 조합을 쓰는가"],
    keywords: ["Next.js", "React", "TypeScript", "Tailwind", "MongoDB", "Auth.js"],
  },
  {
    week: 3,
    title: "Next.js 템플릿 설치 · 구조 이해",
    phase: "foundation",
    summary: "프로젝트를 만들고 App Router 폴더 구조와 파일 규칙을 익혔습니다.",
    learned: ["File-based Routing", "layout / page 의 역할", "개발 서버 실행과 배포 흐름"],
    keywords: ["App Router", "layout", "page"],
  },
  {
    week: 4,
    title: "Next.js 핵심 기능 심화",
    phase: "foundation",
    summary: "서버 컴포넌트와 클라이언트 컴포넌트를 구분하고 데이터 로딩 방식을 익혔습니다.",
    learned: ["Server / Client Component 구분 기준", "loading · error 경계", "Route Handler"],
    keywords: ["Server Component", "Client Component", "Suspense"],
  },
  {
    week: 5,
    title: "쉬운 예제 프로젝트",
    phase: "foundation",
    summary: "in-memory 데이터로 목록·상세·작성 화면이 있는 게시판을 만들었습니다.",
    learned: ["Server Action 과 <form action>", "폼 데이터 검증의 필요성"],
    keywords: ["Server Action", "CRUD"],
  },
  {
    week: 6,
    title: "MongoDB 연동 & 실제 CRUD",
    phase: "data-auth",
    summary: "데이터 계층만 MongoDB(Mongoose)로 교체하고 접속 정보는 환경변수로만 관리했습니다.",
    learned: ["연결 캐싱 패턴", "Mongoose 스키마", ".env.local 과 시크릿 관리", "error.tsx 로 내부 정보 숨기기"],
    keywords: ["MongoDB Atlas", "Mongoose", "환경변수"],
  },
  {
    week: 7,
    title: "인증 기초",
    phase: "data-auth",
    summary: "회원가입·로그인·로그아웃을 구현하고 비밀번호는 해시로만 저장했습니다.",
    learned: ["인증 vs 인가", "bcrypt 해싱", "서명된 JWT 세션 쿠키"],
    keywords: ["Auth.js", "bcrypt", "JWT"],
  },
  {
    week: 8,
    title: "중간고사 — 포트폴리오 초안",
    phase: "data-auth",
    summary: "개인 포트폴리오 사이트 초안(자기소개·기술 스택·프로젝트·연락처)을 제출했습니다.",
    learned: ["App Router 로 여러 페이지 구성", "MongoDB 에서 기술 스택 불러오기"],
    keywords: ["포트폴리오", "중간고사"],
  },
  {
    week: 9,
    title: "인증 완성 & 권한(RBAC)",
    phase: "data-auth",
    summary: "라우트 차단과 서버 내부 재확인을 겹쳐 쓰는 심층 방어를 익혔습니다.",
    learned: ["role 과 소유권은 다른 축", "버튼을 숨기는 것은 보안이 아니다", "Edge Runtime 제약에서 만난 실제 버그"],
    keywords: ["RBAC", "심층 방어", "proxy"],
  },
  {
    week: 10,
    title: "고급 예제 I: 쇼핑몰 착수",
    phase: "project",
    summary: "상품 카탈로그와 쿠키 장바구니를 만들며 클라이언트 값을 믿지 않는 습관을 들였습니다.",
    learned: ["가격은 DB 에서 다시 조회", "쿠키에 담긴 값의 신뢰 문제"],
    keywords: ["장바구니", "가격 변조 방지"],
  },
  {
    week: 11,
    title: "쇼핑몰 완성 + SNS 과제",
    phase: "project",
    summary: "주문·재고 처리를 완성하고 주문 내역에 소유권 검사를 적용했습니다.",
    learned: ["재고의 원자적 처리", "가격 스냅샷", "주문 상세의 소유권 검사"],
    keywords: ["주문", "재고", "소유권"],
  },
  {
    week: 12,
    title: "OWASP 웹보안 개론",
    phase: "security",
    summary: "일부러 취약하게 만든 코드에서 저장형 XSS 와 시크릿 노출을 직접 재현했습니다.",
    learned: ["OWASP Top 10", "tsc / eslint 가 보안 취약점을 못 잡는 이유"],
    keywords: ["OWASP", "XSS", "시크릿 노출"],
  },
  {
    week: 13,
    title: "소스코드 레벨 보안 실습 I",
    phase: "security",
    summary: "XSS·시크릿을 수정하고 NoSQL Injection 방어와 IDOR 를 실습했습니다.",
    learned: ["fail fast", "escapeRegExp", "IDOR 재현과 원상복구"],
    keywords: ["NoSQL Injection", "IDOR", "fail fast"],
  },
  {
    week: 14,
    title: "소스코드 레벨 보안 실습 II & 거버넌스",
    phase: "security",
    summary: "로그인 Rate Limiting 과 보안 헤더를 적용하고 5종 취약점을 표로 정리했습니다.",
    learned: ["Brute-force 방어", "보안 헤더", "시크릿 스캐닝과 코드 리뷰 같은 거버넌스"],
    keywords: ["Rate Limiting", "보안 헤더", "gitleaks"],
  },
  {
    week: 15,
    title: "최종 발표 & 총정리",
    phase: "wrap-up",
    summary: "팀 프로젝트 최종 데모와 이 포트폴리오 사이트 최종본을 제출합니다.",
    learned: ["한 학기 결과물을 하나의 이야기로 정리하기"],
    keywords: ["최종 발표", "포트폴리오"],
  },
];

export function getWeeksByPhase() {
  return (Object.keys(phaseLabels) as Phase[]).map((phase) => ({
    phase,
    ...phaseLabels[phase],
    weeks: weeks.filter((w) => w.phase === phase),
  }));
}
