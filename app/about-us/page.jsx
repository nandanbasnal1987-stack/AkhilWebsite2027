import PageScripts from "@/components/PageScripts";
import HeroSection from "@/components/pages/about-us/HeroSection";
import WordsSection from "@/components/pages/about-us/WordsSection";
import AbPathSection from "@/components/pages/about-us/AbPathSection";
import SecSection from "@/components/pages/about-us/SecSection";
import ValuesSection from "@/components/pages/about-us/ValuesSection";
import LifeSection from "@/components/pages/about-us/LifeSection";
import NmSection from "@/components/pages/about-us/NmSection";
import ComplianceSection from "@/components/pages/about-us/ComplianceSection";
import Sec2Section from "@/components/pages/about-us/Sec2Section";

export const metadata = {
  title: "About us | Akhil Systems",
  description: "Since 1994, Akhil Systems has built the hospital, clinic, lab and radiology software that more than 600 healthcare providers run on, from Gurgaon.",
};

export default function AboutUsPage() {
  return (
    <>
      <link rel="stylesheet" href="/css/common.css" precedence="default" />
      <link rel="stylesheet" href="/css/about-us.css" precedence="default" />

      <main id="main">
        <HeroSection />
        <WordsSection />
        <AbPathSection />
        <SecSection />
        <ValuesSection />
        <LifeSection />
        <NmSection />
        <ComplianceSection />
        <Sec2Section />
      </main>

      <PageScripts files={["/js/about-us-0.js"]} />
    </>
  );
}
