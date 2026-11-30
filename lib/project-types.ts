// 프로젝트 관련 타입과 상수. DB(mongoose)를 import 하지 않으므로
// 클라이언트 컴포넌트(ProjectForm)에서도 안전하게 가져다 쓸 수 있습니다.
export type ProjectCategory = "course" | "team" | "personal";

export type ProjectData = {
  slug: string;
  title: string;
  summary: string;
  description: string;
  category: ProjectCategory;
  role: string;
  period: string;
  tech: string[];
  features: string[];
  learnings: string[];
  githubUrl: string;
  demoUrl: string;
  featured: boolean;
  order: number;
};

export type ProjectItem = ProjectData & { id: string };

export const categoryLabels: Record<ProjectCategory, string> = {
  course: "수업 과제",
  team: "팀 프로젝트",
  personal: "개인 프로젝트",
};
