import Link from "next/link";

export default function Top() {
  return (
    <header className="top">
      <div className="wrap">
        <Link className="me" href="/">임성범</Link>{" "}
        <nav aria-label="페이지 이동">
          <Link href="/eoditji">어디있지?</Link>{" "}
          <Link href="/sign">Sign</Link>{" "}
          <Link href="/budgetops">BudgetOps</Link>{" "}
          <Link href="/#about">소개</Link>{" "}
          <Link href="/#contact">연락처</Link>
        </nav>
      </div>
    </header>
  );
}
