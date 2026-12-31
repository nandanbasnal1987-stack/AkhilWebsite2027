import PageScripts from "@/components/PageScripts";
import HeroSection from "@/components/pages/home/HeroSection";
import ScreensSection from "@/components/pages/home/ScreensSection";
import AugastamAiSection from "@/components/pages/home/AugastamAiSection";
import NmSection from "@/components/pages/home/NmSection";
import ComplianceSection from "@/components/pages/home/ComplianceSection";
import ProductsSection from "@/components/pages/home/ProductsSection";
import WorkflowSection from "@/components/pages/home/WorkflowSection";
import WordsSection from "@/components/pages/home/WordsSection";
import LaunchesSection from "@/components/pages/home/LaunchesSection";
import AiSection from "@/components/pages/home/AiSection";
import ValuesSection from "@/components/pages/home/ValuesSection";
import SecSection from "@/components/pages/home/SecSection";
import StoriesSection from "@/components/pages/home/StoriesSection";
import Sec2Section from "@/components/pages/home/Sec2Section";
import Sec3Section from "@/components/pages/home/Sec3Section";

export const metadata = {
  title: "Akhil Systems | Hospital, clinic and diagnostics software",
  description: "Miracle HIS, Miracle on Cloud, Augastam EMR, Miracle LIS and Miracle RIS: hospital, clinic and diagnostics software on one patient record, used by more than 600 healthcare providers.",
};

export default function HomePage() {
  return (
    <>
      <link rel="stylesheet" href="/css/common.css" precedence="default" />
      <link rel="stylesheet" href="/css/home.css" precedence="default" />

      <main id="main">
        <HeroSection />
        <ScreensSection />
        <AugastamAiSection />
        <NmSection />
        <ComplianceSection />
        <ProductsSection />
        <WorkflowSection />
        <WordsSection />
        <LaunchesSection />
        <AiSection />
        <ValuesSection />
        <SecSection />
        <StoriesSection />
        <Sec2Section />
        <Sec3Section />
      </main>

      <PageScripts files={["/js/home-0.js", "/js/home-1.js", "/js/home-2.js"]} />
    </>
  );
}
