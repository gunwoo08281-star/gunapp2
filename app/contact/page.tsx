import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { BackLink, PageContainer, PageHeader, SectionTitle } from "@/components/ui";
import { profile } from "@/lib/profile";

export const metadata: Metadata = { title: "연락처" };

export default function ContactPage() {
  const items = [
    { label: "이메일", value: profile.email, href: `mailto:${profile.email}` },
    { label: "GitHub", value: profile.githubLabel, href: profile.github },
    { label: "학교", value: `${profile.school} ${profile.major}`, href: null },
  ];

  return (
    <PageContainer>
      <PageHeader
        eyebrow="Contact"
        title="연락처"
        description="프로젝트 협업, 질문, 피드백 등 언제든지 연락 주세요!"
      />

      <div className="tone-cycle flex flex-col gap-5">
        {items.map((item) => {
          const body = (
            <>
              <span className="w-24 shrink-0 rounded-md border-2 border-foreground bg-[var(--tone)] px-2 py-1 text-center font-mono text-xs font-bold tracking-wider text-[var(--on-tone)] uppercase">{item.label}</span>
              <span className="flex-1 text-base font-bold text-foreground">{item.value}</span>
              {item.href ? (
                <span aria-hidden="true" className="text-xl font-bold text-foreground">
                  ↗
                </span>
              ) : null}
            </>
          );
          const cls = "hard flex items-center gap-4 rounded-xl border-2 border-foreground bg-card px-5 py-4";
          return item.href ? (
            <a key={item.label} href={item.href} rel="noopener noreferrer" className={`${cls} lift`}>
              {body}
            </a>
          ) : (
            <div key={item.label} className={cls}>
              {body}
            </div>
          );
        })}
      </div>

      <section className="flex flex-col gap-6">
        <SectionTitle>메시지 남기기</SectionTitle>
        <ContactForm />
      </section>

      <BackLink />
    </PageContainer>
  );
}
