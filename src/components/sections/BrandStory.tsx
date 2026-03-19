import Image from "next/image";

export default function BrandStory() {
  return (
    <section id="historia" className="bg-cream py-20 md:py-28 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Images */}
          <div className="relative">
            <div className="relative aspect-[4/5] overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1507680434567-5739c80be1ac?w=900&q=80"
                alt="Taller de confección CORTO en España"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            {/* Floating card */}
            <div className="absolute -bottom-6 -right-6 lg:-right-10 bg-corto-black text-cream p-6 w-48 md:w-56">
              <p className="font-serif text-4xl font-bold text-corto-caramel mb-1">100%</p>
              <p className="text-xs tracking-[0.2em] uppercase text-cream/70">
                Fabricado en España
              </p>
            </div>
          </div>

          {/* Text */}
          <div>
            <span className="section-label mb-5 block">Nuestra historia</span>
            <div className="divider mb-8" />
            <h2 className="section-title mb-8">
              El equilibrio perfecto
              <br />
              <em className="not-italic text-corto-caramel">ya existía.</em>
              <br />
              Solo había que encontrarlo.
            </h2>

            <div className="space-y-5 text-corto-gray text-sm md:text-base leading-relaxed mb-10">
              <p>
                Llevábamos años viendo lo mismo: marcas que te piden que seas moderno cuando
                en realidad llevan tres años repitiendo las mismas tendencias, y marcas
                clásicas que tratan la elegancia como una norma, no como una elección.
              </p>
              <p>
                CORTO nació de una pregunta sencilla: <strong className="text-corto-black">¿por qué no hay una camisa española, bien hecha, a un precio justo, que se adapte a como eres tú en lugar de pedirte que te adaptes a ella?</strong>
              </p>
              <p>
                No somos modernos por moda ni clásicos por obligación. Somos los dos cuando
                hace falta, y ninguno cuando no. Eso, y que fabricamos todo en España.
              </p>
            </div>

            <blockquote className="border-l-2 border-corto-caramel pl-6 mb-10">
              <p className="font-serif text-xl md:text-2xl text-corto-black italic leading-snug">
                "Ni modernos por moda, ni clásicos por obligación."
              </p>
            </blockquote>

            <a href="#productos" className="btn-primary">
              Descubrir las camisas
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
