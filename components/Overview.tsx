import Link from "next/link";

export default function Overview() {
  return (
    <section className="overview" id="overview">
      <div className="wrap">
        <h2>대표 프로젝트</h2>
        <ol className="plist cards">
          <li>
            <Link href="/eoditji">
              <img className="thumb" src="/img/eoditji-01.png" width="1200" height="630" alt="" />
              <span className="name">어디있지?</span>{" "}
              <span className="desc">사진 한 장으로 물건 위치를 기억하는 웹앱</span>{" "}
              <span className="when"><b>1인 프로젝트</b>2026.10.28 – 11.03</span>
            </Link>
          </li>
          <li>
            <Link href="/sign">
              <img className="thumb" src="/img/sign-01.jpg" width="1920" height="1080" alt="" />
              <span className="name">Sign: <span className="nowrap">사인해 주세요</span></span>{" "}
              <span className="desc">채용 사기를 직접 겪어 보는 3D 추리 게임</span>{" "}
              <span className="when"><b>4인 팀 PO</b>2026.11.25 – 12.01</span>
            </Link>
          </li>
          <li>
            <div className="soon">
              <span className="thumb" aria-hidden="true" />
              <span className="name">최종 프로젝트</span>{" "}
              <span className="desc">준비 중</span>
            </div>
          </li>
        </ol>
        <h3 className="more">그 외 프로젝트</h3>
        <ul className="plist minor">
          <li>
            <Link href="/budgetops">
              <span className="name">BudgetOps</span>{" "}
              <span className="desc">모임 지출 자동 심사 AI</span>{" "}
              <span className="when">팀장 겸 PO · 2026.07.02 – 08.14</span>
            </Link>
          </li>
        </ul>
      </div>
    </section>
  );
}
