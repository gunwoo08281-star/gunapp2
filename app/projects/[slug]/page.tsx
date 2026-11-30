import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { BackLink, Eyebrow, PageContainer, SectionTitle, Skeleton, Tag, cardClass, primaryButton, secondaryButton } from "@/components/ui";
import { categoryLabels, getProjectBySlug } from "@/lib/projects";

export const metadata: Metadata = { title: "프로젝트 상세" };

async function ProjectDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) notFound();

  return (
    <>
      <header className="rise flex flex-col gap-5 border-b-2 border-foreground pb-9">
        <Eyebrow>
          {categoryLabels[project.category]}
          {project.period ? ` · ${project.period}` : ""}
        </Eyebrow>
        <h1 className="font-display text-5xl leading-[1.1] text-foreground sm:text-6xl">
          <span className="hl">{project.title}</span>
        </h1>
        <p className="text-lg leading-8 text-muted">{project.summary}</p>
        {/* 링크는 저장할 때 http(s) 만 허용하도록 검증했지만, 출력할 때도 한 번 더 확인합니다(이중 방어). */}
        <div className="flex flex-wrap gap-3 pt-2">
          {/^https?:\/\//.test(project.githubUrl) ? (
            <a href={project.githubUrl} rel="noopener noreferrer" className={primaryButton}>
              GitHub →
            </a>
          ) : null}
          {/^https?:\/\//.test(project.demoUrl) ? (
            <a href={project.demoUrl} rel="noopener noreferrer" className={secondaryButton}>
              라이브 데모 →
            </a>
          ) : null}
        </div>
      </header>

      {project.role ? (
        <div className={`${cardClass} flex flex-col gap-1 px-6 py-4`}>
          <span className="font-mono text-xs font-bold tracking-wider text-accent uppercase">내 역할</span>
          <span className="text-base font-bold text-foreground">{project.role}</span>
        </div>
      ) : null}

      {project.description ? (
        <section className="flex flex-col gap-5">
          <SectionTitle>개요</SectionTitle>
          {/* whitespace-pre-wrap 으로 줄바꿈을 보여 줍니다. HTML 로 해석하지 않으므로 입력값이 스크립트로 실행되지 않습니다. */}
          <p className="text-base leading-8 whitespace-pre-wrap text-muted">{project.description}</p>
        </section>
      ) : null}

      {project.features.length > 0 ? (
        <section className="flex flex-col gap-5">
          <SectionTitle>주요 기능</SectionTitle>
          <ul className="flex list-disc flex-col gap-2 pl-5 text-base leading-8 text-muted marker:text-accent">
            {project.features.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
        </section>
      ) : null}

      {project.learnings.length > 0 ? (
        <section className="flex flex-col gap-5">
          <SectionTitle>배운 점</SectionTitle>
          <ul className="flex list-disc flex-col gap-2 pl-5 text-base leading-8 text-muted marker:text-accent">
            {project.learnings.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
        </section>
      ) : null}

      {project.tech.length > 0 ? (
        <section className="flex flex-col gap-5">
          <SectionTitle>기술 스택</SectionTitle>
          <div className="flex flex-wrap gap-1.5">
            {project.tech.map((t) => (
              <Tag key={t}>{t}</Tag>
            ))}
          </div>
        </section>
      ) : null}
    </>
  );
}

export default function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  return (
    <PageContainer>
      <Suspense
        fallback={
          <>
            <Skeleton className="h-10 w-2/3" />
            <Skeleton className="h-48" />
          </>
        }
      >
        <ProjectDetail params={params} />
      </Suspense>
      <BackLink href="/projects">프로젝트 목록으로</BackLink>
    </PageContainer>
  );
}
