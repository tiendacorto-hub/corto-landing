import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import SocialProofTicker from "@/components/sections/SocialProofTicker";
import FeaturedProduct from "@/components/sections/FeaturedProduct";
import Products from "@/components/sections/Products";
import LifestyleGrid from "@/components/sections/LifestyleGrid";
import InstagramGrid from "@/components/sections/InstagramGrid";
import ValueProps from "@/components/sections/ValueProps";
import BrandStory from "@/components/sections/BrandStory";
import Testimonials from "@/components/sections/Testimonials";
import CtaBanner from "@/components/sections/CtaBanner";
import Newsletter from "@/components/sections/Newsletter";
import ScrollReveal from "@/components/ui/ScrollReveal";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        {/* 1. Impacto inmediato — sin animación, ya es lo primero */}
        <Hero />

        {/* 2. Prueba social en movimiento */}
        <SocialProofTicker />

        {/* 3. Producto estrella con compra directa */}
        <ScrollReveal>
          <FeaturedProduct />
        </ScrollReveal>

        {/* 4. El resto de la colección */}
        <ScrollReveal delay={60}>
          <Products />
        </ScrollReveal>

        {/* 5. Las fotos que hacen querer serlo */}
        <ScrollReveal delay={60}>
          <LifestyleGrid />
        </ScrollReveal>

        {/* 6. Así lo llevan — comunidad */}
        <ScrollReveal delay={60}>
          <InstagramGrid />
        </ScrollReveal>

        {/* 7. Por qué CORTO */}
        <ScrollReveal delay={60}>
          <ValueProps />
        </ScrollReveal>

        {/* 8. Historia y confianza */}
        <ScrollReveal delay={60}>
          <BrandStory />
        </ScrollReveal>

        {/* 9. Lo que dicen los demás */}
        <ScrollReveal delay={60}>
          <Testimonials />
        </ScrollReveal>

        {/* 10. CTA de cierre */}
        <ScrollReveal delay={60}>
          <CtaBanner />
        </ScrollReveal>

        {/* 11. Fidelización */}
        <ScrollReveal delay={60}>
          <Newsletter />
        </ScrollReveal>
      </main>
      <Footer />
    </>
  );
}
