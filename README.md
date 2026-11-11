# Sitio profesional de Derlis Meza

Sitio estático en Next.js con diseño de escritorio tiling sobre Catppuccin Macchiato.

## Ejecutar

```bash
pnpm install
pnpm dev        # http://localhost:3000
pnpm build      # genera el sitio estático en out/
pnpm lint
```

## Rutas

| Ruta | Qué es |
|---|---|
| `/` | Escritorio con cinco workspaces: inicio, experiencia, proyectos, stack y contacto (teclas 1 a 5) |
| `/cv/` | CV imprimible en A4 ("Guardar como PDF") |
| `/en/`, `/en/cv/` | Las mismas páginas en inglés |

## Idiomas

El español es el idioma por defecto y vive en `/`. El inglés vive en `/en/`. Cada idioma tiene su
propio root layout (`app/(es)` y `app/(en)`), así el HTML sale con el `lang` correcto y `hreflang`.

- **Detección:** un script en el `<head>` (`lib/lang.ts`) lleva a `/en/` antes de pintar la página
  cuando el navegador prefiere inglés. Solo actúa al entrar desde fuera del sitio y nunca con bots,
  para que Google indexe las dos versiones.
- **Selector:** `es / en` en la barra superior y en la del CV. La elección se guarda en
  `localStorage` y manda sobre la detección en ambos sentidos.
- **404:** un único `404.html` (`app/global-not-found.tsx`, experimental en Next 16) que elige el
  idioma en el navegador.

## Editar el contenido

El texto está en `content/es.ts` (español) y `content/en.ts` (inglés), con la misma forma
definida en `content/types.ts`: cambia los dos juntos. Las reglas de honestidad del dossier están
al inicio de `content/es.ts` y valen también para el inglés: consérvalas al editar.

## Despliegue

`output: "export"` en `next.config.ts` genera HTML, CSS y JS estáticos en `out/`, servibles
desde cualquier hosting. No admite funciones de servidor (Server Actions, proxy, rutas
dinámicas sin `generateStaticParams`). Si hacen falta, se puede quitar esa opción.

El hosting debe servir `out/404.html` con estado 404 en las rutas que no existan. Vercel, Netlify
y GitHub Pages lo hacen solos; S3 con CloudFront necesita configurarlo como respuesta de error.
