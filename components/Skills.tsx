import Link from "next/link";

// 카드 세 장은 같은 뼈대를 쓴다: 이름, 근거 문장, 버린 것(줄 그음), 남긴 것(굵게), 케이스 링크.
// 글과 숫자는 케이스 페이지(Eoditji.tsx, Sign.tsx)에 있는 것만 쓴다.
export default function Skills() {
  return (
    <section className="part skills" id="skills">
      <div className="wrap">
        <h2>대표 역량</h2>
        <ul>
          <li className="warm">
            <h3>문제 정의</h3>
            <p>설문 20명으로 가설이 틀린 것을 확인하고 문제를 다시 정의</p>
            <dl>
              <div>
                <dt>가설</dt>
                <dd><s>기록이 번거로워서 하다가 그만두는 사람이 가장 많을 것</s></dd>
              </div>
              <div>
                <dt>설문 결과</dt>
                <dd>위치를 기록해 본 사람은 20명 중 2명</dd>
              </div>
            </dl>
            <Link href="/eoditji">어디있지?</Link>
          </li>
          <li className="night">
            <h3>우선순위와 범위 결정</h3>
            <p>6일 안에 끝내려고 기능 3가지를 제외함</p>
            <dl>
              <div>
                <dt>제외한 것</dt>
                <dd><s>모바일, 미니게임, 학습 효과 측정</s></dd>
              </div>
              <div>
                <dt>먼저 만든 것</dt>
                <dd>끝까지 되는 게임</dd>
              </div>
            </dl>
            <Link href="/sign">Sign</Link>
          </li>
          <li>
            <h3>지표로 검증</h3>
            <p>성공 기준 5개, 정답률 66.7% → 100%</p>
            <dl>
              <div>
                <dt>처음 방식</dt>
                <dd><s>키워드 검색</s> : 정답률 66.7%</dd>
              </div>
              <div>
                <dt>최종 방식</dt>
                <dd>관련 있는 기록만 골라 <span className="nowrap">AI에 묻고</span> <span className="nowrap">규칙 한 줄 추가 : 정답률 100%</span></dd>
              </div>
            </dl>
            <Link href="/eoditji">어디있지?</Link>
          </li>
        </ul>
      </div>
    </section>
  );
}
