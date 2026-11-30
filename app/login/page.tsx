import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { LoginForm } from "@/components/LoginForm";
import { BackLink, PageContainer, PageHeader, Skeleton } from "@/components/ui";
import { getAdmin } from "@/lib/auth";
import { safeNextPath } from "@/lib/validate";

export const metadata: Metadata = {
  title: "관리자 로그인",
  robots: { index: false, follow: false },
};

async function LoginContent({ searchParams }: { searchParams: Promise<{ [key: string]: string | string[] | undefined }> }) {
  const params = await searchParams;
  // ?next= 값은 사이트 내부의 /admin 경로일 때만 사용합니다 (오픈 리다이렉트 방지).
  const next = safeNextPath(typeof params.next === "string" ? params.next : undefined);

  // 이미 로그인한 상태라면 바로 관리자 화면으로 보냅니다.
  if (await getAdmin()) redirect(next);

  return <LoginForm next={next} />;
}

export default function LoginPage({ searchParams }: { searchParams: Promise<{ [key: string]: string | string[] | undefined }> }) {
  return (
    <PageContainer>
      <PageHeader
        eyebrow="Admin"
        title="관리자 로그인"
        description="포트폴리오 주인만 사용하는 화면입니다. 방문자 메시지 확인과 프로젝트 관리가 가능합니다."
      />
      <div className="max-w-sm">
        <Suspense fallback={<Skeleton className="h-56" />}>
          <LoginContent searchParams={searchParams} />
        </Suspense>
      </div>
      <BackLink />
    </PageContainer>
  );
}
