// 사용자 입력을 서버에서 검증하는 작은 도우미 모음입니다.
// "클라이언트가 보낸 값은 항상 조작될 수 있다"는 원칙으로, 폼 값은 전부
// 이 함수들을 거친 뒤에만 DB 쿼리나 저장에 사용합니다.

// 정규식 특수문자를 이스케이프합니다 (13주차 NoSQL Injection 방어와 같은 함수).
export function escapeRegExp(text: string): string {
  return text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

// FormData 값(문자열이 아닐 수도 있음)을 안전한 문자열로 바꿉니다.
// 제어문자를 제거하고 앞뒤 공백을 자른 뒤 최대 길이로 자릅니다.
// 줄바꿈(\n, \r)과 탭은 본문 입력을 위해 남겨 둡니다.
export function cleanText(value: unknown, maxLength: number): string {
  if (typeof value !== "string") return "";
  return value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "").trim().slice(0, maxLength);
}

export function isEmail(value: string): boolean {
  return value.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value);
}

export function isSlug(value: string): boolean {
  return /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value) && value.length >= 2 && value.length <= 60;
}

// href 에 넣을 URL 은 http(s) 만 허용합니다. "javascript:..." 같은 주소가
// 링크로 렌더링되면 클릭 한 번으로 스크립트가 실행되는 XSS 가 되기 때문입니다.
// 비어 있거나 "#" 이면 빈 문자열(링크 없음)로 취급합니다.
export function sanitizeUrl(value: unknown): string | null {
  if (typeof value !== "string") return "";
  const trimmed = value.trim();
  if (trimmed === "" || trimmed === "#") return "";
  if (trimmed.length > 300) return null;
  try {
    const url = new URL(trimmed);
    return url.protocol === "https:" || url.protocol === "http:" ? url.toString() : null;
  } catch {
    return null;
  }
}

// 줄바꿈으로 구분된 입력을 항목 배열로 바꿉니다 (기술 스택, 주요 기능 등).
export function splitLines(value: unknown, maxItems: number, maxLength: number): string[] {
  if (typeof value !== "string") return [];
  return value
    .split(/\r?\n|,/)
    .map((line) => cleanText(line, maxLength))
    .filter(Boolean)
    .slice(0, maxItems);
}

// 로그인 후 이동할 주소가 사이트 내부의 /admin 아래일 때만 허용합니다 (오픈 리다이렉트 방지).
export function safeNextPath(value: unknown): string {
  if (typeof value !== "string") return "/admin";
  if (!value.startsWith("/admin") || value.startsWith("//") || value.includes("\\")) return "/admin";
  return value;
}
