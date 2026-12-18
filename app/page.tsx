import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import PortfolioGallery from "@/components/PortfolioGallery";
import EditorialStatement from "@/components/EditorialStatement";
import BookingSection from "@/components/BookingSection";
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
      <EditorialStatement />
      <BookingSection />
      <Footer />
    </main>
  );
}
