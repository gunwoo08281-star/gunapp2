import { ProjectForm } from "@/components/ProjectForm";
import { PageHeader } from "@/components/ui";
import { requireAdmin } from "@/lib/auth";

export default async function NewProjectPage() {
  await requireAdmin();
  return (
    <>
      <PageHeader eyebrow="Admin" title="새 프로젝트" />
      <ProjectForm />
    </>
  );
}
