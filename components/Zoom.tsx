"use client";

import { useEffect, useRef } from "react";

// 본문 그림(.shot img)을 누르거나 Enter, Space를 치면 크게 보여 준다.
// document 한 곳에서 듣기 때문에 페이지를 옮겨 새로 그려진 그림에도 그대로 동작한다.
export default function Zoom() {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dlg = ref.current;
    if (!dlg || typeof dlg.showModal !== "function") return;
    const big = dlg.querySelector("img")!;
    const cap = dlg.querySelector("figcaption")!;
    let last: HTMLImageElement | null = null;

    const open = (e: MouseEvent | KeyboardEvent) => {
      if (!(e.target instanceof Element)) return;
      const img = e.target.closest<HTMLImageElement>("main .shot img");
      if (!img) return;
      if (e instanceof KeyboardEvent) {
        if (e.key !== "Enter" && e.key !== " ") return;
        e.preventDefault();
      }
      last = img;
      big.src = img.currentSrc || img.src;
      big.alt = img.alt;
      // 캡션의 굵은 머리말 뒤에 ": "를 붙여 한 줄로 만든다.
      const fc = img.closest("figure")?.querySelector("figcaption")?.cloneNode(true) as HTMLElement | undefined;
      fc?.querySelectorAll("b").forEach((b) => (b.textContent += ": "));
      cap.textContent = fc?.textContent?.replace(/\s+/g, " ").trim() ?? "";
      dlg.showModal();
    };

    const ctrl = new AbortController();
    const { signal } = ctrl;
    document.addEventListener("click", open, { signal });
    document.addEventListener("keydown", open, { signal });
    dlg.addEventListener("click", () => dlg.close(), { signal });
    dlg.addEventListener(
      "close",
      () => {
        big.removeAttribute("src");
        last?.focus();
      },
      { signal },
    );
    return () => ctrl.abort();
  }, []);

  return (
    <dialog className="zoom" id="zoom" aria-label="그림 크게 보기" ref={ref}>
      <button type="button" className="close">닫기</button>
      <figure>
        {/* eslint-disable-next-line @next/next/no-img-element -- 누른 그림의 주소를 스크립트가 넣는다 */}
        <img alt="" />
        <figcaption></figcaption>
      </figure>
    </dialog>
  );
}
