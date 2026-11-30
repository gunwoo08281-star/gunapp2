"use client";

import { useActionState } from "react";
import { sendMessageAction, type FormState } from "@/lib/actions";
import { SubmitButton } from "./SubmitButton";
import { inputClass } from "./ui";

const initial: FormState = {};

export function ContactForm() {
  const [state, formAction] = useActionState(sendMessageAction, initial);

  if (state.ok) {
    return (
      <div role="status" className="hard rounded-xl border-2 border-foreground bg-spot-green px-6 py-8 text-on-green">
        <p className="font-display text-3xl">메시지가 전달되었습니다.</p>
        <p className="mt-1 text-sm font-bold">확인 후 남겨 주신 이메일로 답장드리겠습니다.</p>
      </div>
    );
  }

  return (
    <form action={formAction} className="flex flex-col gap-4" noValidate>
      {/* 허니팟: 사람에게는 보이지 않고 봇만 채우는 입력란 */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>
          웹사이트
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="name" className="text-sm font-medium text-foreground">
          이름
        </label>
        <input id="name" name="name" type="text" required maxLength={50} autoComplete="name" className={inputClass} />
      </div>
      <div className="flex flex-col gap-1.5">
        <label htmlFor="email" className="text-sm font-medium text-foreground">
          이메일
        </label>
        <input id="email" name="email" type="email" required maxLength={254} autoComplete="email" className={inputClass} />
      </div>
      <div className="flex flex-col gap-1.5">
        <label htmlFor="message" className="text-sm font-medium text-foreground">
          메시지
        </label>
        <textarea id="message" name="message" required minLength={10} maxLength={2000} rows={6} className={inputClass} />
        <span className="text-xs text-muted">10자 이상 2000자 이하</span>
      </div>

      {state.error ? (
        <p role="alert" className="text-sm font-medium text-bad">
          {state.error}
        </p>
      ) : null}

      <div>
        <SubmitButton pendingLabel="보내는 중…">메시지 보내기</SubmitButton>
      </div>
    </form>
  );
}
