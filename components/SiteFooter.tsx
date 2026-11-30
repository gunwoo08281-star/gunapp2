import Link from "next/link";
import { profile } from "@/lib/profile";

export function SiteFooter() {
  return (
    <footer className="mt-auto">
      {/* 경고 테이프 */}
      <div aria-hidden="true" className="stripes h-4 border-y-2 border-foreground" />
      <div className="bg-foreground text-background">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-10 text-sm sm:flex-row sm:items-end sm:justify-between sm:px-8">
          <div className="flex flex-col gap-2">
            <p className="font-display text-3xl">{profile.name}</p>
            <p className="opacity-75">
              {profile.school} {profile.major} · {profile.course} 기말과제
            </p>
            <p className="font-mono text-xs opacity-60">© 2026 · BREAK IT. FIX IT. SHIP IT.</p>
          </div>
          <div className="flex flex-wrap items-center gap-3 font-bold">
            <a
              href={profile.github}
              rel="noopener noreferrer"
              className="rounded-full border-2 border-background px-4 py-1.5 transition-colors hover:bg-spot-red hover:text-on-red"
            >
              GitHub
            </a>
            <a
              href={`mailto:${profile.email}`}
              className="rounded-full border-2 border-background px-4 py-1.5 transition-colors hover:bg-spot-blue hover:text-on-blue"
            >
              이메일
            </a>
            <Link
              href="/login"
              className="rounded-full border-2 border-background px-4 py-1.5 transition-colors hover:bg-spot-green hover:text-on-green"
            >
              관리자
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
