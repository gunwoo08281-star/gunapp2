import Link from "next/link";
import { Suspense } from "react";
import { getAdmin } from "@/lib/auth";
import { logoutAction } from "@/lib/actions";
import { profile } from "@/lib/profile";
import { NavLinks, StaticNavLinks } from "./NavLinks";

// 로그인 상태는 요청 때마다 달라지므로(쿠키를 읽음) Suspense 로 감싸서
// 나머지 헤더가 먼저 그려지게 합니다.
async function AdminNav() {
  const admin = await getAdmin();
  if (!admin) return null;
  return (
    <>
      <Link
        href="/admin"
        className="rounded-full border-2 border-foreground bg-spot-green px-3 py-1 font-mono text-xs font-bold text-on-green uppercase"
      >
        Admin
      </Link>
      <form action={logoutAction}>
        <button
          type="submit"
          className="rounded-full border-2 border-foreground bg-card px-3 py-1 text-xs font-bold text-foreground transition-colors hover:bg-spot-red hover:text-on-red"
        >
          로그아웃
        </button>
      </form>
    </>
  );
}

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-20 border-b-2 border-foreground bg-background">
      {/* 스크롤 진행 바 */}
      <div aria-hidden="true" className="scroll-progress" />
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-3 sm:px-8">
        {/* 로고: 삐딱하게 붙은 스티커. 호버하면 반대로 기웁니다 */}
        <Link
          href="/"
          className="hard-sm -rotate-2 rounded-lg border-2 border-foreground bg-spot-red px-3 py-1 text-on-red transition-transform hover:rotate-2"
        >
          <span className="font-display text-xl">{profile.name}</span>
          <span className="ml-2 hidden font-mono text-[10px] font-bold tracking-widest uppercase sm:inline">Portfolio</span>
        </Link>

        {/* 데스크톱 메뉴 */}
        <nav aria-label="주 메뉴" className="hidden items-center gap-1.5 text-sm md:flex">
          <Suspense fallback={<StaticNavLinks />}>
            <NavLinks />
          </Suspense>
          <Link
            href="/contact"
            className="hard-sm lift ml-2 rounded-full border-2 border-foreground bg-spot-blue px-4 py-1 font-bold text-on-blue"
          >
            연락처
          </Link>
          <span className="ml-2 flex items-center gap-3">
            <Suspense fallback={null}>
              <AdminNav />
            </Suspense>
          </span>
        </nav>

        {/* 모바일 메뉴: JS 없이 동작하는 <details> */}
        <details className="relative md:hidden">
          <summary className="hard-sm cursor-pointer list-none rounded-full border-2 border-foreground bg-card px-4 py-1.5 text-sm font-bold text-foreground">
            메뉴
          </summary>
          <nav
            aria-label="모바일 메뉴"
            className="hard absolute right-0 mt-3 flex w-52 flex-col rounded-xl border-2 border-foreground bg-card px-4 py-2 text-sm font-bold text-foreground"
          >
            <Suspense fallback={<StaticNavLinks vertical />}>
              <NavLinks vertical />
            </Suspense>
            <Link href="/contact" className="block py-2">
              연락처
            </Link>
          </nav>
        </details>
      </div>
    </header>
  );
}
