import { ArrowRight } from "lucide-react";

export default function CtaBanner() {
  return (
    <section className="bg-corto-caramel py-14 md:py-16">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 md:gap-10">
          <div>
            <p className="text-white/70 text-xs tracking-[0.25em] uppercase font-medium mb-2">
              Oferta de lanzamiento
            </p>
            <h2 className="font-serif text-2xl md:text-3xl lg:text-4xl text-white leading-tight">
              Tu primera camisa CORTO a{" "}
              <strong className="text-corto-black">45€</strong>.
              <br />
              Envío gratis. Devolución gratis.
            </h2>
          </div>
          <a
            href="#productos"
            className="shrink-0 inline-flex items-center gap-2 bg-corto-black text-cream px-8 py-4 text-sm font-medium tracking-widest uppercase transition-all duration-300 hover:bg-white hover:text-corto-black group"
          >
            Comprar ahora
            <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
          </a>
        </div>
      </div>
    </section>
  );
}
