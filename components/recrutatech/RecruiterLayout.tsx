import { Box, Container, Flex, Link, Text } from '@chakra-ui/react';
import Head from 'next/head';
import NextLink from 'next/link';
import { useRouter } from 'next/router';
import type { ReactNode } from 'react';

import { LanguageSwitcher } from '../LanguageSwitcher';
import { Led } from '../ui/Glow';
import {
  useWorldFontVariables,
  worldFontClassName,
} from '../experience/WorldFonts';
import {
  experienceLocales,
  useExperienceTranslation,
} from '../../lib/experience/dictionaries';
import { profile } from '../../lib/experience/content';
import { fontStacks } from '../../lib/experience/tokens';

interface RecruiterLayoutProps {
  children: ReactNode;
}

/**
 * Recruiter shell.
 *
 * Deliberately has no navbar, no 3D and no scroll-driven animation: a recruiter
 * arrives from a QR/NFC card and should reach proof and contact within seconds.
 *
 * The body surface comes from the same semantic theme tokens as the
 * experience, so light and dark mode stay consistent without a local
 * JavaScript override.
 */
export const RecruiterLayout = ({ children }: RecruiterLayoutProps) => {
  const t = useExperienceTranslation();
  const router = useRouter();
  const locale = router.locale ?? 'en';

  useWorldFontVariables();

  return (
    <>
      <Head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <title>{t.meta.title}</title>
        <meta name="description" content={t.meta.recruiterDescription} />
        <link rel="icon" href="/h_blue_light.jfif" />
        <meta property="og:title" content={t.meta.title} />
        <meta
          property="og:description"
          content={t.meta.recruiterDescription}
        />
        <meta property="og:type" content="profile" />
        {/* Same approach as the legacy shell: keep <html lang> in sync with
            the active locale without a client-side effect. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `document.documentElement.lang = '${locale}';`,
          }}
        />
      </Head>

      <Box
        className={worldFontClassName}
        style={{ fontFamily: fontStacks.body }}
        bg="osBg"
        color="osText"
        minH="100vh"
        overflowX="hidden"
      >
        <Box
          as="a"
          href="#recruiter-content"
          position="absolute"
          left="-9999px"
          top={2}
          zIndex={20}
          px={4}
          py={2}
          bg="osElevated"
          color="osText"
          borderWidth="1px"
          borderColor="osAccent"
          borderRadius="md"
          fontFamily="mono"
          fontSize="xs"
          _focus={{
            left: 4,
            outline: '2px solid',
            outlineColor: 'osAccent',
            outlineOffset: '2px',
          }}
        >
          {t.shell.skipToContent}
        </Box>

        <Box
          as="header"
          borderBottomWidth="1px"
          borderColor="osBorder"
          bg="osSurface"
        >
          <Container
            maxW="1080px"
            py={4}
            display="flex"
            alignItems="center"
            justifyContent="space-between"
            gap={4}
            flexWrap="wrap"
          >
            <Flex alignItems="center" gap={3} minW={0}>
              <Text
                fontFamily="mono"
                fontSize="sm"
                letterSpacing="0.18em"
                color="osText"
              >
                {t.system.name}
              </Text>

              <Text
                fontFamily="mono"
                fontSize="xs"
                letterSpacing="0.14em"
                color="osTextMuted"
                display={{ base: 'none', sm: 'block' }}
              >
                {t.recruiter.sceneTitle}
              </Text>

              <Flex alignItems="center" gap={2}>
                <Led />
                <Text
                  fontFamily="mono"
                  fontSize="xs"
                  letterSpacing="0.14em"
                  color="osAccent"
                >
                  {t.system.status}
                </Text>
              </Flex>
            </Flex>

            <Flex alignItems="center" gap={4}>
              <LanguageSwitcher
                locales={experienceLocales}
                size="xs"
                variant="outline"
                ariaLabel={t.shell.language}
                tone="world"
              />

              <Link
                as={NextLink}
                href="/classic"
                /* Visible on every breakpoint, including mobile. */
                display="inline-block"
                fontFamily="mono"
                fontSize={{ base: '10px', sm: 'xs' }}
                letterSpacing="0.14em"
                textTransform="uppercase"
                color="osTextMuted"
                whiteSpace="nowrap"
                _hover={{ color: 'osAccent' }}
                _focusVisible={{
                  outline: '3px solid',
                  outlineColor: 'osAccent',
                  outlineOffset: '4px',
                }}
              >
                {t.shell.classicPortfolio}
              </Link>

              <Link
                as={NextLink}
                href="/"
                display={{ base: 'none', md: 'inline-block' }}
                fontFamily="mono"
                fontSize="xs"
                letterSpacing="0.14em"
                textTransform="uppercase"
                color="osAccentSoft"
                _hover={{ color: 'osAccent' }}
              >
                {t.recruiter.exploreFull}
              </Link>
            </Flex>
          </Container>
        </Box>

        <Box as="main" id="recruiter-content">
          {children}
        </Box>

        <Box as="footer" borderTopWidth="1px" borderColor="osBorder" py={8}>
          <Container maxW="1080px">
            <Flex
              direction={{ base: 'column', sm: 'row' }}
              gap={4}
              alignItems={{ sm: 'center' }}
              justifyContent="space-between"
            >
              <Text fontFamily="mono" fontSize="xs" color="osTextMuted">
                {profile.name} · {profile.location}
              </Text>

              <Link
                as={NextLink}
                href="/classic"
                fontFamily="mono"
                fontSize="xs"
                letterSpacing="0.12em"
                textTransform="uppercase"
                color="osTextMuted"
                _hover={{ color: 'osAccent' }}
                _focusVisible={{
                  outline: '3px solid',
                  outlineColor: 'osAccent',
                  outlineOffset: '4px',
                }}
              >
                {t.shell.classicPortfolio}
              </Link>
            </Flex>
          </Container>
        </Box>
      </Box>
    </>
  );
};
