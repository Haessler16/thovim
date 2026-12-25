import {
  Box,
  Button,
  Container,
  Flex,
  Link,
  Text,
  useColorModeValue,
} from '@chakra-ui/react';
import { useReducedMotion } from 'framer-motion';
import NextLink from 'next/link';
import { useEffect, useState, type MouseEvent, type ReactNode } from 'react';

import { LanguageSwitcher } from '../LanguageSwitcher';
import { ThemeToggleButton } from '../ThemeToggleButton';
import { Led } from '../ui/Glow';
import { experienceSections } from '../../lib/experience/content';
import {
  experienceLocales,
  useExperienceTranslation,
} from '../../lib/experience/dictionaries';

/**
 * HAESSLER WORLD navigation.
 *
 * Reference-shaped: a sticky glass bar with the brand mark on the left, the
 * section anchors in the middle and the two controls a visitor always needs —
 * language and theme — plus the quick view and a way out to the classic
 * portfolio. The scroll-spy and the anchor behaviour are unchanged; only the
 * arrangement follows the approved design.
 *
 * On small screens the anchors move to their own horizontally scrolling row
 * instead of collapsing into a hamburger: one tap beats two, and there is no
 * drawer state to manage.
 */
export const SystemNavigation = () => {
  const t = useExperienceTranslation();
  const shouldReduceMotion = useReducedMotion();
  const [activeAnchor, setActiveAnchor] = useState<string | null>(null);
  const barBg = useColorModeValue(
    'rgba(251, 248, 246, 0.82)',
    'rgba(18, 22, 32, 0.85)'
  );

  /**
   * Scroll-spy over the section anchors. Read-only observation of the DOM the
   * page already renders, so nothing is duplicated for the sake of the nav.
   */
  useEffect(() => {
    const elements = experienceSections
      .map((section) => document.getElementById(section.anchor))
      .filter((element): element is HTMLElement => element !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const [mostVisible] = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (mostVisible) setActiveAnchor(mostVisible.target.id);
      },
      { rootMargin: '-45% 0px -45% 0px', threshold: [0, 0.2, 0.6] }
    );

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  const handleAnchorClick = (
    event: MouseEvent<HTMLAnchorElement>,
    anchor: string
  ) => {
    const target = document.getElementById(anchor);

    // No JS target (or middle click): let the browser follow the real anchor.
    if (!target || event.metaKey || event.ctrlKey) return;

    event.preventDefault();
    target.scrollIntoView({
      behavior: shouldReduceMotion ? 'auto' : 'smooth',
      block: 'start',
    });

    // Keep the URL shareable without triggering a second jump.
    window.history.replaceState(null, '', `#${anchor}`);
    setActiveAnchor(anchor);
  };

  /** One anchor row, reused by the inline (md+) and scrolling (mobile) bars. */
  const anchorLinks = (): ReactNode =>
    experienceSections.map((section) => {
      const isActive = activeAnchor === section.anchor;

      return (
        <Link
          key={section.id}
          as={NextLink}
          href={`/#${section.anchor}`}
          onClick={(event) => handleAnchorClick(event, section.anchor)}
          display="flex"
          alignItems="baseline"
          gap={2}
          flexShrink={0}
          fontFamily="mono"
          fontSize="xs"
          letterSpacing="0.16em"
          textTransform="uppercase"
          whiteSpace="nowrap"
          color={isActive ? 'osAccent' : 'osTextSecondary'}
          borderBottomWidth="2px"
          borderColor={isActive ? 'osLime' : 'transparent'}
          pb={1}
          _hover={{ color: 'osAccent', borderColor: 'osLime' }}
          _focusVisible={{
            outline: '3px solid',
            outlineColor: 'osAccent',
            outlineOffset: '4px',
          }}
        >
          <Text as="span" color={isActive ? 'osAccent' : 'osTextMuted'}>
            {section.index}
          </Text>
          {t.nav[section.id]}
        </Link>
      );
    });

  return (
    <Box
      as="header"
      position="sticky"
      top={0}
      zIndex={30}
      bg={barBg}
      backdropFilter="blur(18px)"
      borderBottomWidth="1px"
      borderColor="osBorder"
    >
      <Container maxW="1240px" px={{ base: 4, md: 8 }} py={{ base: 2.5, md: 3 }}>
        <Flex alignItems="center" justifyContent="space-between" gap={4}>
          <Flex alignItems="center" gap={3} flexShrink={0} minW={0}>
            <Link
              as={NextLink}
              href="/"
              aria-label={t.system.name}
              display="flex"
              alignItems="center"
              gap={2.5}
              _focusVisible={{
                outline: '3px solid',
                outlineColor: 'osAccent',
                outlineOffset: '4px',
                borderRadius: '12px',
              }}
            >
              {/**
               * Brand mark: the one place the full blue → mint → lime ramp is
               * allowed to run in a single element.
               */}
              <Box
                aria-hidden="true"
                display="grid"
                placeItems="center"
                boxSize={{ base: '32px', sm: '35px' }}
                borderRadius="12px"
                bgGradient="linear(135deg, #1763D6 0%, #1452B8 100%)"
                transform="rotate(-7deg)"
                boxShadow="0 6px 16px rgba(23, 99, 214, 0.22)"
                color="#FFFFFF"
                fontFamily="heading"
                fontWeight="bold"
                fontSize="18px"
                lineHeight={1}
              >
                H
              </Box>

              <Box display={{ base: 'none', sm: 'block' }} minW={0}>
                <Text
                  fontWeight="bold"
                  fontSize="sm"
                  letterSpacing="-0.04em"
                  color="osText"
                  whiteSpace="nowrap"
                >
                  {t.system.name}
                </Text>
                <Text
                  fontFamily="mono"
                  fontSize="8px"
                  letterSpacing="0.2em"
                  textTransform="uppercase"
                  color="osTextMuted"
                  whiteSpace="nowrap"
                >
                  {t.system.domains.join(' · ')}
                </Text>
              </Box>
            </Link>

            <Flex
              alignItems="center"
              gap={2}
              display={{ base: 'none', xl: 'flex' }}
            >
              <Led />
              <Text
                fontFamily="mono"
                fontSize="xs"
                letterSpacing="0.14em"
                color="osMint"
                whiteSpace="nowrap"
              >
                {t.system.status}
              </Text>
            </Flex>
          </Flex>

          <Flex
            as="nav"
            aria-label={t.system.name}
            gap={{ md: 5, lg: 7 }}
            overflowX="auto"
            flex={1}
            minW={0}
            display={{ base: 'none', md: 'flex' }}
            px={2}
            sx={{ scrollbarWidth: 'none', '&::-webkit-scrollbar': { display: 'none' } }}
          >
            {anchorLinks()}
          </Flex>

          <Flex alignItems="center" gap={{ base: 2, md: 3 }} flexShrink={0}>
            <LanguageSwitcher
              locales={experienceLocales}
              size="xs"
              variant="ghost"
              ariaLabel={t.shell.language}
              tone="world"
            />

            <ThemeToggleButton label={t.shell.toggleTheme} tone="world" />

            <Button
              size="xs"
              variant="outline"
              borderColor="osBorder"
              color="osText"
              borderRadius="13px"
              fontFamily="mono"
              fontSize="xs"
              letterSpacing="0.14em"
              textTransform="uppercase"
              display={{ base: 'none', sm: 'inline-flex' }}
              _hover={{ borderColor: 'osAccent', color: 'osAccent' }}
              _focusVisible={{
                outline: '3px solid',
                outlineColor: 'osAccent',
                outlineOffset: '4px',
              }}
              onClick={() =>
                window.dispatchEvent(new CustomEvent('haessler:quick-view'))
              }
            >
              {t.shell.quickView}
            </Button>

            <Link
              as={NextLink}
              href="/classic"
              fontFamily="mono"
              fontSize={{ base: '10px', sm: 'xs' }}
              letterSpacing="0.14em"
              textTransform="uppercase"
              color="osTextMuted"
              whiteSpace="nowrap"
              /* Always visible, including on mobile. */
              display="inline"
              flexShrink={0}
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
        </Flex>

        {/* Anchors keep their own row on small screens: always visible, no drawer. */}
        <Flex
          as="nav"
          aria-label={t.system.name}
          gap={5}
          overflowX="auto"
          display={{ base: 'flex', md: 'none' }}
          pt={2.5}
          pb={1}
          sx={{ scrollbarWidth: 'none', '&::-webkit-scrollbar': { display: 'none' } }}
        >
          {anchorLinks()}
        </Flex>
      </Container>
    </Box>
  );
};
