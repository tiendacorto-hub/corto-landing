import Image from "next/image";

const testimonials = [
  {
    quote: "La uso tres veces por semana. En serio. Con vaqueros el lunes, con chinos el jueves. No me pregunta nada, simplemente queda bien.",
    name: "David P.",
    age: 34,
    city: "Madrid",
    product: "Oxford Blanca",
    rating: 5,
    avatar: "https://cdn.shopify.com/s/files/1/0953/5389/7303/files/1_modelo.png?v=1771853446",
  },
  {
    quote: "Llevo año y medio lavándola con todo junto a 40 grados porque soy así de descuidado. Sigue igual. No sé lo que hacen en ese taller pero funciona.",
    name: "Fernando R.",
    age: 51,
    city: "Bilbao",
    product: "Oxford Azul",
    rating: 5,
    avatar: "https://cdn.shopify.com/s/files/1/0953/5389/7303/files/3_modelo.png?v=1771853447",
  },
  {
    quote: "45€ me parecían mucho para una camisa hasta que vi lo que dan otros por 45. No tiene comparación. Esta dura y no pierde la forma.",
    name: "Alejandro M.",
    age: 27,
    city: "Barcelona",
    product: "Rayas Azul",
    rating: 5,
    avatar: "https://cdn.shopify.com/s/files/1/0953/5389/7303/files/2_modelo.png?v=1771853446",
  },
  {
    quote: "Me pillé la de lino para el verano pensando que la llevaría dos veces. La he llevado a una boda, a la playa y a trabajar. De las mejores compras del año.",
    name: "Carlos T.",
    age: 43,
    city: "Sevilla",
    product: "Verde Lino-Algodón",
    rating: 5,
    avatar: null,
  },
  {
    quote: "A mi edad ya no busco tendencias. Quiero una camisa que quede bien, aguante y no cueste un riñón. Llevo tres de estas y no necesito más.",
    name: "Luis A.",
    age: 61,
    city: "Valencia",
    product: "Oxford Verde",
    rating: 5,
    avatar: null,
  },
  {
    quote: "Se la compré a mi marido porque llevaba años con las mismas camisas rotas. Ahora me pregunta si puede pedir más. Creo que eso lo dice todo.",
    name: "Marta G.",
    age: 46,
    city: "Zaragoza",
    product: "Oxford Rosa",
    rating: 5,
    avatar: null,
  },
];

export default function Testimonials() {
  return (
    <section className="bg-corto-black py-20 md:py-28 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">

        {/* Header */}
        <div className="text-center mb-14 md:mb-16">
          <span className="text-xs tracking-[0.3em] uppercase text-corto-caramel font-medium mb-4 block">
            +1.200 clientes · 4.9 ★
          </span>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-cream leading-tight">
            No nos creas a nosotros.
            <br />
            <em className="not-italic text-corto-caramel">Créeles a ellos.</em>
          </h2>
        </div>

        {/* Grid 3x2 */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-white/10">
          {testimonials.map((t, i) => (
            <div
              key={i}
              className="bg-corto-black p-8 group hover:bg-white/5 transition-colors duration-300 flex flex-col justify-between"
            >
              {/* Estrellas */}
              <div>
                <div className="flex gap-0.5 mb-5">
                  {Array.from({ length: t.rating }).map((_, s) => (
                    <span key={s} className="text-corto-caramel text-sm">★</span>
                  ))}
                </div>
                <blockquote className="text-cream/75 text-sm md:text-base leading-relaxed font-light mb-6">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
              </div>

              {/* Autor */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full overflow-hidden bg-corto-caramel/20 flex items-center justify-center text-corto-caramel text-xs font-semibold shrink-0">
                    {t.avatar ? (
                      <Image
                        src={t.avatar}
                        alt={t.name}
                        width={36}
                        height={36}
                        className="object-cover object-top w-full h-full"
                      />
                    ) : (
                      t.name.charAt(0)
                    )}
                  </div>
                  <div>
                    <p className="text-cream text-sm font-medium">{t.name}</p>
                    <p className="text-cream/40 text-xs">{t.age} años · {t.city}</p>
                  </div>
                </div>
                <span className="text-[10px] tracking-[0.1em] uppercase text-corto-caramel/60 text-right hidden sm:block">
                  {t.product}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Trust metrics */}
        <div className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { value: "4.9★",    label: "Valoración media"     },
            { value: "+1.200",  label: "Clientes satisfechos" },
            { value: "96%",     label: "Repiten compra"       },
            { value: "100%",    label: "Hecho en España"      },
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
