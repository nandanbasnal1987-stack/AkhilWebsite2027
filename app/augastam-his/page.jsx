import PageScripts from "@/components/PageScripts";
import BeforeMain from "@/components/pages/augastam-his/BeforeMain";
import HeroSection from "@/components/pages/augastam-his/HeroSection";
import AgClSection from "@/components/pages/augastam-his/AgClSection";
import ImpactSection from "@/components/pages/augastam-his/ImpactSection";
import HowSection from "@/components/pages/augastam-his/HowSection";
import AugAiSection from "@/components/pages/augastam-his/AugAiSection";
import SaysSection from "@/components/pages/augastam-his/SaysSection";
import FeaturesSection from "@/components/pages/augastam-his/FeaturesSection";
import FaqSection from "@/components/pages/augastam-his/FaqSection";
import DemoSection from "@/components/pages/augastam-his/DemoSection";

export const metadata = {
  title: "Augastam HIS | One platform for every care setting | Akhil Systems",
  description: "Augastam HIS, formerly Augastam EMR, runs clinics, hospitals and hospital networks on one patient record, with AI notes, OT, nursing, emergency and revenue cycle built in.",
};

export default function AugastamHisPage() {
  return (
    <>
      <link rel="stylesheet" href="/css/common.css" precedence="default" />
      <link rel="stylesheet" href="/css/augastam-his.css" precedence="default" />
      <BeforeMain />
      <main id="main">
        <HeroSection />
        <AgClSection />
        <ImpactSection />
        <HowSection />
        <AugAiSection />
        <SaysSection />
        <FeaturesSection />
        <FaqSection />
        <DemoSection />
      </main>

      <PageScripts files={["/js/augastam-his-0.js"]} />
    </>
  );
}
