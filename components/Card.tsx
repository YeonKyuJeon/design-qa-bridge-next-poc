import { memo } from "react";

// 화살표 함수 컴포넌트 — data-component="Card"가 붙는지 확인하는 케이스
export const Card = ({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) => (
  <section className="rounded-xl border border-slate-200 p-4">
    <h2 className="text-base font-semibold text-slate-900">{title}</h2>
    <div className="mt-1.5 text-sm leading-relaxed text-slate-600">
      {children}
    </div>
  </section>
);

// memo() 래핑 — data-component="Stat"이 붙는지 확인하는 케이스
export const Stat = memo(({ label, value }: { label: string; value: string }) => (
  <div className="rounded-lg bg-slate-50 px-3 py-2">
    <p className="text-xs text-slate-500">{label}</p>
    <p className="text-lg font-bold text-slate-900">{value}</p>
  </div>
));

Stat.displayName = "Stat";
