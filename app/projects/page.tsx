import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { ProjectCard } from "@/components/ProjectCard";
import { BackLink, PageContainer, PageHeader, Skeleton, inputClass, secondaryButton } from "@/components/ui";
import { categoryLabels, getProjects } from "@/lib/projects";

export const metadata: Metadata = {
  title: "프로젝트",
  description: "수업 과제, 팀 프로젝트, 개인 프로젝트 모음",
};

type SearchParams = Promise<{ [key: string]: string | string[] | undefined }>;

// searchParams 는 요청마다 달라지는 값이라 Suspense 안의 컴포넌트에서 읽습니다.
// ?q=a&q=b 처럼 배열로 들어올 수도 있으므로 문자열일 때만 사용합니다 (NoSQL Injection 방어의 1단계).
function first(value: string | string[] | undefined): string {
  return typeof value === "string" ? value : "";
}

async function ProjectResults({ searchParams }: { searchParams: SearchParams }) {
  const params = await searchParams;
  const q = first(params.q).slice(0, 50);
  const category = first(params.category);
  const { projects } = await getProjects({ q, category });

  if (projects.length === 0) {
    return (
      <div className="flex flex-col items-start gap-3 rounded-xl border-2 border-dashed border-foreground px-6 py-8">
        <p className="text-sm text-muted">조건에 맞는 프로젝트가 없습니다.</p>
        <Link href="/projects" className="text-sm font-bold text-foreground underline underline-offset-4 hover:text-accent">
          필터 초기화
        </Link>
      </div>
    );
  }

  return (
    <>
      <p className="font-mono text-xs text-muted" aria-live="polite">
        {projects.length}개의 프로젝트{q ? ` · 검색어 “${q}”` : ""}
      </p>
      <ul className="tone-cycle grid gap-6 sm:grid-cols-2">
        {projects.map((p) => (
          <ProjectCard key={p.id} project={p} />
        ))}
      </ul>
    </>
  );
}

async function SearchControls({ searchParams }: { searchParams: SearchParams }) {
  const params = await searchParams;
  const q = first(params.q).slice(0, 50);
  const category = first(params.category);

  const chips: { label: string; value: string }[] = [
    { label: "전체", value: "" },
    ...Object.entries(categoryLabels).map(([value, label]) => ({ label, value })),
  ];

  return (
    <div className="flex flex-col gap-4">
      <form action="/projects" method="get" role="search" className="flex gap-2">
        <label htmlFor="q" className="sr-only">
          프로젝트 검색
        </label>
        <input
          id="q"
          name="q"
          type="search"
          maxLength={50}
          defaultValue={q}
          placeholder="제목, 요약, 기술 스택으로 검색"
          className={inputClass}
        />
        {category ? <input type="hidden" name="category" value={category} /> : null}
        <button type="submit" className={`${secondaryButton} shrink-0`}>
          검색
        </button>
      </form>
      <div className="flex flex-wrap gap-2" role="group" aria-label="분류 필터">
        {chips.map((chip) => {
          const active = chip.value === category;
          const href = `/projects?${new URLSearchParams({ ...(q ? { q } : {}), ...(chip.value ? { category: chip.value } : {}) }).toString()}`;
          return (
            <Link
              key={chip.label}
              href={href}
              aria-current={active ? "true" : undefined}
              className={`rounded-full border-2 border-foreground px-4 py-1.5 text-sm font-bold transition-colors ${
                active ? "hard-sm bg-spot-blue text-on-blue" : "bg-card text-foreground hover:bg-spot-red hover:text-on-red"
              }`}
            >
              {chip.label}
            </Link>
          );
        })}
      </div>
    </div>
  );
}

export default function ProjectsPage({ searchParams }: { searchParams: SearchParams }) {
  return (
    <PageContainer wide>
      <PageHeader
        eyebrow="Projects"
        title="프로젝트"
        description="수업 과제부터 팀 프로젝트까지, 무엇을 만들었고 어떤 역할을 맡았는지 정리했습니다."
      />

      <div className="flex flex-col gap-6">
        <Suspense fallback={<Skeleton className="h-24" />}>
          <SearchControls searchParams={searchParams} />
        </Suspense>
        <Suspense
          fallback={
            <div className="grid gap-6 sm:grid-cols-2">
              <Skeleton className="h-52" />
              <Skeleton className="h-52" />
            </div>
          }
        >
          <ProjectResults searchParams={searchParams} />
        </Suspense>
      </div>

      <BackLink />
    </PageContainer>
  );
}
