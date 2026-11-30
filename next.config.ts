import type { NextConfig } from "next";

// ✅ [14주차] 보안 헤더 — 코드에 버그가 없어도 브라우저가 기본 허용하는 동작(iframe 삽입,
// MIME 재해석, 과도한 리퍼러 전달 등)이 공격 표면이 되기 때문에 응답마다 붙여 줍니다.
// Content-Security-Policy 는 라이브러리·인라인 스크립트마다 예외 튜닝이 필요해 이번에는 범위 밖으로 뒀습니다.
const securityHeaders = [
  // 브라우저가 Content-Type 을 무시하고 제멋대로 해석(MIME 스니핑)하지 못하게 합니다.
  { key: "X-Content-Type-Options", value: "nosniff" },
  // 다른 사이트의 <iframe> 안에 이 사이트를 넣어 클릭을 유도하는 클릭재킹을 막습니다.
  { key: "X-Frame-Options", value: "DENY" },
  // 다른 사이트로 이동할 때 이 사이트의 URL 정보를 얼마나 넘길지 제한합니다.
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  // 카메라·마이크·위치 정보를 쓰지 않는다고 선언합니다.
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

const nextConfig: NextConfig = {
  /* config options here */
  experimental: {
    agentFeedback: true,
    agentUpgrade: "security",
  },
  cacheComponents: true,
  partialPrefetching: true,
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
