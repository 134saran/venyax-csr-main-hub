import { Helmet } from "react-helmet-async";
import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import ImpactStats from "@/components/ImpactStats";
import AboutSection from "@/components/AboutSection";
import SDGSection from "@/components/SDGSection";
import ServicesSection from "@/components/ServicesSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <>
      <Helmet>
        <title>VenyaX Bhoomi | CSR & Sustainable Development Solutions</title>
        <meta
          name="description"
          content="VenyaX Bhoomi drives sustainable change through impactful CSR initiatives aligned with UN SDGs. Partner with us for afforestation, water conservation, and community development."
        />
        <meta
          name="keywords"
          content="CSR, sustainable development, SDG, corporate social responsibility, afforestation, water conservation, India"
        />
        <link rel="canonical" href="https://venyaxbhoomi.org" />
      </Helmet>

      <div className="min-h-screen">
        <Header />
        <main>
          <HeroSection />
          <ImpactStats />
          <AboutSection />
          <SDGSection />
          <ServicesSection />
          <ContactSection />
        </main>
        <Footer />
      </div>
    </>
  );
};

export default Index;
