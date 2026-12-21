import Link from "next/link";

export default function About() {
  return (
    <section className="proj" id="about">
      <div className="wrap">
        <div className="phead solo">
          <div>
            <h2>소개</h2>
          </div>
        </div>
        <div className="cont">
          <p>
            기준을 먼저 정하고, 정해진 기간 안에 출시까지 해내는 PO입니다. <Link href="/eoditji">어디있지?</Link>는 개발 1일차에 성공 기준 5개를 정하고 혼자 7일 만에 출시까지 했고,{" "}
            <Link href="/sign">Sign</Link>은 6일 안에 끝내려고 기능 3가지를 뺐습니다.
          </p>
          <p>
            회계기준과 세법을 공부하면서 같은 수치도 상황과 기준에 따라 다르게 읽힌다는 것을 배웠습니다. 그래서 집계된 수치만 보지 않고, 그 값이 어떻게 나왔는지 원본 데이터와 가정부터 확인합니다. 무엇을 만들 때도 결과를 보기 전에 성공 기준부터 숫자로 정하고, 기준에 못 미친 결과도 그대로 적습니다.
          </p>
          <div className="pair">
            <div className="box">
              <span className="lab2">AI를 쓰는 방법</span>
              <ul className="pts">
                <li>만드는 일은 AI에 맡김. 어디있지?의 코드는 Claude Code(말로 시키면 코드를 써 주는 AI 도구)로 작성</li>
                <li>AI의 결과는 직접 만든 정답표로 확인. 사진 10장(물건 79개)으로 재서 사진 인식률 77.2%, 기준 80% 미달을 확인</li>
                <li>틀리면 안 되는 일은 AI에 맡기지 않음. BudgetOps의 금액 계산은 AI가 아니라 코드가 담당</li>
              </ul>
            </div>
            <div className="box">
              <span className="lab2">사용 가능한 도구</span>
              <ul className="pts">
                <li>Claude Code: 프로토타입 제작과 출시, 평가 자동화</li>
                <li>Google 폼, 스프레드시트: 설문 응답과 탐지 로그의 집계와 분류</li>
                <li>Git, GitHub: 이슈와 PR 운영</li>
                <li>Notion: 팀 협업</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
