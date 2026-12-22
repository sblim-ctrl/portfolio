import Link from "next/link";

export default function Skills() {
  return (
    <section className="part skills">
      <div className="wrap">
        <h2>대표 역량</h2>
        <ul>
          <li>
            <b>문제 정의</b>
            <span>설문 20명으로 가설이 틀린 것을 확인하고 문제를 다시 정의</span>
            <Link href="/eoditji">어디있지?</Link>
          </li>
          <li>
            <b>우선순위와 범위 결정</b>
            <span>6일 안에 끝내려고 기능 3가지를 뺌</span>
            <Link href="/sign">Sign</Link>
          </li>
          <li>
            <b>지표로 검증</b>
            <span>성공 기준 5개, 정답률 66.7% → 100%</span>
            <Link href="/eoditji">어디있지?</Link>
          </li>
        </ul>
      </div>
    </section>
  );
}
