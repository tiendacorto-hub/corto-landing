import Image from "next/image";
import { ArrowRight } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-corto-black">
      {/* Background */}
      <div className="absolute inset-0">
        <Image
          src="https://cdn.shopify.com/s/files/1/0953/5389/7303/files/portada_blanco_y_negro.png"
          alt="Hombre con camisa CORTO"
          fill
          priority
          className="object-cover object-center opacity-50"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-corto-black/95 via-corto-black/70 to-corto-black/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-corto-black/80 via-transparent to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 pt-24 pb-32 md:pt-32 w-full">
        <div className="max-w-xl">

          {/* Social proof pill */}
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 px-4 py-2 mb-8">
            <span className="text-corto-caramel text-xs">★★★★★</span>
            <span className="text-cream/80 text-xs tracking-wide">4.9 · Más de 1.200 hombres ya la llevan</span>
          </div>

          {/* Headline */}
          <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl text-cream leading-[1.05] mb-6">
            La camisa que
            <br />
            <em className="not-italic text-corto-caramel">nunca falla.</em>
          </h1>

          <p className="text-cream/70 text-base md:text-lg leading-relaxed mb-10 max-w-md">
            Fabricada en España. 100% algodón. Un precio fijo: <strong className="text-cream">45€</strong>.
            Sin rebajas falsas, sin fast fashion. Solo una camisa que dura.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-start gap-3 mb-10">
            <a href="#bestseller" className="btn-caramel group text-sm">
              Comprar ahora — 45€
              <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
            </a>
            <a href="/coleccion" className="btn-outline border-cream/40 text-cream/80 hover:bg-cream hover:text-corto-black text-sm">
              Ver colección completa
            </a>
          </div>

          {/* Micro trust */}
          <div className="flex flex-wrap gap-4 text-xs text-cream/40 tracking-widest uppercase">
            <span>✦ Envío en 24–48h</span>
            <span>✦ Devolución gratis</span>
            <span>✦ Made in Spain</span>
          </div>
        </div>
      </div>

      {/* Bottom trust bar */}
      <div className="absolute bottom-0 left-0 right-0 bg-cream/5 backdrop-blur-sm border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 py-3.5">
          <div className="flex flex-wrap items-center justify-center md:justify-between gap-4 md:gap-8 text-xs text-cream/40 tracking-widest uppercase">
            <span>✦ Producción española</span>
            <span className="hidden sm:block">✦ Envío gratis</span>
            <span>✦ Devolución gratuita</span>
            <span className="hidden sm:block">✦ Pago seguro</span>
          </div>
        </div>
      </div>
    </section>
  );
}
