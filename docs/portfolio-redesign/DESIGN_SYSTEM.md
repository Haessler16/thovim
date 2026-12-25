# HAESSLER WORLD — Design system

## 1. Dirección de marca

**Concepto:** Sky & Mint + acentos Electric Lime.

Personalidad: curiosa, enérgica, inventiva, humana y técnicamente sólida. Sensación de laboratorio de ingeniería creativo, con una estación de trabajo digital y elementos 3D. El resultado tiene que funcionar como portfolio profesional, no como demo sin contenido.

## 2. Paleta

| Token | Valor | Uso |
|---|---|---|
| `brand.blue` | `#2378FF` | Primario: CTA, links activos, detalles y controles |
| `brand.mint` | `#52E6BD` | Secundario, brillos y superficies de interacción |
| `brand.lime` | `#C7FF4A` | Acento breve; nunca color dominante |
| `surface.canvas` | `#F2FBFF` | Fondo general claro |
| `surface.blue` | `#E5F7FF` | Secciones alternas y paneles suaves |
| `surface.mint` | `#EDFFF5` | Secciones alternas y zonas de apoyo |
| `text.primary` | `#102D48` | Texto y encabezados principales |
| `text.secondary` | `#55728A` | Texto secundario; revisar contraste según tamaño |
| `white` | `#FFFFFF` | Tarjetas, overlays y controles claros |

Crear tokens en el sistema existente (tema Chakra/CSS variables/tema compartido) en vez de dispersar valores literales por todos los componentes.

## 3. Regla de color

- Mantener una proporción visual dominada por fondos claros: blanco/celeste, azul, menta.
- Usar azul para acciones primarias e identidad.
- Usar menta para irradiación, profundidad, indicadores de vida y estados secundarios.
- Usar lima para pequeños momentos memorables: iconos, subrayado, borde hover, badge pequeño o punto de estado.
- Evitar botones con texto blanco sobre verde menta claro si no se cumple contraste; preferir texto azul profundo sobre menta cuando sea legible.
- Evitar usar lima en párrafos, bloques de texto grandes o fondos extensos.
- Evitar un fondo global casi negro como estado inicial. El modo oscuro existente puede mantenerse, pero debe sentirse limpio, vibrante y legible.

## 4. Tipografía y jerarquía

- Reutilizar las fuentes que ya carga el sitio.
- Encabezados grandes con tracking ajustado, pocas líneas y ancho controlado.
- Texto de descripción cómodo de leer; no sacrificar contenido profesional para conseguir una composición artística.
- Labels de categoría pequeños y con tracking, solo cuando aporten jerarquía.
- No usar una tipografía de display en todos los párrafos.

## 5. Superficies y formas

- Tarjetas con esquinas amplias pero consistentes con el tema existente.
- Bordes translúcidos azulados, sombras suaves en azul; evitar sombras negras pesadas.
- Glassmorphism solo en piezas flotantes pequeñas: no usar blur detrás de cada texto.
- Secciones alternas en celeste y menta pálidos para dar ritmo.
- Las cards de proyectos deben tener variantes visuales sutiles, sin hacer parecer que los gráficos son screenshots reales del producto si no lo son.

## 6. Movimiento

- Preferir microinteracciones cortas y expresivas a animaciones largas en cada elemento.
- Animaciones posibles: flotación lenta del perro, órbitas suaves, partículas sutiles, hover lift, stagger breve en entradas y parallax moderado solo en desktop.
- No mover texto mientras se lee. No bloquear scroll ni navegación.
- Respetar `prefers-reduced-motion` y los patrones del proyecto.
- Evitar listener/animation loops duplicados y limpiar listeners, `requestAnimationFrame`, observers y recursos de Three.js.

## 7. Mascota 3D

- El perro es el personaje actual de HAESSLER WORLD. Es una parte reconocible del portfolio y no un adorno desechable.
- Usar el GLB existente (`public/dog.glb` u otro asset validado) y los componentes actuales tras inspeccionarlos.
- Mantener su área visual independiente de la estructura del hero para reemplazar el modelo por un lince en el futuro.
- Proporcionar carga, fallback y error recovery; el texto y CTAs deben permanecer utilizables aunque WebGL no funcione.
- Evitar que el modelo perjudique LCP/CLS: reservar espacio, lazy load cuando convenga, no retrasar el contenido principal.

## 8. Responsive y accesibilidad

- Mobile-first para la composición; en móvil reducir partículas, efectos de puntero y complejidad de escena.
- No depender exclusivamente de hover para mostrar información.
- Todos los controles tienen foco visible, nombre accesible y funcionamiento por teclado.
- Las animaciones decorativas deben ser `aria-hidden` cuando corresponda.
- Contraste verificable para textos, botones y badges.
- El hero debe leerse y los botones deben ser alcanzables a 360px, sin desbordamiento horizontal.

## 9. Lo que no debe cambiar por la dirección visual

- Hechos reales de experiencia, descripción de proyectos y tecnologías.
- Contacto, enlaces, CV y destinos de navegación.
- Compatibilidad con los tres idiomas y theme toggle.
- Rutas antiguas y landing de RecrutaTech.
- Arquitectura y dependencias sin justificación.
