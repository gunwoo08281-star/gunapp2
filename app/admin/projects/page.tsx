import Link from "next/link";
import { Suspense } from "react";
import { AdminFallback } from "@/components/AdminFallback";
import { PageHeader, cardClass, primaryButton, secondaryButton } from "@/components/ui";
import { requireAdmin } from "@/lib/auth";
import { deleteProjectAction } from "@/lib/actions";
import { categoryLabels, getProjects } from "@/lib/projects";

async function ProjectsContent() {
  await requireAdmin();
  const { projects, fromDb } = await getProjects();

  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <PageHeader eyebrow="Admin" title="프로젝트 관리" description="홈과 프로젝트 페이지에 표시되는 프로젝트를 추가·수정·삭제합니다." />
        <Link href="/admin/projects/new" className={primaryButton}>
          + 새 프로젝트
        </Link>
      </div>

      {!fromDb ? (
        <p role="alert" className="rounded-xl border-2 border-foreground bg-spot-sand px-4 py-3 text-sm font-bold text-on-sand">
          DB 에 연결하지 못해 기본 예시 데이터를 보여 주고 있습니다. 이 상태에서는 저장·삭제가 되지 않습니다. MONGODB_URI 를 확인해 주세요.
        </p>
      ) : null}

      <ul className="flex flex-col gap-3">
        {projects.map((p) => (
          <li key={p.id} className={`${cardClass} flex flex-wrap items-center justify-between gap-3 px-5 py-4`}>
            <div className="flex min-w-0 flex-col gap-0.5">
              <p className="font-medium text-foreground">
                {p.title}
                {p.featured ? <span className="ml-2 text-xs font-normal text-accent">★ 대표</span> : null}
              </p>
              <p className="font-mono text-xs text-muted">
                {categoryLabels[p.category]} · /projects/{p.slug} · 순서 {p.order}
              </p>
            </div>
            <div className="flex gap-2">
              {fromDb ? (
                <>
                  <Link href={`/admin/projects/${p.id}`} className={`${secondaryButton} !px-3.5 !py-1.5 !text-xs`}>
                    수정
                  </Link>
                  <form action={deleteProjectAction}>
                    <input type="hidden" name="id" value={p.id} />
                    <button type="submit" className={`${secondaryButton} !px-3.5 !py-1.5 !text-xs !text-bad`}>
                      삭제
                    </button>
                  </form>
                </>
              ) : null}
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}

export default function AdminProjectsPage() {
  return (
    <Suspense fallback={<AdminFallback />}>
      <ProjectsContent />
    </Suspense>
  );
}
