import Topbar from "@/components/layout/Topbar";
import IconSprite from "@/components/layout/IconSprite";
import Header from "@/components/layout/Header";
import AskDock from "@/components/layout/AskDock";
import AskPanel from "@/components/layout/AskPanel";
import Footer from "@/components/layout/Footer";
import BackToTop from "@/components/layout/BackToTop";
import SiteActions from "@/components/SiteActions";

export const metadata = { icons: { icon: "https://akhilsystems.com/images/akhil-icon.svg" } };

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js');" }} />
      </head>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <Topbar />
        <IconSprite />
        <Header />
        {children}
        <AskDock />
        <AskPanel />
        <Footer />
        <BackToTop />
        <SiteActions />
      </body>
    </html>
  );
}
