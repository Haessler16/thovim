import '../styles/globals.css';
import type { AppProps } from 'next/app';

import { ChakraProvider } from '@chakra-ui/react';
import { LegacyLayout } from '../components/legacy/LegacyLayout';

import { Fonts } from '../components/Fonts';
import { isWorldRoute, legacyTheme, worldTheme } from '../lib/theme';

import { AnimatePresence } from 'framer-motion';
import { useEffect } from 'react';
import type { PageWithLayout } from '../lib/layout';

function MyApp({ Component, pageProps, router }: AppProps) {
  const page = <Component {...pageProps} />;

  /**
   * Page-level layouts.
   *
   * Legacy routes do not export `getLayout`, so they keep rendering inside
   * `LegacyLayout` -> `layouts/Main.tsx` with the exact same element tree
   * (Navbar, VoxelDog, AnimatePresence) as before.
   *
   * The HAESSLER WORLD routes (`/` and `/recrutatech`) export their own
   * `getLayout` and take over the full viewport without the legacy chrome.
   */
  const getLayout = (Component as unknown as PageWithLayout).getLayout;

  /**
   * Theme selection follows both the route and the layout: only world routes
   * with their own layout get the Pastel + Light + Technical theme. Everything
   * else keeps `legacyTheme`, so `/classic` and the old pages do not change.
   */
  const isWorld = Boolean(getLayout) && isWorldRoute(router.pathname);

  /**
   * `_document` writes the initial `data-surface` on <body>; this keeps it in
   * sync during client-side navigation. World global CSS is scoped to
   * `body[data-surface="world"]`, so it can never reach a legacy route. We do
   * not use `data-theme`: Chakra owns that attribute for light/dark tokens.
   *
   * World fonts are imported only by the world layouts
   * (`components/experience/WorldFonts.tsx`), never from `_app`, so legacy
   * pages do not preload or download Manrope / JetBrains Mono.
   */
  useEffect(() => {
    document.body.dataset.surface = isWorld ? 'world' : 'legacy';
  }, [isWorld]);

  const content = getLayout ? (
    getLayout(page)
  ) : (
    <LegacyLayout router={router} locale={router.locale ?? 'en'}>
      <AnimatePresence mode="wait" initial={true}>
        {page}
      </AnimatePresence>
    </LegacyLayout>
  );

  return (
    <ChakraProvider theme={isWorld ? worldTheme : legacyTheme}>
      {!isWorld && <Fonts />}
      {content}
    </ChakraProvider>
  );
}
export default MyApp;
