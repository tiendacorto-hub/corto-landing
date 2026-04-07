"use client";

import { useState, useEffect } from "react";
import { X } from "lucide-react";

const messages = [
  "✦ ENVÍO GRATIS EN TODOS LOS PEDIDOS",
  "✦ DEVOLUCIÓN GRATUITA · 30 DÍAS SIN PREGUNTAS",
  "✦ 100% FABRICADO EN ESPAÑA",
  "✦ PAGO SEGURO · VISA · MASTERCARD · REVOLUT",
];

export default function AnnouncementBar() {
  const [mounted, setMounted] = useState(false);
  const [visible, setVisible] = useState(true);
  const [current, setCurrent] = useState(0);
  const [animating, setAnimating] = useState(false);

  useEffect(() => {
    setMounted(true);
    const interval = setInterval(() => {
      setAnimating(true);
      setTimeout(() => {
        setCurrent((prev) => (prev + 1) % messages.length);
        setAnimating(false);
      }, 300);
    }, 3500);
    return () => clearInterval(interval);
  }, []);

  // Placeholder idéntico en altura para evitar layout shift durante SSR
  if (!mounted) return <div className="bg-corto-black h-9" />;

  if (!visible) return null;

  return (
    <div className="bg-corto-black text-cream relative flex items-center justify-center h-9 px-10">
      <p
        className={`text-[10px] tracking-[0.25em] uppercase font-medium transition-all duration-300 ${
          animating ? "opacity-0 translate-y-1" : "opacity-100 translate-y-0"
        }`}
      >
        {messages[current]}
      </p>
      <button
        onClick={() => setVisible(false)}
        aria-label="Cerrar"
        className="absolute right-4 text-cream/40 hover:text-cream transition-colors"
      >
        <X size={12} />
      </button>
    </div>
  );
}
