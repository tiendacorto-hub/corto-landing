import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Newsletter from "@/components/sections/Newsletter";
import CollectionGrid from "@/components/sections/CollectionGrid";

export const metadata = {
  title: "Colección — CORTO | Camisas Made in Spain",
  description: "Todas nuestras camisas a 45€. Fabricadas en España, diseñadas para durar.",
};

export default function ColeccionPage() {
  return (
    <>
      <Navbar />
      <main>
        {/* Header */}
        <section className="bg-cream pt-32 pb-12 md:pt-40 md:pb-16">
          <div className="max-w-7xl mx-auto px-6 lg:px-12">
            <span className="section-label mb-4 block">Colección completa</span>
            <h1 className="section-title mb-4">
              Todas las camisas.<br />
              <em className="not-italic text-corto-caramel">Un solo precio.</em>
            </h1>
            <p className="text-corto-gray text-base max-w-xl">
              Fabricadas en España, a 45€. Ni más, ni menos.
            </p>
          </div>
        </section>

        <CollectionGrid />
        <Newsletter />
      </main>
      <Footer />
    </>
  );
}
