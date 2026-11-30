// 12~14주차에서 다룬 5종 취약점 정리. 보안 페이지에 그대로 표시됩니다.
export type Vulnerability = {
  id: string;
  name: string;
  week: string;
  cause: string;
  impact: string;
  fix: string;
  before: string;
  after: string;
};

export const vulnerabilities: Vulnerability[] = [
  {
    id: "xss",
    name: "저장형 XSS",
    week: "12주차 재현 → 13주차 수정",
    cause: "사용자 입력을 dangerouslySetInnerHTML 로 이스케이프 없이 렌더링했습니다.",
    impact: "공격 스크립트가 DB 에 저장되어, 그 글을 여는 모든 사용자의 브라우저에서 실행됩니다.",
    fix: "중괄호 렌더링으로 되돌려 React 의 자동 이스케이프를 사용하고, 줄바꿈은 CSS(whitespace-pre-wrap)로 처리했습니다.",
    before: `<div dangerouslySetInnerHTML={{
  __html: notice.content.replace(/\\n/g, "<br>"),
}} />`,
    after: `<p className="whitespace-pre-wrap">
  {notice.content}
</p>`,
  },
  {
    id: "secret",
    name: "시크릿 관리",
    week: "12주차 재현 → 13주차 수정",
    cause: "코드에 하드코딩된 폴백 시크릿과, 인증 없이 환경변수를 반환하던 디버그 엔드포인트가 있었습니다.",
    impact: "AUTH_SECRET 이 노출되면 비밀번호 없이도 admin 세션을 위조할 수 있습니다.",
    fix: "값이 없으면 서버가 뜨는 순간 실패하도록(fail fast) 바꾸고 디버그 라우트는 삭제했습니다.",
    before: `secret: process.env.AUTH_SECRET
  || "dev-secret-please-change-me"`,
    after: `const secret = process.env.AUTH_SECRET;
if (!secret) {
  throw new Error("AUTH_SECRET 환경변수가 없습니다.");
}`,
  },
  {
    id: "nosql",
    name: "NoSQL Injection",
    week: "13주차",
    cause: "검색어를 검증 없이 $regex 에 넣으면 정규식 특수문자나 객체 연산자로 쿼리 의미가 바뀝니다.",
    impact: "의도하지 않은 전체 조회, 쿼리 우회, 정규식 폭주(ReDoS) 가능성이 생깁니다.",
    fix: "문자열 타입을 확인하고 길이를 제한한 뒤 정규식 특수문자를 이스케이프해서 사용합니다.",
    before: `Model.find({ name: { $regex: rawQuery } });`,
    after: [
      "function escapeRegExp(text: string) {",
      '  return text.replace(/[.*+?^${}()|[\\]\\\\]/g, "\\\\$&");',
      "}",
      "Model.find({",
      '  title: { $regex: escapeRegExp(q), $options: "i" },',
      "});",
    ].join("\n"),
  },
  {
    id: "idor",
    name: "IDOR",
    week: "11주차 도입 → 13주차 실습",
    cause: "로그인했는지만 확인하고 그 리소스가 그 사람 것인지는 확인하지 않는 경우입니다.",
    impact: "URL 의 id 만 바꿔도 다른 사람의 데이터를 볼 수 있습니다.",
    fix: "리소스를 읽은 뒤 소유자 또는 admin 인지 서버에서 다시 확인합니다.",
    before: `const order = await getOrder(id);
return <OrderView order={order} />;`,
    after: `const isOwner = order.userId === session.user.id;
const isAdmin = session.user.role === "admin";
if (!isOwner && !isAdmin) notFound();`,
  },
  {
    id: "ratelimit",
    name: "Rate Limiting 부재",
    week: "14주차",
    cause: "로그인 시도 횟수에 제한이 없어 무차별 대입(Brute-force)과 크리덴셜 스터핑이 가능했습니다.",
    impact: "공격자가 비밀번호를 무제한으로 시도하고 서버 자원도 소모시킵니다.",
    fix: "고정 윈도우 카운터로 1분 5회까지만 허용하고, 비싼 작업(해시 비교)보다 먼저 검사합니다.",
    before: `await signIn("credentials", formData);`,
    after: `const { allowed } = checkRateLimit(key);
if (!allowed) redirect("/login?error=ratelimited");
await verifyPassword(...);`,
  },
];

// 이 포트폴리오 사이트 자체에 적용한 방어 목록
export const appliedDefenses: { title: string; detail: string; where: string }[] = [
  {
    title: "XSS 방어",
    detail: "모든 사용자 입력은 React 기본 이스케이프로만 렌더링하며 dangerouslySetInnerHTML 을 쓰지 않습니다.",
    where: "전체 컴포넌트",
  },
  {
    title: "시크릿 fail fast",
    detail: "AUTH_SECRET 이 없거나 너무 짧으면 서버가 명확한 에러와 함께 멈춥니다. 코드에 기본값은 없습니다.",
    where: "lib/session.ts",
  },
  {
    title: "NoSQL Injection 방어",
    detail: "프로젝트 검색어는 문자열·길이를 검증하고 정규식 특수문자를 이스케이프한 뒤 쿼리에 사용합니다.",
    where: "lib/projects.ts, lib/validate.ts",
  },
  {
    title: "권한 검사의 이중화",
    detail: "proxy 가 /admin 접근을 먼저 막고, 모든 관리자 Server Action 이 서버에서 세션을 다시 검증합니다.",
    where: "proxy.ts, lib/auth.ts, lib/actions.ts",
  },
  {
    title: "Rate Limiting",
    detail: "관리자 로그인(이메일+IP)과 연락 폼(IP)에 고정 윈도우 제한을 걸고, 해시 비교보다 먼저 검사합니다.",
    where: "lib/rateLimit.ts",
  },
  {
    title: "안전한 세션 쿠키",
    detail: "HMAC-SHA256 으로 서명한 세션을 HttpOnly · SameSite=Lax · (운영) Secure 쿠키로 보관하고 만료 시간을 서버에서 검증합니다.",
    where: "lib/session.ts",
  },
  {
    title: "비밀번호 해시",
    detail: "관리자 비밀번호는 scrypt 해시로만 저장하고 timingSafeEqual 로 비교합니다. 원문은 어디에도 저장하지 않습니다.",
    where: "lib/password.ts",
  },
  {
    title: "보안 헤더",
    detail: "X-Content-Type-Options, X-Frame-Options, Referrer-Policy, Permissions-Policy 를 모든 응답에 붙입니다.",
    where: "next.config.ts",
  },
  {
    title: "입력 검증과 길이 제한",
    detail: "연락 폼과 프로젝트 폼은 서버에서 타입·길이·형식을 검증하고, 스키마에도 maxlength 를 둡니다.",
    where: "lib/validate.ts, models/*",
  },
];
