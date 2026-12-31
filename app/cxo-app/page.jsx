import PageScripts from "@/components/PageScripts";
import HeroSection from "@/components/pages/cxo-app/HeroSection";
import WhySection from "@/components/pages/cxo-app/WhySection";
import TourSection from "@/components/pages/cxo-app/TourSection";
import ApprovalsSection from "@/components/pages/cxo-app/ApprovalsSection";
import LeadersSection from "@/components/pages/cxo-app/LeadersSection";
import AdoptSection from "@/components/pages/cxo-app/AdoptSection";
import DemoSection from "@/components/pages/cxo-app/DemoSection";

export const metadata = {
  title: "CXO App | Hospital Insight for top management | Akhil Systems",
  description: "Hospital Insight, the CXO App by Akhil Systems: collection, revenue, operations and approvals live on one mobile screen for hospital leadership.",
};

export default function CxoAppPage() {
  return (
    <>
      <link rel="stylesheet" href="/css/common.css" precedence="default" />
      <link rel="stylesheet" href="/css/cxo-app.css" precedence="default" />

      <main id="main">
        <HeroSection />
        <WhySection />
        <TourSection />
        <ApprovalsSection />
        <LeadersSection />
        <AdoptSection />
        <DemoSection />
      </main>

      <PageScripts files={["/js/cxo-app-0.js"]} />
    </>
  );
}
