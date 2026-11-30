import { BackLink, PageContainer, PageHeader } from "@/components/ui";

export default function NotFound() {
  return (
    <PageContainer>
      <PageHeader eyebrow="404" title="페이지를 찾을 수 없습니다" description="주소가 바뀌었거나 존재하지 않는 페이지입니다." />
      <BackLink />
    </PageContainer>
  );
}
