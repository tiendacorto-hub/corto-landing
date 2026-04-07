"use client";

import { useState } from "react";
import Image from "next/image";
import { ShoppingBag } from "lucide-react";

interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  handle: string;
  tag?: string;
  image: string;
  category: "oxford" | "lino" | "rayas";
}

const allProducts: Product[] = [
  {
    id: 1,
    name: "Camisa Oxford Blanca",
    description: "100% algodón Oxford de alta densidad. Elegante, durable y cómoda para cualquier ocasión.",
    price: 45,
    handle: "camisa-oxford-blanca",
    tag: "Más vendida",
    image: "https://cdn.shopify.com/s/files/1/0953/5389/7303/files/blanca_sentado.png?v=1772635411",
    category: "oxford",
  },
  {
    id: 2,
    name: "Camisa Oxford Azul",
    description: "Tejido Oxford premium con costuras reforzadas. Ligera y cómoda para el día a día.",
    price: 45,
    handle: "camisa-oxford-azul",
    image: "https://cdn.shopify.com/s/files/1/0953/5389/7303/files/azul_sentado_f0c53058-97bd-4936-94d0-fdd8a678c134.png?v=1772635295",
    category: "oxford",
  },
  {
    id: 3,
    name: "Camisa Oxford Rosa",
    description: "Cuello button-down clásico con costuras reforzadas. Para una mayor vida útil.",
    price: 45,
    handle: "camisa-oxford-rosa",
    image: "https://cdn.shopify.com/s/files/1/0953/5389/7303/files/rosa_de_pie.png?v=1772706364",
    category: "oxford",
  },
  {
    id: 4,
    name: "Camisa Oxford Verde",
    description: "Algodón Oxford de gran durabilidad. Versátil para ocasiones formales e informales.",
    price: 45,
    handle: "camisa-oxford-verde",
    image: "https://cdn.shopify.com/s/files/1/0953/5389/7303/files/verde_de_pie_7c5b4191-f4ca-44a9-a0f0-ab391e03a418.png?v=1772640747",
    category: "oxford",
  },
  {
    id: 5,
    name: "Camisa Verde Lino-Algodón",
    description: "Mezcla 50% lino, 50% algodón. Tejido transpirable, perfecta para el calor.",
    price: 45,
    handle: "camisa-verde-lino-algodon",
    tag: "Nueva",
    image: "https://cdn.shopify.com/s/files/1/0953/5389/7303/files/verde_lino_mitad.png?v=1772711402",
    category: "lino",
  },
  {
    id: 6,
    name: "Camisa Azul Lino-Algodón",
    description: "Algodón premium con estilo casual-chic. Para ir a todas partes sin pensar.",
    price: 45,
    handle: "camisa-azul-lino-algodon",
    tag: "Nueva",
    image: "https://cdn.shopify.com/s/files/1/0953/5389/7303/files/azul_lino_de_pie.png?v=1772713730",
    category: "lino",
  },
  {
    id: 7,
    name: "Camisa de Rayas Azul",
    description: "Oxford de rayas en 100% algodón. Un fondo de armario que nunca falla.",
    price: 45,
    handle: "camisa-de-rayas-azul",
    image: "https://cdn.shopify.com/s/files/1/0953/5389/7303/files/rayas_azul.png?v=1772705872",
    category: "rayas",
  },
  {
    id: 8,
    name: "Camisa de Rayas Rosa",
    description: "Oxford de rayas con cuello button-down. El equilibrio entre clásico y relajado.",
    price: 45,
    handle: "camisa-de-rayas-rosa",
    image: "https://cdn.shopify.com/s/files/1/0953/5389/7303/files/rayas_rosa_color_completo.png?v=1772705377",
    category: "rayas",
  },
  {
    id: 9,
    name: "Camisa de Rayas Verde",
    description: "100% algodón Oxford de gran durabilidad. Rayas clásicas con corte regular.",
    price: 45,
    handle: "camisa-de-rayas-verde",
    image: "https://cdn.shopify.com/s/files/1/0953/5389/7303/files/rayas_verde_hombre_negro.png?v=1772713751",
    category: "rayas",
  },
];

const filters = [
  { label: "Todas", value: "all" },
  { label: "Oxford", value: "oxford" },
  { label: "Lino", value: "lino" },
  { label: "Rayas", value: "rayas" },
];

function ProductCard({ product }: { product: Product }) {
  const [added, setAdded] = useState(false);

  const handleAddToCart = () => {
    setAdded(true);
    setTimeout(() => {
      window.open(`https://cortoshop.com/products/${product.handle}`, "_blank");
      setAdded(false);
    }, 600);
  };

  return (
    <article className="group bg-cream border border-corto-border hover:border-corto-caramel/40 transition-all duration-300">
      <a
        href={`/productos/${product.handle}`}
        className="block relative overflow-hidden aspect-[3/4] bg-cream-dark"
      >
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        {product.tag && (
          <span className="absolute top-4 left-4 bg-corto-caramel text-white text-[10px] tracking-[0.2em] uppercase font-medium px-3 py-1.5">
            {product.tag}
          </span>
        )}
        <div className="absolute inset-x-4 bottom-4 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
          <button
            onClick={(e) => { e.preventDefault(); handleAddToCart(); }}
            className={`w-full py-3 text-xs font-medium tracking-[0.15em] uppercase flex items-center justify-center gap-2 transition-all duration-300 ${
              added ? "bg-green-700 text-white" : "bg-corto-black text-cream hover:bg-corto-caramel"
            }`}
          >
            {added ? "✓ Redirigiendo..." : <><ShoppingBag size={14} />Añadir al carrito</>}
          </button>
        </div>
      </a>

      <div className="p-5 md:p-6">
        <div className="flex items-start justify-between mb-2">
          <h3 className="font-serif text-lg text-corto-black">{product.name}</h3>
          <span className="font-serif text-xl text-corto-caramel font-semibold ml-4 shrink-0">
            {product.price}€
          </span>
        </div>
        <p className="text-corto-gray text-sm mb-5 leading-relaxed">{product.description}</p>
        <button
          onClick={handleAddToCart}
          className={`md:hidden w-full py-3 text-xs font-medium tracking-[0.15em] uppercase flex items-center justify-center gap-2 transition-all duration-300 ${
            added ? "bg-green-700 text-white" : "bg-corto-black text-cream hover:bg-corto-caramel"
          }`}
        >
          {added ? "✓ Redirigiendo..." : <><ShoppingBag size={14} />Añadir al carrito</>}
        </button>
      </div>
    </article>
  );
}

export default function CollectionGrid() {
  const [activeFilter, setActiveFilter] = useState("all");

  const filtered = activeFilter === "all"
    ? allProducts
    : allProducts.filter((p) => p.category === activeFilter);

  return (
    <section className="bg-cream-dark py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Filtros */}
        <div className="flex items-center gap-3 mb-10 flex-wrap">
          {filters.map((f) => (
            <button
              key={f.value}
              onClick={() => setActiveFilter(f.value)}
              className={`text-xs tracking-[0.15em] uppercase font-medium px-5 py-2.5 border transition-all duration-200 ${
                activeFilter === f.value
                  ? "bg-corto-black text-cream border-corto-black"
                  : "bg-transparent text-corto-gray border-corto-border hover:border-corto-black hover:text-corto-black"
              }`}
            >
              {f.label}
            </button>
          ))}
          <span className="text-corto-gray text-xs ml-auto">{filtered.length} camisas</span>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
