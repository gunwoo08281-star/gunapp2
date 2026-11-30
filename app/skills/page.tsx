import type { Metadata } from "next";
import { Suspense } from "react";
import { BackLink, PageContainer, PageHeader, Skeleton } from "@/components/ui";
import { getSkillsByCategory } from "@/lib/skills";

export const metadata: Metadata = { title: "기술 스택" };

// 숙련도를 점 3개로 보여 줍니다. 스크린리더에는 "숙련도 상" 처럼 글자로 읽힙니다.
const levelDots: Record<string, number> = { 상: 3, 중: 2, 하: 1 };

function Level({ level }: { level: string }) {
  const filled = levelDots[level] ?? 1;
  return (
    <span className="flex items-center gap-2">
      <span aria-hidden="true" className="flex gap-1">
        {[1, 2, 3].map((n) => (
          <span key={n} className={`h-3 w-3 rounded-full border-2 border-foreground ${n <= filled ? "bg-spot-red" : "bg-transparent"}`} />
        ))}
      </span>
      <span className="w-4 font-mono text-xs font-bold text-muted">
        <span className="sr-only">숙련도 </span>
        {level}
      </span>
    </span>
  );
}

async function SkillGroups() {
  // MongoDB에서 카테고리별 기술 스택 가져오기 (Server Component)
  const skillGroups = await getSkillsByCategory();

  return (
    <div className="tone-cycle grid gap-8 sm:grid-cols-2">
      {skillGroups.map((section) => (
        <div
          key={section.category}
          className="hard reveal flex flex-col overflow-hidden rounded-xl border-2 border-foreground bg-card"
        >
          <h2 className="border-b-2 border-foreground bg-[var(--tone)] px-5 py-3 font-display text-2xl text-[var(--on-tone)]">
            {section.category}
          </h2>
          <ul className="flex flex-col divide-y-2 divide-line px-5">
            {section.items.map((skill) => (
              <li key={skill.id} className="flex items-center justify-between py-3.5">
                <span className="text-sm font-bold text-foreground">{skill.name}</span>
                <Level level={skill.level} />
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

export default function SkillsPage() {
  return (
    <PageContainer wide>
      <PageHeader
        eyebrow="Skills"
        title="기술 스택"
        description="수업에서 직접 사용해 본 기술을 숙련도와 함께 정리했습니다. 숙련도는 상 · 중 · 하로 스스로 평가한 값입니다."
      />
      <Suspense
        fallback={
          <div className="grid gap-8 sm:grid-cols-2">
            <Skeleton className="h-64" />
            <Skeleton className="h-64" />
          </div>
        }
      >
        <SkillGroups />
      </Suspense>
      <BackLink />
    </PageContainer>
  );
}
