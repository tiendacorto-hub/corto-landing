"use client";

import { useState } from "react";
import Image from "next/image";
import { ShoppingBag, Check, Star, Truck, RotateCcw, Shield } from "lucide-react";

const images = [
  { src: "https://cdn.shopify.com/s/files/1/0953/5389/7303/files/blanca_sentado.png?v=1772635411",         pos: "center 20%" },
  { src: "https://cdn.shopify.com/s/files/1/0953/5389/7303/files/camisa_blanca_Gugenheim_Bilbao.png",       pos: "center center" },
  { src: "https://cdn.shopify.com/s/files/1/0953/5389/7303/files/WhatsAppImage2026-01-18at02.23.03_1.jpg?v=1772635411", pos: "center 15%" },
  { src: "https://cdn.shopify.com/s/files/1/0953/5389/7303/files/vdd.png?v=1772635411",                    pos: "center center" },
];

const VARIANT_IDS: Record<string, number> = {
  S: 52568973148503, M: 52568973181271, L: 52568973214039,
  XL: 52568973246807, XXL: 52568973279575,
};

const SIZES = ["S", "M", "L", "XL", "XXL"];

const COLORS = [
  { handle: "camisa-oxford-blanca", label: "Blanco", color: "#F0EDE8" },
  { handle: "camisa-oxford-azul",   label: "Azul",   color: "#2B4C7E" },
  { handle: "camisa-oxford-rosa",   label: "Rosa",   color: "#D4888A" },
  { handle: "camisa-oxford-verde",  label: "Verde",  color: "#4A7C59" },
];

export default function FeaturedProduct() {
  const [activeImg,  setActiveImg]  = useState(0);
  const [size,       setSize]       = useState<string | null>(null);
  const [sizeError,  setSizeError]  = useState(false);
  const [adding,     setAdding]     = useState(false);
  const [added,      setAdded]      = useState(false);

  const handleBuy = () => {
    if (!size) { setSizeError(true); setTimeout(() => setSizeError(false), 2000); return; }
    setAdding(true);
    setTimeout(() => {
      setAdding(false); setAdded(true);
      window.open(`https://cortoshop.com/cart/${VARIANT_IDS[size]}:1`, "_blank");
      setTimeout(() => setAdded(false), 3000);
    }, 500);
  };

  return (
    <section id="bestseller" className="bg-cream py-0">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[85vh]">

          {/* ── Galería ── */}
          <div className="relative bg-cream-dark">
            {/* Badge */}
            <div className="absolute top-6 left-6 z-10 bg-corto-caramel text-white text-[10px] tracking-[0.2em] uppercase font-medium px-3 py-1.5">
              La más vendida
            </div>

            {/* Imagen principal */}
            <div className="relative h-[55vw] lg:h-full min-h-[400px] overflow-hidden">
              <Image
                src={images[activeImg].src}
                alt="Camisa Oxford Blanca CORTO"
                fill
                priority
                className="object-cover transition-opacity duration-300"
                style={{ objectPosition: images[activeImg].pos }}
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>

            {/* Miniaturas */}
            <div className="absolute bottom-4 left-4 flex gap-2">
              {images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setActiveImg(i)}
                  className={`relative w-14 h-16 overflow-hidden border-2 transition-all ${
                    activeImg === i ? "border-corto-caramel" : "border-white/30 hover:border-white/60"
                  }`}
                >
                  <Image src={img.src} alt="" fill className="object-cover" style={{ objectPosition: img.pos }} sizes="56px" />
                </button>
              ))}
            </div>
          </div>

          {/* ── Info ── */}
          <div className="flex flex-col justify-center px-8 md:px-12 lg:px-16 py-14 lg:py-20 bg-cream">

            {/* Estrellas */}
            <div className="flex items-center gap-1.5 mb-4">
              {[1,2,3,4,5].map(s => <Star key={s} size={14} className="fill-corto-caramel text-corto-caramel" />)}
              <span className="text-xs text-corto-gray ml-1">4.9 · +1.200 reseñas</span>
            </div>

            <span className="section-label mb-2">Oxford · La esencial</span>
            <h2 className="font-serif text-4xl md:text-5xl text-corto-black mb-3 leading-tight">
              Camisa Oxford<br />Blanca
            </h2>

            <div className="flex items-baseline gap-3 mb-5">
              <span className="font-serif text-5xl text-corto-caramel font-semibold">45€</span>
              <span className="text-xs text-corto-gray">IVA incluido · Envío gratis</span>
            </div>

            <p className="text-corto-gray text-sm leading-relaxed mb-7 border-l-2 border-corto-caramel pl-4 max-w-sm italic">
              "La que llevas cuando no quieres pensar qué ponerte. Con vaqueros, con traje, con lo que caiga."
            </p>

            {/* Colores */}
            <div className="mb-6">
              <span className="text-xs tracking-[0.15em] uppercase font-medium text-corto-black mb-3 block">
                También en otros colores
              </span>
              <div className="flex gap-3">
                {COLORS.map(c => (
                  <a key={c.handle} href={`/productos/${c.handle}`} title={c.label}>
                    <div
                      className={`w-8 h-8 rounded-full border-2 transition-all hover:scale-110 ${
                        c.handle === "camisa-oxford-blanca"
                          ? "border-corto-caramel scale-110 ring-2 ring-corto-caramel/20"
                          : "border-corto-border hover:border-corto-caramel/50"
                      }`}
                      style={{ backgroundColor: c.color }}
                    />
                  </a>
                ))}
              </div>
            </div>

            {/* Tallas */}
            <div className="mb-7">
              <div className="flex items-center justify-between mb-3">
                <span className={`text-xs tracking-[0.15em] uppercase font-medium ${sizeError ? "text-red-500" : "text-corto-black"}`}>
                  {sizeError ? "Elige una talla" : `Talla${size ? ` — ${size}` : ""}`}
                </span>
                <a href="/productos/camisa-oxford-blanca" className="text-xs text-corto-gray hover:text-corto-black underline underline-offset-2">
                  Guía de tallas
                </a>
              </div>
              <div className="flex gap-2">
                {SIZES.map(s => (
                  <button
                    key={s}
                    onClick={() => { setSize(s); setSizeError(false); }}
                    className={`w-12 h-12 text-sm font-medium border transition-all ${
                      size === s
                        ? "bg-corto-black text-cream border-corto-black"
                        : sizeError
                        ? "border-red-300 text-corto-gray hover:border-corto-black"
                        : "border-corto-border text-corto-black hover:border-corto-black"
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
              <p className="text-xs text-corto-gray mt-2">El modelo mide 1,82 y lleva la M</p>
            </div>

            {/* Botón compra */}
            <button
              onClick={handleBuy}
              className={`w-full py-4 text-sm font-medium tracking-[0.2em] uppercase flex items-center justify-center gap-3 transition-all duration-300 mb-3 ${
                added   ? "bg-green-700 text-white" :
                adding  ? "bg-corto-caramel text-white" :
                          "bg-corto-black text-cream hover:bg-corto-caramel"
              }`}
            >
              {added  ? <><Check size={16} />Añadido — abriendo carrito</> :
               adding ? "Añadiendo…" :
                        <><ShoppingBag size={16} />Añadir al carrito — 45€</>}
            </button>

            <a
              href="/productos/camisa-oxford-blanca"
              className="w-full py-3 text-sm tracking-[0.15em] uppercase text-center border border-corto-border text-corto-gray hover:border-corto-black hover:text-corto-black transition-all mb-8"
            >
              Ver todos los detalles
            </a>

            {/* Garantías */}
            <div className="grid grid-cols-3 gap-3 border-t border-corto-border pt-6">
              {[
                { icon: Truck,      text: "Envío 24–48h"     },
                { icon: RotateCcw,  text: "30 días gratis"   },
                { icon: Shield,     text: "Pago seguro"      },
              ].map(({ icon: Icon, text }) => (
                <div key={text} className="flex flex-col items-center gap-1.5 text-center">
                  <Icon size={16} className="text-corto-caramel" />
                  <span className="text-xs text-corto-gray">{text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
