import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { connection } from "next/server";

// 관리자 세션: 서명된 쿠키 한 개로 관리합니다 (Auth.js 의 JWT 세션과 같은 발상).
//   쿠키 값 = base64url(payload JSON) + "." + base64url(HMAC-SHA256(payload, AUTH_SECRET))
// payload 는 읽을 수는 있지만(암호화가 아님) 서명 때문에 위조할 수 없습니다.
// 그래서 비밀번호 같은 민감한 값은 payload 에 절대 넣지 않습니다.

export const SESSION_COOKIE = "portfolio_session";
const SESSION_TTL_SECONDS = 60 * 60 * 8; // 8시간

export type SessionPayload = { sub: string; role: "admin"; iat: number; exp: number };

// ✅ [13주차] 시크릿이 없거나 약하면 하드코딩된 기본값으로 동작하지 않고 즉시 실패합니다(fail fast).
function getSecret(): string {
  const secret = process.env.AUTH_SECRET;
  if (!secret || secret.length < 32) {
    throw new Error(
      "AUTH_SECRET 환경변수가 없거나 32자보다 짧습니다. `.env.local.example`을 참고해 " +
        "`openssl rand -base64 32` 로 만든 값을 `.env.local`(배포 환경에서는 Vercel 환경변수)에 넣어주세요.",
    );
  }
  return secret;
}

function sign(data: string): string {
  return createHmac("sha256", getSecret()).update(data).digest("base64url");
}

export function createSessionToken(subject: string): string {
  const now = Math.floor(Date.now() / 1000);
  const payload: SessionPayload = { sub: subject, role: "admin", iat: now, exp: now + SESSION_TTL_SECONDS };
  const body = Buffer.from(JSON.stringify(payload)).toString("base64url");
  return `${body}.${sign(body)}`;
}

export function verifySessionToken(token: string | undefined): SessionPayload | null {
  if (!token) return null;
  const [body, signature, extra] = token.split(".");
  if (!body || !signature || extra !== undefined) return null;

  const expected = Buffer.from(sign(body));
  const given = Buffer.from(signature);
  if (expected.length !== given.length || !timingSafeEqual(expected, given)) return null;

  try {
    const payload = JSON.parse(Buffer.from(body, "base64url").toString("utf8")) as SessionPayload;
    if (payload.role !== "admin" || typeof payload.sub !== "string") return null;
    if (typeof payload.exp !== "number" || payload.exp <= Math.floor(Date.now() / 1000)) return null;
    return payload;
  } catch {
    return null;
  }
}

export async function setSessionCookie(subject: string) {
  const store = await cookies();
  store.set(SESSION_COOKIE, createSessionToken(subject), {
    httpOnly: true, // 자바스크립트(document.cookie)로 읽을 수 없게 → XSS 로 세션이 탈취되는 것을 어렵게 함
    sameSite: "lax", // 다른 사이트에서 시작된 POST 요청에는 쿠키를 보내지 않음 → CSRF 완화
    secure: process.env.NODE_ENV === "production", // 운영에서는 HTTPS 에서만 전송
    path: "/",
    maxAge: SESSION_TTL_SECONDS,
  });
}

export async function clearSessionCookie() {
  const store = await cookies();
  store.delete(SESSION_COOKIE);
}

export async function readSession(): Promise<SessionPayload | null> {
  const store = await cookies();
  const token = store.get(SESSION_COOKIE)?.value;
  // 쿠키가 없으면 시크릿을 건드리지 않고 바로 비로그인으로 처리합니다.
  if (!token) return null;
  // 만료 검사는 현재 시각(Date.now)을 쓰므로 요청 시점에만 실행되게 합니다. 미리 그려 두는 단계(프리렌더·프리페치)에서
  // 시각 값이 굳어 버리면 만료된 세션이 유효하게 보일 수 있기 때문입니다.
  await connection();
  return verifySessionToken(token);
}
