import Link from "next/link";

export default function Hero() {
  return (
    <section className="hero">
      <div className="wrap">
        <h1>임성범</h1>
        <p className="lede">뺄 것을 먼저 정하고 끝까지 출시하는 PO</p>
        <div className="foot">
          <p className="role">Product Owner 포트폴리오</p>
          <ul className="contact">
            <li><a href="mailto:uniquesb7@gmail.com">uniquesb7@gmail.com</a></li>
          </ul>
        </div>
        <div className="skills">
          <h2>대표 역량</h2>
          <ul className="caps">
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
              <b>기준을 먼저 정하고 숫자로 확인</b>
              <span>성공 기준 5개, 정답률 66.7% → 100%</span>
              <Link href="/eoditji">어디있지?</Link>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
