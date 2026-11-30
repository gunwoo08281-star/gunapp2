"use server";
// 이 파일의 함수들은 Server Action 입니다. <form action={...}> 으로 연결되어
// 서버에서만 실행됩니다. 관리자 전용 액션은 모두 첫 줄에서 requireAdmin() 으로
// 세션을 "서버에서 다시" 확인합니다 — proxy.ts 의 /admin 차단은 1차 방어일 뿐이고,
// 버튼을 숨기거나 페이지를 막았다고 액션 호출 자체가 막히는 것은 아니기 때문입니다 (9주차 심층 방어).

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { requireAdmin, verifyAdminCredentials } from "./auth";
import { clearSessionCookie, setSessionCookie } from "./session";
import { checkRateLimit } from "./rateLimit";
import { cleanText, isEmail, isSlug, safeNextPath, sanitizeUrl, splitLines } from "./validate";
import { createMessage, deleteMessage, setMessageRead } from "./messages";
import { createProject, deleteProject, updateProject, type ProjectData } from "./projects";

export type FormState = { ok?: boolean; error?: string };

// 프록시/CDN 뒤에서는 x-forwarded-for 의 첫 값이 방문자 IP 입니다.
// (Vercel 은 이 헤더를 직접 채워 주지만, 그 외 환경에서는 조작될 수 있으므로 보조 기준으로만 씁니다.)
async function clientIp(): Promise<string> {
  const h = await headers();
  return h.get("x-forwarded-for")?.split(",")[0]?.trim() || h.get("x-real-ip") || "unknown";
}

// ---------------------------------------------------------------------------
// 방문자: 연락 폼
// ---------------------------------------------------------------------------
export async function sendMessageAction(_prev: FormState, formData: FormData): Promise<FormState> {
  // 허니팟: 사람 눈에는 보이지 않는 입력란입니다. 봇이 채우면 성공한 척 응답하고 저장하지 않습니다.
  if (cleanText(formData.get("website"), 100) !== "") return { ok: true };

  // ✅ [14주차] 해시·DB 같은 비싼 작업보다 먼저 Rate Limiting 을 검사합니다. IP당 10분에 3건.
  const limit = checkRateLimit(`contact:${await clientIp()}`, 3, 10 * 60_000);
  if (!limit.allowed) {
    return { error: `요청이 너무 많습니다. ${Math.ceil(limit.retryAfterSeconds / 60)}분 후 다시 시도해 주세요.` };
  }

  const name = cleanText(formData.get("name"), 50);
  // 로그인 칸은 "아이디"입니다. 환경변수 ADMIN_EMAIL 에 넣은 값(이메일이든 아이디든)과 비교합니다.
  const email = cleanText(formData.get("username"), 254).toLowerCase();
  const message = cleanText(formData.get("message"), 2000);

  if (!name) return { error: "이름을 입력해 주세요." };
  if (!isEmail(email)) return { error: "올바른 이메일 주소를 입력해 주세요." };
  if (message.length < 10) return { error: "메시지는 10자 이상 입력해 주세요." };

  try {
    await createMessage({ name, email, message });
  } catch (error) {
    console.error("[contact] 메시지 저장 실패:", error instanceof Error ? error.message : error);
    return { error: "지금은 메시지를 저장할 수 없습니다. 잠시 후 다시 시도하거나 이메일로 연락해 주세요." };
  }
  return { ok: true };
}

// ---------------------------------------------------------------------------
// 관리자: 로그인 / 로그아웃
// ---------------------------------------------------------------------------
export async function loginAction(_prev: FormState, formData: FormData): Promise<FormState> {
  // 로그인 칸은 "아이디"입니다. 환경변수 ADMIN_EMAIL 에 넣은 값(이메일이든 아이디든)과 비교합니다.
  const email = cleanText(formData.get("username"), 254).toLowerCase();
  const password = typeof formData.get("password") === "string" ? String(formData.get("password")).slice(0, 200) : "";
  const next = safeNextPath(formData.get("next"));

  // 아이디 기준과 IP 기준을 함께 제한합니다. 아이디만 보면 공격자가 IP를 바꿔 가며 우회하고,
  // IP만 보면 공유 IP 의 다른 사용자까지 막힐 수 있기 때문입니다 (14주차).
  const ip = await clientIp();
  const byEmail = checkRateLimit(`login:email:${email}`, 5, 60_000);
  const byIp = checkRateLimit(`login:ip:${ip}`, 20, 60_000);
  if (!byEmail.allowed || !byIp.allowed) {
    const wait = Math.max(byEmail.retryAfterSeconds, byIp.retryAfterSeconds);
    return { error: `로그인 시도가 너무 많습니다. ${wait}초 후 다시 시도해 주세요.` };
  }

  if (!email || !password) return { error: "아이디와 비밀번호를 입력해 주세요." };

  let valid = false;
  try {
    valid = await verifyAdminCredentials(email, password);
  } catch (error) {
    console.error("[login] 인증 처리 실패:", error instanceof Error ? error.message : error);
    return { error: "로그인을 처리할 수 없습니다. 서버 설정을 확인해 주세요." };
  }
  // 어느 쪽이 틀렸는지 알려 주지 않습니다(계정 존재 여부 노출 방지).
  if (!valid) return { error: "아이디 또는 비밀번호가 올바르지 않습니다." };

  await setSessionCookie(email);
  redirect(next);
}

export async function logoutAction() {
  await clearSessionCookie();
  redirect("/");
}

// ---------------------------------------------------------------------------
// 관리자: 메시지함
// ---------------------------------------------------------------------------
export async function toggleMessageReadAction(formData: FormData) {
  await requireAdmin();
  const id = cleanText(formData.get("id"), 40);
  const read = formData.get("read") === "true";
  await setMessageRead(id, read);
  revalidatePath("/admin");
}

export async function deleteMessageAction(formData: FormData) {
  await requireAdmin();
  await deleteMessage(cleanText(formData.get("id"), 40));
  revalidatePath("/admin");
}

// ---------------------------------------------------------------------------
// 관리자: 프로젝트 관리
// ---------------------------------------------------------------------------
function parseProjectForm(formData: FormData): { data?: ProjectData; error?: string } {
  const slug = cleanText(formData.get("slug"), 60).toLowerCase();
  const title = cleanText(formData.get("title"), 80);
  const summary = cleanText(formData.get("summary"), 200);
  const category = String(formData.get("category") ?? "");
  const githubUrl = sanitizeUrl(formData.get("githubUrl"));
  const demoUrl = sanitizeUrl(formData.get("demoUrl"));
  const order = Number(formData.get("order") ?? 100);

  if (!isSlug(slug)) return { error: "주소(slug)는 영문 소문자·숫자·하이픈으로 2~60자여야 합니다. 예: my-project" };
  if (!title) return { error: "제목을 입력해 주세요." };
  if (!summary) return { error: "한 줄 요약을 입력해 주세요." };
  if (category !== "course" && category !== "team" && category !== "personal") return { error: "분류가 올바르지 않습니다." };
  // http(s) 가 아닌 주소(javascript: 등)는 저장 자체를 거절합니다.
  if (githubUrl === null || demoUrl === null) return { error: "링크는 http:// 또는 https:// 로 시작하는 주소만 사용할 수 있습니다." };
  if (!Number.isFinite(order)) return { error: "정렬 순서는 숫자여야 합니다." };

  return {
    data: {
      slug,
      title,
      summary,
      description: cleanText(formData.get("description"), 3000),
      category,
      role: cleanText(formData.get("role"), 100),
      period: cleanText(formData.get("period"), 50),
      tech: splitLines(formData.get("tech"), 15, 30),
      features: splitLines(formData.get("features"), 10, 120),
      learnings: splitLines(formData.get("learnings"), 10, 160),
      githubUrl,
      demoUrl,
      featured: formData.get("featured") === "on",
      order: Math.round(Math.min(Math.max(order, -9999), 9999)),
    },
  };
}

function isDuplicateKey(error: unknown): boolean {
  return typeof error === "object" && error !== null && (error as { code?: number }).code === 11000;
}

export async function saveProjectAction(_prev: FormState, formData: FormData): Promise<FormState> {
  await requireAdmin();

  const { data, error } = parseProjectForm(formData);
  if (!data) return { error };

  const id = cleanText(formData.get("id"), 40);
  try {
    if (id) {
      const updated = await updateProject(id, data);
      if (!updated) return { error: "수정할 프로젝트를 찾을 수 없습니다." };
    } else {
      await createProject(data);
    }
  } catch (e) {
    if (isDuplicateKey(e)) return { error: "이미 사용 중인 주소(slug)입니다." };
    console.error("[admin] 프로젝트 저장 실패:", e instanceof Error ? e.message : e);
    return { error: "저장하지 못했습니다. DB 연결을 확인해 주세요." };
  }

  revalidatePath("/", "layout");
  redirect("/admin/projects");
}

export async function deleteProjectAction(formData: FormData) {
  await requireAdmin();
  await deleteProject(cleanText(formData.get("id"), 40));
  revalidatePath("/", "layout");
  redirect("/admin/projects");
}
