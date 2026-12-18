export default function Career() {
  return (
    <section className="proj" id="career">
      <div className="wrap">
        <div className="phead solo">
          <div>
            <h2>교육과 경력</h2>
          </div>
        </div>
        <div className="scroll">
          <table>
            <thead>
              <tr>
                <th scope="col">기간</th>
                <th scope="col">이력</th>
                <th scope="col">한 일</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td data-label="기간" className="num">2026.10 – 2027.01</td>
                <th data-label="이력" scope="row" style={{ width: "auto" }}>원티드 AI 네이티브 커리어 캠프 2기 (수료 예정)</th>
                <td data-label="한 일"><a href="#eoditji">어디있지?</a>, <a href="#sign">Sign</a></td>
              </tr>
              <tr>
                <td data-label="기간" className="num">2026.02 – 08</td>
                <th data-label="이력" scope="row" style={{ width: "auto" }}>K-디지털 트레이닝 Tech 우수 인재 MLOps 과정</th>
                <td data-label="한 일">
                  <a href="#budgetops">BudgetOps</a>
                  ,{" "}
                  <a href="#rag">RAG 챗봇</a>
                </td>
              </tr>
              <tr>
                <td data-label="기간" className="num">2022.07 – 12</td>
                <th data-label="이력" scope="row" style={{ width: "auto" }}>알체라 FireScout PM Assistant 인턴</th>
                <td data-label="한 일">AI 산불 조기 경보 서비스의 탐지 로그 분석</td>
              </tr>
              <tr>
                <td data-label="기간" className="num">2017.03 – 2025.02</td>
                <th data-label="이력" scope="row" style={{ width: "auto" }}>중앙대학교 경영학과 졸업</th>
                <td data-label="한 일"></td>
              </tr>
            </tbody>
          </table>
        </div>
        <ul className="contact">
          <li><a href="mailto:uniquesb7@gmail.com">uniquesb7@gmail.com</a></li>
          <li><a href="https://github.com/sblim-ctrl" rel="noopener">github.com/sblim-ctrl</a></li>
          <li><a href="https://eoditji.vercel.app" rel="noopener">eoditji.vercel.app</a></li>
          <li>
            <a href="https://sign-please.vercel.app" rel="noopener">sign-please.vercel.app</a>
          </li>
        </ul>
      </div>
    </section>
  );
}
