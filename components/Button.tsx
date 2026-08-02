type Props = {
  variant?: "primary" | "secondary";
  children: React.ReactNode;
};

// 커스텀 컴포넌트에는 속성이 붙지 않고, 내부 <button>에 붙는다.
// 스타일 수정 위치로는 이쪽이 정확하다.
export function Button({ variant = "primary", children }: Props) {
  const base = "rounded-lg px-4 py-2 text-sm font-semibold transition";
  const style =
    variant === "primary"
      ? "bg-indigo-600 text-white hover:bg-indigo-500"
      : "border border-slate-300 text-slate-600 hover:bg-slate-50";

  return <button className={`${base} ${style}`}>{children}</button>;
}
