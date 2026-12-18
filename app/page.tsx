import BudgetOps from "@/components/BudgetOps";
import Career from "@/components/Career";
import Eoditji from "@/components/Eoditji";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Overview from "@/components/Overview";
import Rag from "@/components/Rag";
import Sign from "@/components/Sign";
import Top from "@/components/Top";
import Zoom from "@/components/Zoom";

export default function Page() {
  return (
    <>
      <Top />
      <main id="top">
        <Hero />
        <Overview />
        <Eoditji />
        <Sign />
        <BudgetOps />
        <Rag />
        <Career />
      </main>
      <Footer />
      <Zoom />
    </>
  );
}
