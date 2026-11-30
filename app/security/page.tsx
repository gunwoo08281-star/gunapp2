import type { Metadata } from "next";
import { BackLink, PageContainer, PageHeader, SectionTitle, cardClass } from "@/components/ui";
import { appliedDefenses, vulnerabilities } from "@/lib/security-notes";

export const metadata: Metadata = {
  title: "보안 실습",
  description: "OWASP 5종 취약점을 재현하고 수정한 과정과 이 사이트에 적용한 방어",
};

// 코드 조각은 <pre> 안에 텍스트로만 넣습니다. 중괄호로 렌더링하므로 React 가 이스케이프해 줍니다.
function Code({ label, children, tone }: { label: string; children: string; tone: "bad" | "good" }) {
  return (
    <div className="flex min-w-0 flex-col gap-1.5">
      <span className={`font-mono text-xs font-semibold ${tone === "bad" ? "text-bad" : "text-good"}`}>
        {tone === "bad" ? "− " : "+ "}
        {label}
      </span>
      <pre
        className={`overflow-x-auto rounded-md border-l-4 bg-foreground/[.06] p-4 font-mono text-xs leading-5 text-foreground ${
          tone === "bad" ? "border-bad" : "border-good"
        }`}
      >
        <code>{children}</code>
      </pre>
    </div>
  );
}

export default function SecurityPage() {
  return (
    <PageContainer wide>
      <PageHeader
        eyebrow="Security Lab"
        title="웹 보안 실습 정리"
        description="12~14주차에 취약한 코드를 직접 재현하고 고쳤습니다. 각 항목은 원인 → 영향 → 수정 순서로 정리했습니다."
      />

      {/* 요약표 */}
      <section className="flex flex-col gap-6">
        <SectionTitle>5종 취약점 요약</SectionTitle>
        <div className={`${cardClass} overflow-x-auto`}>
          <table className="w-full min-w-[640px] text-left text-sm">
            <caption className="sr-only">취약점 이름, 원인, 수정 방법 요약표</caption>
            <thead className="border-b-2 border-foreground bg-spot-sand font-mono text-xs font-bold tracking-wider text-on-sand uppercase">
              <tr>
                <th scope="col" className="px-4 py-3 font-bold">취약점</th>
                <th scope="col" className="px-4 py-3 font-bold">원인</th>
                <th scope="col" className="px-4 py-3 font-bold">수정</th>
              </tr>
            </thead>
            <tbody>
              {vulnerabilities.map((v) => (
                <tr key={v.id} className="border-b-2 border-line align-top last:border-0">
                  <th scope="row" className="px-4 py-4 font-display text-lg whitespace-nowrap text-foreground">
                    <a href={`#${v.id}`} className="underline-offset-4 hover:text-accent hover:underline">
                      {v.name}
                    </a>
                  </th>
                  <td className="px-4 py-4 leading-6 text-muted">{v.cause}</td>
                  <td className="px-4 py-4 leading-6 text-muted">{v.fix}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 취약점별 상세 */}
      <section className="flex flex-col gap-8">
        <SectionTitle>재현 → 수정 기록</SectionTitle>
        {vulnerabilities.map((v, index) => (
          <article key={v.id} id={v.id} className={`${cardClass} flex scroll-mt-24 flex-col gap-6 px-6 py-7 sm:px-8`}>
            <header className="flex flex-col gap-1.5">
              <span className="font-mono text-xs font-bold tracking-wider text-accent">
                {String(index + 1).padStart(2, "0")} / {String(vulnerabilities.length).padStart(2, "0")} · {v.week}
              </span>
              <h3 className="font-display text-3xl text-foreground">{v.name}</h3>
            </header>
            <dl className="grid gap-4 text-sm leading-6 sm:grid-cols-3">
              {[
                ["원인", v.cause],
                ["영향", v.impact],
                ["수정", v.fix],
              ].map(([term, desc]) => (
                <div key={term} className="flex flex-col gap-1">
                  <dt className="font-mono text-xs font-bold tracking-wider text-accent uppercase">{term}</dt>
                  <dd className="text-foreground">{desc}</dd>
                </div>
              ))}
            </dl>
            <div className="grid gap-4 lg:grid-cols-2">
              <Code label="수정 전 (취약)" tone="bad">
                {v.before}
              </Code>
              <Code label="수정 후 (안전)" tone="good">
                {v.after}
              </Code>
            </div>
          </article>
        ))}
      </section>

      {/* 이 사이트에 적용한 방어 */}
      <section className="flex flex-col gap-6">
        <SectionTitle>이 포트폴리오 사이트에 적용한 방어</SectionTitle>
        <ul className="grid gap-5 sm:grid-cols-2">
          {appliedDefenses.map((d) => (
            <li key={d.title} className={`${cardClass} flex flex-col gap-2 px-6 py-5`}>
              <p className="font-display text-xl text-foreground">{d.title}</p>
              <p className="text-sm leading-6 text-muted">{d.detail}</p>
              <code className="mt-auto pt-2 font-mono text-xs font-bold text-accent">{d.where}</code>
            </li>
          ))}
        </ul>
      </section>

      {/* 한계 */}
      <section className="hard flex flex-col gap-4 rounded-xl border-2 border-dashed border-foreground bg-card p-6">
        <h2 className="font-display text-3xl text-foreground">알고 있는 한계</h2>
        <ul className="flex list-disc flex-col gap-2 pl-5 text-sm leading-7 text-muted marker:text-accent">
          <li>Rate Limiting 은 서버 프로세스 메모리에만 저장되므로 여러 인스턴스로 확장하면 Redis 같은 공유 저장소가 필요합니다.</li>
          <li>Content-Security-Policy 는 적용하지 않았습니다. 인라인 스크립트 예외를 튜닝한 뒤 추가하는 것이 다음 단계입니다.</li>
          <li>관리자 인증은 1인용 환경변수 기반입니다. 여러 사용자가 필요해지면 Auth.js 같은 검증된 라이브러리로 옮기는 편이 안전합니다.</li>
        </ul>
      </section>

      <BackLink />
    </PageContainer>
  );
}
