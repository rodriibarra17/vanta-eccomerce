# VANTA ecommerce architecture

## Stack inicial gratis

- Frontend: Next.js App Router.
- Estilos: Tailwind CSS con tokens VANTA `#000000` y `#55C7FF`.
- Backend futuro: Supabase Postgres, Auth, Storage y RLS.
- Hosting: Vercel free tier.
- Compra: carrito local y redireccion a WhatsApp.

## Rutas

- `/`: homepage ecommerce, catalogo, ofertas, ultimos ingresos, marcas, torneos y carrito.
- `/vanta-core-access-9261`: panel oculto con login demo, Content Manager, gestion de productos, modo mundial, pedidos y estadisticas.

## Produccion con Supabase

1. Crear proyecto en Supabase.
2. Ejecutar `supabase/schema.sql`.
3. Crear buckets de Storage: `products`, `tournaments`, `banners`.
4. Configurar `.env.local` desde `.env.example`.
5. Reemplazar el login demo del admin por Supabase Auth.
6. Cambiar datos mock de `lib/vanta-data.ts` por consultas a Supabase.

## Escalabilidad

El modelo `products` ya soporta categorias nuevas, badges, entre 1 y 5 imagenes, stock, talles y productos mundialistas. Para sumar camisetas, ropa urbana, accesorios o marca propia VANTA solo hay que crear nuevas categorias y reutilizar la grilla de producto. `site_content` mantiene textos editables sin redeploy.

## SEO Argentina

La metadata base ya apunta a busquedas principales: botines de futbol, Nike, Adidas, botines baratos, futsal y futbol 5 Argentina. Al pasar a produccion conviene crear paginas por categoria y marca:

- `/botines/futbol-11`
- `/botines/futbol-5`
- `/botines/futsal`
- `/marcas/nike`
- `/marcas/adidas`
