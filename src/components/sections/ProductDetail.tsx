"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import {
  ShoppingBag, Check, Truck, RotateCcw, Shield,
  Star, MapPin, X, Ruler, ChevronDown, ZoomIn,
} from "lucide-react";

/* ─── Types ─────────────────────────────────────────────────── */
interface ShopifyVariant  { id: number; title: string; price: string; inventory_quantity: number; }
interface ShopifyImage    { src: string; alt: string | null; }
export interface ShopifyProduct {
  id: number; title: string; handle: string;
  body_html: string; vendor: string;
  variants: ShopifyVariant[]; images: ShopifyImage[];
}

/* ─── Color families ─────────────────────────────────────────── */
type ColorSwatch = { handle: string; label: string; color: string };

const COLOR_FAMILIES: Record<string, ColorSwatch[]> = {
  "camisa-oxford-blanca": [
    { handle: "camisa-oxford-blanca", label: "Blanco", color: "#F0EDE8" },
    { handle: "camisa-oxford-azul",   label: "Azul",   color: "#2B4C7E" },
    { handle: "camisa-oxford-rosa",   label: "Rosa",   color: "#D4888A" },
    { handle: "camisa-oxford-verde",  label: "Verde",  color: "#4A7C59" },
  ],
  "camisa-verde-lino-algodon": [
    { handle: "camisa-verde-lino-algodon", label: "Verde", color: "#4A7C59" },
    { handle: "camisa-azul-lino-algodon",  label: "Azul",  color: "#5B7FA6" },
  ],
  "camisa-de-rayas-azul": [
    { handle: "camisa-de-rayas-azul",  label: "Azul",  color: "#2B4C7E" },
    { handle: "camisa-de-rayas-rosa",  label: "Rosa",  color: "#D4888A" },
    { handle: "camisa-de-rayas-verde", label: "Verde", color: "#4A7C59" },
  ],
};

const FAMILY_PRIMARY: Record<string, string> = {
  "camisa-oxford-azul":       "camisa-oxford-blanca",
  "camisa-oxford-rosa":       "camisa-oxford-blanca",
  "camisa-oxford-verde":      "camisa-oxford-blanca",
  "camisa-azul-lino-algodon": "camisa-verde-lino-algodon",
  "camisa-de-rayas-rosa":     "camisa-de-rayas-azul",
  "camisa-de-rayas-verde":    "camisa-de-rayas-azul",
};

function getColorFamily(handle: string) {
  return COLOR_FAMILIES[FAMILY_PRIMARY[handle] ?? handle] ?? [];
}

function getFamilyLabel(handle: string) {
  if (handle.includes("oxford")) return "Oxford";
  if (handle.includes("lino"))   return "Lino-Algodón";
  if (handle.includes("rayas"))  return "Rayas Oxford";
  return "Camisa";
}

/* ─── Brand voice copy per product ──────────────────────────── */
const PRODUCT_COPY: Record<string, string> = {
  "camisa-oxford-blanca":       "La que llevas cuando no quieres pensar qué ponerte. Va con vaqueros, con traje y con lo que caiga. La base de cualquier armario que funcione.",
  "camisa-oxford-azul":         "El azul que no cansa. Serio sin ser rígido, informal sin perder el tipo. Para el que sabe que un buen color lo resuelve todo.",
  "camisa-oxford-rosa":         "Rosa sin complejos. El color que llevan los que tienen claro quiénes son. Algodón Oxford que aguanta tantos lavados como años tiene tu estilo.",
  "camisa-oxford-verde":        "Verde que no grita. Para el que quiere un punto de color sin montar un espectáculo. Con chinos, con denim, con lo que tengas a mano.",
  "camisa-verde-lino-algodon":  "La camisa de los días que aprieta el calor. 50% lino, 50% algodón — transpira, aguanta y no se arruga más que cualquier otra.",
  "camisa-azul-lino-algodon":   "Azul mediterráneo en mezcla lino-algodón. Para cuando el verano pide algo ligero pero no quieres renunciar a ir bien.",
  "camisa-de-rayas-azul":       "El Oxford de rayas de toda la vida, hecho como tiene que estar hecho. Sin florituras, sin fast fashion. Solo tela buena y corte que funciona.",
  "camisa-de-rayas-rosa":       "Rayas que se llevan con todo. El rosa no es una declaración de intenciones — es simplemente un buen color en una buena tela.",
  "camisa-de-rayas-verde":      "Verde con rayas para el que no quiere una camisa más del montón. Fabricada en España, 100% algodón Oxford de gran densidad.",
};

/* ─── Related products ───────────────────────────────────────── */
type RelatedProduct = { handle: string; title: string; image: string; family: string };

const RELATED: Record<string, RelatedProduct[]> = {
  "camisa-oxford-blanca":      [{ handle: "camisa-de-rayas-azul",  title: "Rayas Azul",  image: "https://cdn.shopify.com/s/files/1/0953/5389/7303/files/rayas_azul.png?v=1772705872",  family: "Rayas" }, { handle: "camisa-verde-lino-algodon", title: "Verde Lino",  image: "https://cdn.shopify.com/s/files/1/0953/5389/7303/files/verde_lino_mitad.png?v=1772711402", family: "Lino" }, { handle: "camisa-oxford-rosa", title: "Oxford Rosa", image: "https://cdn.shopify.com/s/files/1/0953/5389/7303/files/rosa_de_pie.png?v=1772706364", family: "Oxford" }],
  "camisa-oxford-azul":        [{ handle: "camisa-de-rayas-azul",  title: "Rayas Azul",  image: "https://cdn.shopify.com/s/files/1/0953/5389/7303/files/rayas_azul.png?v=1772705872",  family: "Rayas" }, { handle: "camisa-azul-lino-algodon",  title: "Azul Lino",   image: "https://cdn.shopify.com/s/files/1/0953/5389/7303/files/azul_lino_de_pie.png?v=1772713730",  family: "Lino"  }, { handle: "camisa-oxford-blanca", title: "Oxford Blanca", image: "https://cdn.shopify.com/s/files/1/0953/5389/7303/files/blanca_sentado.png?v=1772635411", family: "Oxford" }],
  "camisa-oxford-rosa":        [{ handle: "camisa-de-rayas-rosa",  title: "Rayas Rosa",  image: "https://cdn.shopify.com/s/files/1/0953/5389/7303/files/rayas_rosa_color_completo.png?v=1772705377", family: "Rayas" }, { handle: "camisa-verde-lino-algodon", title: "Verde Lino",  image: "https://cdn.shopify.com/s/files/1/0953/5389/7303/files/verde_lino_mitad.png?v=1772711402", family: "Lino" }, { handle: "camisa-oxford-blanca", title: "Oxford Blanca", image: "https://cdn.shopify.com/s/files/1/0953/5389/7303/files/blanca_sentado.png?v=1772635411", family: "Oxford" }],
  "camisa-oxford-verde":       [{ handle: "camisa-de-rayas-verde", title: "Rayas Verde", image: "https://cdn.shopify.com/s/files/1/0953/5389/7303/files/rayas_verde_hombre_negro.png?v=1772713751", family: "Rayas" }, { handle: "camisa-verde-lino-algodon", title: "Verde Lino",  image: "https://cdn.shopify.com/s/files/1/0953/5389/7303/files/verde_lino_mitad.png?v=1772711402", family: "Lino" }, { handle: "camisa-oxford-azul", title: "Oxford Azul", image: "https://cdn.shopify.com/s/files/1/0953/5389/7303/files/azul_sentado_f0c53058-97bd-4936-94d0-fdd8a678c134.png?v=1772635295", family: "Oxford" }],
  "camisa-verde-lino-algodon": [{ handle: "camisa-oxford-verde",   title: "Oxford Verde", image: "https://cdn.shopify.com/s/files/1/0953/5389/7303/files/verde_de_pie_7c5b4191-f4ca-44a9-a0f0-ab391e03a418.png?v=1772640747", family: "Oxford" }, { handle: "camisa-de-rayas-verde", title: "Rayas Verde", image: "https://cdn.shopify.com/s/files/1/0953/5389/7303/files/rayas_verde_hombre_negro.png?v=1772713751", family: "Rayas" }, { handle: "camisa-azul-lino-algodon", title: "Azul Lino", image: "https://cdn.shopify.com/s/files/1/0953/5389/7303/files/azul_lino_de_pie.png?v=1772713730", family: "Lino" }],
  "camisa-azul-lino-algodon":  [{ handle: "camisa-oxford-azul",    title: "Oxford Azul",  image: "https://cdn.shopify.com/s/files/1/0953/5389/7303/files/azul_sentado_f0c53058-97bd-4936-94d0-fdd8a678c134.png?v=1772635295", family: "Oxford" }, { handle: "camisa-de-rayas-azul",  title: "Rayas Azul",  image: "https://cdn.shopify.com/s/files/1/0953/5389/7303/files/rayas_azul.png?v=1772705872", family: "Rayas" }, { handle: "camisa-verde-lino-algodon", title: "Verde Lino", image: "https://cdn.shopify.com/s/files/1/0953/5389/7303/files/verde_lino_mitad.png?v=1772711402", family: "Lino" }],
  "camisa-de-rayas-azul":      [{ handle: "camisa-oxford-azul",    title: "Oxford Azul",  image: "https://cdn.shopify.com/s/files/1/0953/5389/7303/files/azul_sentado_f0c53058-97bd-4936-94d0-fdd8a678c134.png?v=1772635295", family: "Oxford" }, { handle: "camisa-azul-lino-algodon", title: "Azul Lino",   image: "https://cdn.shopify.com/s/files/1/0953/5389/7303/files/azul_lino_de_pie.png?v=1772713730",  family: "Lino"  }, { handle: "camisa-de-rayas-rosa", title: "Rayas Rosa", image: "https://cdn.shopify.com/s/files/1/0953/5389/7303/files/rayas_rosa_color_completo.png?v=1772705377", family: "Rayas" }],
  "camisa-de-rayas-rosa":      [{ handle: "camisa-oxford-rosa",    title: "Oxford Rosa",  image: "https://cdn.shopify.com/s/files/1/0953/5389/7303/files/rosa_de_pie.png?v=1772706364", family: "Oxford" }, { handle: "camisa-de-rayas-azul",  title: "Rayas Azul",  image: "https://cdn.shopify.com/s/files/1/0953/5389/7303/files/rayas_azul.png?v=1772705872", family: "Rayas" }, { handle: "camisa-verde-lino-algodon", title: "Verde Lino", image: "https://cdn.shopify.com/s/files/1/0953/5389/7303/files/verde_lino_mitad.png?v=1772711402", family: "Lino" }],
  "camisa-de-rayas-verde":     [{ handle: "camisa-oxford-verde",   title: "Oxford Verde", image: "https://cdn.shopify.com/s/files/1/0953/5389/7303/files/verde_de_pie_7c5b4191-f4ca-44a9-a0f0-ab391e03a418.png?v=1772640747", family: "Oxford" }, { handle: "camisa-verde-lino-algodon", title: "Verde Lino",  image: "https://cdn.shopify.com/s/files/1/0953/5389/7303/files/verde_lino_mitad.png?v=1772711402", family: "Lino" }, { handle: "camisa-de-rayas-azul", title: "Rayas Azul", image: "https://cdn.shopify.com/s/files/1/0953/5389/7303/files/rayas_azul.png?v=1772705872", family: "Rayas" }],
};

/* ─── Variant IDs ────────────────────────────────────────────── */
const VARIANT_IDS: Record<string, Record<string, number>> = {
  "camisa-oxford-blanca":      { S: 52568973148503, M: 52568973181271, L: 52568973214039, XL: 52568973246807, XXL: 52568973279575 },
  "camisa-oxford-azul":        { S: 52568858526039, M: 52568858558807, L: 52568858591575, XL: 52568858624343, XXL: 52568858657111 },
  "camisa-oxford-rosa":        { S: 52568914526551, M: 52568914559319, L: 52568914592087, XL: 52568914624855, XXL: 52568914657623 },
  "camisa-oxford-verde":       { S: 52569018138967, M: 52569018171735, L: 52569018204503, XL: 52569018237271, XXL: 52569018270039 },
  "camisa-verde-lino-algodon": { S: 52569285853527, M: 52569285886295, L: 52569285919063, XL: 52569285951831, XXL: 52569285984599 },
  "camisa-azul-lino-algodon":  { S: 52569272680791, M: 52569272713559, L: 52569272746327, XL: 52569272779095, XXL: 52569272811863 },
  "camisa-de-rayas-azul":      { S: 52569193185623, M: 52569193218391, L: 52569193251159, XL: 52569193283927, XXL: 52569193316695 },
  "camisa-de-rayas-rosa":      { S: 52569150456151, M: 52569150488919, L: 52569150521687, XL: 52569150554455, XXL: 52569150587223 },
  "camisa-de-rayas-verde":     { S: 52569144099159, M: 52569144131927, L: 52569144164695, XL: 52569144197463, XXL: 52569144230231 },
};

const SIZES = ["S", "M", "L", "XL", "XXL"];

const guarantees = [
  { icon: Truck,     text: "Envío gratis"              },
  { icon: RotateCcw, text: "Devolución gratuita 30 días" },
  { icon: Shield,    text: "Pago 100% seguro"           },
  { icon: MapPin,    text: "Fabricado en España"        },
];

/* ─── Size Guide Modal ───────────────────────────────────────── */
function SizeGuideModal({ onClose }: { onClose: () => void }) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-corto-black/60 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="bg-cream w-full max-w-lg max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 py-5 border-b border-corto-border">
          <div>
            <h2 className="font-serif text-xl text-corto-black">Guía de tallas</h2>
            <p className="text-xs text-corto-gray mt-0.5">El modelo mide 1,82 y lleva la talla M</p>
          </div>
          <button onClick={onClose} className="p-1 text-corto-gray hover:text-corto-black transition-colors">
            <X size={20} />
          </button>
        </div>
        <div className="px-6 py-6">
          <table className="w-full text-sm border-collapse mb-6">
            <thead>
              <tr className="border-b border-corto-border">
                <th className="text-left py-3 text-xs tracking-[0.1em] uppercase text-corto-gray font-medium">Talla</th>
                <th className="text-center py-3 text-xs tracking-[0.1em] uppercase text-corto-gray font-medium">Pecho (cm)</th>
                <th className="text-center py-3 text-xs tracking-[0.1em] uppercase text-corto-gray font-medium">Hombros (cm)</th>
                <th className="text-center py-3 text-xs tracking-[0.1em] uppercase text-corto-gray font-medium">Largo (cm)</th>
              </tr>
            </thead>
            <tbody>
              {[
                { t: "S",   p: "94–98",   h: "43", l: "72" },
                { t: "M",   p: "98–102",  h: "45", l: "74" },
                { t: "L",   p: "102–108", h: "47", l: "76" },
                { t: "XL",  p: "108–114", h: "49", l: "78" },
                { t: "XXL", p: "114–120", h: "51", l: "80" },
              ].map((row, i) => (
                <tr key={row.t} className={`border-b border-corto-border ${i % 2 === 0 ? "bg-cream-dark/40" : ""}`}>
                  <td className="py-3 font-medium text-corto-black">{row.t}</td>
                  <td className="py-3 text-center text-corto-gray">{row.p}</td>
                  <td className="py-3 text-center text-corto-gray">{row.h}</td>
                  <td className="py-3 text-center text-corto-gray">{row.l}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="bg-cream-dark p-4 text-xs text-corto-gray leading-relaxed">
            <p className="font-medium text-corto-black mb-1">Cómo medirse</p>
            <p><strong>Pecho:</strong> Pasa la cinta por la parte más ancha del pecho, bajo las axilas.</p>
            <p className="mt-1"><strong>Hombros:</strong> De costura a costura por la espalda.</p>
            <p className="mt-1">En caso de duda entre dos tallas, elige la mayor. Corte regular — ni entallado ni holgado.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── Image Lightbox ─────────────────────────────────────────── */
function Lightbox({ src, alt, onClose }: { src: string; alt: string; onClose: () => void }) {
  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 bg-corto-black/90 flex items-center justify-center p-4 cursor-zoom-out"
      onClick={onClose}
    >
      <button className="absolute top-4 right-4 text-white/70 hover:text-white transition-colors">
        <X size={28} />
      </button>
      <div className="relative w-full max-w-2xl max-h-[90vh] aspect-[4/5]">
        <Image
          src={src}
          alt={alt}
          fill
          className="object-contain"
          sizes="(max-width: 768px) 100vw, 700px"
        />
      </div>
    </div>
  );
}

/* ─── Accordion ──────────────────────────────────────────────── */
function Accordion({ title, children }: { title: string; children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-corto-border">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between py-5 text-left"
      >
        <span className="font-serif text-lg text-corto-black">{title}</span>
        <ChevronDown
          size={18}
          className={`text-corto-gray transition-transform duration-300 ${open ? "rotate-180" : ""}`}
        />
      </button>
      <div className={`overflow-hidden transition-all duration-300 ${open ? "max-h-96 pb-6" : "max-h-0"}`}>
        {children}
      </div>
    </div>
  );
}

/* ─── Main Component ─────────────────────────────────────────── */
export default function ProductDetail({ product }: { product: ShopifyProduct }) {
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedSize,  setSelectedSize]  = useState<string | null>(null);
  const [sizeError,     setSizeError]     = useState(false);
  const [adding,        setAdding]        = useState(false);
  const [added,         setAdded]         = useState(false);
  const [sizeModalOpen, setSizeModalOpen] = useState(false);
  const [lightboxOpen,  setLightboxOpen]  = useState(false);
  const [stickyVisible, setStickyVisible] = useState(false);

  const ctaRef       = useRef<HTMLButtonElement>(null);
  const lifestyleRef = useRef<HTMLDivElement>(null);
  const accordionRef = useRef<HTMLDivElement>(null);
  const relatedRef   = useRef<HTMLDivElement>(null);

  const colorFamily = getColorFamily(product.handle);
  const familyLabel = getFamilyLabel(product.handle);
  const price       = parseFloat(product.variants[0]?.price ?? "45");
  const variantMap  = VARIANT_IDS[product.handle] ?? {};
  const brandCopy   = PRODUCT_COPY[product.handle] ?? "";
  const related     = RELATED[product.handle] ?? [];
  const lifestyleImg = product.images[1]?.src ?? null;
  const currentImgSrc = product.images[selectedImage]?.src ?? product.images[0]?.src;

  /* Show sticky bar when CTA scrolls out of view */
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => setStickyVisible(!entry.isIntersecting),
      { threshold: 0 }
    );
    if (ctaRef.current) obs.observe(ctaRef.current);
    return () => obs.disconnect();
  }, []);

  /* Scroll reveal for lower sections */
  useEffect(() => {
    const targets = [lifestyleRef, accordionRef, relatedRef];
    const observers = targets.map((ref) => {
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("sr-visible");
            obs.unobserve(entry.target);
          }
        },
        { threshold: 0.08 }
      );
      if (ref.current) obs.observe(ref.current);
      return obs;
    });
    return () => observers.forEach((o) => o.disconnect());
  }, []);

  const handleAddToCart = () => {
    if (!selectedSize) {
      setSizeError(true);
      setTimeout(() => setSizeError(false), 2000);
      return;
    }
    const variantId = variantMap[selectedSize];
    setAdding(true);
    setTimeout(() => {
      setAdding(false);
      setAdded(true);
      window.open(`https://cortoshop.com/cart/${variantId}:1`, "_blank");
      setTimeout(() => setAdded(false), 3000);
    }, 500);
  };

  return (
    <>
      {sizeModalOpen && <SizeGuideModal onClose={() => setSizeModalOpen(false)} />}
      {lightboxOpen  && <Lightbox src={currentImgSrc} alt={product.title} onClose={() => setLightboxOpen(false)} />}

      {/* ── Sticky buy bar ── */}
      <div className={`fixed bottom-0 left-0 right-0 z-40 transition-all duration-300 ${stickyVisible ? "translate-y-0" : "translate-y-full"}`}>
        <div className="bg-cream border-t border-corto-border shadow-xl px-6 py-3 flex items-center justify-between gap-4 max-w-7xl mx-auto">
          <div className="hidden sm:flex items-center gap-3 min-w-0">
            <span className="font-serif text-corto-black truncate">{product.title}</span>
            <span className="font-serif text-corto-caramel font-semibold text-lg">{price}€</span>
          </div>
          <div className="flex items-center gap-3 w-full sm:w-auto">
            <div className="flex gap-1.5">
              {SIZES.map((size) => (
                <button
                  key={size}
                  onClick={() => { setSelectedSize(size); setSizeError(false); }}
                  className={`w-9 h-9 text-xs font-medium border transition-all ${
                    selectedSize === size
                      ? "bg-corto-black text-cream border-corto-black"
                      : "border-corto-border text-corto-gray hover:border-corto-black"
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
            <button
              onClick={handleAddToCart}
              className="flex-1 sm:flex-none btn-primary py-2.5 px-6 text-xs"
            >
              {added ? <><Check size={14} />Añadido</> : <><ShoppingBag size={14} />Comprar — {price}€</>}
            </button>
          </div>
        </div>
      </div>

      <div className="bg-cream min-h-screen pt-20 md:pt-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 py-10 md:py-14">

          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-xs tracking-[0.12em] uppercase text-corto-gray mb-8 md:mb-12">
            <a href="/" className="hover:text-corto-black transition-colors">Inicio</a>
            <span>/</span>
            <a href="/coleccion" className="hover:text-corto-black transition-colors">Colección</a>
            <span>/</span>
            <span className="text-corto-black">{product.title}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-20">

            {/* ── Gallery ── */}
            <div className="flex flex-col gap-3">

              {/* Mobile: swipeable scroll */}
              <div className="md:hidden flex overflow-x-auto snap-x snap-mandatory scrollbar-hide gap-0 -mx-6">
                {product.images.map((img, i) => (
                  <div
                    key={i}
                    className="flex-shrink-0 w-screen snap-start relative aspect-[4/5] bg-cream-dark"
                    onClick={() => { setSelectedImage(i); setLightboxOpen(true); }}
                  >
                    <Image
                      src={img.src}
                      alt={`${product.title} ${i + 1}`}
                      fill
                      className="object-cover object-top"
                      priority={i === 0}
                      sizes="100vw"
                    />
                    <div className="absolute bottom-3 right-3 bg-white/80 p-1.5">
                      <ZoomIn size={15} className="text-corto-black" />
                    </div>
                  </div>
                ))}
              </div>
              {/* Mobile dots */}
              {product.images.length > 1 && (
                <div className="md:hidden flex justify-center gap-1.5 py-1">
                  {product.images.map((_, i) => (
                    <span
                      key={i}
                      className={`w-1.5 h-1.5 rounded-full transition-all ${i === selectedImage ? "bg-corto-caramel w-4" : "bg-corto-border"}`}
                    />
                  ))}
                </div>
              )}

              {/* Desktop: main image + thumbnails */}
              <div
                className="hidden md:block relative aspect-[4/5] bg-cream-dark overflow-hidden cursor-zoom-in group"
                onClick={() => setLightboxOpen(true)}
              >
                <Image
                  src={currentImgSrc}
                  alt={product.title}
                  fill
                  className="object-cover object-top transition-opacity duration-300"
                  priority
                  sizes="50vw"
                />
                <div className="absolute bottom-3 right-3 bg-white/80 p-1.5 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                  <ZoomIn size={16} className="text-corto-black" />
                </div>
              </div>
              {product.images.length > 1 && (
                <div className="hidden md:flex gap-2 overflow-x-auto pb-1">
                  {product.images.map((img, i) => (
                    <button
                      key={i}
                      onClick={() => setSelectedImage(i)}
                      className={`relative flex-shrink-0 w-[72px] h-[90px] overflow-hidden border-2 transition-all duration-200 ${
                        selectedImage === i ? "border-corto-caramel" : "border-transparent hover:border-corto-border"
                      }`}
                    >
                      <Image
                        src={img.src}
                        alt={`${product.title} vista ${i + 1}`}
                        fill
                        className="object-cover object-top"
                        sizes="72px"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* ── Info ── */}
            <div className="flex flex-col">

              {/* Rating */}
              <div className="flex items-center gap-1.5 mb-3">
                {[1,2,3,4,5].map((s) => (
                  <Star key={s} size={13} className="fill-corto-caramel text-corto-caramel" />
                ))}
                <span className="text-xs text-corto-gray ml-1">4.9 · +1.200 clientes</span>
              </div>

              <span className="section-label mb-1">{familyLabel}</span>
              <h1 className="font-serif text-4xl md:text-5xl text-corto-black mb-4 leading-tight">
                {product.title}
              </h1>

              {/* Price */}
              <div className="flex items-baseline gap-3 mb-5">
                <span className="font-serif text-4xl text-corto-caramel font-semibold">{price}€</span>
                <span className="text-xs text-corto-gray tracking-wide">IVA incluido · Envío gratis</span>
              </div>

              {/* Brand voice copy */}
              {brandCopy && (
                <p className="text-corto-gray text-sm leading-relaxed mb-7 max-w-md border-l-2 border-corto-caramel pl-4 italic">
                  &ldquo;{brandCopy}&rdquo;
                </p>
              )}

              {/* ── Color selector ── */}
              {colorFamily.length > 1 && (
                <div className="mb-6">
                  <span className="text-xs tracking-[0.15em] uppercase font-medium text-corto-black mb-3 block">
                    Color —{" "}
                    <span className="text-corto-caramel">
                      {colorFamily.find((c) => c.handle === product.handle)?.label}
                    </span>
                  </span>
                  <div className="flex gap-3">
                    {colorFamily.map((c) => (
                      <a key={c.handle} href={`/productos/${c.handle}`} title={c.label} className="group relative">
                        <div
                          className={`w-9 h-9 rounded-full border-2 transition-all duration-200 group-hover:scale-110 ${
                            c.handle === product.handle
                              ? "border-corto-caramel scale-110 shadow-md ring-2 ring-corto-caramel/20"
                              : "border-corto-border group-hover:border-corto-caramel/50"
                          }`}
                          style={{ backgroundColor: c.color }}
                        />
                        <span className="absolute -bottom-5 left-1/2 -translate-x-1/2 text-[9px] text-corto-gray whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">
                          {c.label}
                        </span>
                      </a>
                    ))}
                  </div>
                </div>
              )}

              {/* ── Size selector ── */}
              <div className="mb-6 mt-2">
                <div className="flex items-center justify-between mb-3">
                  <span className={`text-xs tracking-[0.15em] uppercase font-medium transition-colors ${sizeError ? "text-red-500" : "text-corto-black"}`}>
                    {sizeError ? "Selecciona una talla para continuar" : `Talla${selectedSize ? ` — ${selectedSize}` : ""}`}
                  </span>
                  <button
                    onClick={() => setSizeModalOpen(true)}
                    className="flex items-center gap-1.5 text-xs text-corto-gray hover:text-corto-black underline underline-offset-2 transition-colors"
                  >
                    <Ruler size={12} />
                    Guía de tallas
                  </button>
                </div>
                <div className="flex gap-2">
                  {SIZES.map((size) => (
                    <button
                      key={size}
                      onClick={() => { setSelectedSize(size); setSizeError(false); }}
                      className={`w-12 h-12 text-sm font-medium border transition-all duration-200 ${
                        selectedSize === size
                          ? "bg-corto-black text-cream border-corto-black"
                          : sizeError
                          ? "border-red-300 text-corto-gray hover:border-corto-black hover:text-corto-black"
                          : "bg-cream text-corto-black border-corto-border hover:border-corto-black"
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
                <p className="text-xs text-corto-gray mt-2">El modelo mide 1,82 y lleva la talla M</p>
              </div>

              {/* ── CTA ── */}
              <button
                ref={ctaRef}
                onClick={handleAddToCart}
                className={`w-full py-4 text-sm font-medium tracking-[0.2em] uppercase flex items-center justify-center gap-3 transition-all duration-300 mb-3 ${
                  added   ? "bg-green-700 text-white" :
                  adding  ? "bg-corto-caramel text-white" :
                            "bg-corto-black text-cream hover:bg-corto-caramel"
                }`}
              >
                {added  ? <><Check size={16} />Añadido — abriendo carrito</> :
                 adding ? "Añadiendo…" :
                          <><ShoppingBag size={16} />Añadir al carrito — {price}€</>}
              </button>

              <button
                onClick={() => {
                  const size = selectedSize ?? "M";
                  const variantId = variantMap[size];
                  window.open(`https://cortoshop.com/cart/${variantId}:1`, "_blank");
                }}
                className="w-full py-3.5 text-sm font-medium tracking-[0.15em] uppercase flex items-center justify-center border border-corto-border text-corto-gray hover:text-corto-black hover:border-corto-black transition-all duration-200 mb-8"
              >
                Comprar
              </button>

              {/* Guarantees */}
              <div className="border-t border-corto-border pt-6 grid grid-cols-2 gap-3">
                {guarantees.map(({ icon: Icon, text }) => (
                  <div key={text} className="flex items-center gap-2 text-xs text-corto-gray">
                    <Icon size={14} className="text-corto-caramel shrink-0" />
                    {text}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* ── Lifestyle strip ── */}
          {lifestyleImg && (
            <div ref={lifestyleRef} className="sr-hidden mt-20 md:mt-28 grid grid-cols-1 md:grid-cols-2 gap-0 overflow-hidden">
              <div className="relative aspect-[4/3] md:aspect-auto md:min-h-[480px] bg-cream-dark">
                <Image
                  src={lifestyleImg}
                  alt={`${product.title} estilo de vida`}
                  fill
                  className="object-cover object-center"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
              <div className="bg-corto-black flex flex-col justify-center px-10 py-14 md:py-20">
                <span className="section-label text-cream/50 mb-4">CORTO — Made in Spain</span>
                <blockquote className="font-serif text-2xl md:text-3xl text-cream leading-snug mb-6">
                  &ldquo;Ni modernos por moda,<br />ni clásicos por obligación.&rdquo;
                </blockquote>
                <p className="text-cream/60 text-sm leading-relaxed max-w-xs">
                  Fabricamos en España porque creemos que la ropa que dura merece hacerse bien. 45€. Sin más.
                </p>
              </div>
            </div>
          )}

          {/* ── Descripción + Detalles en acordeón ── */}
          <div ref={accordionRef} className="sr-hidden mt-20 border-t border-corto-border max-w-2xl">
            <Accordion title="Descripción">
              <div
                className="text-corto-gray text-sm leading-relaxed space-y-3"
                dangerouslySetInnerHTML={{ __html: product.body_html }}
              />
            </Accordion>
            <Accordion title="Detalles del producto">
              <ul className="space-y-3 text-sm text-corto-gray">
                {[
                  "Fabricada en España",
                  "Costuras reforzadas para mayor durabilidad",
                  "Corte regular — ni entallado ni holgado",
                  "Lavado a máquina 30°C",
                  "45€ precio único, sin descuentos inflados",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <Check size={14} className="text-corto-caramel mt-0.5 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </Accordion>
            <Accordion title="Envío y devoluciones">
              <div className="text-sm text-corto-gray space-y-2 leading-relaxed">
                <p><strong className="text-corto-black">Envío gratis</strong> en todos los pedidos.</p>
                <p><strong className="text-corto-black">Entrega en 24–48h</strong> laborables.</p>
                <p><strong className="text-corto-black">Devolución gratuita</strong> en 30 días, sin preguntas.</p>
              </div>
            </Accordion>
          </div>

          {/* ── Related products ── */}
          {related.length > 0 && (
            <div ref={relatedRef} className="sr-hidden mt-20 border-t border-corto-border pt-12">
              <h2 className="font-serif text-2xl text-corto-black mb-8">También te puede gustar</h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                {related.map((p) => (
                  <a
                    key={p.handle}
                    href={`/productos/${p.handle}`}
                    className="group block bg-cream border border-corto-border hover:border-corto-caramel/40 transition-all duration-300"
                  >
                    <div className="relative aspect-[3/4] overflow-hidden bg-cream-dark">
                      <Image
                        src={p.image}
                        alt={p.title}
                        fill
                        className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                        sizes="(max-width: 640px) 100vw, 33vw"
                      />
                      <span className="absolute top-3 left-3 bg-cream text-corto-gray text-[9px] tracking-[0.15em] uppercase px-2 py-1">
                        {p.family}
                      </span>
                    </div>
                    <div className="p-4 flex items-center justify-between">
                      <span className="font-serif text-corto-black text-base">{p.title}</span>
                      <span className="font-serif text-corto-caramel font-semibold">45€</span>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          )}

        </div>
      </div>
    </>
  );
}
