export default function BudgetOps() {
  return (
    <section className="proj" id="budgetops">
      <div className="cover solo">
        <div className="lead">
          <p className="kind">그 외 프로젝트</p>
          <h2>BudgetOps</h2>
          <p className="what">모임 지출 자동 심사 AI</p>
          <p className="win">평가 사례 97건에서 오승인 0건</p>
          <p className="miss">프로젝트 종료 뒤 799건 재측정에서는 오승인 1건 (목표 0건 미달)</p>
        </div>
      </div>
      <div className="wrap">
        <div className="facts">
          <dl className="meta">
            <dt>역할</dt>
            <dd>5인 팀의 팀장 겸 PO</dd>
            <dt>기간</dt>
            <dd>2026.07.02 – 08.14</dd>
          </dl>
          <div className="links">
            <a className="btn" href="https://github.com/sblim-ctrl/llm-server" rel="noopener">GitHub</a>
          </div>
        </div>
        <div className="step plain">
          <div className="cont">
            <h4>문제 정의</h4>
            <ul className="pts">
              <li>총무가 지출마다 회칙, 예산, 과거 처리 사례를 직접 확인해야 하는 반복 업무에 주목</li>
            </ul>
            <h4>기획</h4>
            <ul className="pts">
              <li>잘못된 자동 승인은 돈이 나가는 사고라고 보아 정확도보다 오승인 0건을 첫 번째 지표로 설정</li>
              <li>AI가 확신하지 못하는 건은 자동 승인 대신 사람 확인으로 넘어가도록 설계</li>
              <li>시장 추정: 진입 시장은 대학 동아리와 학회, 유료 고객은 정부 지원사업을 받는 조직</li>
              <li>유료 고객 후보 8만~13만 조직, 전체 시장 연 600억 원 (공식 통계 기반 추정)</li>
            </ul>
            <h4>구현</h4>
            <ul className="pts">
              <li>영수증 이미지를 AI가 읽어 청구 금액과 대조하고 맞지 않으면 관리자에게 넘기도록 설계</li>
              <li>
                회칙, 예산, 판례 심사관 셋이 동시에 판단하고 종합해{" "}
                <span className="nbw">승인, 반려, 관리자 확인으로 나누는 심사 서버를 구현</span>
              </li>
              <li>금액 계산은 AI가 아니라 코드가 담당</li>
            </ul>
            <h4>검증과 개선</h4>
            <div className="figs">
              <div className="fig">
                <div className="val">0건</div>
                <div className="cap">오승인 (프로젝트 기간의 평가 사례 97건, 목표 0건)</div>
              </div>
              <div className="fig">
                <div className="val">799건</div>
                <div className="cap">다시 측정한 평가 사례 (프로젝트 종료 뒤 2026.09, Claude Code로 제작)</div>
              </div>
              <div className="fig">
                <div className="val">1건</div>
                <div className="cap">799건 재측정의 오승인 (목표 0건 미달)</div>
              </div>
            </div>
            <h4>배운 점</h4>
            <ul className="pts">
              <li>799건 재측정의 오승인 1건은 다시 실행했을 때 재현되지 않음. 한 번의 측정으로는 일시적인 흔들림과 구조적인 결함을 구분하기 어렵다는 것을 배움</li>
              <li>기획 단계에서 AI 에이전트를 충분히 활용할 수 있는 주제인지 검토하지 못해, 활용에 제약이 있는 서비스를 만들게 됨</li>
              <li>중간에 주제 변경을 제안했으나 개발팀이 일정상 어렵다고 판단해 기존 주제를 유지함</li>
              <li>만들기 전에 주제부터 충분히 검토해야 함을 배움</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
