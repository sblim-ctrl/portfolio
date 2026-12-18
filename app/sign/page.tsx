import type { Metadata } from "next";
import Sign from "@/components/Sign";

export const metadata: Metadata = {
  title: "Sign: 사인해 주세요",
  description: "채용 사기를 직접 겪어 보는 3D 추리 게임",
  alternates: { canonical: "/sign" },
};

export default function Page() {
  return <Sign />;
}
