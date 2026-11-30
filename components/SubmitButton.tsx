"use client";

import { useFormStatus } from "react-dom";
import { primaryButton } from "./ui";

// 폼이 전송 중일 때 버튼을 잠가 중복 제출을 막습니다.
export function SubmitButton({ children, pendingLabel = "처리 중…" }: { children: React.ReactNode; pendingLabel?: string }) {
  const { pending } = useFormStatus();
  return (
    <button type="submit" disabled={pending} className={primaryButton}>
      {pending ? pendingLabel : children}
    </button>
  );
}
