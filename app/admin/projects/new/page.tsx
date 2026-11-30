import { Suspense } from "react";
import { AdminFallback } from "@/components/AdminFallback";
import { ProjectForm } from "@/components/ProjectForm";
import { PageHeader } from "@/components/ui";
import { requireAdmin } from "@/lib/auth";

async function NewProjectContent() {
  await requireAdmin();
  return (
    <>
      <PageHeader eyebrow="Admin" title="새 프로젝트" />
      <ProjectForm />
    </>
  );
}

export default function NewProjectPage() {
  return (
    <Suspense fallback={<AdminFallback />}>
      <NewProjectContent />
    </Suspense>
  );
}
