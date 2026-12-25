# Plan de implementación recomendado

> Adaptar al código encontrado. Este archivo es una guía de ejecución, no una orden de rehacer los componentes que ya funcionan.

## Fase 0 — Estado y auditoría

- [ ] Leer `AGENTS.md` y demás instrucciones existentes.
- [ ] Revisar `git status --short`; identificar cambios del usuario que deben conservarse.
- [ ] Leer `package.json`, lockfile, config Next.js, scripts y versión real de dependencias.
- [ ] Identificar entrada de homepage, layouts, theme/provider, estilos globales, i18n y rutas.
- [ ] Encontrar implementación actual del perro/3D y validar modelos GLB.
- [ ] Inventariar rutas de proyecto y comprobar que contenido y links salen de datos reales.
- [ ] Ejecutar una comprobación inicial razonable para separar errores preexistentes.

**Salida de fase:** mapa conciso de arquitectura y plan revisado antes de modificar.

## Fase 1 — Tokens y UI base (Ficha 01, en curso)

- [x] Integrar tokens Pastel + Light + Technical (`palette.ts`, `tokens.ts`).
- [x] Separar `legacyTheme` y `worldTheme`; seleccionar por ruta y layout.
- [ ] Asignar azul a acción/foco, menta y lima solo como acentos, pasteles como superficies.
- [ ] Actualizar superficies, borders, sombras, focus rings, botones/badges y estados.
- [ ] Revisar contraste y theme toggle sin retirar funciones actuales.
- [ ] Cargar Manrope y JetBrains Mono con `next/font` sin tocar `/classic`.

## Fase 2 — Hero y mascota

- [ ] Reutilizar el hero/componentes existentes si son funcionales.
- [ ] Renderizar el GLB real del perro con framing, escala, iluminación y composición cuidados.
- [ ] Integrar objetos/órbitas/partículas solo si complementan y no compiten con el contenido.
- [ ] Mantener CTAs útiles basados en las rutas actuales.
- [ ] Implementar loading/error fallback, reduced motion y render bajo demanda/offscreen cuando sea viable.
- [ ] Hacer que el modelo se pueda cambiar por una prop/config sencilla para futura sustitución por un lince.

## Fase 3 — Portfolio y secciones

- [ ] Aplicar estilo a proyectos sin borrar detalle ni cambiar destinos reales.
- [ ] Revisar cards, datos, tecnologías, capturas e ilustraciones; no declarar imágenes abstractas como screenshots.
- [ ] Ajustar sección de perfil, enfoque/stack y contacto de acuerdo con el contenido actual.
- [ ] Mantener todas las páginas de proyecto y su navegación.
- [ ] No convertir todos los botones de proyecto en enlaces genéricos de contacto.

## Fase 4 — Routing, idioma y responsive

- [ ] Confirmar EN/ES/PT y traducir textos nuevos usando los patrones existentes.
- [ ] Confirmar locale por defecto.
- [ ] Confirmar menú móvil y navegación por teclado.
- [ ] Confirmar `/classic`, `/recrutatech`, páginas de trabajo/detalle, about/contact y 404.
- [ ] Confirmar theme toggle y evitar hydration mismatch.

## Fase 5 — QA y entrega

- [ ] Correr scripts reales de lint, typecheck, test y build disponibles.
- [ ] Corregir errores introducidos por el cambio.
- [ ] Revisar a 360/390px, tablet y desktop si es posible con browser tools.
- [ ] Probar WebGL/modelo, fallback y reduced motion.
- [ ] Revisar `git diff --check` y el diff completo.
- [ ] Confirmar que no se modificaron secretos ni config de deploy sin necesidad.
- [ ] Entregar resumen, archivos, pruebas, resultados y limitaciones; no desplegar automáticamente.
