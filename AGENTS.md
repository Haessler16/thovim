# Project instructions — HAESSLER WORLD redesign

## Goal
Implement a production-quality visual redesign of the existing HAESSLER portfolio using the approved direction **Pastel + Light + Technical**. Treat this as a careful evolution of the current repository, not a greenfield rewrite.

## Required first steps
1. Inspect `package.json`, lockfile, Next.js configuration, `pages/_app.tsx`, theme/provider setup, current home page, shared layouts, dictionaries, and existing animation/3D components before editing.
2. Run `git status --short` and do not discard, reset, stash, or overwrite pre-existing user changes.
3. Identify the project's actual package manager from the lockfile and use it. Do not change package manager or upgrade framework versions as part of this task.
4. Map existing routes, projects, locale support, theme toggle, recruiter landing page, and legacy page before planning edits.
5. Write a short implementation plan and then execute it. Do not stop after producing recommendations.

## Known project context — verify it before relying on it
- Next.js Pages Router, React, TypeScript, and Chakra UI 2 are part of the existing project.
- Localization includes English, Spanish, and Portuguese. The current default locale has previously been English.
- Existing routes include the home page, `/about`, `/contact`, `/works`, project detail pages, `/recrutatech`, and `/classic` (confirm exact route files and aliases).
- Existing 3D and animation components have included `components/Voxel-Dog.tsx`, `components/3d/SceneContainer.tsx`, `WorkstationScene.tsx`, `WorldObjects.tsx`, `Particles.tsx`, `Mascot.tsx`, and experience components under `components/experience/`.
- Public assets have included `public/dog.glb` and `public/Avatar.glb`. Verify that the files exist and which one is the right model. Do not substitute an emoji for the final 3D mascot if the existing GLB can be loaded.
- Existing project detail pages include work such as DecentralFi, Busi, Zumetrics, Nexxo and other projects. Inventory the actual repository and preserve all existing work.

## Design direction
- Primary: **Pastel + Light + Technical** (editorial publication + interactive digital lab).
- Base: canvas `#FBF8F6`, surface `#FFFFFF`, border `#E4DDF0`, ink `#102D48`, secondary `#52616F`.
- Pastel surfaces: lavender `#EFE8FF`, peach `#FFE6D9`, mint `#E2F7EF`, sky `#E4F0FF`, butter `#FFF3D6`.
- Accents only: electric blue `#1763D6` / `#2378FF`, deep mint `#087A63` / `#52E6BD`, lime `#C7FF4A`. Never use `#2378FF` as small text on white, and never white text on pastel surfaces.
- Typography: Manrope (display/body) and JetBrains Mono (labels, data, technical details), loaded with `next/font`; `/classic` keeps its original font.
- Keep light mode as the default for the new experience. Preserve the theme toggle; keep both modes readable.
- 3D dog mascot (`public/dog.glb`) remains part of the visual identity and stays complementary to the content.
- Motion is subtle and short; respect `prefers-reduced-motion`; no new animation libraries.
- `/classic` and legacy routes keep their original theme (`legacyTheme`); new global styles are scoped to `body[data-surface="world"]` (Chakra owns `data-theme` for light/dark).
- Metrics: only `owner-confirmed` and `repository` figures are public. Never publish `brief` metrics in production.

## Architecture and implementation constraints
- Keep the existing Next.js Pages Router unless the current repo proves it has already migrated. Do not migrate routers.
- Use the existing Chakra UI / theme conventions. Do not introduce Tailwind.
- Prefer existing `framer-motion` and Three.js patterns where already installed. Do not add GSAP, Lenis, React Three Fiber, Drei, or other animation/3D dependencies unless the current architecture cannot meet a requirement and the change is justified.
- Reuse and refactor existing components rather than creating a parallel design system or duplicating entire page trees.
- Keep localization in the existing dictionaries/i18n helpers. Do not hardcode one language into shared components.
- Preserve existing project facts, technologies, accomplishments, links, CV/contact details, and recruiter-specific messaging. The conceptual preview is not authoritative content. Do not invent clients, performance metrics, results, job titles, or claims.
- `/classic` must remain reachable and function as the prior/classic experience. `/recrutatech` must remain functional and recruiter-focused. Do not break detail page routes.
- Use typed props, semantic elements, stable keys, cleanup for event handlers/observers/Three.js resources, and clear component boundaries.
- Keep the app deployable on its existing deployment platform. Do not commit secrets, change environment variables, or modify deployment settings without a clear need.

## 3D and performance requirements
- Inspect the current GLTF loading path and use the existing model and code where suitable.
- Any browser-only WebGL code must be loaded client-side (for example via the existing No-Ssr pattern or `next/dynamic` with `ssr: false`, if appropriate).
- Show a coherent static/loading fallback while the model loads and a graceful fallback if WebGL/model loading fails. Do not leave an empty black canvas.
- Respect `prefers-reduced-motion`; avoid continuous expensive animation when the user requests reduced motion or the page is not visible.
- Pause or reduce render work when the canvas is offscreen where feasible. Dispose of geometry, materials, renderer, listeners, observers, and animation frames on unmount.
- Ensure the dog can later be swapped for a lynx through a model path/config prop or similarly small change.
- Validate on mobile widths, and avoid causing horizontal overflow or a blocking 3D canvas.

## Working process
- Implement in small, reviewable phases. After each phase, run the narrowest relevant checks.
- Inspect and respect existing scripts. Run available lint/typecheck/tests/build commands where practical; do not invent npm scripts.
- Fix regressions caused by the changes. Report pre-existing failures separately and honestly.
- Check `git diff --check`, inspect `git diff`, and summarize the changed files, design decisions, commands executed, results, and any remaining limitations.
- Do not ask for confirmation for ordinary reversible implementation choices. If an existing fact or asset is ambiguous, inspect the repo and choose the lowest-risk option; flag unresolved uncertainty in the final report.

## Non-goals
- Do not rebuild the portfolio from scratch.
- Do not replace real project detail pages with generic cards linking to `#contact`.
- Do not remove the old experience, recruiter landing page, locale support, theme toggle, or contact options.
- Do not deploy or push to remote automatically.
