import { useState } from 'react';
import { useRouter } from 'next/router';

import {
  Button,
  Menu,
  MenuButton,
  MenuItem,
  MenuList,
  Text,
} from '@chakra-ui/react';
import { ChevronDownIcon } from '@chakra-ui/icons';

import { locales, localeNames, defaultLocale, Locale } from '../lib/i18n';

interface LanguageSwitcherProps {
  /**
   * Optional subset of locales. Both the legacy pages and the HAESSLER WORLD
   * layer offer all three by default; callers may still pass a subset.
   */
  locales?: Locale[];
  size?: 'sm' | 'xs';
  variant?: 'outline' | 'ghost';
  /** Accessible name. Localized by the experience layer. */
  ariaLabel?: string;
  /** 'world' tints the active item with the world tokens; legacy keeps its own. */
  tone?: 'legacy' | 'world';
}

const flagByLocale: Record<Locale, string> = {
  en: '🇺🇸',
  es: '🇪🇸',
  pt: '🇧🇷',
};

/** Persists the chosen locale for Next.js automatic locale detection. */
const setLocaleCookie = (nextLocale: Locale) => {
  document.cookie = `NEXT_LOCALE=${nextLocale}; path=/; max-age=31536000; samesite=lax`;
};

export const LanguageSwitcher = ({
  locales: availableLocales,
  size = 'sm',
  variant = 'outline',
  ariaLabel = 'Change language',
  tone = 'legacy',
}: LanguageSwitcherProps = {}) => {
  const router = useRouter();
  const { locale, pathname, asPath, query } = router;
  const [isChanging, setIsChanging] = useState(false);
  const activeItemBg = tone === 'world' ? 'osAccentTint' : 'whiteAlpha.200';

  const changeLocale = (nextLocale: Locale) => {
    if (nextLocale === locale || isChanging) return;
    setIsChanging(true);
    setLocaleCookie(nextLocale);
    router.push({ pathname, query }, asPath, { locale: nextLocale });
  };

  const offeredLocales = availableLocales?.length ? availableLocales : locales;
  const activeLocale = (locale ?? defaultLocale) as Locale;

  /**
   * Show one of the offered locales. All current surfaces offer EN/ES/PT, but
   * if a caller passes a subset and the visitor is on a locale outside it, the
   * first offered locale is highlighted instead of one that is not shown.
   */
  const current: Locale = offeredLocales.includes(activeLocale)
    ? activeLocale
    : offeredLocales[0];

  return (
    <Menu isLazy={true}>
      <MenuButton
        as={Button}
        size={size}
        variant={variant}
        rightIcon={<ChevronDownIcon />}
        aria-label={ariaLabel}
      >
        <Text as="span" fontSize="sm">
          {flagByLocale[current]} {current.toUpperCase()}
        </Text>
      </MenuButton>

      <MenuList>
        {offeredLocales.map((loc) => (
          <MenuItem
            key={loc}
            onClick={() => changeLocale(loc)}
            bg={loc === current ? activeItemBg : undefined}
          >
            <Text mr={2}>{flagByLocale[loc]}</Text>
            {localeNames[loc]}
            {loc === current && <Text as="span" ml={2}>✓</Text>}
          </MenuItem>
        ))}
      </MenuList>
    </Menu>
  );
};
