"use client";

import { useRef, type ReactNode } from "react";

// 포인터(마우스·펜) 위치를 CSS 변수로 넘겨 주는 얇은 래퍼입니다.
//   --nx, --ny : 영역 중심 기준 -1 ~ 1  → 시차 효과(.par-*)
// 자식은 서버에서 그린 그대로이고, 움직임은 전부 CSS 가 담당합니다.
export function PointerField({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  function onMove(e: React.PointerEvent<HTMLDivElement>) {
    if (e.pointerType === "touch") return;
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    el.style.setProperty("--nx", String((x / rect.width) * 2 - 1));
    el.style.setProperty("--ny", String((y / rect.height) * 2 - 1));
  }

  function onLeave() {
    const el = ref.current;
    if (!el) return;
    for (const name of ["--nx", "--ny"]) el.style.removeProperty(name);
  }

  return (
    <div ref={ref} onPointerMove={onMove} onPointerLeave={onLeave} className={className}>
      {children}
    </div>
  );
}
