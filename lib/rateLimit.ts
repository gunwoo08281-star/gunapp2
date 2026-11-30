// 가장 단순한 형태의 Rate Limiting — 고정 윈도우(Fixed Window) 카운터입니다.
// 같은 키(이메일, IP 등)가 윈도우 안에서 허용 횟수를 넘기면 차단합니다.
//
// ⚠️ 한계: 서버 프로세스 하나의 메모리(Map)에만 상태를 저장합니다.
// Vercel 처럼 여러 인스턴스로 확장되는 환경에서는 인스턴스마다 카운터가 따로
// 놀고, 재시작하면 초기화됩니다. 실무에서는 Redis 같은 공유 저장소나
// CDN/API Gateway 레벨 제한을 함께 씁니다 (14주차).

type Entry = { count: number; resetAt: number };
type Result = { allowed: boolean; retryAfterSeconds: number };

const store: Map<string, Entry> =
  (globalThis as { __rateLimitStore?: Map<string, Entry> }).__rateLimitStore ??
  ((globalThis as { __rateLimitStore?: Map<string, Entry> }).__rateLimitStore = new Map());

const MAX_KEYS = 5000; // 메모리가 무한정 늘어나지 않도록 하는 상한

export function checkRateLimit(key: string, maxAttempts: number, windowMs: number): Result {
  const now = Date.now();

  if (store.size > MAX_KEYS) {
    for (const [k, v] of store) {
      if (v.resetAt <= now) store.delete(k);
    }
    if (store.size > MAX_KEYS) store.clear();
  }

  const entry = store.get(key);
  if (!entry || entry.resetAt <= now) {
    store.set(key, { count: 1, resetAt: now + windowMs });
    return { allowed: true, retryAfterSeconds: 0 };
  }

  entry.count += 1;
  if (entry.count > maxAttempts) {
    return { allowed: false, retryAfterSeconds: Math.max(1, Math.ceil((entry.resetAt - now) / 1000)) };
  }
  return { allowed: true, retryAfterSeconds: 0 };
}
