import Image from "next/image";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { ArrowRight } from "lucide-react";

export const metadata = {
  title: "Nuestra Historia — CORTO",
  description: "No seguimos tendencias, seguimos una forma de estar en el mundo. Camisas fabricadas en España con mimo y sin prisa.",
};

export default function NosotrosPage() {
  return (
    <>
      <Navbar />
      <main className="bg-cream">

        {/* ── HERO: Pantalla completa, B&W editorial ── */}
        <div className="relative h-screen overflow-hidden">
          <Image
            src="/images/nosotros-hero.png"
            alt="CORTO — Nuestra historia"
            fill
            className="object-cover object-top"
            priority
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-corto-black/30 via-corto-black/10 to-corto-black/75" />
          <div className="absolute bottom-14 left-0 right-0 px-6 lg:px-20">
            <p className="text-xs tracking-[0.4em] uppercase text-corto-caramel mb-5">
              CORTO — Desde el sur de España
            </p>
            <h1 className="font-serif text-6xl md:text-8xl lg:text-9xl text-cream leading-[0.9] max-w-5xl">
              Ni modernos<br />
              por moda.
            </h1>
          </div>
          {/* Scroll hint */}
          <div className="absolute bottom-6 right-8 text-cream/40 text-[10px] tracking-[0.3em] uppercase rotate-90 origin-right">
            Scroll
          </div>
        </div>

        {/* ── MANIFIESTO: Solo texto, tipografía grande ── */}
        <div className="bg-cream py-24 md:py-36 px-6 lg:px-20">
          <div className="max-w-5xl">
            <span className="section-label mb-10 block">El porqué</span>
            <p className="font-serif text-4xl md:text-6xl text-corto-black leading-tight mb-12">
              Llevábamos años viendo lo mismo: marcas que te piden que seas moderno cuando llevan tres años repitiendo las mismas tendencias.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-3xl">
              <p className="text-corto-gray text-lg leading-relaxed">
                Y marcas clásicas que tratan la elegancia como una norma, no como una elección. Decidimos hacer algo diferente.
              </p>
              <p className="text-corto-gray text-lg leading-relaxed">
                Una camisa española, bien hecha, a un precio que refleja lo que cuesta hacer las cosas bien. Sin más.
              </p>
            </div>
          </div>
        </div>

        {/* ── CITA SOBRE IMAGEN FULL-BLEED (Bilbao) ── */}
        <div className="relative h-[65vh] md:h-[85vh] overflow-hidden">
          <Image
            src="/images/nosotros-bilbao.png"
            alt="Camisa CORTO en Bilbao"
            fill
            className="object-cover object-top"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-corto-black/45" />
          <div className="absolute inset-0 flex items-end pb-16 px-6 lg:px-20">
            <div className="max-w-3xl">
              <blockquote className="font-serif text-3xl md:text-5xl text-cream leading-tight mb-4">
                &ldquo;Apostamos por manos que saben lo que hacen y por hacer las cosas con cariño, no con prisa.&rdquo;
              </blockquote>
              <p className="text-corto-caramel text-xs tracking-[0.25em] uppercase">
                CORTO — Fabricado en España
              </p>
            </div>
          </div>
        </div>

        {/* ── HISTORIA + STATS: Asimétrico ── */}
        <div className="bg-cream-dark py-24 md:py-32">
          <div className="max-w-7xl mx-auto px-6 lg:px-20 grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-16 lg:gap-28 items-start">

            <div>
              <span className="section-label mb-6 block">La historia</span>
              <h2 className="font-serif text-4xl md:text-5xl text-corto-black mb-10 leading-tight">
                Fabricado en España<br />
                <em className="not-italic text-corto-caramel">porque importa dónde.</em>
              </h2>
              <div className="space-y-6 text-corto-gray text-base md:text-lg leading-relaxed max-w-xl">
                <p>
                  CORTO nace en el sur. De la convicción de que hay una forma mejor de hacer ropa — más cercana, más honesta, más durable. No subcontratamos a miles de kilómetros. Cada camisa sale de un taller español donde sabemos quién la cose y cómo.
                </p>
                <p>
                  Producimos con criterio, vendemos directo y ponemos un precio que refleja lo que cuesta hacer las cosas bien: 45€. Sin descuentos inflados previamente, sin rebajas que son mentira.
                </p>
                <p>
                  No somos una gran corporación. Somos un equipo pequeño que conoce a sus clientes, escucha lo que necesitan y cose bien. Eso es todo.
                </p>
              </div>
            </div>

            {/* Stats */}
            <div className="lg:pt-28">
              {[
                { num: "100%",   label: "Fabricado en España",  sub: "Sin excepciones" },
                { num: "45€",    label: "Precio único y justo", sub: "Sin descuentos inflados" },
                { num: "+1.200", label: "Clientes satisfechos", sub: "96% repiten compra" },
                { num: "4.9★",   label: "Valoración media",     sub: "Basada en reseñas reales" },
              ].map((s) => (
                <div key={s.num} className="border-b border-corto-border py-7 first:border-t">
                  <p className="font-serif text-5xl text-corto-caramel font-bold leading-none mb-2">{s.num}</p>
                  <p className="text-corto-black text-sm font-medium">{s.label}</p>
                  <p className="text-corto-gray text-xs mt-0.5">{s.sub}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ── GRID DE FOTOS EDITORIAL ── */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-[3px] bg-corto-border">
          {/* Foto grande izquierda */}
          <div className="relative col-span-1 md:row-span-2 aspect-[3/4] md:aspect-auto overflow-hidden">
            <Image
              src="/images/nosotros-grid1.png"
              alt="Camisa Azul Lino CORTO"
              fill
              className="object-cover object-top"
              sizes="(max-width: 768px) 50vw, 33vw"
            />
          </div>
          {/* Foto arriba derecha */}
          <div className="relative aspect-square overflow-hidden">
            <Image
              src="/images/nosotros-grid2.png"
              alt="CORTO Frigiliana"
              fill
              className="object-cover object-top"
              sizes="(max-width: 768px) 50vw, 33vw"
            />
          </div>
          {/* Celda negra con texto */}
          <div className="hidden md:flex md:row-span-2 flex-col justify-center bg-corto-black px-8 py-10">
            <p className="font-serif text-xl text-cream leading-snug mb-4">
              &ldquo;Cada prenda pensada para sumar, no para llenar armarios.&rdquo;
            </p>
            <span className="text-corto-caramel text-[10px] tracking-[0.25em] uppercase">CORTO</span>
          </div>
          {/* Foto abajo centro */}
          <div className="relative aspect-square overflow-hidden">
            <Image
              src="/images/nosotros-grid4.png"
              alt="Camisa Rayas CORTO"
              fill
              className="object-cover object-top"
              sizes="(max-width: 768px) 50vw, 33vw"
            />
          </div>
        </div>

        {/* ── TRES COMPROMISOS ── */}
        <div className="bg-cream py-24 md:py-32">
          <div className="max-w-7xl mx-auto px-6 lg:px-20">
            <div className="mb-16">
              <span className="section-label mb-4 block">Lo que nos define</span>
              <h2 className="font-serif text-4xl md:text-5xl text-corto-black leading-tight max-w-lg">
                Tres compromisos.<br />
                <em className="not-italic text-corto-caramel">Sin letra pequeña.</em>
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-16">
              {[
                {
                  num: "01",
                  title: "Fabricado en España",
                  body: "No subcontratamos a miles de kilómetros. Cada prenda se cose en talleres españoles donde sabemos quién la hace y cómo.",
                },
                {
                  num: "02",
                  title: "Precio justo",
                  body: "45€. Ni precio de entrada de fast fashion ni de lujo inflado. Producimos bien, vendemos directo, sin intermediarios.",
                },
                {
                  num: "03",
                  title: "Ropa que dura",
                  body: "No diseñamos para que compres de nuevo en seis meses. Diseñamos para que no necesites comprar de nuevo en mucho tiempo.",
                },
              ].map((v) => (
                <div key={v.num} className="border-t-2 border-corto-caramel pt-8">
                  <span className="font-serif text-5xl text-corto-caramel/20 font-bold block mb-6">{v.num}</span>
                  <h3 className="font-serif text-2xl text-corto-black mb-4">{v.title}</h3>
                  <p className="text-corto-gray text-sm leading-relaxed">{v.body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ── CTA FINAL OSCURO ── */}
        <div className="bg-corto-black py-28 md:py-36 text-center">
          <div className="max-w-2xl mx-auto px-6">
            <p className="text-xs tracking-[0.4em] uppercase text-corto-caramel mb-8">
              Ya sabes quiénes somos
            </p>
            <h2 className="font-serif text-5xl md:text-7xl text-cream leading-[0.95] mb-12">
              Ahora ve<br />
              <em className="not-italic text-corto-caramel">la ropa.</em>
            </h2>
            <a href="/coleccion" className="btn-caramel inline-flex items-center gap-3 text-base px-10 py-4">
              Ver la colección
              <ArrowRight size={18} />
            </a>
          </div>
        </div>

      </main>
      <Footer />
    </>
  );
}
