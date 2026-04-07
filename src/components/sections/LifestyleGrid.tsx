import Image from "next/image";

const photos = [
  {
    src: "https://cdn.shopify.com/s/files/1/0953/5389/7303/files/camisa_blanca_Gugenheim_Bilbao.png",
    alt: "Camisa Oxford Blanca CORTO — Guggenheim Bilbao",
    position: "center center",
  },
  {
    src: "https://cdn.shopify.com/s/files/1/0953/5389/7303/files/IMG_0918_9d416e7f-12b1-4b84-90c9-0e8bb9a177cd.jpg",
    alt: "Camisa Verde Lino CORTO — lifestyle",
    position: "center 15%",
  },
  {
    src: "https://cdn.shopify.com/s/files/1/0953/5389/7303/files/camisa_rosa_color_sentado_banco.png",
    alt: "Camisa Oxford Rosa CORTO — sentado en banco",
    position: "center 25%",
  },
];

export default function LifestyleGrid() {
  return (
    <section className="bg-corto-black overflow-hidden">
      {/* Desktop: 3 columnas + panel de texto */}
      <div className="hidden md:grid grid-cols-4 h-[580px]">
        {photos.map((photo, i) => (
          <div key={i} className="relative overflow-hidden">
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              className="object-cover hover:scale-105 transition-transform duration-700"
              style={{ objectPosition: photo.position }}
              sizes="25vw"
            />
          </div>
        ))}

        {/* Panel de texto */}
        <div className="flex flex-col justify-center px-8 lg:px-10 bg-corto-black border-l border-white/10">
          <span className="section-label text-cream/40 mb-3">Estilo CORTO</span>
          <p className="font-serif text-xl lg:text-2xl text-cream leading-snug mb-5">
            La ropa que encaja contigo. No al revés.
          </p>
          <a
            href="/coleccion"
            className="text-xs tracking-[0.2em] uppercase text-corto-caramel hover:text-cream transition-colors flex items-center gap-2 group w-fit"
          >
            Ver colección
            <span className="transition-transform group-hover:translate-x-1">→</span>
          </a>
        </div>
      </div>

      {/* Mobile: scroll horizontal */}
      <div className="md:hidden flex overflow-x-auto snap-x snap-mandatory h-[420px]">
        {photos.map((photo, i) => (
          <div key={i} className="relative flex-shrink-0 w-[80vw] snap-start overflow-hidden">
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              className="object-cover"
              style={{ objectPosition: photo.position }}
              sizes="80vw"
            />
          </div>
        ))}
        <div className="flex-shrink-0 w-[80vw] snap-start flex flex-col justify-center px-8 bg-corto-black">
          <p className="font-serif text-2xl text-cream leading-snug mb-5">
            La ropa que encaja contigo. No al revés.
          </p>
          <a href="/coleccion" className="text-xs tracking-[0.2em] uppercase text-corto-caramel">
            Ver colección →
          </a>
        </div>
      </div>
    </section>
  );
}
