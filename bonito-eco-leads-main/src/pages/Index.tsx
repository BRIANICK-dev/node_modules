import Header from "@/components/Header";
import HeroBanner from "@/components/HeroBanner";
import LeadForm from "@/components/LeadForm";
import TipsSection from "@/components/TipsSection";
import BalnearioCards from "@/components/BalnearioCards";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <HeroBanner />
        <TipsSection />
        <BalnearioCards />
        <LeadForm />
      </main>
      <Footer />
    </div>
  );
};

export default Index;