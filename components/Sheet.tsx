// 어디있지? 케이스의 판정 표와 같은 숫자. 한쪽을 고치면 다른 쪽도 고친다.
const ROWS = [
  ["다르게 물어도 찾아 주는가", "85% 이상", "100% 달성"],
  ["없는 물건을 지어내지 않는가", "0건", "0건 달성"],
  ["사진에서 물건을 알아보는가", "80% 이상", "77.2% 미달"],
  ["기록 비용", "1센트 이하", "0.55센트 달성"],
  ["검색 비용", "70% 이상 절감", "75.9% 달성"],
];

export default function Sheet() {
  return (
    <figure className="sheet">
      <figcaption>
        <b>어디있지? 성공 기준</b>
        개발 1일차에 정하고, 결과를 본 뒤에는 바꾸지 않음
      </figcaption>
      <table>
        <thead>
          <tr>
            <th scope="col">확인할 것</th>
            <th scope="col">1일차에 정한 기준</th>
            <th scope="col">결과</th>
          </tr>
        </thead>
        <tbody>
          {ROWS.map(([what, goal, result]) => (
            <tr key={what}>
              <th scope="row">{what}</th>
              <td>{goal}</td>
              <td><span className="pen">{result}</span></td>
            </tr>
          ))}
        </tbody>
      </table>
    </figure>
  );
}
