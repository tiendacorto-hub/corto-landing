"use client";

import { useState } from "react";
import Image from "next/image";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { ArrowRight, Mail, MessageCircle, Clock, CheckCircle } from "lucide-react";

export default function ContactoPage() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ nombre: "", email: "", asunto: "", mensaje: "" });

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSent(true);
  }

  return (
    <>
      <Navbar />
      <main className="bg-cream">

        {/* ── HERO ── */}
        <div className="bg-corto-black pt-32 pb-24 md:pt-44 md:pb-36 px-6 lg:px-20 relative overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <Image
              src="/images/nosotros-grid1.png"
              alt=""
              fill
              className="object-cover object-center"
              sizes="100vw"
            />
          </div>
          <div className="relative max-w-5xl">
            <p className="text-[10px] tracking-[0.5em] uppercase text-corto-caramel mb-6">
              Hablemos
            </p>
            <h1 className="font-serif text-6xl md:text-8xl lg:text-9xl text-cream leading-[0.9] mb-8">
              Estamos<br />
              <em className="not-italic text-corto-caramel">aquí.</em>
            </h1>
            <p className="text-cream/60 text-lg md:text-xl max-w-lg leading-relaxed">
              Somos un equipo pequeño. Cuando nos escribes, te responde una persona real
              — no un bot, no una plantilla.
            </p>
          </div>
        </div>

        {/* ── PROMESAS: por qué escribirnos ── */}
        <div className="bg-cream py-16 md:py-20 px-6 lg:px-20 border-b border-corto-border">
          <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-6">
            {[
              {
                icon: <Clock size={20} className="text-corto-caramel" />,
                title: "Respuesta en menos de 24h",
                body: "De lunes a viernes. Si escribes el fin de semana, el lunes a primera hora.",
              },
              {
                icon: <MessageCircle size={20} className="text-corto-caramel" />,
                title: "Te responde una persona",
                body: "Sin bots, sin respuestas automáticas genéricas. Alguien del equipo lee tu mensaje.",
              },
              {
                icon: <CheckCircle size={20} className="text-corto-caramel" />,
                title: "Solución garantizada",
                body: "Si hay un problema con tu pedido, lo resolvemos. Sin excusas, sin burocracia.",
              },
            ].map((item) => (
              <div key={item.title} className="flex gap-4 items-start">
                <div className="mt-1 shrink-0">{item.icon}</div>
                <div>
                  <h3 className="text-corto-black text-sm font-semibold mb-1 tracking-wide">{item.title}</h3>
                  <p className="text-corto-gray text-sm leading-relaxed">{item.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── MAIN: formulario + sidebar ── */}
        <div className="py-24 md:py-36 px-6 lg:px-20">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-[1fr_420px] gap-16 lg:gap-24 items-start">

            {/* Formulario */}
            <div>
              <span className="section-label mb-6 block">Escríbenos</span>
              <h2 className="font-serif text-4xl md:text-5xl text-corto-black leading-tight mb-12">
                Cuéntanos<br />
                <em className="not-italic text-corto-caramel">qué necesitas.</em>
              </h2>

              {sent ? (
                <div className="bg-cream-dark border border-corto-border rounded-sm px-8 py-12 text-center">
                  <CheckCircle size={40} className="text-corto-caramel mx-auto mb-4" />
                  <h3 className="font-serif text-2xl text-corto-black mb-3">Mensaje recibido.</h3>
                  <p className="text-corto-gray text-sm leading-relaxed max-w-xs mx-auto">
                    Gracias, {form.nombre}. Te responderemos en menos de 24 horas en{" "}
                    <span className="text-corto-black font-medium">{form.email}</span>.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-7">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
                    <div>
                      <label className="block text-[10px] tracking-[0.25em] uppercase text-corto-gray mb-2">
                        Tu nombre
                      </label>
                      <input
                        type="text"
                        name="nombre"
                        required
                        placeholder="Carlos García"
                        value={form.nombre}
                        onChange={handleChange}
                        className="w-full bg-transparent border-b border-corto-border py-3 text-corto-black placeholder:text-corto-gray/40 text-sm focus:outline-none focus:border-corto-black transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] tracking-[0.25em] uppercase text-corto-gray mb-2">
                        Email
                      </label>
                      <input
                        type="email"
                        name="email"
                        required
                        placeholder="carlos@email.com"
                        value={form.email}
                        onChange={handleChange}
                        className="w-full bg-transparent border-b border-corto-border py-3 text-corto-black placeholder:text-corto-gray/40 text-sm focus:outline-none focus:border-corto-black transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] tracking-[0.25em] uppercase text-corto-gray mb-2">
                      ¿En qué podemos ayudarte?
                    </label>
                    <select
                      name="asunto"
                      required
                      value={form.asunto}
                      onChange={handleChange}
                      className="w-full bg-transparent border-b border-corto-border py-3 text-sm text-corto-black focus:outline-none focus:border-corto-black transition-colors appearance-none cursor-pointer"
                    >
                      <option value="" disabled>Selecciona un tema</option>
                      <option value="pedido">Seguimiento de mi pedido</option>
                      <option value="talla">Dudas sobre tallas</option>
                      <option value="devolucion">Devolución o cambio</option>
                      <option value="producto">Pregunta sobre un producto</option>
                      <option value="otro">Otro</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[10px] tracking-[0.25em] uppercase text-corto-gray mb-2">
                      Tu mensaje
                    </label>
                    <textarea
                      name="mensaje"
                      required
                      rows={5}
                      placeholder="Cuéntanos con detalle, así podemos ayudarte mejor..."
                      value={form.mensaje}
                      onChange={handleChange}
                      className="w-full bg-transparent border-b border-corto-border py-3 text-corto-black placeholder:text-corto-gray/40 text-sm focus:outline-none focus:border-corto-black transition-colors resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="btn-caramel inline-flex items-center gap-3 text-sm px-10 py-4 mt-2"
                  >
                    Enviar mensaje
                    <ArrowRight size={16} />
                  </button>
                </form>
              )}
            </div>

            {/* Sidebar */}
            <div className="space-y-8 lg:pt-28">

              {/* WhatsApp */}
              <div className="bg-corto-black p-8">
                <p className="text-[10px] tracking-[0.35em] uppercase text-corto-caramel mb-4">
                  Respuesta inmediata
                </p>
                <h3 className="font-serif text-2xl text-cream mb-3 leading-tight">
                  ¿Prefieres WhatsApp?
                </h3>
                <p className="text-cream/60 text-sm leading-relaxed mb-6">
                  Si tu duda es urgente o simplemente prefieres hablar por WhatsApp,
                  estamos también ahí. Solemos responder en minutos.
                </p>
                <a
                  href="https://wa.me/34600000000"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-corto-caramel text-xs tracking-[0.2em] uppercase font-medium hover:gap-3 transition-all"
                >
                  Escribir por WhatsApp
                  <ArrowRight size={13} />
                </a>
              </div>

              {/* Email directo */}
              <div className="border border-corto-border p-8">
                <p className="text-[10px] tracking-[0.35em] uppercase text-corto-gray mb-4">
                  Email directo
                </p>
                <a
                  href="mailto:hola@cortoshop.com"
                  className="font-serif text-xl text-corto-black hover:text-corto-caramel transition-colors flex items-center gap-3"
                >
                  <Mail size={18} className="text-corto-caramel shrink-0" />
                  hola@cortoshop.com
                </a>
                <p className="text-corto-gray text-xs mt-3 leading-relaxed">
                  Respuesta garantizada en menos de 24h laborables.
                </p>
              </div>

              {/* Guía de tallas */}
              <div className="bg-cream-dark p-8">
                <p className="text-[10px] tracking-[0.35em] uppercase text-corto-gray mb-4">
                  Antes de escribirnos
                </p>
                <h3 className="font-serif text-xl text-corto-black mb-3">
                  ¿Dudas con la talla?
                </h3>
                <p className="text-corto-gray text-sm leading-relaxed mb-5">
                  Tenemos una guía detallada con medidas exactas para que aciertes a la primera.
                  La consulta más frecuente resuelta en 30 segundos.
                </p>
                <a
                  href="/coleccion"
                  className="inline-flex items-center gap-2 text-corto-black text-xs tracking-[0.2em] uppercase font-medium hover:text-corto-caramel transition-colors hover:gap-3"
                >
                  Ver guía de tallas
                  <ArrowRight size={13} />
                </a>
              </div>

            </div>
          </div>
        </div>

        {/* ── FAQ rápidas ── */}
        <div className="bg-cream-dark py-24 md:py-32 px-6 lg:px-20">
          <div className="max-w-7xl mx-auto">
            <div className="mb-16">
              <span className="section-label mb-4 block">Preguntas frecuentes</span>
              <h2 className="font-serif text-4xl md:text-5xl text-corto-black leading-tight max-w-md">
                Lo que más<br />
                <em className="not-italic text-corto-caramel">nos preguntan.</em>
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-0 border-t border-corto-border">
              {[
                {
                  q: "¿Cuánto tarda en llegar mi pedido?",
                  a: "Entre 24 y 48 horas laborables en Península. Canarias y Baleares entre 3 y 5 días. Siempre con número de seguimiento.",
                },
                {
                  q: "¿Puedo devolver si no me queda bien?",
                  a: "Sí, tienes 30 días para devolver sin preguntas. La devolución es gratuita en tu primer pedido.",
                },
                {
                  q: "¿Cómo sé qué talla es la mía?",
                  a: "Corte recto y tallaje europeo estándar. Si tienes dudas entre dos tallas, quédate con la grande — queda mejor.",
                },
                {
                  q: "¿Fabricáis realmente en España?",
                  a: "Sí, sin excepciones. Cada camisa sale de un taller español. Sabemos quién la cose y podemos contártelo.",
                },
                {
                  q: "¿Hacéis envíos internacionales?",
                  a: "De momento enviamos a toda España y Portugal. Próximamente al resto de Europa.",
                },
                {
                  q: "¿Tenéis tienda física?",
                  a: "Por ahora solo online. Pero si estás en El Puerto de Santa María o alrededores, podemos quedar — en serio.",
                },
              ].map((faq, i) => (
                <div
                  key={faq.q}
                  className={`py-8 ${i % 2 === 1 ? "md:pl-12" : "md:pr-12"} border-b border-corto-border ${i % 2 === 1 ? "md:border-l" : ""}`}
                >
                  <h3 className="font-serif text-lg text-corto-black mb-3">{faq.q}</h3>
                  <p className="text-corto-gray text-sm leading-relaxed">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ── CTA FINAL ── */}
        <div className="bg-corto-black py-28 md:py-36 text-center">
          <div className="max-w-2xl mx-auto px-6">
            <p className="text-[10px] tracking-[0.5em] uppercase text-corto-caramel mb-8">
              ¿Todo claro?
            </p>
            <h2 className="font-serif text-5xl md:text-7xl text-cream leading-[0.95] mb-12">
              Ahora ve<br />
              <em className="not-italic text-corto-caramel">la ropa.</em>
            </h2>
            <a href="/coleccion" className="btn-caramel inline-flex items-center gap-3 text-sm px-12 py-5 tracking-[0.15em]">
              Ver la colección
              <ArrowRight size={16} />
            </a>
          </div>
        </div>

      </main>
      <Footer />
    </>
  );
}
