"use client";

import Link from "next/link";
import { useActionState } from "react";
import { saveProjectAction, type FormState } from "@/lib/actions";
import { categoryLabels, type ProjectItem } from "@/lib/project-types";
import { SubmitButton } from "./SubmitButton";
import { inputClass, secondaryButton } from "./ui";

const initial: FormState = {};

function Field({ label, htmlFor, hint, children }: { label: string; htmlFor: string; hint?: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={htmlFor} className="text-sm font-medium text-foreground">
        {label}
      </label>
      {children}
      {hint ? <span className="text-xs text-muted">{hint}</span> : null}
    </div>
  );
}

export function ProjectForm({ project }: { project?: ProjectItem }) {
  const [state, formAction] = useActionState(saveProjectAction, initial);

  return (
    <form action={formAction} className="flex flex-col gap-5">
      {project ? <input type="hidden" name="id" value={project.id} /> : null}

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="제목" htmlFor="title">
          <input id="title" name="title" required maxLength={80} defaultValue={project?.title} className={inputClass} />
        </Field>
        <Field label="주소(slug)" htmlFor="slug" hint="영문 소문자·숫자·하이픈. /projects/주소 로 열립니다.">
          <input id="slug" name="slug" required maxLength={60} defaultValue={project?.slug} className={inputClass} />
        </Field>
      </div>

      <Field label="한 줄 요약" htmlFor="summary">
        <input id="summary" name="summary" required maxLength={200} defaultValue={project?.summary} className={inputClass} />
      </Field>

      <Field label="개요" htmlFor="description" hint="줄바꿈이 그대로 표시됩니다. HTML 은 해석되지 않습니다.">
        <textarea id="description" name="description" rows={5} maxLength={3000} defaultValue={project?.description} className={inputClass} />
      </Field>

      <div className="grid gap-5 sm:grid-cols-3">
        <Field label="분류" htmlFor="category">
          <select id="category" name="category" defaultValue={project?.category ?? "personal"} className={inputClass}>
            {Object.entries(categoryLabels).map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </Field>
        <Field label="내 역할" htmlFor="role">
          <input id="role" name="role" maxLength={100} defaultValue={project?.role} className={inputClass} />
        </Field>
        <Field label="기간" htmlFor="period">
          <input id="period" name="period" maxLength={50} defaultValue={project?.period} placeholder="2026.09 ~ 2026.12" className={inputClass} />
        </Field>
      </div>

      <div className="grid gap-5 sm:grid-cols-3">
        <Field label="기술 스택" htmlFor="tech" hint="쉼표 또는 줄바꿈으로 구분">
          <textarea id="tech" name="tech" rows={4} defaultValue={project?.tech.join("\n")} className={inputClass} />
        </Field>
        <Field label="주요 기능" htmlFor="features" hint="줄바꿈으로 구분">
          <textarea id="features" name="features" rows={4} defaultValue={project?.features.join("\n")} className={inputClass} />
        </Field>
        <Field label="배운 점" htmlFor="learnings" hint="줄바꿈으로 구분">
          <textarea id="learnings" name="learnings" rows={4} defaultValue={project?.learnings.join("\n")} className={inputClass} />
        </Field>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="GitHub 주소" htmlFor="githubUrl" hint="http(s):// 로 시작하는 주소만 저장됩니다.">
          <input id="githubUrl" name="githubUrl" maxLength={300} defaultValue={project?.githubUrl} className={inputClass} />
        </Field>
        <Field label="데모 주소" htmlFor="demoUrl">
          <input id="demoUrl" name="demoUrl" maxLength={300} defaultValue={project?.demoUrl} className={inputClass} />
        </Field>
      </div>

      <div className="grid items-end gap-5 sm:grid-cols-2">
        <Field label="정렬 순서" htmlFor="order" hint="작을수록 먼저 표시됩니다.">
          <input id="order" name="order" type="number" defaultValue={project?.order ?? 100} className={inputClass} />
        </Field>
        <label className="flex items-center gap-2 pb-2.5 text-sm font-medium text-foreground">
          <input type="checkbox" name="featured" defaultChecked={project?.featured ?? false} className="h-4 w-4 accent-[var(--accent)]" />
          홈 화면의 대표 프로젝트로 표시
        </label>
      </div>

      {state.error ? (
        <p role="alert" className="text-sm font-medium text-bad">
          {state.error}
        </p>
      ) : null}

      <div className="flex gap-3">
        <SubmitButton pendingLabel="저장 중…">{project ? "수정 저장" : "프로젝트 추가"}</SubmitButton>
        <Link href="/admin/projects" className={secondaryButton}>
          취소
        </Link>
      </div>
    </form>
  );
}
