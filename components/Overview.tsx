import Link from "next/link";

export default function Overview() {
  return (
    <section className="works" id="overview" aria-label="대표 프로젝트">
      <ol>
        <li className="work eoditji">
          <Link href="/eoditji">
            <div className="t">
              <h2>어디있지?</h2>
              <strong>정답률 66.7% → 100%</strong>
              <p>사진 한 장으로 물건 위치를 기억하는 웹앱. 1인 프로젝트</p>
            </div>
            <img
              src="/img/eoditji-06.jpg"
              width="900"
              height="834"
              alt="어디있지? 앱 화면. 어깨 안마기를 묻자 흰색 마사지기가 셋째 서랍에 있다고 답하고, 서랍 사진 위에 빨간 박스로 위치를 표시한다."
            />
          </Link>
        </li>
        <li className="work sign">
          <Link href="/sign">
            <div className="t">
              <h2>Sign: 사인해 주세요</h2>
              <strong>6일 만에 만들어 배포</strong>
              <p>채용 사기를 직접 겪어 보는 3D 추리 게임. 4인 팀 PO</p>
            </div>
            <img
              src="/img/sign-01.jpg"
              width="1920"
              height="1080"
              alt="Sign 타이틀 화면. 어두운 방의 조명 아래에서 서류에 서명하는 손."
            />
          </Link>
        </li>
        <li className="soon">
          <h2>최종 프로젝트</h2>
          <p>준비 중</p>
        </li>
      </ol>
      <p className="other">
        그 외 프로젝트 <Link href="/budgetops">BudgetOps</Link> 모임 지출 자동 심사 AI
      </p>
    </section>
  );
}
