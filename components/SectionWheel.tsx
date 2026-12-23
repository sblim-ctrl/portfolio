"use client";

import { useEffect } from "react";

const TOP_BAR = 57; // globals.css의 .home --top과 같은 값
const WHEEL_IDLE_MS = 100;

// 크롬은 휠을 한 칸만 굴리면 가까운 원래 구획으로 되돌린다.
// 휠이 멈췄을 때 이웃 구획이 이미 보이면, 굴리던 방향의 구획으로 보낸다.
export default function SectionWheel() {
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | undefined;

    const settle = (isDown: boolean) => {
      const target = [...document.querySelectorAll(".home > *")].find((el) => {
        const { top, bottom } = el.getBoundingClientRect();
        const edge = isDown ? top : bottom;
        return edge > TOP_BAR + 2 && edge < innerHeight - 2;
      });
      target?.scrollIntoView({ block: isDown ? "start" : "end" });
    };

    const onWheel = (e: WheelEvent) => {
      if (e.ctrlKey || Math.abs(e.deltaX) >= Math.abs(e.deltaY)) return;
      clearTimeout(timer);
      timer = setTimeout(settle, WHEEL_IDLE_MS, e.deltaY > 0);
    };

    addEventListener("wheel", onWheel, { passive: true });
    return () => {
      clearTimeout(timer);
      removeEventListener("wheel", onWheel);
    };
  }, []);

  return null;
}
