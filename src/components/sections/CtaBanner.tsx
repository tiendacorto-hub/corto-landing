import { ArrowRight } from "lucide-react";

export default function CtaBanner() {
  return (
    <section className="bg-corto-black py-16 md:py-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 text-center">
        <span className="section-label mb-4 block text-corto-caramel">Fabricado en España · 45€</span>
        <h2 className="font-serif text-3xl md:text-5xl text-cream leading-tight mb-4">
          Una camisa que dura años.<br />
          <em className="not-italic text-corto-caramel">No una temporada.</em>
        </h2>
        <p className="text-cream/50 text-sm md:text-base max-w-lg mx-auto mb-10">
          Envío en 24–48h. Devolución gratis en 30 días. Sin excusas para no probarla.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="/coleccion"
            className="inline-flex items-center gap-2 bg-corto-caramel text-white px-10 py-4 text-sm font-medium tracking-widest uppercase hover:bg-corto-caramel/90 transition-all group"
          >
            Ver toda la colección
            <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
          </a>
          <a
            href="#bestseller"
            className="inline-flex items-center gap-2 border border-white/30 text-cream/70 px-10 py-4 text-sm font-medium tracking-widest uppercase hover:border-white hover:text-cream transition-all"
          >
            Comprar la más vendida
          </a>
        </div>
      </div>
    </section>
  );
}
