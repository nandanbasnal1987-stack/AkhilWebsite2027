import PageScripts from "@/components/PageScripts";
import HeroSection from "@/components/pages/patient-app/HeroSection";
import StartSection from "@/components/pages/patient-app/StartSection";
import WordsSection from "@/components/pages/patient-app/WordsSection";
import AiSection from "@/components/pages/patient-app/AiSection";
import BookSection from "@/components/pages/patient-app/BookSection";
import ManageSection from "@/components/pages/patient-app/ManageSection";
import FaqSection from "@/components/pages/patient-app/FaqSection";
import DownloadSection from "@/components/pages/patient-app/DownloadSection";

export const metadata = {
  title: "Patient App | Your hospital in your pocket | Akhil Systems",
  description: "The Akhil Patient App: sign in with your phone, book in-hospital or video visits, keep your reports, manage family profiles and ask Sarvagya AI about your care.",
};

export default function PatientAppPage() {
  return (
    <>
      <link rel="stylesheet" href="/css/common.css" precedence="default" />
      <link rel="stylesheet" href="/css/patient-app.css" precedence="default" />

      <main id="main">
        <HeroSection />
        <StartSection />
        <WordsSection />
        <AiSection />
        <BookSection />
        <ManageSection />
        <FaqSection />
        <DownloadSection />
      </main>

      <PageScripts files={["/js/patient-app-0.js"]} />
    </>
  );
}
