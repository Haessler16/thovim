# QA checklist — HAESSLER WORLD

## Visual
- [ ] Pastel + Light + Technical: superficies pastel (`#EFE8FF`, `#FFE6D9`, `#E2F7EF`, `#E4F0FF`, `#FFF3D6`) y fondo `#FBF8F6`.
- [ ] Azul `#1763D6`, menta intensa y lima `#C7FF4A` solo como acentos técnicos.
- [ ] Manrope para títulos/texto y JetBrains Mono para etiquetas y datos.
- [ ] Se siente editorial, creativo y profesional; no es dashboard ni plantilla SaaS.
- [ ] Jerarquía de hero clara; texto y CTAs no compiten con el perro 3D.
- [ ] Cards de proyecto visualmente consistentes y con destinos reales.
- [ ] Light mode y dark mode legibles, sin combinación accidental de tokens.
- [ ] `/classic` y demás rutas legacy conservan su tema y apariencia originales.
- [ ] Enlace a `/classic` visible en navegación (también móvil) y footer.

## Contenido y rutas
- [ ] Biografía, experiencia, skills, títulos, enlaces y datos siguen siendo los del repo.
- [ ] Ningún cliente, resultado, métrica o tecnología se inventó.
- [ ] Todas las páginas de proyectos y sus links siguen presentes.
- [ ] Homepage, about, contact, works, `/classic`, `/recrutatech` y 404 siguen funcionando (según rutas verificadas).
- [ ] Links de GitHub/LinkedIn/email/CV siguen correctos.
- [ ] EN, ES y PT funcionan para todos los textos nuevos.

## Mascota 3D y rendimiento
- [ ] Se usa un GLB real existente si está disponible y válido.
- [ ] Carga, cámara, escala, iluminación y posición son correctas.
- [ ] Fallback visible si WebGL o carga GLB falla.
- [ ] El hero y navegación siguen utilizables con la escena desactivada.
- [ ] Soporte para `prefers-reduced-motion`.
- [ ] Limpieza de loops/listeners/observers y recursos de Three.js.
- [ ] La página no espera a cargar toda la escena 3D para mostrar contenido textual esencial.

## Responsive / accesibilidad
- [ ] 360 px, 390 px, tablet, desktop amplio.
- [ ] Sin scroll horizontal involuntario.
- [ ] Menú móvil ofrece acceso a todas las áreas necesarias.
- [ ] Contraste de texto y estados interactivos aceptables.
- [ ] Foco de teclado visible; botones y enlaces con nombre comprensible.
- [ ] No se depende de hover para encontrar información importante.
- [ ] Las decoraciones no generan ruido para screen readers.

## Validación técnica
- [ ] Se usó package manager detectado en el lockfile.
- [ ] Lint (si existe) ejecutado.
- [ ] Typecheck (si existe) ejecutado.
- [ ] Tests (si existen) ejecutados.
- [ ] Build ejecutado o limitación explicada.
- [ ] Revisada consola del navegador si hay browser accesible.
- [ ] `git diff --check` sin errores.
- [ ] Diff revisado: ningún cambio o archivo ajeno eliminado accidentalmente.
- [ ] No se desplegó ni hizo push automáticamente.
