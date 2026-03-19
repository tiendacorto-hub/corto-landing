"use client";

import { useState } from "react";
import Image from "next/image";
import { ShoppingBag, ArrowRight } from "lucide-react";

interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  colors: string[];
  tag?: string;
  image: string;
}

const products: Product[] = [
  {
    id: 1,
    name: "Camisa Oxford Clásica",
    description: "Tejido Oxford 100% algodón. Corte recto ligeramente entallado.",
    price: 45,
    colors: ["#F0EDE8", "#1C3A5F", "#8B6914"],
    tag: "Más vendida",
    image:
      "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=800&q=80",
  },
  {
    id: 2,
    name: "Camisa Lino Mediterráneo",
    description: "Lino ligero de verano. Perfecta para cualquier ocasión.",
    price: 45,
    colors: ["#E8E0D0", "#4A7C59", "#1C1C1A"],
    tag: "Nueva",
    image:
      "https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?w=800&q=80",
  },
  {
    id: 3,
    name: "Camisa Franela Suave",
    description: "Franela cepillada de doble cara. Para los días que piden comodidad.",
    price: 45,
    colors: ["#8B4040", "#1C3A5F", "#4A4A4A"],
    image:
      "https://images.unsplash.com/photo-1603252109303-2751441dd157?w=800&q=80",
  },
];

interface ProductCardProps {
  product: Product;
}

function ProductCard({ product }: ProductCardProps) {
  const [added, setAdded] = useState(false);
  const [selectedColor, setSelectedColor] = useState(0);

  const handleAddToCart = () => {
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <article className="group bg-cream border border-corto-border hover:border-corto-caramel/40 transition-all duration-300">
      {/* Image */}
      <div className="relative overflow-hidden aspect-[3/4] bg-cream-dark">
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
            onClick={handleAddToCart}
            className={`w-full py-3 text-xs font-medium tracking-[0.15em] uppercase flex items-center justify-center gap-2 transition-all duration-300 ${
              added
                ? "bg-green-700 text-white"
                : "bg-corto-black text-cream hover:bg-corto-caramel"
            }`}
          >
            {added ? (
              "✓ Añadido al carrito"
            ) : (
              <>
                <ShoppingBag size={14} />
                Añadir al carrito
              </>
            )}
          </button>
        </div>
      </div>

      {/* Info */}
      <div className="p-5 md:p-6">
        <div className="flex items-start justify-between mb-2">
          <h3 className="font-serif text-lg text-corto-black">{product.name}</h3>
          <span className="font-serif text-xl text-corto-caramel font-semibold ml-4 shrink-0">
            {product.price}€
          </span>
        </div>
        <p className="text-corto-gray text-sm mb-4 leading-relaxed">{product.description}</p>

        {/* Color swatches */}
        <div className="flex items-center gap-2 mb-5">
          {product.colors.map((color, i) => (
            <button
              key={i}
              onClick={() => setSelectedColor(i)}
              aria-label={`Color ${i + 1}`}
              className={`w-5 h-5 rounded-full transition-all duration-200 ${
                selectedColor === i
                  ? "ring-2 ring-offset-2 ring-corto-caramel scale-110"
                  : "hover:scale-110"
              }`}
              style={{ backgroundColor: color }}
            />
          ))}
        </div>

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
            "✓ Añadido"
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
            href="#"
            className="text-sm text-corto-gray hover:text-corto-black transition-colors flex items-center gap-2 group self-start md:self-end"
          >
            Ver todas las camisas
            <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
          </a>
        </div>

        {/* Products grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-12 md:mt-16 text-center">
          <p className="text-corto-gray text-sm mb-6">
            Todas las camisas a <strong className="text-corto-black">45€</strong>. Envío gratis en pedidos superiores a 80€.
          </p>
          <a href="#" className="btn-outline">
            Ver colección completa
          </a>
        </div>
      </div>
    </section>
  );
}
