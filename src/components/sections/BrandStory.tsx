import Image from "next/image";
import { ArrowRight } from "lucide-react";

export default function BrandStory() {
  return (
    <section id="historia" className="bg-cream py-20 md:py-28 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">

          {/* Imagen */}
          <div className="relative">
            <div className="relative aspect-[4/5] overflow-hidden">
              <Image
                src="https://cdn.shopify.com/s/files/1/0953/5389/7303/files/AZULLINO1_4180f138-abe8-45ed-9364-033a82778d06.jpg"
                alt="Hombre con camisa Lino Azul CORTO"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 lg:-right-10 bg-corto-black text-cream p-6 w-48 md:w-56">
              <p className="font-serif text-4xl font-bold text-corto-caramel mb-1">100%</p>
              <p className="text-xs tracking-[0.2em] uppercase text-cream/70">Fabricado en España</p>
            </div>
          </div>

          {/* Texto — versión corta */}
          <div>
            <span className="section-label mb-5 block">Nuestra historia</span>
            <div className="divider mb-8" />
            <h2 className="section-title mb-8">
              Ni modernos por moda,
              <br />
              <em className="not-italic text-corto-caramel">ni clásicos por obligación.</em>
            </h2>

            <p className="text-corto-gray text-sm md:text-base leading-relaxed mb-8 max-w-md">
              CORTO nació de una pregunta sencilla: ¿por qué no hay una camisa española, bien hecha, a un precio justo, que se adapte a cómo eres tú?
              Fabricamos en España porque creemos que la ropa que dura merece hacerse bien.
            </p>

            <a href="/nosotros" className="inline-flex items-center gap-2 text-sm text-corto-gray hover:text-corto-black transition-colors group">
              Conoce nuestra historia completa
              <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
