import PageScripts from "@/components/PageScripts";
import HeroSection from "@/components/pages/leadership/HeroSection";
import LeadersSection from "@/components/pages/leadership/LeadersSection";
import LdJoinSection from "@/components/pages/leadership/LdJoinSection";

export const metadata = {
  title: "Leadership | Akhil Systems",
  description: "Meet the leadership of Akhil Systems: Director Rekha Jain, Managing Director Sanjay Jain and the heads of product, projects, mobility, enterprise, international, data and support.",
};

export default function LeadershipPage() {
  return (
    <>
      <link rel="stylesheet" href="/css/common.css" precedence="default" />
      <link rel="stylesheet" href="/css/leadership.css" precedence="default" />

      <main id="main">
        <HeroSection />
        <LeadersSection />
        <LdJoinSection />
      </main>

      <PageScripts files={["/js/leadership-0.js"]} />
    </>
  );
}
