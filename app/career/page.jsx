import PageScripts from "@/components/PageScripts";
import HeroSection from "@/components/pages/career/HeroSection";
import JobsSection from "@/components/pages/career/JobsSection";
import LifeSection from "@/components/pages/career/LifeSection";
import HireSection from "@/components/pages/career/HireSection";
import FaqSection from "@/components/pages/career/FaqSection";
import AfterMain from "@/components/pages/career/AfterMain";

export const metadata = {
  title: "Careers | Akhil Systems",
  description: "Open roles at Akhil Systems in Gurugram: engineering, AI, product and sales. 5 roles, 10 openings. Search, filter and apply in minutes.",
};

export default function CareerPage() {
  return (
    <>
      <link rel="stylesheet" href="/css/common.css" precedence="default" />
      <link rel="stylesheet" href="/css/career.css" precedence="default" />

      <main id="main">
        <HeroSection />
        <JobsSection />
        <LifeSection />
        <HireSection />
        <FaqSection />
      </main>
      <AfterMain />
      <PageScripts files={["/js/career-0.js", "/js/career-1.js"]} />
    </>
  );
}
