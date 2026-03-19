const values = [
  {
    number: "01",
    title: "Hecho en España",
    description:
      "Cada camisa CORTO se confecciona en talleres españoles con tejidos de calidad contrastada. No subcontratamos a miles de kilómetros para abaratar costes.",
    detail: "Talleres en Andalucía y Valencia",
  },
  {
    number: "02",
    title: "45€. Sin trampas",
    description:
      "No tenemos precio de entrada de 12€ ni de lujo de 180€. Una camisa. Un precio justo. Producimos bien, vendemos directo, sin intermediarios.",
    detail: "Precio único y transparente",
  },
  {
    number: "03",
    title: "Atemporal por definición",
    description:
      "No seguimos tendencias de temporada. Diseñamos para que una camisa CORTO te sirva el lunes en la oficina, el sábado en el mercado y el domingo con la familia.",
    detail: "Sin colecciones de temporada",
  },
];

export default function ValueProps() {
  return (
    <section id="valores" className="bg-cream py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="flex flex-col items-start mb-14 md:mb-20">
          <span className="section-label mb-4">Por qué CORTO</span>
          <div className="flex items-end justify-between w-full flex-wrap gap-4">
            <h2 className="section-title max-w-xl">
              La propuesta más
              <br />
              <em className="not-italic text-corto-caramel">directa</em> del mercado
            </h2>
            <p className="text-corto-gray text-sm md:text-base max-w-sm leading-relaxed">
              Sin ruido, sin modas, sin excusas. Solo camisas bien hechas a un precio que tiene sentido.
            </p>
          </div>
        </div>

        {/* Values grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-0 md:gap-px bg-corto-border">
          {values.map((value) => (
            <div
              key={value.number}
              className="bg-cream p-8 lg:p-10 group hover:bg-corto-black transition-colors duration-500"
            >
              <span className="font-serif text-5xl text-corto-border group-hover:text-corto-caramel/30 transition-colors duration-500 leading-none mb-6 block">
                {value.number}
              </span>
              <div className="divider mb-6 group-hover:bg-corto-caramel transition-colors duration-500" />
              <h3 className="font-serif text-xl md:text-2xl text-corto-black group-hover:text-cream transition-colors duration-500 mb-4">
                {value.title}
              </h3>
              <p className="text-corto-gray group-hover:text-cream/60 text-sm leading-relaxed transition-colors duration-500 mb-6">
                {value.description}
              </p>
              <span className="text-xs tracking-[0.2em] uppercase text-corto-caramel group-hover:text-corto-caramel font-medium">
                {value.detail}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
