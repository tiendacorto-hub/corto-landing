import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import ValueProps from "@/components/sections/ValueProps";
import Products from "@/components/sections/Products";
import BrandStory from "@/components/sections/BrandStory";
import Testimonials from "@/components/sections/Testimonials";
import CtaBanner from "@/components/sections/CtaBanner";
import Newsletter from "@/components/sections/Newsletter";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <ValueProps />
        <Products />
        <BrandStory />
        <CtaBanner />
        <Testimonials />
        <Newsletter />
      </main>
      <Footer />
    </>
  );
}
