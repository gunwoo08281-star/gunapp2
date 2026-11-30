"use client";

import { useActionState } from "react";
import { loginAction, type FormState } from "@/lib/actions";
import { SubmitButton } from "./SubmitButton";
import { inputClass } from "./ui";

const initial: FormState = {};

export function LoginForm({ next }: { next: string }) {
  const [state, formAction] = useActionState(loginAction, initial);

  return (
    <form action={formAction} className="flex flex-col gap-4">
      <input type="hidden" name="next" value={next} />
      <div className="flex flex-col gap-1.5">
        <label htmlFor="username" className="text-sm font-medium text-foreground">
          아이디
        </label>
        <input id="username" name="username" type="text" required autoComplete="username" autoCapitalize="none" spellCheck={false} maxLength={254} className={inputClass} />
      </div>
      <div className="flex flex-col gap-1.5">
        <label htmlFor="password" className="text-sm font-medium text-foreground">
          비밀번호
        </label>
        <input id="password" name="password" type="password" required autoComplete="current-password" maxLength={200} className={inputClass} />
      </div>
      {state.error ? (
        <p role="alert" className="text-sm font-medium text-bad">
          {state.error}
        </p>
      ) : null}
      <div>
        <SubmitButton pendingLabel="확인 중…">로그인</SubmitButton>
      </div>
    </form>
  );
}
