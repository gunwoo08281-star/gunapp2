import Link from "next/link";
import { Suspense, type CSSProperties } from "react";
import { PointerField } from "@/components/PointerField";
import { ProjectCard } from "@/components/ProjectCard";
import { Eyebrow, Marquee, SectionTitle, Skeleton, primaryButton, secondaryButton } from "@/components/ui";
import { getFeaturedProjects } from "@/lib/projects";
import { interests, profile } from "@/lib/profile";
import { getWeeksByPhase, weeks } from "@/lib/weeks";
import { vulnerabilities } from "@/lib/security-notes";

async function FeaturedProjects() {
  const projects = await getFeaturedProjects(3);
  if (projects.length === 0) {
    return <p className="text-sm text-muted">표시할 대표 프로젝트가 아직 없습니다.</p>;
  }
  return (
    <ul className="tone-cycle grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {projects.map((p) => (
        <ProjectCard key={p.id} project={p} />
      ))}
    </ul>
  );
}

function FeaturedFallback() {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      <Skeleton className="h-56" />
      <Skeleton className="h-56" />
      <Skeleton className="hidden h-56 lg:block" />
    </div>
  );
}

// 제목을 단어로 쪼갭니다. 앞쪽 단어는 주홍 형광펜, 뒤쪽 단어는 코발트 글씨 + 주홍 어긋남(2도 인쇄 느낌).
// 단어가 2개면 첫 단어는 형광펜, 마지막 단어는 코발트로 나뉩니다.
function Headline({ text }: { text: string }) {
  const words = text.split(" ");
  return (
    <>
      {words.map((word, i) => {
        const fromEnd = words.length - 1 - i;
        const blueCount = Math.min(2, Math.ceil(words.length / 2));
        let node: React.ReactNode = word;
        if (fromEnd < blueCount) {
          node = <span className="misreg text-ink-blue">{word}</span>;
        } else if (i < 2) {
          node = (
            <span className="hl" style={{ "--hl": "var(--spot-red)" } as CSSProperties}>
              {word}
            </span>
          );
        }
        return <span key={i}>{node} </span>;
      })}
    </>
  );
}

const tickerItems = ["BREAK IT", "FIX IT", "SHIP IT", "보안을 고려한 풀스택", "XSS", "NoSQL Injection", "IDOR", "RBAC"];
const talkItems = ["LET'S TALK", "함께 이야기해요", "SAY HELLO", "연락 주세요"];

export default function Home() {
  const phases = getWeeksByPhase();

  const stats = [
    { value: `${weeks.length}주`, label: "학습 기록", tone: "bg-spot-red text-on-red", tilt: "-rotate-2" },
    { value: `${vulnerabilities.length}종`, label: "재현 · 수정한 취약점", tone: "bg-spot-sand text-on-sand", tilt: "rotate-1" },
    { value: "RBAC", label: "서버 검증 권한 관리", tone: "bg-spot-blue text-on-blue", tilt: "-rotate-1" },
    { value: "4종", label: "적용한 보안 헤더", tone: "bg-spot-green text-on-green", tilt: "rotate-2" },
  ];

  return (
    <div className="flex flex-1 flex-col overflow-x-clip">
      <div className="mx-auto flex w-full max-w-6xl flex-col px-6 pt-14 pb-16 sm:px-8 sm:pt-20">
        {/* 히어로: 마우스를 움직이면 터미널과 스티커가 서로 다른 속도로 따라 움직입니다 */}
        <PointerField className="relative grid items-center gap-14 lg:grid-cols-[1.25fr_1fr]">
          <div className="flex flex-col items-start gap-7">
            <div className="rise">
              <Eyebrow>
                {profile.course} · 기말과제
              </Eyebrow>
            </div>
            <div className="rise rise-2 flex flex-col gap-5">
              <h1 className="font-display text-6xl leading-[1.12] text-balance text-foreground sm:text-7xl xl:text-8xl">
                <Headline text={`안녕하세요, ${profile.name}입니다`} />
              </h1>
            </div>
            <p className="rise rise-3 max-w-xl text-base leading-8 text-muted">{profile.intro}</p>
            <div className="rise rise-4 flex flex-wrap gap-4">
              <Link href="/projects" className={primaryButton}>
                프로젝트 보기 →
              </Link>
              <Link href="/learning" className={secondaryButton}>
                학습 기록
              </Link>
              <Link href="/contact" className={secondaryButton}>
                연락하기
              </Link>
            </div>
          </div>

          {/* 터미널 창 + 떠다니는 스티커 */}
          <div className="rise rise-3 relative mx-auto w-full max-w-md lg:max-w-none">
            <div className="par-1">
              <div className="overflow-hidden rounded-xl border-2 border-foreground bg-[var(--ink-fixed)] font-mono text-sm text-[var(--paper-fixed)] [box-shadow:8px_8px_0_0_var(--foreground)]">
                <div className="flex items-center gap-2 border-b-2 border-foreground bg-[var(--paper-fixed)] px-4 py-2.5">
                  <span className="h-3 w-3 rounded-full border-2 border-[var(--ink-fixed)] bg-spot-red" />
                  <span className="h-3 w-3 rounded-full border-2 border-[var(--ink-fixed)] bg-spot-blue" />
                  <span className="h-3 w-3 rounded-full border-2 border-[var(--ink-fixed)] bg-spot-sand" />
                  <span className="ml-2 text-xs font-bold text-[var(--ink-fixed)]">~/portfolio — zsh</span>
                </div>
                <div className="flex flex-col gap-1 px-5 py-5 leading-7">
                  <p>
                    <span className="text-[#ff6a3d]">$</span> whoami
                  </p>
                  <p className="pl-4 text-[#d6c9a8]">{profile.name}</p>
                  <p className="mt-2">
                    <span className="text-[#ff6a3d]">$</span> cat school.txt
                  </p>
                  <p className="pl-4">
                    {profile.school}
                    <br />
                    {profile.major} · {profile.period}
                  </p>
                  <p className="mt-2">
                    <span className="text-[#ff6a3d]">$</span> ls interests/
                  </p>
                  <p className="pl-4 text-[#8a97ff]">{interests.join("  ")}</p>
                  <p className="mt-2">
                    <span className="text-[#ff6a3d]">$</span> echo $MOTTO
                  </p>
                  <p className="pl-4 text-[#ff6a3d]">break it. fix it. ship it.</p>
                  <p className="mt-2">
                    <span className="text-[#ff6a3d]">$</span>{" "}
                    <span className="blink inline-block h-4 w-2 translate-y-0.5 bg-[var(--paper-fixed)]" />
                  </p>
                </div>
              </div>
            </div>

            {/* 스티커 (층마다 시차가 다릅니다) */}
            <div aria-hidden="true" className="par-2 absolute -top-7 -right-3 sm:-right-6">
              <div className="bob flex h-24 w-24 rotate-12 flex-col items-center justify-center rounded-full border-2 border-foreground bg-spot-red text-center text-on-red [box-shadow:4px_4px_0_0_var(--foreground)]">
                <span className="font-display text-3xl leading-none">{weeks.length}주</span>
                <span className="text-[10px] font-bold">기록 완료</span>
              </div>
            </div>
            <div aria-hidden="true" className="par-3 absolute -bottom-8 -left-5">
              <span className="spin-slow block text-7xl leading-none text-spot-blue [text-shadow:2px_2px_0_var(--foreground)]">✺</span>
            </div>
          </div>
        </PointerField>
      </div>

      {/* 비스듬한 티커 (화면 폭 전체) */}
      <div className="overflow-hidden py-6">
        <Marquee
          items={tickerItems}
          className="-rotate-1 scale-x-[1.04] bg-spot-red font-display text-2xl text-on-red"
        />
      </div>

      <div className="mx-auto flex w-full max-w-6xl flex-col gap-24 px-6 py-16 sm:px-8">
        {/* 숫자로 보는 한 학기 */}
        <section aria-label="한 학기 요약" className="grid grid-cols-2 gap-5 sm:gap-7 lg:grid-cols-4">
          {stats.map((item) => (
            <div
              key={item.label}
              className={`hard lift reveal halftone ${item.tilt} ${item.tone} flex flex-col gap-1 rounded-xl border-2 border-foreground px-5 py-6 hover:rotate-0`}
            >
              <span className="font-display text-5xl leading-none">{item.value}</span>
              <span className="text-xs font-bold">{item.label}</span>
            </div>
          ))}
        </section>

        {/* 대표 프로젝트 */}
        <section className="flex flex-col gap-10">
          <SectionTitle href="/projects" linkLabel="모든 프로젝트">
            대표 프로젝트
          </SectionTitle>
          <Suspense fallback={<FeaturedFallback />}>
            <FeaturedProjects />
          </Suspense>
        </section>

        {/* 학습 여정 */}
        <section className="flex flex-col gap-10">
          <SectionTitle href="/learning" linkLabel="주차별 기록">
            한 학기 학습 여정
          </SectionTitle>
          <ol className="tone-cycle grid gap-6 pb-8 sm:grid-cols-2 lg:grid-cols-5">
            {phases.map((phase, index) => (
              <li
                key={phase.phase}
                className="hard reveal flex flex-col gap-3 rounded-xl border-2 border-foreground bg-card p-5 lg:even:mt-8"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-foreground bg-[var(--tone)] font-display text-xl text-[var(--on-tone)]">
                  {index + 1}
                </span>
                <p className="font-display text-xl leading-snug text-foreground">{phase.label}</p>
                <p className="text-sm leading-6 text-muted">{phase.description}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* 보안 하이라이트 — CLASSIFIED 도장이 찍힌 반전 패널 */}
        <section className="reveal relative mt-6 overflow-hidden rounded-xl border-2 border-foreground bg-[var(--ink-fixed)] text-[var(--paper-fixed)] [box-shadow:8px_8px_0_0_var(--spot-red)]">
          <div aria-hidden="true" className="stripes h-4 border-b-2 border-foreground" />
          <div className="flex flex-col gap-10 px-6 py-12 sm:px-12 sm:py-16">
            <div className="flex max-w-2xl flex-col gap-5">
              <span className="font-mono text-xs font-bold tracking-[0.2em] text-[#ff6a3d] uppercase">Security Lab</span>
              <h2 className="font-display text-4xl leading-tight sm:text-6xl">
                직접 해 보고
                <br />
                고친 <span className="text-[#ff6a3d]">{vulnerabilities.length}가지</span> 취약점
              </h2>
              <p className="text-sm leading-7 opacity-80">
                tsc 와 eslint 가 모두 통과하는 코드에도 취약점은 있습니다. 재현 → 원인 분석 → 수정 과정을 취약점별로 정리했고, 이 사이트에도 같은 방어를 적용했습니다.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              {vulnerabilities.map((v) => (
                <Link
                  key={v.id}
                  href={`/security#${v.id}`}
                  className="rounded-full border-2 border-[var(--paper-fixed)] px-4 py-1.5 text-sm font-bold transition-colors hover:bg-spot-red hover:text-on-red"
                >
                  {v.name}
                </Link>
              ))}
            </div>
            <Link
              href="/security"
              className="lift w-fit rounded-xl border-2 border-[var(--paper-fixed)] bg-spot-red px-5 py-2.5 text-sm font-bold text-on-red [box-shadow:3px_3px_0_0_var(--paper-fixed)]"
            >
              코드와 함께 보기 →
            </Link>
          </div>
          <div
            aria-hidden="true"
            className="absolute top-14 right-6 hidden -rotate-12 rounded-md border-4 border-[#ff6a3d] px-5 py-2 font-display text-4xl tracking-widest text-[#ff6a3d] opacity-80 sm:block lg:right-12 lg:text-5xl"
          >
            CLASSIFIED
          </div>
        </section>

        {/* 마무리 CTA */}
        <section className="reveal flex flex-col items-start gap-6">
          <h2 className="font-display text-6xl leading-[1.1] text-foreground sm:text-8xl">
            <span className="hl" style={{ "--hl": "var(--spot-red)" } as CSSProperties}>
              함께 이야기해요
            </span>
          </h2>
          <p className="max-w-xl text-base leading-8 text-muted">
            협업 제안, 질문, 피드백 모두 환영합니다. 연락 폼으로 남겨 주시면 확인하겠습니다. 답장이 필요하면 메시지에 연락처를 함께 적어 주세요.
          </p>
          <Link href="/contact" className={`${primaryButton} !px-7 !py-4 !text-base`}>
            메시지 남기기 <span className="nudge inline-block">→</span>
          </Link>
        </section>
      </div>

      {/* 반대 방향으로 흐르는 속 빈 글자 티커 */}
      <div className="overflow-hidden pb-14">
        <Marquee items={talkItems} reverse className="outline-text border-x-0 py-4 font-display text-6xl sm:text-7xl" />
      </div>
    </div>
  );
}
