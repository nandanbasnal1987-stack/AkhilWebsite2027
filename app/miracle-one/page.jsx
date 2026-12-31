import PageScripts from "@/components/PageScripts";
import HeroSection from "@/components/pages/miracle-one/HeroSection";
import MoNumSection from "@/components/pages/miracle-one/MoNumSection";
import ClientsSection from "@/components/pages/miracle-one/ClientsSection";
import WhoSection from "@/components/pages/miracle-one/WhoSection";
import CompareSection from "@/components/pages/miracle-one/CompareSection";
import ProductsSection from "@/components/pages/miracle-one/ProductsSection";
import BuiltSection from "@/components/pages/miracle-one/BuiltSection";
import GoliveSection from "@/components/pages/miracle-one/GoliveSection";
import VoiceSection from "@/components/pages/miracle-one/VoiceSection";
import DemoSection from "@/components/pages/miracle-one/DemoSection";

export const metadata = {
  title: "Miracle One | Hospital software on the cloud | Akhil Systems",
  description: "Miracle One (formerly Miracle On Cloud) is cloud hospital software for small and mid-size hospitals, clinics, diagnostic centres and nursing homes. No servers to buy, ready in days.",
};

export default function MiracleOnePage() {
  return (
    <>
      <link rel="stylesheet" href="/css/common.css" precedence="default" />
      <link rel="stylesheet" href="/css/miracle-one.css" precedence="default" />

      <main id="main">
        <HeroSection />
        <MoNumSection />
        <ClientsSection />
        <WhoSection />
        <CompareSection />
        <ProductsSection />
        <BuiltSection />
        <GoliveSection />
        <VoiceSection />
        <DemoSection />
      </main>

      <PageScripts files={["/js/miracle-one-0.js"]} />
    </>
  );
}
