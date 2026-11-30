import { connection } from "next/server";
import { connectDB } from "./mongodb";
import { Skill as SkillModel } from "@/models/Skill";

// 타입 정의
export type Skill = {
  id: string;
  category: string;
  name: string;
  level: "상" | "중" | "하";
};

type SkillDocLike = {
  _id: unknown;
  category: string;
  name: string;
  level: string;
};

function toSkill(doc: SkillDocLike): Skill {
  return {
    id: String(doc._id),
    category: doc.category,
    name: doc.name,
    level: doc.level as "상" | "중" | "하",
  };
}

const defaultSkills: Omit<Skill, "id">[] = [
  { category: "Frontend", name: "HTML / CSS", level: "중" },
  { category: "Frontend", name: "JavaScript", level: "중" },
  { category: "Frontend", name: "TypeScript", level: "중" },
  { category: "Frontend", name: "React", level: "중" },
  { category: "Frontend", name: "Next.js", level: "중" },
  { category: "Frontend", name: "Tailwind CSS", level: "중" },
  { category: "Backend", name: "Node.js", level: "중" },
  { category: "Backend", name: "Express", level: "중" },
  { category: "Backend", name: "MongoDB / Mongoose", level: "중" },
  { category: "Backend", name: "REST API", level: "중" },
  { category: "보안", name: "웹 보안 기초 (OWASP)", level: "중" },
  { category: "보안", name: "인증/인가 · RBAC", level: "중" },
  { category: "보안", name: "XSS · NoSQL Injection · IDOR 방어", level: "중" },
  { category: "보안", name: "HTTPS / TLS", level: "중" },
  { category: "도구", name: "Git / GitHub", level: "중" },
  { category: "도구", name: "VS Code", level: "중" },
  { category: "도구", name: "Vercel", level: "중" },
];

// DB가 비어있으면 초기 데이터를 넣어줌
async function seedIfEmpty() {
  const count = await SkillModel.countDocuments();
  if (count > 0) return;
  await SkillModel.insertMany(defaultSkills);
}

// 전체 스킬 조회. DB 에 연결할 수 없으면 기본 목록으로 대체합니다.
export async function getSkills(): Promise<Skill[]> {
  await connection();
  try {
    await connectDB();
    await seedIfEmpty();
    const docs = await SkillModel.find().sort({ category: 1, createdAt: 1 }).lean();
    return docs.map((doc) => toSkill(doc as SkillDocLike));
  } catch (error) {
    console.warn("[skills] DB 조회 실패, 기본 데이터로 대체합니다:", error instanceof Error ? error.message : error);
    return defaultSkills.map((s, i) => ({ ...s, id: `default-${i}` }));
  }
}

// 카테고리별로 그룹핑해서 반환
export async function getSkillsByCategory(): Promise<{ category: string; items: Skill[] }[]> {
  const skills = await getSkills();

  const grouped = skills.reduce<Record<string, Skill[]>>((acc, skill) => {
    if (!acc[skill.category]) acc[skill.category] = [];
    acc[skill.category].push(skill);
    return acc;
  }, {});

  return Object.entries(grouped).map(([category, items]) => ({ category, items }));
}
