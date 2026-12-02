// 포트폴리오에 표시되는 개인 정보를 한 곳에서 관리합니다.
// 본인 정보로 이 파일만 수정하면 헤더·푸터·소개·연락처 페이지에 모두 반영됩니다.
export const profile = {
  name: "곽건우",
  tagline: "보안을 고려해 만드는 풀스택 개발자",
  intro:
    "웹 보안과 풀스택 개발에 관심 있는 대학생입니다. Next.js · React · TypeScript · MongoDB로 서비스를 만들고, 만든 코드를 직접 공격해 보고 고치는 과정에서 배우고 있습니다.",
  school: "중부대학교",
  major: "정보보호학과",
  period: "2023.03 ~ 현재",
  location: "대한민국",
  email: "gunwoo0828@naver.com",
  github: "https://github.com/gunwoo08281-star",
  githubLabel: "github.com/gunwoo08281-star",
  course: "웹서버보안프로그래밍",
} as const;

// 소개 페이지의 "학력" 카드에 표시되는 자격증 목록입니다. 항목을 추가하면 그대로 표시됩니다.
export const certificates = ["네트워크관리사"] as const;

export const interests = [
  "웹 보안",
  "풀스택 개발",
  "Next.js",
  "TypeScript",
  "데이터베이스",
  "클라우드",
] as const;

// 소개 페이지의 "공부하는 방식" 카드
export const principles = [
  {
    title: "직접 해 보고 고칩니다",
    body: "XSS, NoSQL Injection, IDOR를 일부러 재현해 본 뒤 수정했습니다. 막는 방법만이 아니라 왜 뚫리는지까지 설명할 수 있습니다.",
  },
  {
    title: "서버를 기준으로 생각합니다",
    body: "버튼을 숨기는 것은 보안이 아니라는 원칙으로, 권한 검사는 항상 서버 코드 안에서 한 번 더 확인합니다.",
  },
  {
    title: "실제로 띄워서 확인합니다",
    body: "타입 검사와 린트가 통과해도 끝이 아니라고 배웠습니다. 서버를 실제로 실행해 동작과 응답 헤더까지 확인합니다.",
  },
] as const;
