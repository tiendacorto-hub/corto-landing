"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight, Check } from "lucide-react";

const schema = z.object({
  email: z.string().email("Introduce un email válido"),
  name: z.string().min(2, "Introduce tu nombre").max(50),
});

type FormData = z.infer<typeof schema>;

export default function Newsletter() {
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (data: FormData) => {
    // Simulated submission — connect to Resend/Supabase here
    await new Promise((resolve) => setTimeout(resolve, 800));
    console.log("Newsletter signup:", data);
    setSubmitted(true);
  };

  return (
    <section id="newsletter" className="bg-cream-dark py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left: Text */}
          <div>
            <span className="section-label mb-5 block">Newsletter</span>
            <div className="divider mb-8" />
            <h2 className="section-title mb-6">
              Primero en saberlo,
              <br />
              <em className="not-italic text-corto-caramel">primero en llevarlo.</em>
            </h2>
            <p className="text-corto-gray text-sm md:text-base leading-relaxed mb-8 max-w-md">
              Suscríbete y recibe acceso anticipado a nuevos modelos, ofertas exclusivas
              para suscriptores y contenido sobre moda sin ruido. Sin spam, sin tendencias
              que no te importan.
            </p>
            <ul className="space-y-3">
              {[
                "Acceso prioritario a nuevas camisas",
                "Descuento de bienvenida del 10%",
                "Guías de estilo sin complicaciones",
              ].map((benefit) => (
                <li key={benefit} className="flex items-center gap-3 text-sm text-corto-gray">
                  <span className="w-5 h-5 rounded-full bg-corto-caramel/15 flex items-center justify-center shrink-0">
                    <Check size={11} className="text-corto-caramel" />
                  </span>
                  {benefit}
                </li>
              ))}
            </ul>
          </div>

          {/* Right: Form */}
          <div>
            {!submitted ? (
              <form
                onSubmit={handleSubmit(onSubmit)}
                className="bg-cream border border-corto-border p-8 md:p-10"
              >
                <p className="font-serif text-xl text-corto-black mb-6">
                  Únete a la comunidad CORTO
                </p>

                {/* Name field */}
                <div className="mb-4">
                  <label
                    htmlFor="name"
                    className="block text-xs tracking-[0.15em] uppercase text-corto-gray font-medium mb-2"
                  >
                    Nombre
                  </label>
                  <input
                    id="name"
                    type="text"
                    placeholder="Tu nombre"
                    {...register("name")}
                    className={`w-full bg-cream-dark border px-4 py-3 text-sm text-corto-black placeholder:text-corto-gray-light focus:outline-none focus:border-corto-caramel transition-colors ${
                      errors.name ? "border-red-400" : "border-corto-border"
                    }`}
                  />
                  {errors.name && (
                    <p className="text-red-500 text-xs mt-1.5">{errors.name.message}</p>
                  )}
                </div>

                {/* Email field */}
                <div className="mb-6">
                  <label
                    htmlFor="email"
                    className="block text-xs tracking-[0.15em] uppercase text-corto-gray font-medium mb-2"
                  >
                    Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    placeholder="tu@email.com"
                    {...register("email")}
                    className={`w-full bg-cream-dark border px-4 py-3 text-sm text-corto-black placeholder:text-corto-gray-light focus:outline-none focus:border-corto-caramel transition-colors ${
                      errors.email ? "border-red-400" : "border-corto-border"
                    }`}
                  />
                  {errors.email && (
                    <p className="text-red-500 text-xs mt-1.5">{errors.email.message}</p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn-caramel w-full justify-center disabled:opacity-60 disabled:cursor-not-allowed group"
                >
                  {isSubmitting ? (
                    "Enviando..."
                  ) : (
                    <>
                      Suscribirme gratis
                      <ArrowRight
                        size={16}
                        className="transition-transform group-hover:translate-x-1"
                      />
                    </>
                  )}
                </button>

                <p className="text-corto-gray-light text-xs text-center mt-4">
                  Sin spam. Baja cuando quieras. RGPD cumplido.
                </p>
              </form>
            ) : (
              <div className="bg-cream border border-corto-border p-10 md:p-12 text-center">
                <div className="w-14 h-14 rounded-full bg-corto-caramel/15 flex items-center justify-center mx-auto mb-5">
                  <Check size={24} className="text-corto-caramel" />
                </div>
                <p className="font-serif text-2xl text-corto-black mb-3">¡Ya eres de los nuestros!</p>
                <p className="text-corto-gray text-sm mb-6">
                  Te hemos enviado un email de confirmación. Revisa tu bandeja de entrada
                  (y también el spam, por si las moscas).
                </p>
                <a href="#productos" className="btn-primary">
                  Ver las camisas
                </a>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
