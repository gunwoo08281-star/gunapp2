import { notFound } from "next/navigation";
import { ProjectForm } from "@/components/ProjectForm";
import { PageHeader } from "@/components/ui";
import { requireAdmin } from "@/lib/auth";
import { getProjectById } from "@/lib/projects";

export default async function EditProjectPage({ params }: { params: Promise<{ id: string }> }) {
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
