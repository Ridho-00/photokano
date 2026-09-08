import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import PortfolioGallery from "@/components/PortfolioGallery";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main
      style={{
        background: "var(--bone-white)",
        minHeight: "100vh",
        position: "relative",
      }}
    >
      <Header />
      <HeroSection />
      <PortfolioGallery />
      <Footer />
    </main>
  );
}
