import { AnimatePresence, motion } from 'framer-motion';
import { IconButton, useColorMode, useColorModeValue } from '@chakra-ui/react';
import { SunIcon, MoonIcon } from '@chakra-ui/icons';
import React from 'react';

export const ThemeToggleButton = ({
  label = 'Toggle Theme',
  tone = 'legacy',
}: {
  /** Accessible name. The experience layer passes a localized one. */
  label?: string;
  /**
   * 'world' uses the HAESSLER WORLD tokens. 'legacy' keeps the original
   * purple/orange button so the classic site does not change.
   */
  tone?: 'legacy' | 'world';
} = {}) => {
  const { toggleColorMode } = useColorMode();
  const legacyScheme = useColorModeValue('purple', 'orange');
  const isWorld = tone === 'world';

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
          colorScheme={isWorld ? 'blue' : legacyScheme}
          {...(isWorld
            ? {
                variant: 'outline',
                borderColor: 'osBorder',
                color: 'osText',
                _hover: { borderColor: 'osAccent', color: 'osAccent' },
                _focusVisible: {
                  outline: '3px solid',
                  outlineColor: 'osAccent',
                  outlineOffset: '4px',
                  boxShadow: 'none',
                },
              }
            : {})}
          icon={useColorModeValue(<MoonIcon />, <SunIcon />)}
          onClick={toggleColorMode}
        ></IconButton>
      </motion.div>
    </AnimatePresence>
  );
};
