import type { Metadata } from "next";
import BudgetOps from "@/components/BudgetOps";

export const metadata: Metadata = {
  title: "BudgetOps",
  description: "모임 지출 자동 심사 AI",
  alternates: { canonical: "/budgetops" },
};

export default function Page() {
  return <BudgetOps />;
}
