import PageScripts from "@/components/PageScripts";
import HeroSection from "@/components/pages/contact-us/HeroSection";
import FormSection from "@/components/pages/contact-us/FormSection";
import OfficesSection from "@/components/pages/contact-us/OfficesSection";
import FaqSection from "@/components/pages/contact-us/FaqSection";

export const metadata = {
  title: "Contact us | Akhil Systems",
  description: "Contact Akhil Systems: sales, customer support, careers and partnerships. Phone, email and office addresses in New Delhi, Gurugram, South India, Dubai and Yangon.",
};

export default function ContactUsPage() {
  return (
    <>
      <link rel="stylesheet" href="/css/common.css" precedence="default" />
      <link rel="stylesheet" href="/css/contact-us.css" precedence="default" />

      <main id="main">
        <HeroSection />
        <FormSection />
        <OfficesSection />
        <FaqSection />
      </main>

      <PageScripts files={["/js/contact-us-0.js"]} />
    </>
  );
}
