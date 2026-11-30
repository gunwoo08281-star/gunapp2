import { Skeleton } from "./ui";

// 관리자 페이지가 세션을 확인하는 동안 보여 주는 자리 표시(스켈레톤)입니다.
export function AdminFallback() {
  return (
    <>
      <Skeleton className="h-10 w-1/3" />
      <Skeleton className="h-64" />
    </>
  );
}
