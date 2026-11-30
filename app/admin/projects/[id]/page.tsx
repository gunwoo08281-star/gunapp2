import { notFound } from "next/navigation";
import { Suspense } from "react";
import { AdminFallback } from "@/components/AdminFallback";
import { ProjectForm } from "@/components/ProjectForm";
import { PageHeader } from "@/components/ui";
import { requireAdmin } from "@/lib/auth";
import { getProjectById } from "@/lib/projects";

async function EditProjectContent({ params }: { params: Promise<{ id: string }> }) {
  await requireAdmin();
  const { id } = await params;
  const project = await getProjectById(id);
  if (!project) notFound();

  return (
    <>
      <PageHeader eyebrow="Admin" title="프로젝트 수정" />
      <ProjectForm project={project} />
    </>
  );
}

export default function EditProjectPage({ params }: { params: Promise<{ id: string }> }) {
  return (
    <Suspense fallback={<AdminFallback />}>
      <EditProjectContent params={params} />
    </Suspense>
  );
}
