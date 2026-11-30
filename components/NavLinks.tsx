"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export const navItems = [
  { href: "/about", label: "소개" },
  { href: "/skills", label: "스킬" },
  { href: "/projects", label: "프로젝트" },
  { href: "/learning", label: "학습 기록" },
  { href: "/security", label: "보안 실습" },
] as const;

const base = "rounded-full border-2 px-3.5 py-1 font-bold transition-colors";

// 현재 페이지에 해당하는 메뉴를 강조합니다. usePathname 을 쓰는 클라이언트 컴포넌트입니다.
export function NavLinks({ vertical = false }: { vertical?: boolean }) {
  const pathname = usePathname();
  return (
    <>
      {navItems.map((item) => {
        const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
        if (vertical) {
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={`block py-2 ${active ? "text-accent" : ""}`}
            >
              {active ? "● " : ""}
              {item.label}
            </Link>
          );
        }
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={active ? "page" : undefined}
            className={`${base} ${
              active
                ? "border-foreground bg-spot-blue text-on-blue"
                : "border-transparent text-foreground hover:border-foreground hover:bg-card"
            }`}
          >
            {item.label}
          </Link>
        );
      })}
    </>
  );
}

// 경로를 읽는 동안(또는 미리 그려지는 동안) 보여 줄 같은 모양의 링크 목록
export function StaticNavLinks({ vertical = false }: { vertical?: boolean }) {
  return (
    <>
      {navItems.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          className={vertical ? "block py-2" : `${base} border-transparent text-foreground`}
        >
          {item.label}
        </Link>
      ))}
    </>
  );
}
