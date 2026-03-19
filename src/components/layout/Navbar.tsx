"use client";

import { useState, useEffect } from "react";
import { Menu, X, ShoppingBag } from "lucide-react";

const navLinks = [
  { label: "Camisas", href: "#productos" },
  { label: "Nuestra historia", href: "#historia" },
  { label: "Made in Spain", href: "#valores" },
  { label: "Contacto", href: "#newsletter" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-cream/95 backdrop-blur-sm border-b border-corto-border shadow-sm"
          : "bg-transparent"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-6 lg:px-12 h-16 md:h-20 flex items-center justify-between">
        {/* Logo */}
        <a
          href="#"
          className="font-serif text-2xl md:text-3xl font-bold tracking-[0.15em] text-corto-black hover:text-corto-caramel transition-colors"
          aria-label="CORTO - Inicio"
        >
          CORTO
        </a>

        {/* Desktop nav */}
        <ul className="hidden md:flex items-center gap-8 lg:gap-10">
          {navLinks.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                className="text-xs tracking-[0.15em] uppercase text-corto-gray hover:text-corto-black transition-colors font-medium"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Desktop CTA */}
        <div className="hidden md:flex items-center gap-4">
          <button
            aria-label="Carrito de compra"
            className="p-2 text-corto-gray hover:text-corto-black transition-colors relative"
          >
            <ShoppingBag size={20} />
            <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-corto-caramel text-white text-[9px] font-bold rounded-full flex items-center justify-center">
              0
            </span>
          </button>
          <a href="#productos" className="btn-primary text-xs py-2.5 px-6">
            Comprar ahora
          </a>
        </div>

        {/* Mobile menu button */}
        <button
          className="md:hidden p-2 text-corto-black"
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? "Cerrar menú" : "Abrir menú"}
        >
          {isOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {/* Mobile menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ${
          isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="bg-cream border-t border-corto-border px-6 py-6 flex flex-col gap-5">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm tracking-[0.15em] uppercase text-corto-gray hover:text-corto-black transition-colors font-medium"
              onClick={() => setIsOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <div className="pt-2 border-t border-corto-border">
            <a
              href="#productos"
              className="btn-primary w-full justify-center text-xs py-3"
              onClick={() => setIsOpen(false)}
            >
              Comprar ahora
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
