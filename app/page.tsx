import { Button } from "@/components/Button";
import { Card, Stat } from "@/components/Card";
import { Notice } from "@/components/Notice";

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-50 py-12">
      <main className="mx-auto w-full max-w-2xl rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
        <header>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            design-qa-bridge PoC
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            요소를 선택해 스타일을 바꿔보세요. 모든 태그에 data-source가 붙어 있습니다.
          </p>
        </header>

        <div className="mt-6 grid grid-cols-3 gap-3">
          <Stat label="주입된 속성" value="2종" />
          <Stat label="대상 태그" value="호스트" />
          <Stat label="번들 영향" value="0" />
        </div>

        <div className="mt-6">
          <Card title="카드 컴포넌트">
            이 카드의 간격·색·라운드를 익스텐션으로 조작하면 미리보기가 즉시
            반영됩니다. 확정하면 PR 코멘트로 게시됩니다.
          </Card>
        </div>

        <div className="mt-6">
          <Notice>
            이 알림 박스는 디자인이 확정되지 않았습니다. 익스텐션으로 간격과 색을
            조정한 뒤 PR에 반영해주세요.
          </Notice>
        </div>

        <div className="mt-6 flex gap-2">
          <Button>확인</Button>
          <Button variant="secondary">취소</Button>
        </div>
      </main>
    </div>
  );
}
