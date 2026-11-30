import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { PageContainer, Skeleton } from "@/components/ui";
import { logoutAction } from "@/lib/actions";

export const metadata: Metadata = {
  title: "관리자",
  robots: { index: false, follow: false },
};

// 레이아웃은 로그인 여부를 읽지 않고 틀(메뉴)만 그립니다. 실제 권한 확인은 각 페이지가
// requireAdmin() 으로 서버에서 합니다. 쿠키를 읽는 페이지 내용은 Suspense 안에서 스트리밍됩니다.
export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <PageContainer wide>
      <nav aria-label="관리자 메뉴" className="flex gap-3 border-b-2 border-foreground pb-4 text-sm">
        <Link href="/admin" className="rounded-full border-2 border-foreground bg-card px-4 py-1.5 font-bold transition-colors hover:bg-spot-red hover:text-on-red">
          메시지함
        </Link>
        <Link href="/admin/projects" className="rounded-full border-2 border-foreground bg-card px-4 py-1.5 font-bold transition-colors hover:bg-spot-red hover:text-on-red">
          프로젝트 관리
        </Link>
        {/* 로그아웃: 세션 쿠키를 지우고 홈으로 돌아갑니다. 모바일에서도 보이도록 관리자 메뉴 줄에 둡니다. */}
        <form action={logoutAction} className="ml-auto">
          <button
            type="submit"
            className="hard-sm lift rounded-full border-2 border-foreground bg-foreground px-4 py-1.5 font-bold text-background transition-colors hover:bg-spot-red hover:text-on-red"
          >
            로그아웃
          </button>
        </form>
      </nav>
      <Suspense
        fallback={
          <>
            <Skeleton className="h-10 w-1/3" />
            <Skeleton className="h-64" />
          </>
        }
      >
        {children}
      </Suspense>
    </PageContainer>
  );
}
