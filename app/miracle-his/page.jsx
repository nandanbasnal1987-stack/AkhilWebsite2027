import PageScripts from "@/components/PageScripts";
import HeroSection from "@/components/pages/miracle-his/HeroSection";
import MhCertSection from "@/components/pages/miracle-his/MhCertSection";
import ModulesSection from "@/components/pages/miracle-his/ModulesSection";
import ScaleSection from "@/components/pages/miracle-his/ScaleSection";
import UnifiedSection from "@/components/pages/miracle-his/UnifiedSection";
import DashSection from "@/components/pages/miracle-his/DashSection";
import TrustSection from "@/components/pages/miracle-his/TrustSection";
import CompareSection from "@/components/pages/miracle-his/CompareSection";
import FaqSection from "@/components/pages/miracle-his/FaqSection";
import DemoSection from "@/components/pages/miracle-his/DemoSection";

export const metadata = {
  title: "Miracle HIS | Hospital information system for growing hospitals | Akhil Systems",
  description: "Miracle HIS runs OPD, IPD, pharmacy, diagnostics, billing, HR and finance on one platform for corporate hospitals and hospital groups, with live dashboards, ABDM sync and ISO-certified security.",
};

export default function MiracleHisPage() {
  return (
    <>
      <link rel="stylesheet" href="/css/common.css" precedence="default" />
      <link rel="stylesheet" href="/css/miracle-his.css" precedence="default" />

      <main id="main">
        <HeroSection />
        <MhCertSection />
        <ModulesSection />
        <ScaleSection />
        <UnifiedSection />
        <DashSection />
        <TrustSection />
        <CompareSection />
        <FaqSection />
        <DemoSection />
      </main>

      <PageScripts files={["/js/miracle-his-0.js"]} />
    </>
  );
}
