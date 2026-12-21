export default function Eoditji() {
  return (
    <section className="proj" id="eoditji">
      <div className="wrap">
        <div className="phead">
          <div>
            <p className="kind">대표 프로젝트</p>
            <h2>어디있지?</h2>
            <p className="what">사진 한 장으로 물건 위치를 기억하는 웹앱</p>
            <dl className="meta">
              <dt>역할</dt>
              <dd>1인 프로젝트 (기획부터 배포까지, 코드는 Claude Code로 작성)</dd>
              <dt>기간</dt>
              <dd>2026.10.28 – 11.03</dd>
              <dt>대상</dt>
              <dd>물어볼 사람이 없는 자취생</dd>
            </dl>
            <div className="links">
              <a className="btn" href="https://eoditji.vercel.app" rel="noopener">
                서비스 열기{" "}
                <small>로그인 필요, 휴대폰 권장</small>
              </a>{" "}
              <a className="btn" href="https://github.com/sblim-ctrl/eoditji" rel="noopener">GitHub</a>
            </div>
          </div>
          <figure className="shot">
            <img loading="lazy" src="/img/eoditji-01.png" width="1200" height="630" alt="어디있지? 소개 그림. 여권 어디 뒀지라고 묻자 책상 둘째 서랍 사진에서 여권 위치를 박스로 보여 준다." tabIndex={0} role="button" aria-label="크게 보기: 어디있지? 소개 그림. 여권 어디 뒀지라고 묻자 책상 둘째 서랍 사진에서 여권 위치를 박스로 보여 준다." />{" "}
            <figcaption>여권을 물으면 서랍 사진에서 위치를 박스로 표시</figcaption>
          </figure>
        </div>
        <div className="step">
          <div className="rail">
            <span className="no">1</span>
            <span className="lab">문제</span>
          </div>
          <div className="cont">
            <h3>둔 곳을 기억하지 못해 물건을 찾아 헤매는 일이 반복됨</h3>
            <ul className="pts">
              <li>일상에서 이전에 둔 물건의 위치를 기억하지 못하는 상황을 반복해서 겪음</li>
              <li>당연히 있을 것이라 생각한 곳에 패딩과 겨울 이불이 없어, 1시간 동안 온 집안을 뒤져야 했음</li>
            </ul>
            <h4>동일한 경험의 유무를 20명 설문으로 확인</h4>
            <ul className="pts">
              <li>주제에 확신이 부족해, 동일한 경험에 대한 유무를 확인하려고 캠프 동료 20명 대상 설문 진행</li>
              <li>겪은 사람이 30% 미만이면 다른 주제를 고르기로 기준을 정함</li>
            </ul>
            <div className="figs">
              <div className="fig">
                <div className="val">85%</div>
                <div className="cap">20명 중 17명이 최근 3개월 안에 물건을 찾아 헤맴</div>
              </div>
              <div className="fig">
                <div className="val">53%</div>
                <div className="cap">그 17명 중 9명은 찾는 데 15분 이상 소요 (끝내 못 찾은 3명 포함 시 71%)</div>
              </div>
              <div className="fig">
                <div className="val">45%</div>
                <div className="cap">20명 중 9명은 못 찾아서 같은 물건을 다시 구매</div>
              </div>
            </div>
            <ul className="pts">
              <li>찾는 방법은 17명 모두 “기억나는 곳부터 직접 뒤진다”고 응답</li>
              <li>기준을 크게 넘는 응답을 확인하고 주제 확정</li>
            </ul>
            <h4>기록하다 그만두는 것이 아니라, 기록해 본 적이 없었음</h4>
            <div className="flow">
              <div className="box">
                <span className="lab2">가설</span>
                기록이 번거로워서 하다가 그만두는 사람이 가장 많을 것
              </div>
              <div className="arrow" aria-hidden="true"></div>
              <div className="box">
                <span className="lab2">설문 결과</span>
                위치를 기록해 본 사람은 20명 중 2명, 지금 기록하는 사람은 0명. 기록하지 않는 이유 1위는 “넣을 땐 기억할 줄 알아서”
              </div>
              <div className="arrow" aria-hidden="true"></div>
              <div className="box to">
                <span className="lab2">판단</span>
                찾아 헤매는 Pain Point는 있지만, 기록이라는 Solution은 아직 흔하지 않음
              </div>
            </div>
          </div>
        </div>
        <div className="step">
          <div className="rail">
            <span className="no">2</span>
            <span className="lab">내 역할 · 판단</span>
          </div>
          <div className="cont">
            <h3>혼자 기획부터 배포까지 맡고, 첫 대상과 AI가 할 일의 범위를 정함</h3>
            <ul className="pts">
              <li>역할: 1인 프로젝트로 기획부터 배포까지 담당</li>
            </ul>
            <h4>물어볼 사람이 없는 자취생을 첫 대상으로 선정</h4>
            <div className="pair">
              <div className="box">
                <span className="lab2">첫 대상: 자취생</span>{" "}
                <ul className="pts">
                  <li>물어볼 사람이 없어 서비스가 더 필요함</li>
                  <li>설문에 답한 자취생 7명 모두 정리를 직접 함</li>
                </ul>
              </div>
              <div className="box">
                <span className="lab2">다음 대상: 가족과 사는 사람</span>{" "}
                <ul className="pts">
                  <li>설문 13명 중 8명은 가족과 함께 정리</li>
                  <li>초대 링크로 칸을 함께 보는 그룹 공유 기능으로 확장</li>
                </ul>
              </div>
            </div>
            <h4>기록과 AI로 필요한 물건의 위치를 알려 주는 서비스</h4>
            <ul className="pts">
              <li>인간의 기억에는 한계가 있으므로, 기록과 AI를 활용해 필요한 물건의 위치를 알려 주는 서비스를 기획</li>
              <li>사진 한 장 촬영과 위치 입력만으로 기록이 끝나게 해 기록 부담을 줄임</li>
              <li>AI는 초안까지만 만들고 확정은 사용자가 함</li>
            </ul>
          </div>
        </div>
        <div className="step">
          <div className="rail">
            <span className="no">3</span>
            <span className="lab">과정</span>
          </div>
          <div className="cont">
            <h3>기준과 정답표는 직접 정하고, 코드는 AI로 작성</h3>
            <div className="pair">
              <div className="box">
                <span className="lab2">AI가 한 것</span>{" "}
                <ul className="pts">
                  <li>코드 작성: Claude Code(말로 시키면 코드를 써 주는 AI 도구)로 작성</li>
                  <li>서비스 안에서: 서랍 사진에서 물건 목록 초안 작성, 찾는 질문에 답변</li>
                </ul>
              </div>
              <div className="box to">
                <span className="lab2">내가 결정한 것</span>{" "}
                <ul className="pts">
                  <li>성공 기준 5개, 결과를 본 뒤에는 바꾸지 않기로 함</li>
                  <li>평가에 쓸 질문 30건과 정답표 (보이는 물건 79개)</li>
                  <li>AI는 초안까지만, 확정은 사용자가 함</li>
                </ul>
              </div>
            </div>
            <h4>결과를 보기 전에 ‘성공’의 기준부터 정함</h4>
            <ul className="pts">
              <li>이 서비스의 성립 조건 두 가지: 사진에서 물건을 알아보는 것, 저장된 이름과 다르게 물어도 찾아 주는 것</li>
              <li>개발 1일차에 아래 기준을 정하고, 결과를 본 뒤에는 바꾸지 않기로 함</li>
            </ul>
            <div className="scroll">
              <table>
                <thead>
                  <tr>
                    <th scope="col">확인할 것</th>
                    <th scope="col">재는 방법</th>
                    <th scope="col">성공 기준</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <th data-label="확인할 것" scope="row">다르게 물어도 찾아 주는가</th>
                    <td data-label="재는 방법">찾기 질문 30건 중 정답 칸을 맞힌 비율</td>
                    <td data-label="성공 기준" className="num">85% 이상</td>
                  </tr>
                  <tr>
                    <th data-label="확인할 것" scope="row">없는 물건을 지어내지 않는가</th>
                    <td data-label="재는 방법">기록에 없는 물건을 물었을 때 있다고 답한 횟수</td>
                    <td data-label="성공 기준" className="num">0건</td>
                  </tr>
                  <tr>
                    <th data-label="확인할 것" scope="row">사진에서 물건을 알아보는가</th>
                    <td data-label="재는 방법">서랍 사진 10장에서 보이는 물건을 찾아낸 비율</td>
                    <td data-label="성공 기준" className="num">80% 이상</td>
                  </tr>
                  <tr>
                    <th data-label="확인할 것" scope="row">기록 비용이 감당할 만한가</th>
                    <td data-label="재는 방법">칸 1개를 기록할 때 드는 AI 비용</td>
                    <td data-label="성공 기준" className="num">1센트 이하</td>
                  </tr>
                  <tr>
                    <th data-label="확인할 것" scope="row">검색 비용이 감당할 만한가</th>
                    <td data-label="재는 방법">기록 전체를 AI에 넣어 묻는 방식과 비교한 검색 1회 비용</td>
                    <td data-label="성공 기준" className="num">70% 이상 절감</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <ul className="pts">
              <li>기록에 없는 물건을 있다고 답하는 것을 ‘신뢰를 깨는 실패’로 정의하고, 한 건도 허용하지 않기로 함</li>
            </ul>
            <h4>평가에 쓸 질문과 정답표를 직접 제작</h4>
            <ul className="pts">
              <li>찾기 질문 30건: 질문마다 정답 칸을 적고, 네 가지 유형으로 나눔</li>
            </ul>
            <div className="scroll">
              <table>
                <thead>
                  <tr>
                    <th scope="col">질문 유형</th>
                    <th scope="col">확인하려는 것</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <th data-label="질문 유형" scope="row">다른 이름</th>
                    <td data-label="확인하려는 것">저장된 이름과 다른 말로 물어도 찾는지 (예: ‘줄자’를 ‘길이 재는 것’으로 물음)</td>
                  </tr>
                  <tr>
                    <th data-label="질문 유형" scope="row">작은 물건</th>
                    <td data-label="확인하려는 것">사진에서 작게 찍힌 물건도 찾는지</td>
                  </tr>
                  <tr>
                    <th data-label="질문 유형" scope="row">상자·파우치 안</th>
                    <td data-label="확인하려는 것">겉에서 보이지 않는 물건도 찾는지</td>
                  </tr>
                  <tr>
                    <th data-label="질문 유형" scope="row">없는 물건</th>
                    <td data-label="확인하려는 것">기록에 없는 물건을 물었을 때 없다고 답하는지</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <ul className="pts">
              <li>서랍 사진 10장: 사진마다 실제로 들어 있는 물건 목록을 정답표로 작성 (보이는 물건 79개)</li>
              <li>비교의 출발점은 키워드 검색: 저장된 이름과 글자가 같아야만 찾는 가장 단순한 방식</li>
              <li>같은 질문 30건을 검색 방식마다 5번씩 반복해, 답이 흔들리는지도 확인</li>
            </ul>
            <h4>물건을 사진으로 찍고, 확인하고, 찾는 웹앱을 7일 만에 배포</h4>
            <ul className="pts">
              <li>7일 동안 기획부터 배포까지 완료</li>
              <li>대화 상대는 두 가지: 평소 물건 위치를 어머니에게 묻던 경험에서 나온 ‘엄마’, 아이언맨의 자비스에서 영감을 받은 AI 비서 ‘EODI’. 말투와 화면 디자인이 서로 다름</li>
            </ul>
            <div className="pair shots2">
              <figure className="shot">
                <img loading="lazy" src="/img/eoditji-02.jpg" width="1600" height="878" alt="로그인 후 첫 화면, 엄마 대화 상대. 밝은 바탕에 엄마 얼굴 그림과 손글씨로 '밥은 먹었고? 뭐 찾는 거 있어?'라고 묻는다." tabIndex={0} role="button" aria-label="크게 보기: 로그인 후 첫 화면, 엄마 대화 상대. 밝은 바탕에 엄마 얼굴 그림과 손글씨로 '밥은 먹었고? 뭐 찾는 거 있어?'라고 묻는다." />{" "}
                <figcaption><b>엄마</b>반말, 손글씨, 밝은 바탕</figcaption>
              </figure>
              <figure className="shot">
                <img loading="lazy" src="/img/eoditji-03.jpg" width="1600" height="878" alt="로그인 후 첫 화면, AI 비서 EODI 대화 상대. 어두운 격자 바탕에 빛나는 원형 표시와 '무엇을 찾아 드릴까요?'라는 질문." tabIndex={0} role="button" aria-label="크게 보기: 로그인 후 첫 화면, AI 비서 EODI 대화 상대. 어두운 격자 바탕에 빛나는 원형 표시와 '무엇을 찾아 드릴까요?'라는 질문." />{" "}
                <figcaption><b>AI 비서 EODI</b>존댓말, 어두운 화면</figcaption>
              </figure>
            </div>
            <div className="shots3">
              <figure className="shot">
                <img loading="lazy" src="/img/eoditji-04.jpg" width="820" height="792" alt="앱 화면: 찍기. 서랍 사진 아래에 AI가 만든 물건 목록 초안이 확실, 추정, 가려짐으로 나뉘어 있다." tabIndex={0} role="button" aria-label="크게 보기: 앱 화면: 찍기. 서랍 사진 아래에 AI가 만든 물건 목록 초안이 확실, 추정, 가려짐으로 나뉘어 있다." />{" "}
                <figcaption><b>찍기</b>서랍 한 칸을 찍으면 AI가 물건 목록 초안 작성</figcaption>
              </figure>
              <figure className="shot">
                <img loading="lazy" src="/img/eoditji-05.jpg" width="816" height="754" alt="앱 화면: 확인하기. 사진 위에 물티슈 위치가 박스로 표시되고 맞아, 여기 아니야 단추가 있다." tabIndex={0} role="button" aria-label="크게 보기: 앱 화면: 확인하기. 사진 위에 물티슈 위치가 박스로 표시되고 맞아, 여기 아니야 단추가 있다." />{" "}
                <figcaption><b>확인하기</b>물건을 누르면 사진 위에 위치 표시, 틀린 것은 사용자가 수정</figcaption>
              </figure>
              <figure className="shot">
                <img loading="lazy" src="/img/eoditji-06.jpg" width="900" height="834" alt="앱 화면: 찾기. 어깨 안마기를 묻자 흰색 마사지기가 내 방 책상 셋째 서랍에 있다고 답하고 사진 위에 박스를 보여 준다." tabIndex={0} role="button" aria-label="크게 보기: 앱 화면: 찾기. 어깨 안마기를 묻자 흰색 마사지기가 내 방 책상 셋째 서랍에 있다고 답하고 사진 위에 박스를 보여 준다." />{" "}
                <figcaption><b>찾기</b>말로 물으면 칸의 사진과 위치 표시, 기록에 없으면 없다고 답함</figcaption>
              </figure>
            </div>
          </div>
        </div>
        <div className="step">
          <div className="rail">
            <span className="no">4</span>
            <span className="lab">결과</span>
          </div>
          <div className="cont">
            <h3>정답률 66.7% → 100%, 기록 전체를 넣는 방식보다 비용 75.9% 절감</h3>
            <ul className="pts">
              <li>같은 질문 30건으로 검색 방식을 차례로 바꿔 가며 측정</li>
            </ul>
            <div className="scroll">
              <table>
                <thead>
                  <tr>
                    <th scope="col">검색 방식</th>
                    <th scope="col">정답 칸을 맞힌 비율</th>
                    <th scope="col">검색 1회 비용</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <th data-label="검색 방식" scope="row">① 키워드 검색</th>
                    <td data-label="정답 칸을 맞힌 비율" className="num">66.7% (20/30)</td>
                    <td data-label="검색 1회 비용" className="num">$0</td>
                  </tr>
                  <tr>
                    <th data-label="검색 방식" scope="row">② 기록 전체를 AI에 넣어 묻기</th>
                    <td data-label="정답 칸을 맞힌 비율" className="num">100%</td>
                    <td data-label="검색 1회 비용" className="num">$0.00061</td>
                  </tr>
                  <tr>
                    <th data-label="검색 방식" scope="row">③ 관련 있는 기록만 골라 AI에 묻기</th>
                    <td data-label="정답 칸을 맞힌 비율" className="num">96.7%</td>
                    <td data-label="검색 1회 비용" className="num">$0.000143</td>
                  </tr>
                  <tr>
                    <th data-label="검색 방식" scope="row">④ ③에 규칙 한 줄 추가</th>
                    <td data-label="정답 칸을 맞힌 비율" className="num">100%</td>
                    <td data-label="검색 1회 비용" className="num">$0.000147</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <ul className="pts">
              <li>① 키워드 검색은 다르게 물으면 찾지 못함 (‘다른 이름’ 유형 정답률 36.4%)</li>
              <li>② 기록 전체를 AI에 넣으면 모두 맞히지만 비용이 가장 큼</li>
              <li>③ 관련 있는 기록만 골라 묻도록 바꿔 비용을 줄였으나 2건이 틀리거나 답이 흔들림. 원인은 “여행 갈 때 챙길 거”처럼 해당하는 물건이 여럿인 질문</li>
              <li>④ “여러 물건을 묻는 말이면 모두 고른다”는 규칙을 넣어 100% 달성. 비용은 ②보다 75.9% 낮음</li>
            </ul>
            <div className="scroll">
              <table>
                <thead>
                  <tr>
                    <th scope="col">확인할 것</th>
                    <th scope="col">성공 기준</th>
                    <th scope="col">결과</th>
                    <th scope="col">판정</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <th data-label="확인할 것" scope="row">다르게 물어도 찾아 주는가</th>
                    <td data-label="성공 기준" className="num">85% 이상</td>
                    <td data-label="결과" className="num">100%</td>
                    <td data-label="판정">달성</td>
                  </tr>
                  <tr>
                    <th data-label="확인할 것" scope="row">없는 물건을 지어내지 않는가</th>
                    <td data-label="성공 기준" className="num">0건</td>
                    <td data-label="결과" className="num">0건</td>
                    <td data-label="판정">달성</td>
                  </tr>
                  <tr>
                    <th data-label="확인할 것" scope="row">사진에서 물건을 알아보는가</th>
                    <td data-label="성공 기준" className="num">80% 이상</td>
                    <td data-label="결과" className="num">77.2% (61/79)</td>
                    <td data-label="판정">미달</td>
                  </tr>
                  <tr>
                    <th data-label="확인할 것" scope="row">기록 비용</th>
                    <td data-label="성공 기준" className="num">1센트 이하</td>
                    <td data-label="결과" className="num">0.55센트</td>
                    <td data-label="판정">달성</td>
                  </tr>
                  <tr>
                    <th data-label="확인할 것" scope="row">검색 비용</th>
                    <td data-label="성공 기준" className="num">70% 이상 절감</td>
                    <td data-label="결과" className="num">75.9% 절감</td>
                    <td data-label="판정">달성</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <ul className="pts">
              <li>사진 인식률은 77.2%로 기준 미달, 보완책으로 AI가 놓친 물건은 사용자가 고치고 추가하는 기능 구현</li>
            </ul>
          </div>
        </div>
        <div className="step">
          <div className="rail">
            <span className="no">5</span>
            <span className="lab">배운 점</span>
          </div>
          <div className="cont">
            <h3>다시 한다면 프로토타입부터 만들어 확인</h3>
            <ul className="pts">
              <li>사람들이 실제로 사진을 찍어 줄지는 확인하지 못함</li>
              <li>프로젝트 초반에 주제를 고민하는 데 쓴 시간이 길었음. 다시 한다면 프로토타입부터 만들어 확인할 것</li>
            </ul>
          </div>
        </div>
        <div className="step">
          <div className="rail">
            <span className="no">6</span>
            <span className="lab">링크</span>
          </div>
          <div className="cont">
            <div className="links">
              <a className="btn" href="https://eoditji.vercel.app" rel="noopener">
                서비스 열기{" "}
                <small>로그인 필요, 휴대폰 권장</small>
              </a>{" "}
              <a className="btn" href="https://github.com/sblim-ctrl/eoditji" rel="noopener">GitHub</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
