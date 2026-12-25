import { Box, Container, Flex, Heading, Text } from '@chakra-ui/react';

import { MagneticButton } from '../ui/MagneticButton';
import { useExperienceTranslation } from '../../lib/experience/dictionaries';
import { profile } from '../../lib/experience/content';
import { getVerifiedMetric } from '../../lib/experience/metrics';
import type { RecruiterSource } from '../../lib/experience/content';

interface RecruiterHeroProps {
  /** Populated from ?source=qr|nfc on the physical networking card. */
  source: RecruiterSource | null;
}

export const RecruiterHero = ({ source }: RecruiterHeroProps) => {
  const t = useExperienceTranslation();
  const yearsMetric = getVerifiedMetric('years');

  const sourceNote =
    source === 'nfc'
      ? t.recruiter.sourceNfc
      : source === 'qr'
        ? t.recruiter.sourceQr
        : null;

  return (
    <Box
      as="section"
      position="relative"
      overflow="hidden"
      borderBottomWidth="1px"
      borderColor="osBorder"
      bg="osBg"
    >
      <Box
        aria-hidden="true"
        position="absolute"
        top="-160px"
        right="-8%"
        boxSize={{ base: '300px', md: '480px' }}
        borderRadius="full"
        bg="radial-gradient(circle, rgba(82, 230, 189, 0.26), rgba(82, 230, 189, 0) 68%)"
        pointerEvents="none"
      />
      <Box
        aria-hidden="true"
        position="absolute"
        top="-140px"
        left="-10%"
        boxSize={{ base: '280px', md: '420px' }}
        borderRadius="full"
        bg="radial-gradient(circle, rgba(23, 99, 214, 0.16), rgba(23, 99, 214, 0) 70%)"
        pointerEvents="none"
      />
      <Box
        aria-hidden="true"
        position="absolute"
        inset={0}
        className="os-grid-bg"
        opacity={0.6}
      />

      {/* Fades the grid back into the page background so it never competes. */}
      <Box
        aria-hidden="true"
        position="absolute"
        inset={0}
        bgGradient="linear(to bottom, transparent 35%, osBg)"
      />

      <Container
        position="relative"
        maxW="1080px"
        pt={{ base: 12, md: 20 }}
        pb={{ base: 10, md: 16 }}
      >
        <Text
          fontFamily="mono"
          fontSize="xs"
          letterSpacing="0.24em"
          textTransform="uppercase"
          color="osMint"
        >
          {t.recruiter.sceneTitle}
        </Text>

        <Text
          mt={4}
          fontFamily="mono"
          fontSize={{ base: 'sm', md: 'md' }}
          letterSpacing="0.06em"
          color="osTextSecondary"
        >
          {t.recruiter.eyebrow}
        </Text>

        <Heading
          as="h1"
          mt={5}
          fontFamily="heading"
          fontSize={{ base: '4xl', md: '6xl' }}
          lineHeight="1"
          letterSpacing="-0.02em"
          color="osText"
        >
          {profile.name}
        </Heading>

        <Text mt={4} fontSize={{ base: 'lg', md: 'xl' }} color="osTextSecondary">
          {t.role.fullstackMobile}
        </Text>

        <Flex
          mt={5}
          gap={3}
          alignItems="center"
          flexWrap="wrap"
          fontFamily="mono"
          fontSize="xs"
          letterSpacing="0.16em"
          textTransform="uppercase"
          color="osTextMuted"
        >
          {yearsMetric && (
            <>
              <Text color="osText">
                {yearsMetric.value} {t.common.years}
              </Text>
              <Text aria-hidden="true">{t.recruiter.metaSeparator}</Text>
            </>
          )}
          <Text>{profile.location}</Text>
        </Flex>

        <Flex mt={9} gap={3} flexWrap="wrap">
          <MagneticButton external href={`mailto:${profile.links.email}`}>
            {t.common.email}
          </MagneticButton>

          <MagneticButton external href={profile.links.linkedin} variant="outline">
            {t.common.linkedin}
          </MagneticButton>

          <MagneticButton external href={profile.links.github} variant="outline">
            {t.common.github}
          </MagneticButton>
        </Flex>

        {sourceNote && (
          <Text mt={5} fontFamily="mono" fontSize="xs" color="osTextMuted">
            {sourceNote}
          </Text>
        )}
      </Container>
    </Box>
  );
};
