import { AnimatePresence, motion } from 'framer-motion';
import { IconButton, useColorMode, useColorModeValue } from '@chakra-ui/react';
import { SunIcon, MoonIcon } from '@chakra-ui/icons';
import React from 'react';

export const ThemeToggleButton = ({
  label = 'Toggle Theme',
}: {
  /** Accessible name. The experience layer passes a localized one. */
  label?: string;
} = {}) => {
  const { toggleColorMode } = useColorMode();
  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        style={{ display: 'inline-block' }}
        key={useColorModeValue('light', 'dark')}
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 20, opacity: 0 }}
        transition={{ duration: 0.2 }}
      >
        <IconButton
          aria-label={label}
          colorScheme="blue"
          variant="outline"
          borderColor="osBorder"
          color="osText"
          _hover={{ borderColor: 'osAccent', color: 'osAccent' }}
          _focusVisible={{
            boxShadow: '0 0 0 3px rgba(35, 120, 255, 0.4)',
            outline: 'none',
          }}
          icon={useColorModeValue(<MoonIcon />, <SunIcon />)}
          onClick={toggleColorMode}
        ></IconButton>
      </motion.div>
    </AnimatePresence>
  );
};
