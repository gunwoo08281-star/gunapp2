import Link from "next/link";
import type { ReactNode } from "react";

// 여러 페이지에서 반복되는 작은 UI 조각들입니다. 색은 globals.css 의 토큰만 사용합니다.

export const cardClass = "hard rounded-xl border-2 border-foreground bg-card";

// 모든 페이지가 헤더·푸터와 같은 왼쪽 선에 맞춰 시작합니다. narrow 페이지는 글줄 길이만 제한합니다.
export function PageContainer({ children, wide = false }: { children: ReactNode; wide?: boolean }) {
  return (
    <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col px-6 py-12 sm:px-8 sm:py-16">
      <div className={`flex w-full flex-col gap-14 ${wide ? "" : "max-w-3xl"}`}>{children}</div>
    </div>
  );
}

// 스티커처럼 붙어 있는 라벨
export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <span className="hard-sm inline-block w-fit -rotate-2 rounded-md border-2 border-foreground bg-spot-red px-2.5 py-0.5 font-mono text-xs font-bold tracking-wider text-on-red uppercase">
      {children}
    </span>
  );
}

export function PageHeader({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <header className="rise relative flex flex-col gap-5 border-b-2 border-foreground pb-9">
      <Eyebrow>{eyebrow}</Eyebrow>
      <h1 className="font-display text-5xl leading-[1.1] text-foreground sm:text-7xl">
        <span className="hl">{title}</span>
      </h1>
      {description ? <p className="max-w-2xl text-base leading-7 text-muted">{description}</p> : null}
      {/* 장식 스티커 */}
      <span
        aria-hidden="true"
        className="spin-slow absolute top-0 right-0 hidden h-16 w-16 items-center justify-center text-5xl text-spot-red sm:flex"
      >
        ✺
      </span>
    </header>
  );
}

export function SectionTitle({ children, href, linkLabel }: { children: ReactNode; href?: string; linkLabel?: string }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-4">
      <h2 className="flex items-center gap-3 font-display text-3xl text-foreground sm:text-4xl">
        <span
          aria-hidden="true"
          className="inline-block h-5 w-5 shrink-0 rotate-12 rounded-sm border-2 border-foreground bg-spot-blue"
        />
        {children}
      </h2>
      {href ? (
        <Link
          href={href}
          className="hard-sm lift rounded-full border-2 border-foreground bg-card px-4 py-1.5 text-sm font-bold text-foreground"
        >
          {linkLabel ?? "전체 보기"} →
        </Link>
      ) : null}
    </div>
  );
}

export function Tag({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-full border-2 border-foreground bg-card px-2.5 py-0.5 font-mono text-[11px] leading-5 font-bold text-foreground">
      {children}
    </span>
  );
}

export function BackLink({ href = "/", children = "홈으로 돌아가기" }: { href?: string; children?: ReactNode }) {
  return (
    <Link
      href={href}
      className="hard-sm lift w-fit rounded-full border-2 border-foreground bg-card px-4 py-1.5 text-sm font-bold text-foreground"
    >
      ← {children}
    </Link>
  );
}

export const primaryButton =
  "hard-sm lift inline-flex items-center justify-center gap-2 rounded-xl border-2 border-foreground bg-spot-red px-5 py-2.5 text-sm font-bold text-on-red disabled:opacity-60";

export const secondaryButton =
  "hard-sm lift inline-flex items-center justify-center gap-2 rounded-xl border-2 border-foreground bg-card px-5 py-2.5 text-sm font-bold text-foreground";

export const inputClass =
  "w-full rounded-lg border-2 border-foreground bg-card px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted/70 transition-shadow focus:shadow-[4px_4px_0_0_var(--spot-blue)] focus:outline-none";

export function Skeleton({ className = "" }: { className?: string }) {
  return <div className={`animate-pulse rounded-xl border-2 border-dashed border-foreground/30 bg-line ${className}`} />;
}

// 가로로 흘러가는 띠. 장식용이라 스크린리더에는 읽히지 않습니다.
export function Marquee({ items, className = "", reverse = false }: { items: string[]; className?: string; reverse?: boolean }) {
  const row = (
    <ul className="flex shrink-0 items-center">
      {items.map((text, i) => (
        <li key={i} className="flex items-center gap-6 pr-6 whitespace-nowrap">
          <span>{text}</span>
          <span aria-hidden="true">✦</span>
        </li>
      ))}
    </ul>
  );
  return (
    <div aria-hidden="true" className={`overflow-hidden border-y-2 border-foreground py-2.5 ${className}`}>
      <div className={`marquee flex w-max ${reverse ? "marquee-rev" : ""}`}>
        {row}
        {row}
      </div>
    </div>
  );
}
