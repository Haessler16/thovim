# Contexto conocido del proyecto

Este documento captura información de conversaciones previas sobre el repo. **Toda la información debe verificarse contra el árbol/código presente** antes de tomar decisiones.

## Contexto conocido

- Proyecto: `hae-homepage`, portfolio personal de Haessler.
- Arquitectura informada: Next.js Pages Router, React, TypeScript, Chakra UI 2; uso de Framer Motion y Three.js en distintos componentes.
- Internacionalización reportada: inglés, español y portugués, con helpers/dictionaries en `lib/i18n.ts` y `lib/dictionaries/`.
- Componentes vistos/reportados: `Main.tsx`, `Navbar.tsx`, `LanguageSwitcher.tsx`, `ThemeToggleButton.tsx`, `Voxel-Dog.tsx`, varios componentes en `components/3d/`, `components/experience/`, `components/ui/` y `layouts/`.
- Rutas reportadas: homepage, about, contact, works y páginas de detalle de proyectos; `pages/classic.tsx`; `pages/recrutatech/index.tsx`.
- Assets informados: `public/dog.glb`, `public/Avatar.glb`, además de imágenes del portfolio.
- Proyectos conocidos: DecentralFi, Busi, Zumetrics, Nexxo, y otras páginas de trabajo.
- El repo ha tenido locale/config/providers/tema existentes; se debe mantener compatible con sus versiones reales.

## Decisiones visuales aprobadas

- Dirección definitiva: **Pastel + Light + Technical** (A — Creative & Playful + B — Modern & Editorial, con detalles técnicos de C).
- Superficies pastel como base; azul eléctrico, menta intensa y lima solo como acentos técnicos.
- Mantener el perro 3D (`public/dog.glb`); preparar la futura sustitución por un lince.
- Mucho espacio en blanco, jerarquía editorial, tipografía expresiva (Manrope) y detalles monoespaciados (JetBrains Mono).
- Evitar dashboard, plantilla SaaS, interfaz completamente azul, estética infantil y exceso de gradientes.
- El trabajo Sky & Mint queda respaldado en la etiqueta local `sky-mint-wip-2026-12-25`.

## Incertidumbres que el agente debe resolver inspeccionando

- Cuál es la homepage efectiva y qué componentes la componen actualmente.
- Si el perro usa `dog.glb`, `Avatar.glb` o algún otro asset; cómo se carga hoy.
- Qué scripts exactos existen y qué package manager/lockfile se usa.
- Cómo están modelados los locales, rutas y el theme toggle.
- Qué páginas o componentes ya tienen diseño/animaciones que conviene preservar.
- Si hay tests o snapshots que deban ajustarse.

## Fuente de verdad

El repositorio abierto en el workspace, sus assets, rutas, contenido y cambios existentes. Este archivo y el preview visual son contexto auxiliar; no deben sustituir los hechos ni la arquitectura que el agente encuentre en el proyecto real.
