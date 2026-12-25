/**
 * Legacy font loader: M PLUS Rounded 1c for `/classic` and the old pages.
 *
 * It used to be a styled-jsx block, but `styled-jsx` is not a direct
 * dependency and Next 16's Turbopack build warned it could not resolve
 * `styled-jsx/style.js`. A plain <style> tag injects the same @import with no
 * new dependency and no change for legacy routes. World routes use
 * `next/font` (`lib/fonts.ts`) instead and never render this component.
 */
export const Fonts = () => (
  <style
    dangerouslySetInnerHTML={{
      __html:
        "@import url('https://fonts.googleapis.com/css2?family=M+PLUS+Rounded+1c:wght@300;700&display=swap');",
    }}
  />
);
