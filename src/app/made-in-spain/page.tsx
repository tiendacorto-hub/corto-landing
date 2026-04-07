import Image from "next/image";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { ArrowRight } from "lucide-react";

export const metadata = {
  title: "Made in Spain — CORTO",
  description: "Fabricamos en España porque importa dónde. Nacidos en El Puerto de Santa María.",
};

export default function MadeInSpainPage() {
  return (
    <>
      <Navbar />
      <main className="bg-cream">

        {/* ── HERO PANTALLA COMPLETA ── */}
        <div className="relative h-screen overflow-hidden">
          <Image
            src="/images/nosotros-hero.png"
            alt="CORTO — Made in Spain"
            fill
            className="object-cover object-top"
            priority
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-corto-black/20 via-transparent to-corto-black/80" />

          {/* Badge superior */}
          <div className="absolute top-32 left-6 lg:left-20">
            <span className="text-[10px] tracking-[0.5em] uppercase text-corto-caramel border border-corto-caramel/40 px-4 py-2">
              Made in Spain
            </span>
          </div>

          {/* Titular inferior */}
          <div className="absolute bottom-14 left-0 right-0 px-6 lg:px-20">
            <h1 className="font-serif text-6xl md:text-8xl lg:text-[9rem] text-cream leading-[0.88] max-w-6xl">
              Hecho aquí.<br />
              <em className="not-italic text-corto-caramel">A propósito.</em>
            </h1>
          </div>

          <div className="absolute bottom-6 right-8 text-cream/30 text-[10px] tracking-[0.3em] uppercase rotate-90 origin-right">
            Scroll
          </div>
        </div>

        {/* ── STATEMENT: solo texto, tipografía masiva ── */}
        <div className="bg-cream py-24 md:py-40 px-6 lg:px-20">
          <div className="max-w-6xl">
            <span className="section-label mb-10 block">El porqué</span>
            <p className="font-serif text-4xl md:text-6xl lg:text-7xl text-corto-black leading-[1.05] mb-16">
              No subcontratamos a miles de kilómetros. Fabricamos en España porque creemos
              que importa dónde se hace la ropa que te pones.
            </p>
            <div className="w-16 h-0.5 bg-corto-caramel" />
          </div>
        </div>

        {/* ── FOTO FULL-BLEED + CITA LATERAL ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 min-h-[70vh]">
          <div className="relative min-h-[50vh] md:min-h-full overflow-hidden">
            <Image
              src="/images/modelo-1.png"
              alt="CORTO camisa española"
              fill
              className="object-cover object-top"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
          <div className="bg-corto-black flex flex-col justify-center px-10 lg:px-16 py-16 md:py-0">
            <p className="text-[10px] tracking-[0.4em] uppercase text-corto-caramel mb-10">
              El Puerto de Santa María, España
            </p>
            <blockquote className="font-serif text-3xl md:text-4xl lg:text-5xl text-cream leading-tight mb-10">
              &ldquo;Nació de una conversación entre amigos. Y de las ganas de hacer
              algo de verdad.&rdquo;
            </blockquote>
            <div className="w-10 h-0.5 bg-corto-caramel" />
          </div>
        </div>

        {/* ── EL ORIGEN: historia ── */}
        <div className="bg-cream py-24 md:py-36 px-6 lg:px-20">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-28 items-start">
            <div className="lg:sticky lg:top-32">
              <span className="section-label mb-6 block">El origen</span>
              <h2 className="font-serif text-5xl md:text-6xl text-corto-black leading-tight mb-0">
                Nacimos en<br />
                El Puerto de<br />
                <em className="not-italic text-corto-caramel">Santa María.</em>
              </h2>
            </div>
            <div className="space-y-8 text-corto-gray text-base md:text-lg leading-relaxed pt-4 lg:pt-16">
              <p>
                CORTO nació de una conversación entre amigos. En El Puerto de Santa María,
                tomando algo, hablando de ropa — de lo difícil que era encontrar una camisa
                bien hecha, a un precio honesto, fabricada cerca.
              </p>
              <p>
                Esa conversación no acabó. Se convirtió en esto. En una marca que hace
                exactamente lo que prometió aquella tarde: camisas españolas, bien cosidas,
                sin rodeos ni marketing vacío.
              </p>
              <p>
                Sin inversores. Sin grandes oficinas. Solo las ganas de demostrar que se
                puede hacer ropa de verdad desde el sur, y que llegue a cualquier parte.
              </p>
              <div className="border-t border-corto-border pt-8 grid grid-cols-2 gap-8">
                <div>
                  <p className="font-serif text-4xl text-corto-caramel font-bold mb-1">100%</p>
                  <p className="text-xs tracking-[0.15em] uppercase text-corto-black">Fabricado en España</p>
                </div>
                <div>
                  <p className="font-serif text-4xl text-corto-caramel font-bold mb-1">45€</p>
                  <p className="text-xs tracking-[0.15em] uppercase text-corto-black">Precio único y justo</p>
                </div>
                <div>
                  <p className="font-serif text-4xl text-corto-caramel font-bold mb-1">0</p>
                  <p className="text-xs tracking-[0.15em] uppercase text-corto-black">Intermediarios</p>
                </div>
                <div>
                  <p className="font-serif text-4xl text-corto-caramel font-bold mb-1">+1.200</p>
                  <p className="text-xs tracking-[0.15em] uppercase text-corto-black">Clientes satisfechos</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ── GRID EDITORIAL DE FOTOS ── */}
        <div className="grid grid-cols-12 gap-[3px] bg-corto-border">
          {/* Col izquierda: foto alta */}
          <div className="col-span-5 row-span-2 relative min-h-[600px] overflow-hidden">
            <Image
              src="/images/modelo-azul-lino.png"
              alt="Camisa Azul Lino CORTO"
              fill
              className="object-cover object-top"
              sizes="40vw"
            />
          </div>
          {/* Col centro arriba */}
          <div className="col-span-4 relative aspect-[4/3] overflow-hidden">
            <Image
              src="/images/nosotros-grid2.png"
              alt="CORTO Made in Spain"
              fill
              className="object-cover object-center"
              sizes="33vw"
            />
          </div>
          {/* Col derecha arriba: texto */}
          <div className="col-span-3 bg-corto-black flex flex-col justify-center px-6 lg:px-10 py-8 aspect-[4/3]">
            <p className="font-serif text-lg lg:text-2xl text-cream leading-snug mb-4">
              &ldquo;Cada prenda cosida por manos que saben lo que hacen.&rdquo;
            </p>
            <span className="text-corto-caramel text-[9px] tracking-[0.3em] uppercase">
              CORTO — España
            </span>
          </div>
          {/* Col centro abajo */}
          <div className="col-span-4 relative aspect-[4/3] overflow-hidden">
            <Image
              src="/images/modelo-verde-lino.png"
              alt="Camisa Verde Lino CORTO"
              fill
              className="object-cover object-top"
              sizes="33vw"
            />
          </div>
          {/* Col derecha abajo */}
          <div className="col-span-3 relative aspect-[4/3] overflow-hidden">
            <Image
              src="/images/modelo-rayas-color.png"
              alt="Camisa Rayas CORTO"
              fill
              className="object-cover object-top"
              sizes="25vw"
            />
          </div>
        </div>

        {/* ── EL NOMBRE: por qué CORTO ── */}
        <div className="bg-cream-dark py-24 md:py-36 px-6 lg:px-20">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-[1fr_2fr] gap-12 md:gap-20 mb-20">
              <div>
                <span className="section-label mb-4 block">El nombre</span>
                <h2 className="font-serif text-5xl md:text-6xl text-corto-black leading-tight">
                  Por qué<br />
                  <em className="not-italic text-corto-caramel">CORTO.</em>
                </h2>
              </div>
              <p className="text-corto-gray text-lg md:text-xl leading-relaxed self-end">
                Un nombre que lo dice todo. Sin adornos. Sin explicaciones largas.
                Exactamente como hacemos la ropa.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-0 border-t border-corto-border">
              {[
                {
                  num: "01",
                  title: "Sin rodeos",
                  body: "Corto porque va al grano. Sin colecciones de temporada inventadas, sin campañas de marketing vacías. Ropa buena, precio justo, punto.",
                },
                {
                  num: "02",
                  title: "Del sur",
                  body: "Corto también es el sur de España. El sol, la luz directa, la manera de hablar sin filtros. Eso queremos que transmita cada camisa.",
                },
                {
                  num: "03",
                  title: "Para durar",
                  body: "Lo contrario de lo efímero. Una camisa CORTO no es de temporada — está hecha para quedarse en tu armario muchos años.",
                },
              ].map((v, i) => (
                <div
                  key={v.num}
                  className={`py-12 px-0 md:px-10 ${i > 0 ? "md:border-l border-t md:border-t-0 border-corto-border" : ""}`}
                >
                  <span className="font-serif text-6xl text-corto-caramel/15 font-bold block mb-6 leading-none">
                    {v.num}
                  </span>
                  <h3 className="font-serif text-2xl text-corto-black mb-4">{v.title}</h3>
                  <p className="text-corto-gray text-sm leading-relaxed">{v.body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ── FOTO FULL-BLEED con texto superpuesto ── */}
        <div className="relative h-[70vh] md:h-[90vh] overflow-hidden">
          <Image
            src="/images/nosotros-bilbao.png"
            alt="CORTO Made in Spain"
            fill
            className="object-cover object-center"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-corto-black/70 via-corto-black/30 to-transparent" />
          <div className="absolute inset-0 flex items-center px-6 lg:px-20">
            <div className="max-w-2xl">
              <p className="text-[10px] tracking-[0.5em] uppercase text-corto-caramel mb-6">
                Made in Spain · Desde El Puerto de Santa María
              </p>
              <h2 className="font-serif text-5xl md:text-7xl text-cream leading-tight mb-8">
                Fabricado en España no es un eslogan.<br />
                <em className="not-italic text-corto-caramel">Es una decisión.</em>
              </h2>
              <p className="text-cream/70 text-base md:text-lg leading-relaxed max-w-md">
                Cada vez que lanzamos una nueva camisa, elegimos hacerla aquí.
                Podría ser más barato hacerla fuera. Pero no sería lo mismo.
              </p>
            </div>
          </div>
        </div>

        {/* ── TRES FOTOS HORIZONTALES ── */}
        <div className="grid grid-cols-3 gap-[3px] bg-corto-border">
          {[
            { src: "/images/modelo-2.png", alt: "CORTO modelo" },
            { src: "/images/nosotros-grid1.png", alt: "CORTO detalle" },
            { src: "/images/modelo-3.png", alt: "CORTO camisa" },
          ].map((img) => (
            <div key={img.src} className="relative aspect-[3/4] overflow-hidden">
              <Image
                src={img.src}
                alt={img.alt}
                fill
                className="object-cover object-top hover:scale-105 transition-transform duration-700"
                sizes="33vw"
              />
            </div>
          ))}
        </div>

        {/* ── CTA FINAL ── */}
        <div className="bg-corto-black py-32 md:py-44">
          <div className="max-w-4xl mx-auto px-6 text-center">
            <p className="text-[10px] tracking-[0.6em] uppercase text-corto-caramel mb-10">
              Ya sabes de dónde venimos
            </p>
            <h2 className="font-serif text-6xl md:text-8xl lg:text-9xl text-cream leading-[0.9] mb-14">
              Ahora ve<br />
              <em className="not-italic text-corto-caramel">la ropa.</em>
            </h2>
            <a
              href="/coleccion"
              className="btn-caramel inline-flex items-center gap-3 text-sm px-12 py-5 tracking-[0.15em]"
            >
              Ver la colección
              <ArrowRight size={16} />
            </a>
          </div>
        </div>

      </main>
      <Footer />
    </>
  );
}
