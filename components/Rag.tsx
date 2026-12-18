export default function Rag() {
  return (
    <section className="proj" id="rag">
      <div className="wrap">
        <div className="phead solo">
          <div>
            <p className="kind">그 외 프로젝트</p>
            <h2>청년 주거 정책 RAG 챗봇</h2>
            <p className="what">서울시 청년 주거·금융 정책 추천 챗봇</p>
            <dl className="meta">
              <dt>역할</dt>
              <dd>4인 팀의 팀장</dd>
              <dt>기간</dt>
              <dd>2026.04.22 – 05.07</dd>
            </dl>
            <div className="links">
              <a className="btn" href="https://github.com/sblim-ctrl/youth-policy-RAG" rel="noopener">GitHub</a>
            </div>
          </div>
        </div>
        <div className="step plain">
          <div className="cont">
            <h4>문제 정의</h4>
            <ul className="pts">
              <li>서울시 청년 주거·금융 정책은 많지만 공고문마다 자격 조건이 달라, 정작 대상인 청년은 자신에게 맞는 정책이 있는지 일일이 찾기 어려움</li>
            </ul>
            <h4>해결 과정</h4>
            <ul className="pts">
              <li>대상을 정책을 검색하는 청년이 아니라 자신이 어떤 정책의 대상인지 모르는 청년으로 재설정</li>
              <li>현재 상황을 입력하면 AI가 알맞은 주거·금융 정책을 추천하는 서비스를 기획</li>
              <li>추천 답변의 관련도가 설정을 바꿔도 0.48에서 오르지 않아 원인을 검색 구조로 판단하고 계층형 검색(RAPTOR)으로 바꿈</li>
              <li>30문항으로는 어떤 질문에서 틀리는지 알 수 없어, 프로젝트 종료 뒤 받을 정책이 없는 사람, 마감된 정책 등 실패 유형 7가지 × 100건, 700문항으로 다시 측정함</li>
            </ul>
            <h4>검증과 개선</h4>
            <div className="figs sm">
              <div className="fig">
                <div className="val">0.48 → 0.864</div>
                <div className="cap">검색 구조를 바꾼 뒤 추천 답변의 관련도 (초기 30문항 기준)</div>
              </div>
              <div className="fig">
                <div className="val">0.984 → 0.93</div>
                <div className="cap">정밀도, 소폭 하락 (초기 30문항 기준)</div>
              </div>
              <div className="fig">
                <div className="val">0.22</div>
                <div className="cap">받을 정책이 없는 사람(예: 대전에 사는 75세)에게 &quot;해당 정책 없음&quot;이라고 답한 비율. 나머지 78%는 정책을 추천함</div>
              </div>
            </div>
            <ul className="pts">
              <li>질문마다 정답 정책과 근거를 붙인 700문항 평가 체계를 만들어, 어떤 사용자 상황에서 틀리는지 추적할 수 있게 함</li>
              <li>그 결과 평균 점수에 가려 있던 다음 개선 대상 2가지를 수치로 특정함: 받을 정책이 없는 사람에게 &quot;없다&quot;고 답한 비율 0.22, 마감된 정책에 마감 사실을 알린 비율 0.11</li>
            </ul>
            <h4>배운 점</h4>
            <ul className="pts">
              <li>평균 점수만 보면 약한 유형이 가려짐. 사용자 상황별로 쪼개 재야 무엇부터 고칠지 정할 수 있음</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
