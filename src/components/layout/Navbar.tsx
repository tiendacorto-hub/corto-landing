"use client";

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { Menu, X, ShoppingBag } from "lucide-react";
import AnnouncementBar from "@/components/ui/AnnouncementBar";

const homeLinks = [
  { label: "Camisas",          href: "#productos" },
  { label: "Nuestra historia", href: "/nosotros" },
  { label: "Made in Spain",    href: "/made-in-spain" },
  { label: "Contacto",         href: "/contacto" },
];

const innerLinks = [
  { label: "Camisas",          href: "/coleccion" },
  { label: "Nuestra historia", href: "/nosotros" },
  { label: "Made in Spain",    href: "/made-in-spain" },
  { label: "Contacto",         href: "/contacto" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  const isHome = pathname === "/";
  const navLinks = isHome ? homeLinks : innerLinks;
  const shopLink = isHome ? "#productos" : "/coleccion";

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled || !isHome
          ? "bg-cream/95 backdrop-blur-sm border-b border-corto-border shadow-sm"
          : "bg-transparent"
      }`}
    >
      <AnnouncementBar />
      <nav className="max-w-7xl mx-auto px-6 lg:px-12 h-16 md:h-20 flex items-center justify-between">
        {/* Logo */}
        <a
          href="/"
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
          <a
            href="https://cortoshop.com/cart"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Carrito de compra"
            className="p-2 text-corto-gray hover:text-corto-black transition-colors"
          >
            <ShoppingBag size={20} />
          </a>
          <a href={shopLink} className="btn-primary text-xs py-2.5 px-6">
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
              href={shopLink}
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
