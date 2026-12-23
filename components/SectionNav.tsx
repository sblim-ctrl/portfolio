"use client";

import { useEffect, useState } from "react";

// id는 첫 페이지 구획의 id와 같다. 순서도 화면 순서를 따른다.
const SECTIONS = [
  ["opening", "첫 화면"],
  ["overview", "프로젝트"],
  ["skills", "대표 역량"],
  ["about", "소개"],
  ["career", "교육과 경력"],
  ["contact", "연락처"],
];

export default function SectionNav() {
  const [current, setCurrent] = useState(SECTIONS[0][0]);

  useEffect(() => {
    // 화면 가운데 줄에 걸친 구획이 지금 보는 구획이다.
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setCurrent(e.target.id)),
      { rootMargin: "-50% 0px" },
    );
    SECTIONS.forEach(([id]) => observer.observe(document.getElementById(id)!));
    return () => observer.disconnect();
  }, []);

  return (
    <nav className="marks" aria-label="구획 이동">
      {SECTIONS.map(([id, name]) => (
        <a key={id} href={`#${id}`} aria-current={id === current ? "true" : undefined}>
          <span>{name}</span>
        </a>
      ))}
    </nav>
  );
}
