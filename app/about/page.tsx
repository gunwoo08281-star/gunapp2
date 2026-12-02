import type { Metadata } from "next";
import { BackLink, PageContainer, PageHeader, SectionTitle, Tag, cardClass } from "@/components/ui";
import { certificates, interests, principles, profile } from "@/lib/profile";
import { getWeeksByPhase } from "@/lib/weeks";

export const metadata: Metadata = { title: "소개" };

export default function AboutPage() {
  const phases = getWeeksByPhase();

  return (
    <PageContainer>
      <PageHeader eyebrow="About Me" title="자기소개" />

      {/* 프로필 */}
      <section className="flex flex-col gap-6 sm:flex-row sm:gap-8">
        <div
          aria-hidden="true"
          className="hard flex h-24 w-24 shrink-0 -rotate-3 items-center justify-center rounded-xl border-2 border-foreground bg-spot-red font-display text-5xl text-on-red"
        >
          {profile.name.charAt(0)}
        </div>
        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-1">
            <h2 className="font-display text-4xl text-foreground">{profile.name}</h2>
            <p className="text-sm text-muted">
              {profile.school} {profile.major} · {profile.location}
            </p>
          </div>
          <p className="text-base leading-8 text-muted">
            {profile.intro} 보안을 고려한 안전한 웹 서비스를 만드는 것이 목표입니다.
          </p>
        </div>
      </section>

      {/* 공부하는 방식 */}
      <section className="flex flex-col gap-8">
        <SectionTitle>공부하는 방식</SectionTitle>
        <ol className="tone-cycle flex flex-col gap-6">
          {principles.map((p, i) => (
            <li
              key={p.title}
              className="hard reveal flex flex-col gap-3 rounded-xl border-2 border-foreground bg-card p-6 sm:flex-row sm:gap-6"
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 border-foreground bg-[var(--tone)] font-display text-2xl text-[var(--on-tone)]">
                {i + 1}
              </span>
              <div className="flex flex-col gap-2">
                <p className="font-display text-2xl text-foreground">{p.title}</p>
                <p className="text-sm leading-7 text-muted">{p.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* 학력 */}
      <section className="flex flex-col gap-6">
        <SectionTitle>학력</SectionTitle>
        <div className={`${cardClass} flex flex-col gap-4 px-6 py-5`}>
          <div className="flex flex-col gap-1">
            <p className="font-display text-2xl text-foreground">{profile.school}</p>
            <p className="text-sm text-muted">
              {profile.major} · {profile.period}
            </p>
          </div>
          {certificates.length > 0 ? (
            <div className="flex flex-wrap items-center gap-3 border-t-2 border-line pt-4">
              <span className="font-mono text-xs font-bold tracking-wider text-accent uppercase">자격증</span>
              {certificates.map((name) => (
                <Tag key={name}>{name}</Tag>
              ))}
            </div>
          ) : null}
        </div>
      </section>

      {/* 한 학기 요약 */}
      <section className="flex flex-col gap-8">
        <SectionTitle href="/learning" linkLabel="자세히 보기">
          {profile.course} 한 학기
        </SectionTitle>
        <ol className="flex flex-col border-l-4 border-foreground pl-8">
          {phases.map((phase) => (
            <li key={phase.phase} className="relative flex flex-col gap-1 pb-7 last:pb-0">
              <span
                aria-hidden="true"
                className="absolute top-1.5 -left-[44px] h-4 w-4 rounded-full border-2 border-foreground bg-spot-red"
              />
              <p className="font-display text-xl text-foreground">{phase.label}</p>
              <p className="text-sm text-muted">{phase.description}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* 관심 분야 */}
      <section className="flex flex-col gap-6">
        <SectionTitle>관심 분야</SectionTitle>
        <div className="flex flex-wrap gap-2">
          {interests.map((tag) => (
            <Tag key={tag}>{tag}</Tag>
          ))}
        </div>
      </section>

      <BackLink />
    </PageContainer>
  );
}
