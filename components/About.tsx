import Link from "next/link";
import Meter from "@/components/Meter";

export default function About() {
  return (
    <section className="part about" id="about">
      <div className="wrap">
        <h2>소개</h2>
        <div className="intro">
          <p className="claim">
            <span>같은 수치도</span> <span>기준에 따라 다르게 읽힙니다</span>
          </p>
          <p>
            회계기준과 세법을 공부하면서 배운 것입니다. 그래서 집계된 수치만 보지 않고, 그 값이 어떻게 나왔는지 원본 데이터와 가정부터 확인합니다.
          </p>
        </div>
        <div className="reading">
          <h3><Link href="/sign">Sign</Link> 테스트 7명 중 끝까지 한 사람</h3>
          <div className="fig">
            <div className="val">4명 (57%)</div>
            <Meter v={(4 / 7) * 100} on />
            <div className="cap">엔딩을 본 사람으로 세면</div>
          </div>
          <div className="fig">
            <div className="val">3명 (43%)</div>
            <Meter v={(3 / 7) * 100} on />
            <div className="cap">멈춘 이유를 묻는 문항으로 세면</div>
          </div>
        </div>
        <div className="ai">
          <h3>AI를 쓰는 방법</h3>
          <dl>
            <div>
              <dt>위임</dt>
              <dd>어디있지?의 코드 작성. Claude Code(말로 시키면 코드를 써 주는 AI 도구) 사용</dd>
            </div>
            <div>
              <dt>확인</dt>
              <dd>AI가 사진에서 알아본 물건. 직접 만든 정답표(사진 10장, 물건 79개)로 채점</dd>
            </div>
            <div>
              <dt>위임하지 않음</dt>
              <dd>BudgetOps의 금액 계산. 틀리면 안 되는 일이라 코드가 담당</dd>
            </div>
          </dl>
        </div>
        <div className="tools">
          <h3>사용 가능한 도구</h3>
          <ul>
            <li>Claude Code</li>
            <li>Google 폼, 스프레드시트</li>
            <li>Git, GitHub</li>
            <li>Notion</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
