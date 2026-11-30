"use client";

import { BackLink, PageContainer, PageHeader, secondaryButton } from "@/components/ui";

// 예외가 발생해도 스택 트레이스나 DB 정보 같은 내부 정보를 방문자에게 보여 주지 않습니다 (6주차).
export default function GlobalError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <PageContainer>
      <PageHeader eyebrow="Error" title="문제가 발생했습니다" description="잠시 후 다시 시도해 주세요." />
      <div>
        <button type="button" onClick={reset} className={secondaryButton}>
          다시 시도
        </button>
      </div>
      <BackLink />
    </PageContainer>
  );
}
