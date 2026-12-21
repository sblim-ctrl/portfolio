export default function Sign() {
  return (
    <section className="proj" id="sign">
      <div className="wrap">
        <div className="phead">
          <div>
            <p className="kind">대표 프로젝트</p>
            <h2>Sign: 사인해 주세요</h2>
            <p className="what">채용 사기를 직접 겪어 보는 3D 추리 게임</p>
            <dl className="meta">
              <dt>역할</dt>
              <dd>4인 팀(PO, 개발, 디자인, 마케팅)의 PO</dd>
              <dt>기간</dt>
              <dd>2026.11.25 – 12.01</dd>
              <dt>내용</dt>
              <dd>채용을 가장해 개인정보를 받아 가는 사기를 1인칭으로 체험</dd>
            </dl>
            <div className="links">
              <a className="btn" href="https://sign-please.vercel.app" rel="noopener">
                게임 열기{" "}
                <small>PC 전용</small>
              </a>{" "}
              <a className="btn" href="https://github.com/GYNHSB/no-such-company" rel="noopener">GitHub</a>
            </div>
          </div>
          <figure className="shot">
            <img loading="lazy" src="/img/sign-01.jpg" width="1920" height="1080" alt="Sign 사인해 주세요 타이틀 그림. 어두운 방에서 서류에 서명하는 손." tabIndex={0} role="button" aria-label="크게 보기: Sign 사인해 주세요 타이틀 그림. 어두운 방에서 서류에 서명하는 손." />{" "}
            <figcaption>게임 타이틀 그림</figcaption>
          </figure>
        </div>
        <div className="step">
          <div className="rail">
            <span className="no">1</span>
            <span className="lab">문제</span>
          </div>
          <div className="cont">
            <h3>합격 뒤의 개인정보 요구는 업무처럼 보여 가려내기 어려움</h3>
            <ul className="pts">
              <li>
                AI를 활용한 시험 부정행위 논란에서 영감을 얻어, AI를 이용한 범죄에 경각심을 주고{" "}
                <span className="nbw">AI 리터러시를 기르는 서비스를 구상</span>
              </li>
              <li>AI 관련 범죄를 조사하며, 팀원 모두와 밀접한 연관이 있는 채용 사기를 주제로 선정</li>
              <li>
                금융감독원(2026.10): 보이스피싱 조직이 평범한 아르바이트를 가장해{" "}
                <span className="nbw">청년 구직자에게 접근한다고 경고</span>
              </li>
              <li>경찰청 집계: 2025년 보이스피싱 피해 2만 3,360건, 1조 2,578억 원</li>
              <li>채용 사기의 당사자가 되어 사건을 해결하는 1인칭 3D 추리 게임으로 기획</li>
            </ul>
          </div>
        </div>
        <div className="step">
          <div className="rail">
            <span className="no">2</span>
            <span className="lab">내 역할 · 판단</span>
          </div>
          <div className="cont">
            <h3>4인 팀의 PO로, 범위를 줄여 끝까지 되는 게임부터 만들자고 제안함</h3>
            <ul className="pts">
              <li>역할: 4인 팀(PO, 개발, 디자인, 마케팅)의 PO</li>
            </ul>
            <h4>PC만 지원하고 미니게임은 데모 이후로 미룸</h4>
            <ul className="pts">
              <li>제작 기간이 6일이라, 범위를 줄여 끝까지 되는 게임을 먼저 만들고 유저 피드백으로 개선하자고 팀에 제안</li>
            </ul>
            <div className="scroll">
              <table>
                <thead>
                  <tr>
                    <th scope="col">뺀 것</th>
                    <th scope="col">이유</th>
                    <th scope="col">그 뒤</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <th data-label="뺀 것" scope="row">모바일</th>
                    <td data-label="이유">PC 조작을 먼저 완성</td>
                    <td data-label="그 뒤">미지원</td>
                  </tr>
                  <tr>
                    <th data-label="뺀 것" scope="row">미니게임</th>
                    <td data-label="이유">빠른 배포와 유저 피드백이 우선</td>
                    <td data-label="그 뒤">테스트 뒤 게임 속 휴대폰에 미니게임 추가</td>
                  </tr>
                  <tr>
                    <th data-label="뺀 것" scope="row">학습 효과 측정</th>
                    <td data-label="이유">게임의 몰입도를 먼저 확인</td>
                    <td data-label="그 뒤">미측정</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
        <div className="step">
          <div className="rail">
            <span className="no">3</span>
            <span className="lab">과정</span>
          </div>
          <div className="cont">
            <h3>조작 방식과 설문의 목적은 직접 정하고, 코드와 초안은 AI로 작성</h3>
            <div className="pair">
              <div className="box">
                <span className="lab2">AI가 한 것</span>{" "}
                <ul className="pts">
                  <li>게임 코드: Claude Code(말로 시키면 코드를 써 주는 AI 도구)로 작성. 내가 맡은 화면은 게임 속 업무 메신저와 메일함</li>
                  <li>3D 모델과 그림: 팀원이 Blender MCP(AI가 3D 제작 프로그램을 직접 다루게 하는 연결 도구)와 Claude Design(그림과 영상을 만드는 AI 도구)으로 제작</li>
                  <li>유저 테스트: 설문 문항 초안, 응답 7건 집계, 고칠 순서 초안</li>
                </ul>
              </div>
              <div className="box to">
                <span className="lab2">내가 결정한 것</span>{" "}
                <ul className="pts">
                  <li>화면의 조작 방식: AI가 추측한 “읽고 완료만 누르기” 대신, 틀린 곳을 직접 찾아 고치는 방식으로 정함</li>
                  <li>설문의 목적: 마감 전에 치명적인 막힘을 잡고 “끝까지 하고 싶다”를 확인하는 것으로 정하고, 기본 문항과 추가 문항으로 나눔</li>
                  <li>문제 정의의 통계는 원문을 확인한 뒤에 넣게 함</li>
                </ul>
              </div>
            </div>
            <h4>학습 효과 대신 몰입도를 재기로 하고, 지표와 목표를 미리 정함</h4>
            <ul className="pts">
              <li>목표: 한번 잡으면 끝까지 하고 싶은 게임</li>
              <li>학습 효과가 아니라 몰입도를 측정: 수법 전체는 5일차의 신고까지 가야 겪기 때문에, 끝까지 가는지를 먼저 확인</li>
              <li>플레이 직후 한 번 답하는 설문으로 측정, 직군마다 지표 하나</li>
            </ul>
            <div className="scroll">
              <table>
                <thead>
                  <tr>
                    <th scope="col">직군</th>
                    <th scope="col">지표</th>
                    <th scope="col">세는 법</th>
                    <th scope="col">목표</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <th data-label="직군" scope="row">PO</th>
                    <td data-label="지표">끝까지 하고 싶은 비율</td>
                    <td data-label="세는 법">멈춘 이유를 묻는 문항에서 “엔딩을 봤어요”나 “시간이 없었어요”를 고른 사람</td>
                    <td data-label="목표" className="num">60% 이상</td>
                  </tr>
                  <tr>
                    <th data-label="직군" scope="row">개발</th>
                    <td data-label="지표">기술 문제를 겪은 비율</td>
                    <td data-label="세는 법">“문제가 없었어요”를 고르지 않은 사람</td>
                    <td data-label="목표" className="num">30% 이하</td>
                  </tr>
                  <tr>
                    <th data-label="직군" scope="row">디자인</th>
                    <td data-label="지표">스스로 진행한 비율</td>
                    <td data-label="세는 법">막힌 곳이 없었거나 잠깐 헤맸지만 스스로 푼 사람</td>
                    <td data-label="목표" className="num">70% 이상</td>
                  </tr>
                  <tr>
                    <th data-label="직군" scope="row">마케팅</th>
                    <td data-label="지표">다시 할 생각이 있는 비율</td>
                    <td data-label="세는 법">“꼭 할 거예요”나 “아마 할 것 같아요”를 고른 사람</td>
                    <td data-label="목표" className="num">70% 이상</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <ul className="pts">
              <li>목표값은 팀이 10% 단위로 잡은 기준선이고, 테스트 응답을 보기 전에 정함</li>
            </ul>
            <h4>가짜 회사에서의 5일, 증거를 모아 신고하는 1인칭 웹 게임</h4>
            <ul className="pts">
              <li>AI로 꾸민 가짜 회사에 입사해 증거를 모아 신고하는 1인칭 웹 추리 게임</li>
              <li>설치와 로그인 없이 PC 브라우저에서 실행</li>
            </ul>
            <h4>5일의 흐름</h4>
            <div className="shots3 days ratio">
              <figure className="shot">
                <img loading="lazy" src="/img/sign-02.jpg" width="1280" height="720" alt="게임 화면: 화상 면접에서 면접관의 질문에 대답을 고르는 화면." tabIndex={0} role="button" aria-label="크게 보기: 게임 화면: 화상 면접에서 면접관의 질문에 대답을 고르는 화면." />{" "}
                <figcaption><b>1일차 · 입사</b>화상 면접에서 대답을 고름</figcaption>
              </figure>
              <figure className="shot">
                <img loading="lazy" src="/img/sign-03.jpg" width="1280" height="720" alt="게임 화면: 노트북으로 회사 이름을 검색했지만 검색 결과가 없다고 나오는 화면." tabIndex={0} role="button" aria-label="크게 보기: 게임 화면: 노트북으로 회사 이름을 검색했지만 검색 결과가 없다고 나오는 화면." />{" "}
                <figcaption><b>2일차 · 흔적</b>검색해도 회사가 나오지 않음</figcaption>
              </figure>
              <figure className="shot">
                <img loading="lazy" src="/img/sign-04.jpg" width="960" height="400" alt="게임 화면: 팀장에게 뭐라고 답할지 세 가지 가운데 고르는 선택지." tabIndex={0} role="button" aria-label="크게 보기: 게임 화면: 팀장에게 뭐라고 답할지 세 가지 가운데 고르는 선택지." />{" "}
                <figcaption><b>3일차 · 감시</b>팀장이 어젯밤의 검색을 알고 있음</figcaption>
              </figure>
              <figure className="shot">
                <img loading="lazy" src="/img/sign-05.jpg" width="1280" height="720" alt="게임 화면: 휴대폰의 익명 게시판에서 같은 칭찬을 들은 사람들의 글을 검색한 화면." tabIndex={0} role="button" aria-label="크게 보기: 게임 화면: 휴대폰의 익명 게시판에서 같은 칭찬을 들은 사람들의 글을 검색한 화면." />{" "}
                <figcaption><b>4일차 · 추리</b>휴대폰으로 찾은 글을 증거로 모음</figcaption>
              </figure>
              <figure className="shot">
                <img loading="lazy" src="/img/sign-06.jpg" width="1280" height="720" alt="게임 화면: 관리자가 노트북을 원격으로 초기화하는 화면과 남은 시간." tabIndex={0} role="button" aria-label="크게 보기: 게임 화면: 관리자가 노트북을 원격으로 초기화하는 화면과 남은 시간." />{" "}
                <figcaption><b>5일차 · 결단</b>노트북이 원격으로 지워지기 전에 공유기를 뽑음</figcaption>
              </figure>
            </div>
            <h4>넘긴 서류가 날마다 내 명의 도용으로 돌아옴</h4>
            <ul className="pts">
              <li>1일차에 업무라고 믿고 넘긴 것이 날마다 하나씩 내 이름으로 돌아옴</li>
            </ul>
            <div className="shots3 days ratio">
              <figure className="shot">
                <img loading="lazy" src="/img/sign-07.jpg" width="1280" height="720" alt="게임 화면: 메신저에 신분증, 등본, 통장 사본, 졸업증명서를 첨부하는 화면." tabIndex={0} role="button" aria-label="크게 보기: 게임 화면: 메신저에 신분증, 등본, 통장 사본, 졸업증명서를 첨부하는 화면." />{" "}
                <figcaption><b>1일차 · 입사 서류</b>서류 네 가지와 서명, 본인 확인 영상을 업무처럼 넘김</figcaption>
              </figure>
              <figure className="shot">
                <img loading="lazy" src="/img/sign-08.jpg" width="1280" height="720" alt="게임 화면: 내 이름으로 휴대폰 회선이 개통됐다는 안내 우편." tabIndex={0} role="button" aria-label="크게 보기: 게임 화면: 내 이름으로 휴대폰 회선이 개통됐다는 안내 우편." />{" "}
                <figcaption><b>2일차 · 회선 개통</b>만든 적 없는 휴대폰 회선이 내 이름으로 개통됨</figcaption>
              </figure>
              <figure className="shot">
                <img loading="lazy" src="/img/sign-09.jpg" width="1280" height="720" alt="게임 화면: 은행 앱의 계좌 목록. 내 이름으로 개설된 입출금통장 두 개가 더 있다." tabIndex={0} role="button" aria-label="크게 보기: 게임 화면: 은행 앱의 계좌 목록. 내 이름으로 개설된 입출금통장 두 개가 더 있다." />{" "}
                <figcaption><b>2일차 · 모르는 계좌</b>그 회선으로 본인 인증한 계좌 두 개가 생김</figcaption>
              </figure>
              <figure className="shot">
                <img loading="lazy" src="/img/sign-10.jpg" width="1280" height="720" alt="게임 화면: 업무 자료의 투자 안내문에 대표이사로 내 이름이 적힌 화면." tabIndex={0} role="button" aria-label="크게 보기: 게임 화면: 업무 자료의 투자 안내문에 대표이사로 내 이름이 적힌 화면." />{" "}
                <figcaption><b>3일차 · 대표이사</b>업무 자료의 투자 안내문에 대표이사로 내 이름이 있음</figcaption>
              </figure>
              <figure className="shot">
                <img loading="lazy" src="/img/sign-11.jpg" width="1280" height="720" alt="게임 화면: 화상 취임식에서 대표이사 취임 승낙서에 서명을 요구하는 화면." tabIndex={0} role="button" aria-label="크게 보기: 게임 화면: 화상 취임식에서 대표이사 취임 승낙서에 서명을 요구하는 화면." />{" "}
                <figcaption><b>5일차 · 취임 승낙서</b>서명을 요구받음. 서명하면 공범 엔딩</figcaption>
              </figure>
            </div>
            <ul className="pts">
              <li>수법은 피해자가 보고 듣는 만큼만 보여 줌. 명의 도용을 실행하는 방법은 담지 않고, 은행과 통신사는 가상 이름 사용</li>
            </ul>
            <h4>엔딩 4개</h4>
            <ul className="pts">
              <li>스토리는 한 갈래이고, 선택과 행동이 남긴 기록(경계심, 넘긴 것, 맞춘 문장, 신고)이 엔딩을 가름</li>
            </ul>
            <div className="scroll">
              <table className="fit">
                <thead>
                  <tr>
                    <th scope="col">엔딩</th>
                    <th scope="col">조건</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <th data-label="엔딩" scope="row">휴, 위험했다</th>
                    <td data-label="조건">증거를 지키고 신고함</td>
                  </tr>
                  <tr>
                    <th data-label="엔딩" scope="row">끝내 잡지 못한 범죄조직</th>
                    <td data-label="조건">신고했지만 노트북 속 증거가 원격으로 지워짐</td>
                  </tr>
                  <tr>
                    <th data-label="엔딩" scope="row">서류 위의 주범</th>
                    <td data-label="조건">증거를 다 엮지 못했거나 신고하지 않음</td>
                  </tr>
                  <tr>
                    <th data-label="엔딩" scope="row">공범</th>
                    <td data-label="조건">요청 세 가지를 다 넘겼거나 취임 서류에 서명함</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <h4>플레이 흐름 두 가지</h4>
            <ul className="pts">
              <li>하루를 보내는 흐름: 방에서 노트북과 휴대폰을 오가며 그날의 사건을 겪고, 침대에 누우면 다음 날로 넘어감</li>
              <li>증거를 엮어 신고하는 흐름: 증거 카드를 모아 빈칸 문장 4개를 맞추고 신고하면 엔딩이 갈림</li>
            </ul>
            <div className="shots3 ratio">
              <figure className="shot">
                <img loading="lazy" src="/img/sign-12.jpg" width="1280" height="666" alt="게임 화면: 저장된 이름과 이어하기 단추가 보이는 시작 화면." tabIndex={0} role="button" aria-label="크게 보기: 게임 화면: 저장된 이름과 이어하기 단추가 보이는 시작 화면." />{" "}
                <figcaption><b>시작 화면</b>저장된 진행이 있으면 이어하기 표시</figcaption>
              </figure>
              <figure className="shot">
                <img loading="lazy" src="/img/sign-13.jpg" width="1280" height="806" alt="게임 화면: 업무 프로그램의 메신저에서 팀장이 명단 정리와 본인 확인 영상을 요구한다." tabIndex={0} role="button" aria-label="크게 보기: 게임 화면: 업무 프로그램의 메신저에서 팀장이 명단 정리와 본인 확인 영상을 요구한다." />{" "}
                <figcaption><b>게임 속 업무 프로그램</b>팀장이 명단 정리와 본인 확인 영상을 요구</figcaption>
              </figure>
              <figure className="shot">
                <img loading="lazy" src="/img/sign-14.jpg" width="1280" height="720" alt="게임 화면: 근무 기간, 모은 증거, 맞춘 문장이 적힌 엔딩 결과 카드." tabIndex={0} role="button" aria-label="크게 보기: 게임 화면: 근무 기간, 모은 증거, 맞춘 문장이 적힌 엔딩 결과 카드." />{" "}
                <figcaption><b>결과 카드</b>신고한 뒤 근무 기간, 모은 증거, 맞춘 문장을 보여 줌</figcaption>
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
            <h3>7명 중 4명 엔딩 도달, 이탈 원인은 조작과 오류</h3>
            <ul className="pts">
              <li>설문의 목적과 구조를 정하고 7명에게 플레이 테스트 진행</li>
            </ul>
            <div className="scroll">
              <table>
                <thead>
                  <tr>
                    <th scope="col">지표</th>
                    <th scope="col">목표</th>
                    <th scope="col">결과</th>
                    <th scope="col">판정</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <th data-label="지표" scope="row">끝까지 하고 싶은 비율</th>
                    <td data-label="목표" className="num">60% 이상</td>
                    <td data-label="결과" className="num">43% (3명/7명)</td>
                    <td data-label="판정">미달</td>
                  </tr>
                  <tr>
                    <th data-label="지표" scope="row">기술 문제를 겪은 비율</th>
                    <td data-label="목표" className="num">30% 이하</td>
                    <td data-label="결과" className="num">71% (5명/7명)</td>
                    <td data-label="판정">미달</td>
                  </tr>
                  <tr>
                    <th data-label="지표" scope="row">스스로 진행한 비율</th>
                    <td data-label="목표" className="num">70% 이상</td>
                    <td data-label="결과" className="num">57% (4명/7명)</td>
                    <td data-label="판정">미달</td>
                  </tr>
                  <tr>
                    <th data-label="지표" scope="row">다시 할 생각이 있는 비율</th>
                    <td data-label="목표" className="num">70% 이상</td>
                    <td data-label="결과" className="num">57% (4명/7명)</td>
                    <td data-label="판정">미달</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <ul className="pts">
              <li>엔딩까지 간 사람은 4명(57%). 그 가운데 1명이 멈춘 이유를 묻는 문항에서 “조작이 불편하거나 어지러웠어요”를 골라, 미리 정한 세는 법으로는 3명(43%)만 포함</li>
              <li>엔딩 도달로 세어도 57%로 목표 60%에는 미달</li>
              <li>응답자가 7명이라 한 명이 14%p에 해당. 표본이 작아 정확한 지표 평가는 어려웠음</li>
            </ul>
            <div className="figs">
              <div className="fig">
                <div className="val">4명</div>
                <div className="cap">엔딩 도달 (7명 중)</div>
              </div>
              <div className="fig">
                <div className="val">3명</div>
                <div className="cap">중도 이탈 (오류 2명, 조작 불편 1명)</div>
              </div>
              <div className="fig">
                <div className="val">0명</div>
                <div className="cap">스토리 때문에 이탈</div>
              </div>
            </div>
            <div className="quotes">
              <blockquote className="quote">
                <p>“실화기반인 것 같아서 무서웠고 마음이 아팠고 신기했습니다”</p>
                <cite>엔딩까지 본 응답자</cite>
              </blockquote>
              <blockquote className="quote">
                <p>“생각보다 현실적이어서 조금 씁쓸하네요”</p>
                <cite>1일차에 그만둔 응답자</cite>
              </blockquote>
            </div>
            <ul className="pts">
              <li>이탈한 3명은 1일차 2명, 2일차 1명</li>
              <li>이탈 원인: 업무 카드가 눌리지 않는 오류 1명, 트랙패드에서 시점이 돌지 않음 1명, 조작 불편과 어지러움 1명</li>
              <li>결론: 게임 내 스토리는 유저에게 공감을 얻음, 조작 불편과 오류가 이탈 원인</li>
            </ul>
            <h4>이탈을 만든 문제부터 수정</h4>
            <ul className="pts">
              <li>테스트 응답을 이슈와 대조해 고칠 순서 정리</li>
              <li>기준: 이탈을 만든 문제 우선 해결, 막혔어도 엔딩까지 간 문제는 그 이후</li>
            </ul>
            <div className="scroll">
              <table>
                <thead>
                  <tr>
                    <th scope="col">문제</th>
                    <th scope="col">테스트 결과</th>
                    <th scope="col">제출 전 조치</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <th data-label="문제" scope="row">눌리지 않는 업무 카드</th>
                    <td data-label="테스트 결과">1명이 1일차에 이탈</td>
                    <td data-label="제출 전 조치">수정 완료</td>
                  </tr>
                  <tr>
                    <th data-label="문제" scope="row">시점과 조작</th>
                    <td data-label="테스트 결과">2명 이탈, 7명 중 6명이 불편 응답</td>
                    <td data-label="제출 전 조치">캐릭터 제자리 회전만 수정. 시점 빠르기와 트랙패드 조작은 미해결</td>
                  </tr>
                  <tr>
                    <th data-label="문제" scope="row">메모 앱의 문장 맞추기</th>
                    <td data-label="테스트 결과">엔딩을 본 4명 모두 30초 이상 막힘</td>
                    <td data-label="제출 전 조치">문장 노출 순서 조정, 일부 문장을 쉬운 말로 변경</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <ul className="pts">
              <li>수정 뒤 재측정은 하지 못함</li>
            </ul>
          </div>
        </div>
        <div className="step">
          <div className="rail"><span className="no">5</span><span className="lab">배운 점</span></div>
          <div className="cont">
            <h3>행동을 재는 지표는 행동을 묻는 문항으로 계산</h3>
            <ul className="pts">
              <li>끝까지 했는지를 알고 싶었는데 지표는 멈춘 이유를 묻는 문항으로 계산하게 설계해, 엔딩을 본 4명 중 1명이 지표에서 빠짐</li>
              <li>이후에는 행동을 재는 지표는 행동을 묻는 문항으로 계산하고, 멈춘 이유는 그만둔 사람에게만 묻기로 함</li>
            </ul>
          </div>
        </div>
        <div className="step">
          <div className="rail"><span className="no">6</span><span className="lab">링크</span></div>
          <div className="cont">
            <div className="links">
              <a className="btn" href="https://sign-please.vercel.app" rel="noopener">
                게임 열기{" "}
                <small>PC 전용</small>
              </a>{" "}
              <a className="btn" href="https://github.com/GYNHSB/no-such-company" rel="noopener">GitHub</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
