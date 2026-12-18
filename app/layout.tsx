import type { Metadata, Viewport } from "next";
import Footer from "@/components/Footer";
import Top from "@/components/Top";
import Zoom from "@/components/Zoom";
import "./globals.css";

const SITE = "https://sblim-portfolio.vercel.app";
const TITLE = "임성범 | Product Owner 포트폴리오";
const DESCRIPTION = "문제 정의부터 평가 기준 설계, 배포까지 직접 해 본 프로젝트를 정리했습니다.";
const OG_IMAGE = `${SITE}/og.png?v=2`;
const ICON =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='14' fill='%232130b8'/%3E%3Ctext x='32' y='44' font-size='34' font-weight='700' text-anchor='middle' fill='white' font-family='sans-serif'%3E%EC%9E%84%3C/text%3E%3C/svg%3E";
const FONT_CDN = "https://cdn.jsdelivr.net";

// 표지 등장은 제목 글꼴이 도착한 뒤에 시작한다. 글꼴이 늦으면 0.8초 뒤에 그냥 시작한다.
// 화면이 그려지기 전에 돌아야 해서 <head> 안의 인라인 스크립트로 둔다.
const HERO_READY = `(function(){var d=document.documentElement;d.classList.add('js');function go(){d.classList.add('ready');}try{document.fonts.load('700 1em "Gmarket Sans"','임').then(go,go);}catch(e){go();}setTimeout(go,800);})();`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  // 하위 페이지는 "어디있지? | 임성범 포트폴리오"처럼 붙는다.
  title: { default: TITLE, template: "%s | 임성범 포트폴리오" },
  description: DESCRIPTION,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "ko_KR",
    siteName: "임성범 포트폴리오",
    title: TITLE,
    description: DESCRIPTION,
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: "임성범, Product Owner 포트폴리오" }],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [OG_IMAGE] },
  icons: { icon: ICON },
};

export const viewport: Viewport = { colorScheme: "only light" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // 위 스크립트가 <html>에 class를 붙이므로 서버가 그린 것과 달라도 경고하지 않게 한다.
    <html lang="ko" data-theme="light" data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href={FONT_CDN} crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href={`${FONT_CDN}/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css`}
        />
        <link
          rel="preload"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
          href={`${FONT_CDN}/gh/fonts-archive/GmarketSans/GmarketSansBold.woff2`}
        />
        <script dangerouslySetInnerHTML={{ __html: HERO_READY }} />
      </head>
      <body>
        <Top />
        <main>{children}</main>
        <Footer />
        <Zoom />
      </body>
    </html>
  );
}
