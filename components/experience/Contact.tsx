import { Box, Button, Flex, Heading, Link, Text } from '@chakra-ui/react';
import NextLink from 'next/link';
import { useRouter } from 'next/router';

import { ExperienceSection } from './ExperienceSection';
import { MagneticButton } from '../ui/MagneticButton';
import { Reveal } from '../ui/Reveal';
import {
  profile,
  resolveCvLink,
  sectionAnchor,
  sectionIndex,
} from '../../lib/experience/content';
import { useExperienceTranslation } from '../../lib/experience/dictionaries';

/**
 * CONTACT.
 *
 * The statement lives in a pastel CTA panel (lavender → sky → mint) with ink
 * text, so contrast clears AA across the whole panel. Blue stays an accent on
 * the primary button; no white text sits on a pastel surface.
 *
 * The CV and WhatsApp buttons only render when `profile.links` actually holds a
 * URL — both are `null` today, so the section never offers a dead link. Adding
 * the real values in `lib/experience/content.ts` is all it takes for them to
 * appear.
 */
export const Contact = () => {
  const t = useExperienceTranslation();
  const cvLink = resolveCvLink(useRouter().locale);

  return (
    <ExperienceSection
      id={sectionAnchor('contact')}
      index={sectionIndex('contact')}
      title={t.nav.contact}
      lead={t.sections.contact.lead}
      tone="mint"
    >
      <Reveal>
        <Box
          position="relative"
          overflow="hidden"
          borderRadius={{ base: '24px', md: '31px' }}
          px={{ base: 6, md: 14 }}
          py={{ base: 9, md: 14 }}
          bgGradient="linear(135deg, #EFE8FF 0%, #E4F0FF 55%, #E2F7EF 100%)"
          boxShadow="0 18px 40px rgba(23, 99, 214, 0.1)"
          color="osText"
        >
          {/** Concentric outlines: the reference's decorative rings. */}
          <Box
            aria-hidden="true"
            position="absolute"
            width="320px"
            height="320px"
            right="8%"
            top="-210px"
            borderRadius="full"
            border="1px solid"
            borderColor="rgba(16, 45, 72, 0.1)"
            boxShadow="0 0 0 22px rgba(16, 45, 72, 0.035), 0 0 0 48px rgba(16, 45, 72, 0.03)"
            pointerEvents="none"
          />
          <Box
            aria-hidden="true"
            position="absolute"
            width="220px"
            height="220px"
            right="-50px"
            bottom="-180px"
            borderRadius="full"
            border="1px solid"
            borderColor="rgba(16, 45, 72, 0.1)"
            boxShadow="0 0 0 20px rgba(16, 45, 72, 0.03)"
            pointerEvents="none"
          />
          <Box
            aria-hidden="true"
            position="absolute"
            width="260px"
            height="260px"
            left="-90px"
            bottom="-140px"
            borderRadius="full"
            bg="radial-gradient(circle, rgba(82, 230, 189, 0.32), transparent 70%)"
            pointerEvents="none"
          />

          <Flex
            position="relative"
            direction={{ base: 'column', md: 'row' }}
            alignItems={{ md: 'center' }}
            justifyContent="space-between"
            gap={{ base: 7, md: 10 }}
          >
            <Box minW={0} maxW="650px">
              <Flex alignItems="center" gap={2.5}>
                <Box
                  aria-hidden="true"
                  width="20px"
                  height="2px"
                  borderRadius="full"
                  bg="rgba(16, 45, 72, 0.35)"
                />
                <Text
                  fontFamily="mono"
                  fontSize="10px"
                  fontWeight="bold"
                  letterSpacing="0.18em"
                  textTransform="uppercase"
                  color="osAccent"
                >
                  {t.nav.contact}
                </Text>
              </Flex>

              <Heading
                as="h3"
                mt={4}
                fontFamily="heading"
                fontSize={{ base: '2.25rem', md: '3.25rem' }}
                lineHeight="1.05"
                letterSpacing="-0.03em"
                color="osText"
              >
                {t.sections.contact.statement}
              </Heading>

              <Text
                mt={4}
                maxW="510px"
                fontSize="13px"
                lineHeight="1.8"
                color="osTextSecondary"
              >
                {t.sections.contact.lead}
              </Text>

              <Button
                as="a"
                href={`mailto:${profile.links.email}`}
                mt={7}
                bg="#1763D6"
                color="#FFFFFF"
                borderRadius="12px"
                fontFamily="mono"
                fontSize="xs"
                fontWeight="bold"
                letterSpacing="0.16em"
                textTransform="uppercase"
                px={6}
                boxShadow="0 10px 24px rgba(23, 99, 214, 0.22)"
                transition="transform 200ms ease, box-shadow 200ms ease, background-color 200ms ease"
                _hover={{ transform: 'translateY(-2px)', bg: '#1452B8' }}
                _focusVisible={{
                  outline: '3px solid',
                  outlineColor: '#102D48',
                  outlineOffset: '4px',
                }}
              >
                {t.common.email} ↗
              </Button>
            </Box>
          </Flex>
        </Box>
      </Reveal>

      <Reveal delay={0.05}>
        <Flex mt={8} gap={3} flexWrap="wrap" alignItems="center">
          <MagneticButton external href={profile.links.linkedin} variant="outline">
            {t.common.linkedin}
          </MagneticButton>

          <MagneticButton external href={profile.links.github} variant="outline">
            {t.common.github}
          </MagneticButton>

          {cvLink && (
            <MagneticButton external href={cvLink} variant="outline">
              {t.common.cv}
            </MagneticButton>
          )}

          {profile.links.whatsapp && (
            <MagneticButton external href={profile.links.whatsapp} variant="outline">
              {t.common.whatsapp}
            </MagneticButton>
          )}
        </Flex>
      </Reveal>

      <Reveal delay={0.1}>
        <Text mt={6} fontFamily="mono" fontSize="xs" color="osTextMuted">
          {profile.links.email} · {profile.location}
        </Text>
      </Reveal>

      <Reveal delay={0.15}>
        <Flex
          mt={10}
          pt={6}
          gap={6}
          flexWrap="wrap"
          borderTopWidth="1px"
          borderColor="osBorder"
        >
          <Box>
            <Link
              as={NextLink}
              href="/recrutatech"
              fontFamily="mono"
              fontSize="xs"
              letterSpacing="0.12em"
              textTransform="uppercase"
              color="osAccentSoft"
              _hover={{ color: 'osAccent' }}
            >
              {t.shell.quickView} →
            </Link>
            <Text mt={2} fontSize="xs" color="osTextMuted">
              {t.sections.contact.recruiterHint}
            </Text>
          </Box>

          <Box>
            <Link
              as={NextLink}
              href="/classic"
              fontFamily="mono"
              fontSize="xs"
              letterSpacing="0.12em"
              textTransform="uppercase"
              color="osTextSecondary"
              _hover={{ color: 'osAccent' }}
            >
              {t.shell.classicPortfolio} →
            </Link>
            <Text mt={2} fontSize="xs" color="osTextMuted">
              {t.sections.contact.classicHint}
            </Text>
          </Box>
        </Flex>
      </Reveal>
    </ExperienceSection>
  );
};
