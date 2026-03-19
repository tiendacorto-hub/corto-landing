# CORTO — Landing Page

Landing page de la marca CORTO. Next.js 14 + Tailwind CSS + TypeScript.

## Requisitos

- [Node.js 18+](https://nodejs.org/es/download) — si no lo tienes, descárgalo e instálalo primero.

## Primeros pasos

```bash
# 1. Instalar dependencias
npm install

# 2. Lanzar en local
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000) en el navegador.

## Build de producción

```bash
npm run build
npm run start
```

## Estructura del proyecto

```
src/
├── app/
│   ├── layout.tsx        # Layout + fuentes + metadata SEO
│   ├── page.tsx          # Página principal
│   └── globals.css       # Estilos globales + utilidades
│
└── components/
    ├── layout/
    │   ├── Navbar.tsx    # Navegación responsive + sticky
    │   └── Footer.tsx    # Footer con links y redes sociales
    └── sections/
        ├── Hero.tsx          # Hero full-screen con CTA principal
        ├── ValueProps.tsx    # 3 propuestas de valor (hover animado)
        ├── Products.tsx      # Grid de productos con "Añadir al carrito"
        ├── BrandStory.tsx    # Historia de marca + manifiesto
        ├── CtaBanner.tsx     # Banner intermedio de conversión
        ├── Testimonials.tsx  # Reseñas + métricas de confianza
        └── Newsletter.tsx    # Formulario de suscripción (react-hook-form + zod)
```

## Personalizaciones pendientes

- [ ] Conectar el formulario de newsletter a Resend / Mailchimp / Supabase
- [ ] Añadir imágenes reales de producto (reemplazar las de Unsplash)
- [ ] Integrar carrito real (Shopify, WooCommerce, o custom)
- [ ] Añadir Google Analytics 4 + Meta Pixel
- [ ] Desplegar en Vercel (`vercel deploy`)
