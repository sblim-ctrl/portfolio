export default function Overview() {
  return (
    <section className="overview" id="overview">
      <div className="wrap">
        <h2>대표 프로젝트</h2>
        <ol className="plist">
          <li>
            <a href="#eoditji">
              <span className="name">어디있지?</span>{" "}
              <span className="desc">사진 한 장으로 물건 위치를 기억하는 웹앱</span>{" "}
              <span className="when"><b>1인 프로젝트</b>2026.10.28 – 11.03</span>
            </a>
          </li>
          <li>
            <a href="#sign">
              <span className="name">Sign: 사인해 주세요</span>{" "}
              <span className="desc">채용 사기를 직접 겪어 보는 3D 추리 게임</span>{" "}
              <span className="when"><b>4인 팀 PO</b>2026.11.25 – 12.01</span>
            </a>
          </li>
        </ol>
        <h3 className="more">그 외 프로젝트</h3>
        <ul className="plist minor">
          <li>
            <a href="#budgetops">
              <span className="name">BudgetOps</span>{" "}
              <span className="desc">모임 지출 자동 심사 AI</span>{" "}
              <span className="when">팀장 겸 PO · 2026.07.02 – 08.14</span>
            </a>
          </li>
          <li>
            <a href="#rag">
              <span className="name">청년 주거 정책 RAG 챗봇</span>{" "}
              <span className="desc">서울시 청년 주거·금융 정책 추천 챗봇</span>{" "}
              <span className="when">팀장 · 2026.04.22 – 05.07</span>
            </a>
          </li>
        </ul>
      </div>
    </section>
  );
}
