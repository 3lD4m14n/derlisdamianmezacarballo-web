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

## Editar el contenido

Todo el texto está en `content/profile.ts`. Las reglas de honestidad del dossier están
al inicio de ese archivo: consérvalas al editar.

## Despliegue

`output: "export"` en `next.config.ts` genera HTML, CSS y JS estáticos en `out/`, servibles
desde cualquier hosting. No admite funciones de servidor (Server Actions, proxy, rutas
dinámicas sin `generateStaticParams`). Si hacen falta, se puede quitar esa opción.
