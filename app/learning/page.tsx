import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { BackLink, PageContainer, PageHeader, Tag } from "@/components/ui";
import { getWeeksByPhase, weeks } from "@/lib/weeks";

export const metadata: Metadata = {
  title: "학습 기록",
  description: "웹서버보안프로그래밍 1~15주차 학습 기록과 과제 링크",
};

const linkClass = "text-xs font-bold text-foreground underline underline-offset-4 transition-colors hover:text-accent";

export default function LearningPage() {
  const phases = getWeeksByPhase();
  const linked = weeks.filter((w) => w.repoUrl || w.deployUrl).length;

  return (
    <PageContainer>
      <PageHeader
        eyebrow="Learning Log"
        title="주차별 학습 기록"
        description="웹서버보안프로그래밍 15주 동안 무엇을 만들고 무엇을 배웠는지 정리했습니다. 과제 레포와 배포 주소는 주차 항목에서 바로 열 수 있습니다."
      />

      {/* 진행률 */}
      <div className="flex flex-col gap-3">
        <div className="flex items-baseline justify-between text-sm">
          <span className="font-bold text-foreground">
            {weeks.length}주 과정 중 {weeks.length}주 기록 완료
          </span>
          <span className="font-mono text-xs text-muted">
            과제 링크 {linked}/{weeks.length}
          </span>
        </div>
        <div
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={weeks.length}
          aria-valuenow={weeks.length}
          aria-label="학습 기록 진행률"
          className="hard-sm h-5 w-full overflow-hidden rounded-full border-2 border-foreground bg-card"
        >
          <div className="stripes h-full w-full" />
        </div>
      </div>

      {phases.map((phase) => (
        <section key={phase.phase} aria-labelledby={`phase-${phase.phase}`} className="flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <h2 id={`phase-${phase.phase}`} className="font-display text-3xl text-foreground sm:text-4xl">
              <span className="hl" style={{ "--hl": "var(--spot-red)" } as CSSProperties}>
                {phase.label}
              </span>
            </h2>
            <p className="text-sm text-muted">{phase.description}</p>
          </div>

          <ul className="flex flex-col gap-5">
            {phase.weeks.map((w) => (
              <li key={w.week} className="hard reveal grid gap-x-6 gap-y-3 rounded-xl border-2 border-foreground bg-card p-5 sm:grid-cols-[5rem_1fr] sm:p-6">
                <span className="font-display text-4xl leading-none text-spot-red [-webkit-text-stroke:2px_var(--foreground)]">{String(w.week).padStart(2, "0")}</span>
                <div className="flex min-w-0 flex-col gap-3">
                  <div className="flex flex-col gap-1">
                    <h3 className="font-display text-2xl text-foreground">{w.title}</h3>
                    <p className="text-sm leading-6 text-muted">{w.summary}</p>
                  </div>

                  <details className="text-sm">
                    <summary className="w-fit cursor-pointer font-bold text-foreground underline underline-offset-4 select-none hover:text-accent">
                      배운 점 보기
                    </summary>
                    <ul className="mt-2 flex list-disc flex-col gap-1 pl-5 text-muted marker:text-accent">
                      {w.learned.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </details>

                  <div className="flex flex-wrap items-center gap-1.5">
                    {w.keywords.map((k) => (
                      <Tag key={k}>{k}</Tag>
                    ))}
                    {w.repoUrl ? (
                      <a href={w.repoUrl} rel="noopener noreferrer" className={`ml-2 ${linkClass}`}>
                        과제 레포 →
                      </a>
                    ) : null}
                    {w.deployUrl ? (
                      <a href={w.deployUrl} rel="noopener noreferrer" className={`ml-2 ${linkClass}`}>
                        배포 결과 →
                      </a>
                    ) : null}
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </section>
      ))}

      <BackLink />
    </PageContainer>
  );
}
