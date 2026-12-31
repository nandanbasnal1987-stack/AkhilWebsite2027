import PageScripts from "@/components/PageScripts";
import HeroSection from "@/components/pages/miracle-ris/HeroSection";
import SectionSection from "@/components/pages/miracle-ris/SectionSection";
import WordsSection from "@/components/pages/miracle-ris/WordsSection";
import FeaturesSection from "@/components/pages/miracle-ris/FeaturesSection";
import DxSection from "@/components/pages/miracle-ris/DxSection";
import SecSection from "@/components/pages/miracle-ris/SecSection";
import Sec2Section from "@/components/pages/miracle-ris/Sec2Section";
import Sec3Section from "@/components/pages/miracle-ris/Sec3Section";

export const metadata = {
  title: "Miracle RIS | Radiology Information System | Akhil Systems",
  description: "Miracle RIS takes every scan from order to signed report on one screen: scheduling, DICOM worklists, PACS and reporting, connected to Miracle HMIS.",
};

export default function MiracleRisPage() {
  return (
    <>
      <link rel="stylesheet" href="/css/miracle-ris.css" precedence="default" />

      <main id="main">
        <HeroSection />
        <SectionSection />
        <WordsSection />
        <FeaturesSection />
        <DxSection />
        <SecSection />
        <Sec2Section />
        <Sec3Section />
      </main>

      <PageScripts files={["/js/ris-common.js", "/js/miracle-ris-0.js"]} />
    </>
  );
}
