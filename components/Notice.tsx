// 디자인 QA 대상으로 삼을 새 컴포넌트.
// 간격·색·라운드가 확정되지 않은 상태라 익스텐션으로 조정해볼 만하다.
export function Notice({ children }: { children: React.ReactNode }) {
  return (
    <aside className="rounded-md border border-amber-200 bg-amber-50 p-3">
      <p className="text-xs font-semibold text-amber-700">알림</p>
      <p className="mt-0.5 text-sm text-amber-900">{children}</p>
    </aside>
  );
}
