import Document, { Html, Head, Main, NextScript } from 'next/document';
import { ColorModeScript } from '@chakra-ui/react';
import { isWorldRoute, legacyTheme, worldTheme } from '../lib/theme';

class MyDocument extends Document {
  static async getInitialProps(ctx) {
    const initialProps = await Document.getInitialProps(ctx);
    return { ...initialProps };
  }

  render() {
    /** Next exposes the active locale to `_document`; fall back to English. */
    const locale =
      (this.props as unknown as { locale?: string }).locale ?? 'en';

    /**
     * Pick the theme (and its initial colour mode) on the server so the first
     * paint matches the route: world pages start light, legacy pages keep
     * their original dark/system choice.
     */
    const page =
      (this.props as unknown as { __NEXT_DATA__?: { page?: string } })
        .__NEXT_DATA__?.page ?? '';
    const isWorld = isWorldRoute(page);
    const initialColorMode = isWorld
      ? worldTheme.config.initialColorMode
      : legacyTheme.config.initialColorMode;

    return (
      <Html lang={locale} suppressHydrationWarning>
        <Head />
        <body data-surface={isWorld ? 'world' : 'legacy'}>
          <ColorModeScript initialColorMode={initialColorMode} />
          <Main />
          <NextScript />
        </body>
      </Html>
    );
  }
}

export default MyDocument;
