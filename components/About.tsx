import Link from "next/link";

export default function About() {
  return (
    <section className="part about" id="about">
      <div className="wrap">
        <h2>소개</h2>
        <div className="intro">
          <p>
            기준을 먼저 정하고, 정해진 기간 안에 출시까지 해내는 PO입니다. <Link href="/eoditji">어디있지?</Link>는 개발 1일차에 성공 기준 5개를 정하고 혼자 7일 만에 출시까지 했고,{" "}
            <Link href="/sign">Sign</Link>은 6일 안에 끝내려고 기능 3가지를 제외했습니다.
          </p>
          <p>
            회계기준과 세법을 공부하면서 같은 수치도 상황과 기준에 따라 다르게 읽힌다는 것을 배웠습니다. 그래서 집계된 수치만 보지 않고, 그 값이 어떻게 나왔는지 원본 데이터와 가정부터 확인합니다. 무엇을 만들 때도 결과를 보기 전에 성공 기준부터 숫자로 정하고, 기준에 못 미친 결과도 그대로 적습니다.
          </p>
        </div>
        <div className="ai">
          <h3>AI를 쓰는 방법</h3>
          <dl>
            <dt>위임</dt>
            <dd>만드는 일은 AI에 위임. 어디있지?의 코드는 Claude Code(말로 시키면 코드를 써 주는 AI 도구)로 작성</dd>
            <dt>확인</dt>
            <dd>AI의 결과는 직접 만든 정답표로 확인. 사진 10장(물건 79개)으로 재서 사진 인식률 77.2%, 기준 80% 미달을 확인</dd>
            <dt>위임하지 않음</dt>
            <dd>틀리면 안 되는 일은 AI에 위임하지 않음. BudgetOps의 금액 계산은 AI가 아니라 코드가 담당</dd>
          </dl>
        </div>
        <div className="tools">
          <h3>사용 가능한 도구</h3>
          <dl>
            <dt>Claude Code</dt>
            <dd>프로토타입 제작과 출시, 평가 자동화</dd>
            <dt>Google 폼, 스프레드시트</dt>
            <dd>설문 응답과 탐지 로그의 집계와 분류</dd>
            <dt>Git, GitHub</dt>
            <dd>이슈와 PR 운영</dd>
            <dt>Notion</dt>
            <dd>팀 협업</dd>
          </dl>
        </div>
      </div>
    </section>
  );
}
