import { Suspense } from "react";
import { AdminFallback } from "@/components/AdminFallback";
import { PageHeader, cardClass, secondaryButton } from "@/components/ui";
import { requireAdmin } from "@/lib/auth";
import { deleteMessageAction, toggleMessageReadAction } from "@/lib/actions";
import { getMessages } from "@/lib/messages";

// 세션을 읽는 본문은 <Suspense> 안에서 요청 시점에 실행됩니다.
async function MessagesContent() {
  await requireAdmin();

  let messages: Awaited<ReturnType<typeof getMessages>> = [];
  let failed = false;
  try {
    messages = await getMessages();
  } catch (error) {
    console.error("[admin] 메시지 조회 실패:", error instanceof Error ? error.message : error);
    failed = true;
  }
  const unread = messages.filter((m) => !m.read).length;

  return (
    <>
      <PageHeader
        eyebrow="Admin"
        title="방문자 메시지함"
        description={failed ? "DB 에 연결하지 못했습니다. MONGODB_URI 를 확인해 주세요." : `전체 ${messages.length}건 · 읽지 않음 ${unread}건`}
      />

      {!failed && messages.length === 0 ? (
        <p className="text-sm text-muted">아직 받은 메시지가 없습니다.</p>
      ) : null}

      <ul className="flex flex-col gap-3">
        {messages.map((m) => (
          <li key={m.id} className={`${cardClass} flex flex-col gap-3 px-5 py-4 ${m.read ? "opacity-60" : ""}`}>
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <p className="text-sm font-semibold text-foreground">
                {!m.read ? <span className="mr-2 rounded-md border-2 border-foreground bg-spot-red px-1.5 py-0.5 font-mono text-[10px] font-bold text-on-red">NEW</span> : null}
                {m.name}
                {m.email ? (
                  <a href={`mailto:${m.email}`} className="ml-2 font-normal text-muted underline underline-offset-4 hover:text-accent">
                    {m.email}
                  </a>
                ) : null}
              </p>
              <time dateTime={m.createdAt} className="font-mono text-xs text-muted">
                {m.createdAt ? new Date(m.createdAt).toLocaleString("ko-KR", { timeZone: "Asia/Seoul" }) : ""}
              </time>
            </div>
            {/* 방문자가 쓴 내용은 신뢰할 수 없는 입력입니다. 중괄호로만 출력해 HTML 로 해석되지 않게 합니다(저장형 XSS 방어). */}
            <p className="text-sm leading-6 whitespace-pre-wrap text-foreground">{m.message}</p>
            <div className="flex gap-2">
              <form action={toggleMessageReadAction}>
                <input type="hidden" name="id" value={m.id} />
                <input type="hidden" name="read" value={String(!m.read)} />
                <button type="submit" className={`${secondaryButton} !px-3.5 !py-1.5 !text-xs`}>
                  {m.read ? "안 읽음으로" : "읽음 표시"}
                </button>
              </form>
              <form action={deleteMessageAction}>
                <input type="hidden" name="id" value={m.id} />
                <button type="submit" className={`${secondaryButton} !px-3.5 !py-1.5 !text-xs !text-bad`}>
                  삭제
                </button>
              </form>
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}

export default function AdminMessagesPage() {
  return (
    <Suspense fallback={<AdminFallback />}>
      <MessagesContent />
    </Suspense>
  );
}
