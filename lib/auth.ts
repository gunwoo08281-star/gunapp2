import { redirect } from "next/navigation";
import { verifyPassword } from "./password";
import { readSession, type SessionPayload } from "./session";

// 인증/인가 확인을 한 곳에 모은 Data Access Layer 입니다.
// 페이지와 Server Action 은 쿠키를 직접 읽지 않고 반드시 이 함수들을 거칩니다.

export async function getAdmin(): Promise<SessionPayload | null> {
  const session = await readSession();
  if (!session) return null;

  // 세션이 유효하더라도 환경변수의 관리자 이메일과 다르면(이메일을 바꿨다면) 무효로 취급합니다.
  const adminEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  if (!adminEmail || session.sub !== adminEmail) return null;
  return session;
}

// 페이지에서 쓰는 "로그인 안 했으면 로그인 화면으로" 가드
export async function requireAdmin(): Promise<SessionPayload> {
  const admin = await getAdmin();
  if (!admin) redirect("/login");
  return admin;
}

// 이메일/비밀번호 확인. 이메일이 틀렸을 때도 해시 계산을 똑같이 수행해서
// "존재하는 이메일인지"가 응답 시간으로 드러나지 않게 합니다.
const DUMMY_HASH =
  "scrypt$16384$8$1$AAAAAAAAAAAAAAAAAAAAAA==$AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA==";

export async function verifyAdminCredentials(email: string, password: string): Promise<boolean> {
  const adminEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const adminHash = process.env.ADMIN_PASSWORD_HASH?.trim();
  if (!adminEmail || !adminHash) {
    console.error("[auth] ADMIN_EMAIL / ADMIN_PASSWORD_HASH 환경변수가 설정되지 않았습니다.");
    return false;
  }

  const emailMatches = email.trim().toLowerCase() === adminEmail;
  const passwordMatches = await verifyPassword(password, emailMatches ? adminHash : DUMMY_HASH);
  return emailMatches && passwordMatches;
}
