import type { Metadata } from "next";
import Eoditji from "@/components/Eoditji";

export const metadata: Metadata = {
  title: "어디있지?",
  description: "사진 한 장으로 물건 위치를 기억하는 웹앱",
  alternates: { canonical: "/eoditji" },
};

export default function Page() {
  return <Eoditji />;
}
