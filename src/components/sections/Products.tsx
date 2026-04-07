"use client";

import { useState } from "react";
import Image from "next/image";
import { ShoppingBag, ArrowRight } from "lucide-react";

interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  handle: string;
  tag?: string;
  stock?: string;
  image: string;
}

const products: Product[] = [
  {
    id: 1,
    name: "Camisa Oxford Blanca",
    description: "100% algodón Oxford de alta densidad. Elegante, durable y cómoda para cualquier ocasión.",
    price: 45,
    handle: "camisa-oxford-blanca",
    tag: "Más vendida",
    stock: "Solo quedan 4",
    image: "https://cdn.shopify.com/s/files/1/0953/5389/7303/files/blanca_sentado.png?v=1772635411",
  },
  {
    id: 2,
    name: "Camisa Oxford Azul",
    description: "Tejido Oxford premium con costuras reforzadas. Ligera y cómoda, para el día a día.",
    price: 45,
    handle: "camisa-oxford-azul",
    stock: "Solo quedan 6",
    image: "https://cdn.shopify.com/s/files/1/0953/5389/7303/files/azul_sentado_f0c53058-97bd-4936-94d0-fdd8a678c134.png?v=1772635295",
  },
  {
    id: 3,
    name: "Camisa Verde Lino-Algodón",
    description: "Mezcla 50% lino, 50% algodón. Corte recto con tejido transpirable, perfecta para el calor.",
    price: 45,
    handle: "camisa-verde-lino-algodon",
    tag: "Nueva",
    image: "https://cdn.shopify.com/s/files/1/0953/5389/7303/files/verde_lino_mitad.png?v=1772711402",
  },
  {
    id: 4,
    name: "Camisa Azul Lino-Algodón",
    description: "Algodón premium de alta densidad con estilo casual-chic. Para ir a todas partes.",
    price: 45,
    handle: "camisa-azul-lino-algodon",
    image: "https://cdn.shopify.com/s/files/1/0953/5389/7303/files/azul_lino_de_pie.png?v=1772713730",
  },
  {
    id: 5,
    name: "Camisa de Rayas Azul",
    description: "Oxford de rayas clásico en 100% algodón. Un fondo de armario que nunca falla.",
    price: 45,
    handle: "camisa-de-rayas-azul",
    stock: "Solo quedan 3",
    image: "https://cdn.shopify.com/s/files/1/0953/5389/7303/files/rayas_azul.png?v=1772705872",
  },
  {
    id: 6,
    name: "Camisa de Rayas Rosa",
    description: "Oxford de rayas con cuello button-down. El equilibrio entre clásico y relajado.",
    price: 45,
    handle: "camisa-de-rayas-rosa",
    image: "https://cdn.shopify.com/s/files/1/0953/5389/7303/files/rayas_rosa_color_completo.png?v=1772705377",
  },
];

interface ProductCardProps {
  product: Product;
}

function ProductCard({ product }: ProductCardProps) {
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
      {/* Image */}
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
        {/* Quick add on hover */}
        <div className="absolute inset-x-4 bottom-4 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
          <button
            onClick={(e) => { e.preventDefault(); handleAddToCart(); }}
            className={`w-full py-3 text-xs font-medium tracking-[0.15em] uppercase flex items-center justify-center gap-2 transition-all duration-300 ${
              added
                ? "bg-green-700 text-white"
                : "bg-corto-black text-cream hover:bg-corto-caramel"
            }`}
          >
            {added ? (
              "✓ Redirigiendo..."
            ) : (
              <>
                <ShoppingBag size={14} />
                Añadir al carrito
              </>
            )}
          </button>
        </div>
      </a>

      {/* Info */}
      <div className="p-5 md:p-6">
        <div className="flex items-start justify-between mb-2">
          <h3 className="font-serif text-lg text-corto-black">{product.name}</h3>
          <span className="font-serif text-xl text-corto-caramel font-semibold ml-4 shrink-0">
            {product.price}€
          </span>
        </div>
        <p className="text-corto-gray text-sm mb-3 leading-relaxed">{product.description}</p>
        {product.stock && (
          <p className="text-xs text-amber-600 font-medium mb-4">⚡ {product.stock}</p>
        )}

        {/* Mobile CTA */}
        <button
          onClick={handleAddToCart}
          className={`md:hidden w-full py-3 text-xs font-medium tracking-[0.15em] uppercase flex items-center justify-center gap-2 transition-all duration-300 ${
            added
              ? "bg-green-700 text-white"
              : "bg-corto-black text-cream hover:bg-corto-caramel"
          }`}
        >
          {added ? (
            "✓ Redirigiendo..."
          ) : (
            <>
              <ShoppingBag size={14} />
              Añadir al carrito
            </>
          )}
        </button>
      </div>
    </article>
  );
}

export default function Products() {
  return (
    <section id="productos" className="bg-cream-dark py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-12 md:mb-16 gap-6">
          <div>
            <span className="section-label mb-4 block">Colección</span>
            <h2 className="section-title">
              Una camisa para
              <br />
              cada <em className="not-italic text-corto-caramel">versión de ti</em>
            </h2>
          </div>
          <a
            href="/coleccion"
            className="text-sm text-corto-gray hover:text-corto-black transition-colors flex items-center gap-2 group self-start md:self-end"
          >
            Ver todas las camisas
            <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
          </a>
        </div>

        {/* Products grid — desktop */}
        <div className="hidden sm:grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {/* Products carousel — mobile */}
        <div className="sm:hidden flex overflow-x-auto snap-x snap-mandatory gap-4 -mx-6 px-6 pb-4 scrollbar-hide">
          {products.map((product) => (
            <div key={product.id} className="flex-shrink-0 w-[82vw] snap-start">
              <ProductCard product={product} />
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-12 md:mt-16 text-center">
          <p className="text-corto-gray text-sm mb-6">
            Todas las camisas a <strong className="text-corto-black">45€</strong>. Envío gratis.
          </p>
          <a href="/coleccion" className="btn-outline">
            Ver colección completa
          </a>
        </div>
      </div>
    </section>
  );
}
