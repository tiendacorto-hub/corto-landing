const testimonials = [
  {
    quote:
      "Llevaba años buscando una camisa que no me hiciera parecer ni un ejecutivo de los 90 ni un influencer de Instagram. Esta es exactamente eso.",
    name: "Marcos T.",
    age: 38,
    city: "Madrid",
    rating: 5,
  },
  {
    quote:
      "La calidad por 45€ es real. La he lavado decenas de veces y sigue igual. No esperaba que me durase tanto, pero aquí seguimos.",
    name: "Javier R.",
    age: 52,
    city: "Barcelona",
    rating: 5,
  },
  {
    quote:
      "Me la pongo con vaqueros el finde y con un pantalón de pinzas en la oficina. Eso es lo que le pido a una camisa.",
    name: "Andrés M.",
    age: 29,
    city: "Sevilla",
    rating: 5,
  },
  {
    quote:
      "Pedí una para mi marido y ahora tiene tres. Dice que son las únicas camisas que se pone solo, sin que nadie se lo tenga que decir.",
    name: "Laura G.",
    age: 45,
    city: "Valencia",
    rating: 5,
  },
];

function StarRating({ count }: { count: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <span key={i} className="text-corto-caramel text-sm">★</span>
      ))}
    </div>
  );
}

export default function Testimonials() {
  return (
    <section className="bg-corto-black py-20 md:py-28 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="text-center mb-14 md:mb-20">
          <span className="text-xs tracking-[0.3em] uppercase text-corto-caramel font-medium mb-4 block">
            Lo que dicen de CORTO
          </span>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-cream leading-tight">
            No nos creas a nosotros.
            <br />
            <em className="not-italic text-corto-caramel">Créeles a ellos.</em>
          </h2>
        </div>

        {/* Testimonials grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-white/10">
          {testimonials.map((t, i) => (
            <div key={i} className="bg-corto-black p-8 lg:p-10 group hover:bg-white/5 transition-colors duration-300">
              <StarRating count={t.rating} />
              <blockquote className="mt-5 mb-7">
                <p className="text-cream/80 text-base md:text-lg leading-relaxed font-light">
                  "{t.quote}"
                </p>
              </blockquote>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-corto-caramel/20 flex items-center justify-center text-corto-caramel text-xs font-semibold">
                  {t.name.charAt(0)}
                </div>
                <div>
                  <p className="text-cream text-sm font-medium">{t.name}</p>
                  <p className="text-cream/40 text-xs">
                    {t.age} años · {t.city}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Trust metrics */}
        <div className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { value: "4.9", label: "Valoración media" },
            { value: "+1.200", label: "Clientes satisfechos" },
            { value: "96%", label: "Repiten compra" },
            { value: "100%", label: "Hecho en España" },
          ].map((metric) => (
            <div key={metric.label}>
              <p className="font-serif text-3xl md:text-4xl text-corto-caramel font-bold mb-2">
                {metric.value}
              </p>
              <p className="text-cream/50 text-xs tracking-[0.15em] uppercase">{metric.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
