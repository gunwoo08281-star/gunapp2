import type { MetadataRoute } from "next";

// 관리자 화면은 검색 엔진에 노출하지 않습니다.
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/", disallow: ["/admin", "/login"] } };
}
