import PageScripts from "@/components/PageScripts";
import HeroSection from "@/components/pages/doctor-app/HeroSection";
import DashSection from "@/components/pages/doctor-app/DashSection";
import WordsSection from "@/components/pages/doctor-app/WordsSection";
import RecordsSection from "@/components/pages/doctor-app/RecordsSection";
import ConsultSection from "@/components/pages/doctor-app/ConsultSection";
import ReviewsSection from "@/components/pages/doctor-app/ReviewsSection";
import DownloadSection from "@/components/pages/doctor-app/DownloadSection";

export const metadata = {
  title: "Doctor App | Your practice, one tap away | Akhil Systems",
  description: "The Akhil Doctor App puts your OPD dashboard, appointments, today's schedule, patient documents, discharge summaries and video or chat consults on your phone.",
};

export default function DoctorAppPage() {
  return (
    <>
      <link rel="stylesheet" href="/css/common.css" precedence="default" />
      <link rel="stylesheet" href="/css/doctor-app.css" precedence="default" />

      <main id="main">
        <HeroSection />
        <DashSection />
        <WordsSection />
        <RecordsSection />
        <ConsultSection />
        <ReviewsSection />
        <DownloadSection />
      </main>

      <PageScripts files={["/js/doctor-app-0.js"]} />
    </>
  );
}
