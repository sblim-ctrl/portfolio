// 숫자 옆에 붙는 막대. 값은 글자로도 적혀 있어서 화면 낭독기에는 숨긴다.
export default function Meter({ v, on }: { v: number; on?: boolean }) {
  return (
    <span className={on ? "meter on" : "meter"} aria-hidden="true">
      <span style={{ width: `${v}%` }} />
    </span>
  );
}
