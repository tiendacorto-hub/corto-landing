import Image from "next/image";
import { ArrowRight } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-corto-black">
      {/* Background image */}
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=1800&q=80"
          alt="Hombre con camisa CORTO en entorno urbano"
          fill
          priority
          className="object-cover object-center opacity-40"
          sizes="100vw"
        />
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-corto-black/90 via-corto-black/60 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-corto-black/70 via-transparent to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 pt-24 pb-16 md:pt-32 w-full">
        <div className="max-w-2xl">
          {/* Label */}
          <div className="flex items-center gap-3 mb-8 animate-fade-in">
            <span className="w-8 h-[1px] bg-corto-caramel"></span>
            <span className="text-xs tracking-[0.3em] uppercase text-corto-caramel font-medium">
              Fabricado en España · Desde 45€
            </span>
          </div>

          {/* Headline */}
          <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl text-cream leading-[1.05] mb-6 animate-fade-in-up">
            La camisa que
            <br />
            <em className="not-italic text-corto-caramel">encaja contigo.</em>
            <br />
            Sin más.
          </h1>

          {/* Subheadline */}
          <p className="text-cream/70 text-base md:text-lg leading-relaxed mb-4 max-w-md animate-fade-in-up">
            Ni modernos por moda, ni clásicos por obligación. Camisas atemporales para
            hombres que saben lo que quieren.
          </p>

          {/* Price mention */}
          <p className="text-corto-caramel text-sm tracking-wide mb-10 font-medium animate-fade-in-up">
            Colección completa · 45€
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-start gap-4 animate-fade-in-up">
            <a href="#productos" className="btn-caramel group">
              Ver camisas
              <ArrowRight
                size={16}
                className="transition-transform group-hover:translate-x-1"
              />
            </a>
            <a href="#historia" className="btn-outline border-cream text-cream hover:bg-cream hover:text-corto-black">
              Nuestra historia
            </a>
          </div>
        </div>

        {/* Bottom stats */}
        <div className="absolute bottom-10 right-6 lg:right-12 hidden md:flex flex-col items-end gap-1">
          <p className="text-cream/40 text-xs tracking-widest uppercase">Scroll</p>
          <div className="w-[1px] h-12 bg-gradient-to-b from-cream/40 to-transparent mx-auto"></div>
        </div>
      </div>

      {/* Bottom trust bar */}
      <div className="absolute bottom-0 left-0 right-0 bg-cream/5 backdrop-blur-sm border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 py-4">
          <div className="flex flex-wrap items-center justify-center md:justify-between gap-4 md:gap-8 text-xs text-cream/50 tracking-widest uppercase">
            <span>✦ Producción española</span>
            <span className="hidden sm:block">✦ Envío gratis +80€</span>
            <span>✦ Devolución gratuita</span>
            <span className="hidden sm:block">✦ Pago seguro</span>
          </div>
        </div>
      </div>
    </section>
  );
}
