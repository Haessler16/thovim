# HAESSLER WORLD — Design system

## 1. Dirección de marca

**Concepto:** Pastel + Light + Technical.

Revista editorial de tecnología y diseño combinada con un laboratorio digital interactivo. Personalidad creativa, profesional y moderna. Superficies pastel, mucho espacio en blanco, jerarquía editorial y detalles técnicos monoespaciados. El azul eléctrico, la menta intensa y la lima son acentos, no la identidad dominante.

No es un dashboard, una plantilla SaaS ni una interfaz completamente azul.

## 2. Paleta oficial (provisional)

`lib/experience/palette.ts` es la única fuente de estos valores; el tema y la escena 3D los consumen.

| Token | Valor | Uso |
|---|---|---|
| `canvas` | `#FBF8F6` | Fondo principal |
| `surface` | `#FFFFFF` | Tarjetas y superficies |
| `border` | `#E4DDF0` | Bordes discretos |
| `ink` | `#102D48` | Texto principal |
| `inkSecondary` | `#52616F` | Texto secundario |
| `blueStrong` | `#1763D6` | Links, CTA y foco |
| `blue` | `#2378FF` | Gráficos y 3D (no texto pequeño) |
| `mintDeep` | `#087A63` | Texto e iconos menta |
| `mint` | `#52E6BD` | Decoración e indicadores pequeños |
| `lime` | `#C7FF4A` | Microacentos (texto tinta encima) |
| `limeDeep` | `#557000` | Texto lima legible |
| `coral` | `#A9472A` | Acento humano |
| `surfaceLavender` | `#EFE8FF` | Superficie pastel |
| `surfacePeach` | `#FFE6D9` | Superficie pastel |
| `surfaceMint` | `#E2F7EF` | Superficie pastel |
| `surfaceSky` | `#E4F0FF` | Superficie pastel |
| `surfaceButter` | `#FFF3D6` | Superficie pastel |

Modo oscuro (`os*` semánticos `_dark`): fondo `#121620`, superficie `#1B212D`, elevada `#252E3D`, borde `#3A4658`, texto `#F7F5FF`, secundario `#B9C2D0`, acento `#8FB8FF`, menta `#7BEBCD`. El tema claro es el predeterminado de la experiencia nueva; el legacy conserva su comportamiento original.

### Reglas de color

- Los pasteles dominan visualmente; azul, menta y lima son acentos.
- Nunca texto blanco sobre superficies pastel.
- `#2378FF` no se usa como texto pequeño sobre blanco (para texto: `#1763D6`).
- El borde no es el único indicador de estado: se acompaña de texto/etiqueta.
- Contraste WCAG AA en todos los estados.

## 3. Tipografía

- **Manrope** (display, títulos y texto general).
- **JetBrains Mono** (etiquetas, indicadores, datos, código y detalles técnicos).
- Carga con `next/font` desde `lib/fonts.ts` (variables CSS `--font-manrope` y `--font-jetbrains-mono` en la raíz del documento para rutas world); sin `@import` bloqueante en la experiencia nueva.
- `/classic` mantiene su fuente original `M PLUS Rounded 1c` y su carga previa.

Jerarquías: Display/Hero, H1/H2, título de tarjeta, texto general, label técnico, microcopy.

## 4. Temas y arquitectura

- `legacyTheme` en `lib/theme.ts`: valores originales para `/classic`, `/about`, `/contact`, `/works`, `/works/*`, `/posts` y `/404`.
- `worldTheme`: Pastel + Light + Technical para `/` y `/recrutatech` (rutas con `getLayout`).
- `pages/_app.tsx` elige el tema según ruta y layout; `pages/_document.tsx` fija `data-surface` y el modo de color inicial por ruta. `data-theme` queda reservado a Chakra para claro/oscuro.
- Los estilos globales del mundo están limitados a `body[data-surface="world"]`; no pueden alcanzar una ruta legacy tras navegación cliente.

## 5. Componentes base

- **Button** (variantes `primary`, `secondary`, `ghost`, `accent`; alias `solid`/`outline`), con estados default, hover, active, focus-visible y disabled.
- **Badge** (`outline`, `solid`, `mint`, `lime`), monoespaciado, pequeño y técnico.
- **Card** (`components/ui/Card.tsx`): variantes `default`, `lavender`, `mint`, `peach`, `sky`, `butter`; borde discreto, radio consistente, sombra suave, hover mínimo y foco accesible en modo interactivo.
- **Divider** con `osBorder`.
- Etiquetas y separadores con `Heading variant="os-eyebrow"` / `"os-label"` y bordes ligeros.

## 6. Espaciado y radios

Tokens en `lib/experience/tokens.ts`:

- sección: `4rem` móvil / `7rem` escritorio
- contenedor: `1.25rem` móvil / `2rem` escritorio
- tarjeta: `1.5rem`; compacto: `0.5rem`
- radios: `0.625rem`, `1rem`, `1.5rem`, `2rem` (evitar apariencia de cápsula en todo)

## 7. Movimiento

- Se mantiene Framer Motion; sin librerías nuevas.
- Transiciones cortas (`160–280ms`), entradas suaves, hover discreto, sin bloquear navegación.
- Respeto a `prefers-reduced-motion` (`.os-*` y variantes de Framer Motion).

## 8. 3D

- Se conservan `SceneContainer`, `WorkstationScene`, `WorldObjects`, `Mascot` y `mascotUrl`.
- Modelo actual: `public/dog.glb`; no se sustituye en esta fase.
- La escena usa colores pastel claros y es complementaria: el contenido se entiende sin WebGL.

## 9. Datos y métricas

- `years` (`9+`) y `activeUsers` (`30K+`) son `owner-confirmed` (confirmación del propietario, evidencia de primera parte).
- Las métricas `brief` no se publican en producción.
- Los componentes públicos usan `isVerifiedMetric`, `verifiedMetricList`, `metricsForCase` y `featuredMetricIds`.

## 10. Lo que no debe cambiar

- Hechos reales de experiencia, proyectos, tecnologías, contacto, enlaces y CV.
- EN/ES/PT, selector de tema y enlaces `/classic` y `/recrutatech`.
- Ausencia de cambios visuales en rutas legacy.
