import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import QuickSearch from "@/components/QuickSearch";
import Categories from "@/components/Categories";
import FeaturedMedicines from "@/components/FeaturedMedicines";
import About from "@/components/About";
import Services from "@/components/Services";
import Reviews from "@/components/Reviews";
import OrderCTA from "@/components/OrderCTA";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import MobileBottomBar from "@/components/MobileBottomBar";

const Index = () => {
  return (
    <>
      <Navbar />
      <main className="pb-16 md:pb-0">
        <Hero />
        <QuickSearch />
        <Categories />
        <FeaturedMedicines />
        <About />
        <Services />
        <Reviews />
        <OrderCTA />
        <Contact />
      </main>
      <Footer />
      <MobileBottomBar />
    </>
  );
};

export default Index;
