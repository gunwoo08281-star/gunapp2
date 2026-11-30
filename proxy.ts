import { NextResponse, type NextRequest } from "next/server";

// Next.js 16 에서는 middleware.ts 가 proxy.ts 로 이름이 바뀌었습니다 (기능은 동일).
//
// 여기서는 /admin 아래 접근을 "빠르게" 1차 차단합니다. 세션 쿠키가 없거나 형식이 깨졌거나
// 만료됐으면 로그인 화면으로 보냅니다. 다만 이 검사는 서명을 검증하지 않는 낙관적(optimistic)
// 검사입니다 — 진짜 검증(서명·관리자 이메일 확인)은 requireAdmin() 이 서버 컴포넌트와
// Server Action 안에서 다시 합니다. proxy 하나만 믿지 않는 이중 방어입니다 (9주차).
const SESSION_COOKIE = "portfolio_session";

export function proxy(request: NextRequest) {
  const token = request.cookies.get(SESSION_COOKIE)?.value;

  if (!looksLikeLiveSession(token)) {
    const url = new URL("/login", request.url);
    url.searchParams.set("next", request.nextUrl.pathname);
    return NextResponse.redirect(url);
  }
  return NextResponse.next();
}

function looksLikeLiveSession(token: string | undefined): boolean {
  if (!token) return false;
  const [body, signature] = token.split(".");
  if (!body || !signature) return false;
  try {
    const base64 = body.replace(/-/g, "+").replace(/_/g, "/");
    const payload = JSON.parse(atob(base64)) as { exp?: number };
    return typeof payload.exp === "number" && payload.exp > Math.floor(Date.now() / 1000);
  } catch {
    return false;
  }
}

export const config = {
  matcher: ["/admin/:path*"],
};
