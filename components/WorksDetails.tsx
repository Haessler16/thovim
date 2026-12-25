import NextLink from 'next/link';
import {
  Heading,
  Box,
  Image,
  Link,
  Badge,
  useColorModeValue,
} from '@chakra-ui/react';
import { ChevronRightIcon } from '@chakra-ui/icons';
import { useTranslation } from '../lib/dictionaries';

export const Title = ({ children }) => {
  const t = useTranslation();

  return (
    <Box>
      <Link
        as={NextLink}
        href="/works"
        color={useColorModeValue('red.600', 'red.300')}
      >
        {t.worksDetails.backToWorks}
      </Link>

      <span>
        &nbsp;
        <ChevronRightIcon />
        &nbsp;
      </span>
      <Heading display="inline-block" as="h3" fontSize={20} mb={4}>
        {children}
      </Heading>
    </Box>
  );
};

export const WorkImage = ({ src, alt, h = 'auto' }) => {
  return (
    <Image borderRadius="lg" w="full" src={src} alt={alt} mb={4} height={h} />
  );
};

export const Meta = ({ children }) => {
  return (
    <Badge colorScheme="green" mr={2}>
      {children}
    </Badge>
  );
};
