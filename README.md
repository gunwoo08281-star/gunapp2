# 곽건우 포트폴리오 — 웹서버보안프로그래밍 기말과제

중간고사 과제(소개 · 스킬 · 프로젝트 · 연락처)를 **개인 포트폴리오** 목적에 맞게 확장한 Next.js 사이트입니다.
상품·공지사항 같은 수업 예제 기능은 넣지 않고, 포트폴리오에 필요한 기능만 추가했습니다.

## 중간고사 대비 추가된 것

| 페이지 | 내용 |
|---|---|
| `/` | 히어로, 한 학기 요약 수치, 대표 프로젝트(DB), 학습 여정, 보안 하이라이트 |
| `/about` | 공부하는 방식, 학력, 한 학기 타임라인, 관심 분야 |
| `/learning` | 1~15주차 학습 기록 (배운 점·키워드·과제 레포/배포 링크) |
| `/security` | 12~14주차 5종 취약점 원인 → 영향 → 수정(전/후 코드), 이 사이트에 적용한 방어, 알고 있는 한계 |
| `/projects` | MongoDB 기반 프로젝트 목록, 검색(`?q=`), 분류 필터 |
| `/projects/[slug]` | 프로젝트 상세 (내 역할 · 개요 · 주요 기능 · 배운 점 · 기술 스택 · 링크) |
| `/skills` | 기술 스택 (DB 연결 실패 시 기본 목록으로 대체) |
| `/contact` | 연락처 + **방문자 메시지 폼** (MongoDB 저장) |
| `/login`, `/admin` | 관리자 로그인, 방문자 메시지함, 프로젝트 추가·수정·삭제 |

## 수업 내용이 적용된 곳

| 수업 | 적용 위치 |
|---|---|
| 6주차 MongoDB · 환경변수 · 에러 처리 | `lib/mongodb.ts`, `models/*`, `app/error.tsx` |
| 7주차 비밀번호 해시 · 서명 세션 쿠키 | `lib/password.ts`, `lib/session.ts` |
| 9주차 RBAC · 심층 방어 · proxy | `proxy.ts`(1차 차단) + `lib/auth.ts`의 `requireAdmin()`(서버 재검증) |
| 13주차 XSS · 시크릿 fail fast · NoSQL Injection | `lib/session.ts`, `lib/validate.ts`, `lib/projects.ts` |
| 14주차 Rate Limiting · 보안 헤더 | `lib/rateLimit.ts`, `next.config.ts` |

## 실행 방법

```bash
cp .env.local.example .env.local
# 1) MONGODB_URI 를 본인 Atlas 주소로
# 2) AUTH_SECRET:  openssl rand -base64 32
# 3) ADMIN_EMAIL(로그인 화면의 "아이디") 입력, ADMIN_PASSWORD_HASH:  npm run hash-password -- "10자 이상의 비밀번호"
#    출력된 해시의 $ 는 .env.local 에서 \$ 로 이스케이프해야 합니다 (Vercel 환경변수 화면에서는 그대로 입력)
npm install
npm run dev
# http://localhost:3000   → 관리자: http://localhost:3000/login
```

`MONGODB_URI` 가 없거나 DB에 연결할 수 없어도 공개 페이지는 기본 예시 데이터로 열립니다(연락 폼 저장과 관리자 기능만 DB 필요).

## 내 정보로 바꾸기

1. `lib/profile.ts` — 이름, 학교, 이메일, GitHub 주소 (헤더·푸터·소개·연락처에 모두 반영)
2. `lib/weeks.ts` — 주차별 `repoUrl` / `deployUrl` 에 과제 레포·배포 주소를 넣으면 학습 기록에 링크가 생깁니다
3. `/admin/projects` — 프로젝트 제목·역할·링크 수정. 특히 **"팀 프로젝트" 항목은 실제 내용으로 바꿔야 합니다**

## 배포 (Vercel)

Vercel 프로젝트의 Environment Variables 에 `MONGODB_URI`, `AUTH_SECRET`, `ADMIN_EMAIL`, `ADMIN_PASSWORD_HASH` 를 등록하세요.
Atlas Network Access 는 Vercel 의 IP가 계속 바뀌므로 `0.0.0.0/0` 을 허용해야 하고, 이때는 계정 비밀번호가 유일한 방어선이니 강력한 비밀번호를 쓰세요.
`.env.local` 은 절대 커밋하지 마세요.

## 알고 있는 한계

- Rate Limiting 은 서버 메모리 기반이라 인스턴스가 여러 개면 공유되지 않습니다 (Redis 등 필요).
- Content-Security-Policy 는 적용하지 않았습니다.
- 관리자 인증은 1인용 환경변수 방식입니다. 수업에서 쓴 Auth.js 대신 Node 내장 `crypto` 로 직접 구현했습니다.
