import React, { useSyncExternalStore } from 'react';
import { ClerkProvider as BaseClerkProvider } from '@clerk/react';
import { dark } from '@clerk/themes';
import {
  readStoredThemePreference,
  SYSTEM_THEME_QUERY,
} from '../themeProvider/theme';

const PUBLISHABLE_KEY = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY;

if (!PUBLISHABLE_KEY) {
  throw new Error(
    'Missing Publishable Key: Please set VITE_CLERK_PUBLISHABLE_KEY in .env'
  );
}

function getIsDark(): boolean {
  if (typeof document === 'undefined') return false;
  const scheme = document.documentElement.dataset.colorScheme;
  if (scheme === 'dark' || scheme === 'light') return scheme === 'dark';
  const stored = readStoredThemePreference();
  if (stored === 'dark' || stored === 'light') return stored === 'dark';
  return window.matchMedia(SYSTEM_THEME_QUERY).matches;
}

function subscribeTheme(onChange: () => void) {
  if (typeof document === 'undefined') return () => {};
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['data-color-scheme'],
  });
  const media = window.matchMedia(SYSTEM_THEME_QUERY);
  media.addEventListener('change', onChange);
  return () => {
    observer.disconnect();
    media.removeEventListener('change', onChange);
  };
}

export const ClerkProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const isDark = useSyncExternalStore(subscribeTheme, getIsDark, () => false);

  return (
    <BaseClerkProvider
      publishableKey={PUBLISHABLE_KEY}
      signInUrl="/signin"
      signUpUrl="/signup"
      signInFallbackRedirectUrl="/categories"
      signUpFallbackRedirectUrl="/categories"
      appearance={{
        theme: isDark ? dark : undefined,
        variables: {
          colorPrimary: isDark ? '#ffffff' : '#2d3139',
          colorPrimaryForeground: isDark ? '#111111' : '#ffffff',
          colorBackground: isDark ? '#111111' : '#FAF7F2',
          colorForeground: isDark ? '#FFFFFF' : '#2A2521',
          colorRing: 'transparent',
          borderRadius: '12px',
        },
        elements: {
          formFieldInput: {
            '&:focus': {
              outline: 'none',
            },
          },
        },
      }}
    >
      {children}
    </BaseClerkProvider>
  );
};

export default ClerkProvider;
