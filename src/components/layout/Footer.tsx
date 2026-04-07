import { Instagram, Mail } from "lucide-react";

const footerLinks = {
  tienda: [
    { label: "Camisas", href: "#productos" },
    { label: "Novedades", href: "#productos" },
    { label: "Guía de tallas", href: "#" },
    { label: "Cuidado del producto", href: "#" },
  ],
  marca: [
    { label: "Nuestra historia", href: "#historia" },
    { label: "Made in Spain", href: "#valores" },
    { label: "Sostenibilidad", href: "#" },
    { label: "Prensa", href: "#" },
  ],
  ayuda: [
    { label: "Preguntas frecuentes", href: "#" },
    { label: "Devoluciones", href: "#" },
    { label: "Envíos", href: "#" },
    { label: "Contacto", href: "#newsletter" },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-corto-black text-cream">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-12">
          {/* Brand column */}
          <div className="lg:col-span-2">
            <p className="font-serif text-3xl font-bold tracking-[0.15em] mb-4">CORTO</p>
            <p className="text-corto-gray-light text-sm leading-relaxed max-w-xs mb-6">
              Ni modernos por moda, ni clásicos por obligación. Camisas fabricadas en España
              con materiales seleccionados. Desde 45€.
            </p>
            <div className="flex items-center gap-4">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram de CORTO"
                className="w-9 h-9 rounded-full border border-corto-gray/40 flex items-center justify-center text-corto-gray-light hover:border-corto-caramel hover:text-corto-caramel transition-colors"
              >
                <Instagram size={16} />
              </a>
              <a
                href="mailto:hola@corto.es"
                aria-label="Email de CORTO"
                className="w-9 h-9 rounded-full border border-corto-gray/40 flex items-center justify-center text-corto-gray-light hover:border-corto-caramel hover:text-corto-caramel transition-colors"
              >
                <Mail size={16} />
              </a>
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <p className="text-xs tracking-[0.25em] uppercase text-corto-caramel font-medium mb-5">
                {category.charAt(0).toUpperCase() + category.slice(1)}
              </p>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-corto-gray-light hover:text-cream transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Payment methods */}
        <div className="mt-10 pt-8 border-t border-white/10">
          <p className="text-xs text-corto-gray-light tracking-widest uppercase mb-4 text-center md:text-left">
            Pago 100% seguro
          </p>
          <div className="flex flex-wrap items-center gap-2 justify-center md:justify-start mb-8">
            {["VISA", "Mastercard", "PayPal", "Apple Pay", "Google Pay", "Revolut"].map((method) => (
              <span
                key={method}
                className="bg-white/10 text-cream/60 text-[10px] font-medium tracking-wide px-3 py-1.5 rounded border border-white/10"
              >
                {method}
              </span>
            ))}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-6 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-corto-gray-light">
          <p>© {new Date().getFullYear()} CORTO. Todos los derechos reservados.</p>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-cream transition-colors">Política de privacidad</a>
            <a href="#" className="hover:text-cream transition-colors">Aviso legal</a>
            <a href="#" className="hover:text-cream transition-colors">Cookies</a>
          </div>
          <p className="flex items-center gap-1.5">
            <span className="inline-block w-2 h-2 rounded-full bg-corto-caramel"></span>
            Fabricado en España
          </p>
        </div>
      </div>
    </footer>
  );
}
