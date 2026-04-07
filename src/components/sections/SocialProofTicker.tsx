const reviews = [
  "Marcos, Madrid ★★★★★ — La mejor camisa que he comprado en años",
  "Javier, Barcelona ★★★★★ — 45€ y parece de 150. No hay trampa",
  "Andrés, Sevilla ★★★★★ — Con vaqueros el finde, con pinzas en la oficina. Una sola camisa",
  "Pablo, Bilbao ★★★★★ — La llevo desde hace 8 meses y sigue igual que el primer día",
  "Carlos, Valencia ★★★★★ — Por fin una marca española que no infla los precios",
  "Miguel, Málaga ★★★★★ — Compré una, ya tengo cuatro. Eso lo dice todo",
  "Raúl, Zaragoza ★★★★★ — El tejido Oxford es de verdad. No el de pacotilla",
];

export default function SocialProofTicker() {
  const doubled = [...reviews, ...reviews];

  return (
    <div className="bg-corto-black border-y border-white/10 py-3.5 overflow-hidden">
      <div className="flex whitespace-nowrap [animation:ticker_40s_linear_infinite] hover:[animation-play-state:paused]">
        {doubled.map((review, i) => (
          <span key={i} className="inline-flex items-center gap-6 text-xs text-cream/50 tracking-wide px-8 shrink-0">
            {review}
            <span className="text-corto-caramel/40">·</span>
          </span>
        ))}
      </div>
    </div>
  );
}
