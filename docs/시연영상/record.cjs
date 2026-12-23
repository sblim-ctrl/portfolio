/* eslint-disable @typescript-eslint/no-require-imports */
// 시연 영상 녹화. 제출 주소를 실제로 열어 누르고 내리면서 한 프레임씩 찍어 mp4로 잇는다.
// 쓰는 법: PW=<playwright-core 폴더> CHROME=<크롬 실행 파일> node record.cjs [--rehearse <그림 폴더>]
// --rehearse는 영상 대신 자막마다 그림 한 장을 남긴다.
const { spawn } = require("child_process");
const { once } = require("events");
const path = require("path");
const { chromium } = require(process.env.PW || "playwright-core");

const SITE = "https://sblim-portfolio.vercel.app";
const OUT = path.join(__dirname, "시연영상_임성범.mp4");
const FPS = 30;
const [W, H, BAR] = [1440, 810, 80]; // 1.333배로 찍어 1920x1080이 된다
const rehearse = process.argv.includes("--rehearse") ? process.argv[process.argv.indexOf("--rehearse") + 1] : null;

const SHELL = `<!doctype html><html lang="ko"><head><meta charset="utf-8">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/static/pretendard.min.css">
<style>
body{margin:0;background:#dcdde2;overflow:hidden;font-family:Pretendard,sans-serif}
iframe{display:block;margin:0 auto;border:0;width:${W}px;height:${H - BAR}px;background:#fff}
#bar{position:fixed;left:0;right:0;bottom:0;height:${BAR}px;box-sizing:border-box;padding:0 40px;display:flex;align-items:center;justify-content:space-between;background:#0c0d12;color:#fff;border-top:1px solid #5b5e68;font-size:24px;font-weight:500}
#url{font-size:15px;font-weight:400;color:#dcdde2}
#cur,#ring{pointer-events:none}
#cur{position:fixed;left:0;top:0;z-index:9}
#ring{position:fixed;width:36px;height:36px;margin:-18px 0 0 -18px;border:3px solid #bc4956;border-radius:50%;box-sizing:border-box;visibility:hidden}
</style></head><body><iframe name="site" src="${SITE}/"></iframe>
<div id="bar"><span id="cap"></span><span id="url"></span></div><div id="ring"></div>
<svg id="cur" width="28" height="28" viewBox="0 0 24 24"><path d="M5 3L19 12L12 13L9 20L5 3Z" fill="#fff" stroke="#0c0d12" stroke-width="1.5" stroke-linejoin="round"/></svg>
</body></html>`;

(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROME });
  const page = await browser.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 4 / 3 });
  page.setDefaultTimeout(10000);
  await page.setContent(SHELL, { waitUntil: "networkidle" });
  const site = page.frame({ name: "site" });

  const ff = rehearse ? null : spawn("ffmpeg", ["-v", "error", "-y", "-f", "image2pipe", "-c:v", "mjpeg", "-framerate", String(FPS), "-i", "-",
    "-vf", "scale=1920:1080:out_color_matrix=bt709:out_range=tv:flags=accurate_rnd+full_chroma_int+full_chroma_inp,format=yuv420p", "-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709", "-color_range", "tv",
    "-c:v", "libx264", "-crf", "18", "-preset", "slow", "-movflags", "+faststart", OUT], { stdio: ["pipe", "inherit", "inherit"] });
  let frames = 0;
  let cut = 0;
  const at = () => `${Math.floor(frames / FPS / 60)}:${String(Math.floor(frames / FPS) % 60).padStart(2, "0")}`;
  const shoot = async (repeat = 1) => {
    frames += repeat;
    if (rehearse) return;
    const img = await page.screenshot({ type: "jpeg", quality: 95 });
    for (let i = 0; i < repeat; i++) if (!ff.stdin.write(img)) await once(ff.stdin, "drain");
  };
  const tween = async (sec, step) => {
    const n = Math.round(sec * FPS);
    for (let i = 1; i <= n; i++) {
      const t = i / n;
      await step(t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2);
      await shoot();
    }
  };
  const hold = (sec) => shoot(Math.round(sec * FPS));

  let pos = { x: 1385, y: 480 };
  const put = async (x, y) => {
    pos = { x, y };
    await page.mouse.move(x, y);
    // 화살표 끝(5,3)이 실제 좌표에 오게 맞춘다
    await page.evaluate(([x, y]) => (document.getElementById("cur").style.transform = `translate(${x - 5.8}px,${y - 3.5}px)`), [x, y]);
  };
  const move = async (x, y, sec = 0.8) => {
    const from = pos;
    await tween(sec, (k) => put(from.x + (x - from.x) * k, from.y + (y - from.y) * k));
  };
  const boxOf = async (sel) => {
    const el = site.locator(sel).first();
    const box = await el.boundingBox(); // 없으면 여기서 멈춘다
    if (!box || box.y < 0 || box.y + box.height / 2 > H - BAR) throw new Error(`화면 밖: ${sel}`);
    return box;
  };
  // [fx, fy]는 요소 안의 비율. 기본값은 글자를 가리지 않는 오른쪽 옆
  const point = async (sel, [fx, fy] = [1.05, 0.6]) => {
    const b = await boxOf(sel);
    await move(b.x + b.width * fx, b.y + b.height * fy);
  };
  const rest = () => move(1385, 480, 0.6); // 본문 오른쪽 빈 곳
  const click = async (sel) => {
    const b = await boxOf(sel);
    await move(b.x + b.width / 2, b.y + b.height / 2);
    await hold(0.3);
    await page.evaluate(([x, y]) => { const r = document.getElementById("ring"); r.style.left = x + "px"; r.style.top = y + "px"; r.style.visibility = "visible"; }, [pos.x, pos.y]);
    await hold(0.25);
    await page.mouse.click(pos.x, pos.y);
    await page.evaluate(() => (document.getElementById("ring").style.visibility = "hidden"));
    await page.waitForTimeout(400);
  };
  const ready = async () => {
    await site.evaluate(async () => {
      document.documentElement.style.scrollBehavior = "auto";
      document.documentElement.style.scrollSnapType = "none"; // 첫 페이지의 구획 멈춤이 프레임별 스크롤을 당기지 않게
      document.documentElement.style.scrollbarWidth = "none";
      const imgs = [...document.querySelectorAll("main img[src]")];
      imgs.forEach((i) => (i.loading = "eager"));
      await Promise.all([document.fonts.ready, ...imgs.map((i) => i.decode())]);
    });
    const p = new URL(site.url()).pathname;
    await page.evaluate((t) => (document.getElementById("url").textContent = t), new URL(SITE).host + (p === "/" ? "" : p));
  };
  const go = async (sel, to) => {
    await click(sel);
    await site.waitForURL(SITE + to);
    await site.waitForFunction(() => scrollY === 0);
    await ready();
    await rest();
  };
  // 제목(sel)이 화면 위에서 gap만큼 떨어진 곳에 오게 내린다
  const scroll = async (sel, gap = 90, sec = 1.4) => {
    const from = await site.evaluate(() => scrollY);
    const to = await site.locator(sel).first().evaluate((el, gap) => Math.max(0, Math.min(el.getBoundingClientRect().top + scrollY - gap, document.documentElement.scrollHeight - innerHeight)), gap);
    await tween(sec, (k) => site.evaluate((y) => scrollTo(0, y), from + (to - from) * k));
  };
  const say = async (text) => {
    await page.evaluate((t) => (document.getElementById("cap").textContent = t), text);
    console.log(`${at()}  ${text}`);
  };
  const beat = async (sec) => {
    if (rehearse) await page.screenshot({ path: path.join(rehearse, `${String(++cut).padStart(2, "0")}.jpg`), type: "jpeg", quality: 80 });
    await hold(sec);
  };

  // ---- 시나리오. 문장과 순서는 시나리오.md와 같다 ----
  await ready();
  await put(1385, 480);

  await say("기준을 먼저 정하고 끝까지 출시하는 PO, 임성범의 포트폴리오입니다.");
  await beat(4.5);
  await say("오른쪽 종이는 ‘어디있지?’의 성공 기준 5개입니다. 개발 1일차에 정했습니다.");
  await point(".sheet tbody tr:nth-child(5) td:nth-child(2)", [0.4, 1.15]);
  await beat(4.5);
  await say("빨간 글씨는 결과입니다. 기준에 못 미친 것도 ‘미달’이라고 그대로 적었습니다.");
  await point(".sheet tbody tr:nth-child(3) .pen");
  await beat(4.5);
  await say("대표 프로젝트는 두 개입니다. 세 번째 칸은 최종 프로젝트 자리입니다.");
  await scroll(".works", 80);
  await beat(4.5);

  await go(".work.eoditji a", "/eoditji");
  await say("‘어디있지?’는 사진 한 장으로 물건 위치를 기억하는 웹앱입니다. 혼자 기획부터 배포까지 했습니다.");
  await beat(5.5);
  await say("문제: 가설이 틀렸습니다. 20명 중 위치를 기록해 본 사람은 2명이었습니다.");
  await scroll(".flow", 280, 1.8);
  await point(".flow .box:nth-of-type(3)");
  await beat(5);
  await say("과정: AI가 한 것과 내가 결정한 것을 나눠 적었습니다.");
  await scroll("h3:has-text('기준과 정답표는 직접')", 160, 1.8);
  await beat(4.5);
  await say("제품 화면은 누르면 크게 볼 수 있습니다.");
  await scroll(".shots3", 160, 1.8);
  await click(".shots3 figure:nth-child(3) img");
  await beat(3.5);
  await click("#zoom .close");
  await rest();
  await say("결과: 같은 질문 30건으로 재서, 정답률을 66.7%에서 100%로 올렸습니다.");
  await scroll("h3.win", 100);
  await point("tr:has-text('④') td:nth-child(2)", [0.22, 0.35]);
  await beat(4.5);
  await say("비용은 기록 전체를 AI에 넣는 방식보다 75.9% 낮습니다.");
  await point("tr:has-text('④') td:nth-child(3)", [0.32, 0.35]);
  await beat(4);
  await say("배운 점: 사람들이 실제로 사진을 찍어 줄지는 확인하지 못했습니다.");
  await rest();
  await scroll("h3:has-text('다시 한다면')", 480, 1.6);
  await beat(4.5);

  await go(".top nav a[href='/sign']", "/sign");
  await say("Sign은 채용 사기를 직접 겪어 보는 3D 추리 게임입니다. 4인 팀의 PO를 맡았습니다.");
  await beat(5);
  await say("판단: 6일 안에 끝내려고 모바일, 미니게임, 학습 효과 측정을 제외했습니다.");
  await scroll("h3:has-text('4인 팀의 PO로')", 120, 1.6);
  await beat(5);
  await say("게임은 가짜 회사에서 5일 동안 증거를 모아 신고하는 흐름입니다.");
  await scroll("h4:has-text('가짜 회사에서의 5일')", 90, 1.8);
  await beat(4.5);
  await say("결과: 7명 플레이 테스트에서 지표 4개 모두 목표에 못 미쳤습니다.");
  await scroll("h3:has-text('7명 중 4명')", 110, 2);
  await beat(5);
  await say("이탈을 만든 문제부터 고쳤고, 해결하지 못한 것도 그대로 적었습니다.");
  await scroll("h4:has-text('이탈을 만든')", 130, 1.6);
  await beat(5);

  await go(".top .me", "/");
  await say("대표 역량 3개에는 버린 것과 남긴 것을 함께 적었습니다.");
  await scroll(".skills", 60, 1.8);
  await beat(5);
  await say("AI에 위임하는 일, 직접 확인하는 일, 위임하지 않는 일을 나눠 적었습니다.");
  await scroll("#about", 60);
  await beat(5);

  await say("휴대폰 너비(390px)에서는 내용이 한 단으로 쌓입니다.");
  await page.evaluate(() => (document.querySelector("iframe").style.width = "390px"));
  await site.evaluate(() => scrollTo(0, 0));
  await page.waitForTimeout(500);
  await put(1000, 500);
  await beat(2);
  await scroll(".work.sign", 80, 3.5);
  await beat(1.5);

  await say("로그인 없이 볼 수 있습니다. sblim-portfolio.vercel.app");
  await page.evaluate(() => (document.getElementById("url").textContent = "")); // 자막에 주소가 있어 겹친다
  await page.evaluate((w) => (document.querySelector("iframe").style.width = w + "px"), W);
  await site.evaluate(() => scrollTo(0, 0));
  await page.waitForTimeout(500);
  await beat(4);
  // ---- 끝 ----

  console.log(`길이 ${at()} (${frames}프레임)`);
  if (ff) {
    ff.stdin.end();
    const [code] = await once(ff, "close");
    if (code) throw new Error(`ffmpeg 종료 코드 ${code}`);
  }
  await browser.close();
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
