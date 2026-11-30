import { connection } from "next/server";
import { isValidObjectId } from "mongoose";
import { connectDB } from "./mongodb";
import { escapeRegExp } from "./validate";
import { Project } from "@/models/Project";
import { Setting } from "@/models/Setting";
import type { ProjectData, ProjectItem } from "./project-types";

export { categoryLabels } from "./project-types";
export type { ProjectCategory, ProjectData, ProjectItem } from "./project-types";

// 처음 실행할 때 자동으로 들어가는 예시 프로젝트입니다.
// 이후에는 /admin 에서 수정·삭제·추가할 수 있습니다.
export const defaultProjects: ProjectData[] = [
  {
    slug: "portfolio-site",
    title: "개인 포트폴리오 사이트",
    summary: "수업 내용을 정리하고 보안 방어를 직접 적용한 이 사이트입니다.",
    description:
      "중간고사 과제로 만든 포트폴리오를 기말과제로 확장했습니다. 학습 기록, 보안 실습 정리, 프로젝트 상세, 방문자 연락 폼, 관리자 화면을 추가했고 12~14주차에 배운 방어 기법을 사이트 자체에 적용했습니다.",
    category: "personal",
    role: "기획 · 디자인 · 개발 (1인)",
    period: "2026.09 ~ 2026.12",
    tech: ["Next.js", "TypeScript", "MongoDB", "Mongoose", "Tailwind CSS", "Vercel"],
    features: [
      "주차별 학습 기록과 보안 실습 정리 페이지",
      "프로젝트 검색(NoSQL Injection 방어)과 상세 페이지",
      "연락 폼과 Rate Limiting, 관리자 메시지함",
      "서명 세션 쿠키 기반 관리자 로그인과 /admin 보호",
    ],
    learnings: [
      "Cache Components 환경에서 DB·세션 접근을 Suspense 경계로 분리하는 방법",
      "proxy 의 빠른 차단과 서버 내부 재검증을 겹쳐 쓰는 심층 방어",
    ],
    githubUrl: "",
    demoUrl: "",
    featured: true,
    order: 10,
  },
  {
    slug: "security-lab",
    title: "웹 취약점 재현 · 수정 실습",
    summary: "XSS, 시크릿 노출, NoSQL Injection, IDOR, Rate Limiting 을 직접 만들고 고친 기록입니다.",
    description:
      "12주차에 일부러 취약하게 만든 쇼핑몰에서 취약점을 재현하고, 13~14주차에 원인 파일을 찾아 수정했습니다. tsc 와 eslint 가 모두 통과하는 코드에서도 취약점이 생긴다는 점을 확인했습니다.",
    category: "course",
    role: "취약점 재현 · 원인 분석 · 수정",
    period: "2026.11",
    tech: ["OWASP", "Next.js", "MongoDB", "보안 헤더"],
    features: ["저장형 XSS 재현과 수정", "하드코딩 시크릿 제거와 fail fast 적용", "검색어 이스케이프", "로그인 Rate Limiting 과 보안 헤더"],
    learnings: ["정적 분석은 보안 취약점을 잡지 못하므로 코드 리뷰와 체크리스트가 필요하다", "위험한 API 는 쓰기 전에 \"이거 없이 안 되나\"를 먼저 묻는다"],
    githubUrl: "",
    demoUrl: "",
    featured: true,
    order: 20,
  },
  {
    slug: "shop-and-board",
    title: "게시판 · 쇼핑몰 풀스택 실습",
    summary: "인증, 권한(RBAC), 장바구니, 주문, 재고 처리를 단계적으로 구현한 수업 과제입니다.",
    description:
      "공지사항 게시판을 in-memory 에서 MongoDB 와 Auth.js 인증, RBAC 까지 발전시킨 뒤 쇼핑몰의 카탈로그·장바구니·주문으로 확장했습니다.",
    category: "course",
    role: "개발",
    period: "2026.09 ~ 2026.11",
    tech: ["Next.js", "Auth.js", "MongoDB", "Server Actions"],
    features: ["회원가입 · 로그인과 role 기반 권한", "쿠키 장바구니와 서버에서 가격 재조회", "주문 소유권 검사"],
    learnings: ["클라이언트가 보낸 값(가격, 수량)은 항상 서버에서 다시 확인한다"],
    githubUrl: "",
    demoUrl: "",
    featured: false,
    order: 30,
  },
  {
    slug: "team-project",
    title: "탄단지 계산기 · 곰 코치",
    summary:
      "신체 정보로 하루 목표 칼로리와 탄단지를 계산하고, 먹은 음식을 기록·통계로 확인하며 곰 코치의 안내를 받는 식단 관리 웹 서비스입니다.",
    description: [
      "성별·나이·키·체중·활동량·목표를 입력하면 하루 목표 칼로리와 탄수화물·단백질·지방(탄단지)을 계산해 주고, 매일 먹은 음식을 기록해 목표 대비 섭취 현황을 보여 주는 식단 관리 서비스입니다. 처음 방문하면 곰 코치가 안내하는 3D 헬스장 입장 화면(Three.js)이 나오고, 회원가입도 코치가 질문하는 대화 형식으로 이어집니다.",
      "계산은 Mifflin-St Jeor 식으로 기초대사량(BMR)을 구하고 활동량 계수를 곱해 유지 열량(TDEE)을 낸 뒤 목표(체지방 감량 −500kcal, 체중 유지, 근육량 증가 +400kcal)를 더하는 방식입니다. 단백질은 체중 1kg당 2g(증량은 2.2g), 지방은 목표 열량의 25%로 정하고 남는 열량을 탄수화물에 배정하며, 열량이 지나치게 낮거나 계산이 성립하지 않으면 경고를 보여 줍니다.",
      "식품 영양 정보는 공공데이터포털의 식품영양성분 DB를 서버가 대신 조회해 가져오고, 검색에 없는 음식은 직접 입력해 '내 음식'으로 저장할 수 있습니다. 먹은 양에 맞춰 영양소가 비례 계산되고, 자주 먹는 하루·끼니 식단은 '세트'로 저장해 한 번에 불러옵니다. 기록은 대시보드(최근 7일 칼로리 추이, 오늘 끼니별 현황)와 1일·7일·30일 통계로 확인하며, 목표 대비 부족한 영양소를 채울 음식을 추천하고 상황별 코치 팁도 보여 줍니다.",
      "보안 면에서는 비밀번호를 bcrypt로 해시해 저장하고 Auth.js(Credentials, JWT 세션)로 로그인하며, 식단·내 음식·세트·계산 기록은 모두 소유자만 조회하도록 userId 조건을 붙였습니다. 클라이언트가 보낸 userId나 영양 합계는 믿지 않고 허용한 필드만 매핑해 합계를 서버에서 다시 계산합니다. 공공 API 인증키는 서버에만 두고 로그인한 사용자의 검색만 중계하며, 로그인 후 이동 경로는 허용된 내부 페이지로 제한했습니다.",
      "담당 역할은 탄단지 기록과 잔여량 기능이었습니다. 목표에서 먹은 양을 뺀 잔여량을 계산하고, 목표를 넘으면 0으로 숨기지 않고 음수로 보여 초과량을 구분합니다. 기능에 필요한 자료를 조사한 뒤 기능을 나눠 하나씩 구현했고, 팀원끼리 서로 피드백을 주고받으며 완성도를 높였습니다.",
    ].join("\n\n"),
    category: "team",
    role: "탄단지 기록·잔여량 기능 담당 · 자료 조사 · 기능 구현 · 상호 피드백으로 완성도 제고",
    period: "2026.10 ~ 2026.12",
    tech: [
      "Next.js",
      "React",
      "TypeScript",
      "MongoDB",
      "Mongoose",
      "Auth.js",
      "Tailwind CSS",
      "Three.js",
      "공공데이터포털 API",
    ],
    features: [
      "Mifflin-St Jeor 식으로 BMR·TDEE를 구하고 목표별 칼로리와 탄단지를 계산",
      "공공데이터 식품영양성분 검색(브랜드 필터)과 직접 입력으로 '내 음식' 등록·즐겨찾기",
      "먹은 양에 비례해 영양소를 서버에서 계산하는 끼니별(아침·점심·저녁·간식) 식단 기록",
      "하루 또는 끼니 단위 식단을 '세트'로 저장해 한 번에 불러오기",
      "대시보드(최근 7일 칼로리 추이·오늘 끼니별 현황)와 1일·7일·30일 통계",
      "목표 대비 부족한 영양소를 채워 줄 내 음식·가이드 음식 추천",
      "Three.js 3D 헬스장 입장 화면, 곰 코치의 회원가입 대화, 상황별 코치 팁 16개",
      "bcrypt 해시 + Auth.js 로그인, 모든 기록은 소유자만 조회",
      "API 인증키는 서버에만 보관하고 로그인한 사용자의 검색만 중계(5분 캐시·동시 요청 제한)",
      "입력 범위 검증, 허용한 필드만 저장, 로그인 후 이동 경로는 내부 페이지만 허용",
    ],
    learnings: [],
    githubUrl: "",
    demoUrl: "",
    featured: true,
    order: 5,
  },
];

type ProjectDoc = ProjectData & { _id: unknown };

function toItem(doc: ProjectDoc): ProjectItem {
  return {
    id: String(doc._id),
    slug: doc.slug,
    title: doc.title,
    summary: doc.summary,
    description: doc.description ?? "",
    category: doc.category ?? "personal",
    role: doc.role ?? "",
    period: doc.period ?? "",
    tech: doc.tech ?? [],
    features: doc.features ?? [],
    learnings: doc.learnings ?? [],
    githubUrl: doc.githubUrl ?? "",
    demoUrl: doc.demoUrl ?? "",
    featured: Boolean(doc.featured),
    order: doc.order ?? 100,
  };
}

function fallbackItems(): ProjectItem[] {
  return defaultProjects.map((p) => ({ ...p, id: `default-${p.slug}` }));
}

// 컬렉션이 비어 있을 때 딱 한 번만 예시 데이터를 넣습니다. 표시(Setting)를 남겨 두기 때문에
// 나중에 관리자가 프로젝트를 모두 지워도 예시 데이터가 다시 생기지 않습니다.
// findOneAndUpdate + upsert 는 원자적이라 요청이 동시에 와도 한 번만 시드됩니다.
async function seedOnce() {
  const marker = await Setting.findOneAndUpdate(
    { key: "projects-seeded" },
    { $setOnInsert: { value: "1" } },
    { upsert: true, returnDocument: "before" },
  );
  if (marker) return;
  if ((await Project.estimatedDocumentCount()) > 0) return;
  await Project.insertMany(defaultProjects);
}

async function ready() {
  // DB 조회는 요청 시점에 실행되어야 하므로 빌드 때 미리 실행(프리렌더)되지 않게 합니다.
  await connection();
  await connectDB();
  await seedOnce();
}

// DB 에 연결할 수 없으면(환경변수 누락, 장애) 사이트가 통째로 죽는 대신 기본 예시 데이터를 보여 줍니다.
// 원인은 서버 로그에만 남기고 방문자에게는 내부 정보를 노출하지 않습니다.
function warn(error: unknown) {
  console.warn("[projects] DB 조회 실패, 기본 데이터로 대체합니다:", error instanceof Error ? error.message : error);
}

export type ProjectQuery = { q?: string; category?: string };

export async function getProjects(query: ProjectQuery = {}): Promise<{ projects: ProjectItem[]; fromDb: boolean }> {
  try {
    await ready();

    const filter: Record<string, unknown> = {};
    // ✅ [13주차] NoSQL Injection 방어: 문자열인지 확인 → 길이 제한 → 정규식 특수문자 이스케이프
    if (typeof query.q === "string" && query.q.trim() !== "") {
      const pattern = escapeRegExp(query.q.trim().slice(0, 50));
      filter.$or = [
        { title: { $regex: pattern, $options: "i" } },
        { summary: { $regex: pattern, $options: "i" } },
        { tech: { $regex: pattern, $options: "i" } },
      ];
    }
    if (query.category === "course" || query.category === "team" || query.category === "personal") {
      filter.category = query.category;
    }

    const docs = await Project.find(filter).sort({ order: 1, createdAt: 1 }).lean();
    return { projects: docs.map((d) => toItem(d as ProjectDoc)), fromDb: true };
  } catch (error) {
    warn(error);
    const q = typeof query.q === "string" ? query.q.trim().toLowerCase().slice(0, 50) : "";
    const projects = fallbackItems().filter(
      (p) =>
        (!query.category || p.category === query.category) &&
        (!q || [p.title, p.summary, ...p.tech].some((text) => text.toLowerCase().includes(q))),
    );
    return { projects, fromDb: false };
  }
}

export async function getFeaturedProjects(limit = 3): Promise<ProjectItem[]> {
  try {
    await ready();
    const docs = await Project.find({ featured: true }).sort({ order: 1, createdAt: 1 }).limit(limit).lean();
    return docs.map((d) => toItem(d as ProjectDoc));
  } catch (error) {
    warn(error);
    return fallbackItems().filter((p) => p.featured).sort((a, b) => a.order - b.order).slice(0, limit);
  }
}

export async function getProjectBySlug(slug: string): Promise<ProjectItem | null> {
  // slug 는 URL 에서 오는 값이므로 형식을 먼저 검증합니다 (문자열 외의 값이 쿼리에 들어가지 않게).
  if (typeof slug !== "string" || !/^[a-z0-9-]{1,60}$/.test(slug)) return null;
  try {
    await ready();
    const doc = await Project.findOne({ slug }).lean();
    return doc ? toItem(doc as ProjectDoc) : null;
  } catch (error) {
    warn(error);
    return fallbackItems().find((p) => p.slug === slug) ?? null;
  }
}

export async function getProjectById(id: string): Promise<ProjectItem | null> {
  if (!isValidObjectId(id)) return null;
  await ready();
  const doc = await Project.findById(id).lean();
  return doc ? toItem(doc as ProjectDoc) : null;
}

export async function createProject(data: ProjectData): Promise<void> {
  await ready();
  await Project.create(data);
}

export async function updateProject(id: string, data: ProjectData): Promise<boolean> {
  if (!isValidObjectId(id)) return false;
  await ready();
  const updated = await Project.findByIdAndUpdate(id, { $set: data }, { runValidators: true });
  return Boolean(updated);
}

export async function deleteProject(id: string): Promise<void> {
  if (!isValidObjectId(id)) return;
  await ready();
  await Project.findByIdAndDelete(id);
}
