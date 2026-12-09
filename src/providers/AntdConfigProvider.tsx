// src/providers/AntdConfigProvider.tsx
import React, { useLayoutEffect, useSyncExternalStore } from "react";
import { StyleProvider } from "@ant-design/cssinjs";
import { ConfigProvider, App as AntdApp, theme as antdTheme } from "antd";
import { readStoredThemePreference, applyAccentColor, applyThemePreference, getAntdThemeConfig, DEFAULT_ACCENT } from "../themeProvider/theme";
import useProfileStore from "../store/useProfileStore";

type ColorScheme = "light" | "dark";

const systemThemeQuery = "(prefers-color-scheme: dark)";

function getColorScheme(): ColorScheme {
  if (typeof document === "undefined") return "light";
  const colorScheme = document.documentElement.dataset.colorScheme;
  if (colorScheme === "dark" || colorScheme === "light") return colorScheme;

  const stored = readStoredThemePreference();
  if (stored === "dark" || stored === "light") return stored;

  return window.matchMedia(systemThemeQuery).matches ? "dark" : "light";
}

function subscribeToColorScheme(onChange: () => void) {
  if (typeof document === "undefined") return () => {};

  const rootObserver = new MutationObserver(onChange);
  rootObserver.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-color-scheme"],
  });

  const systemTheme = window.matchMedia(systemThemeQuery);
  systemTheme.addEventListener("change", onChange);

  return () => {
    rootObserver.disconnect();
    systemTheme.removeEventListener("change", onChange);
  };
}

interface AntdConfigProviderProps {
  children: React.ReactNode;
}

export const AntdConfigProvider: React.FC<AntdConfigProviderProps> = ({
  children,
}) => {
  useLayoutEffect(() => {
    applyThemePreference(readStoredThemePreference());
  }, []);

  const colorScheme = useSyncExternalStore(
    subscribeToColorScheme,
    getColorScheme,
    () => "light",
  );
  const isDark = colorScheme === "dark";

  const rawAccent = useProfileStore((state) => state.appearance.accent);
  const accent = rawAccent || DEFAULT_ACCENT;

  if (typeof document !== "undefined") {
    applyAccentColor(accent);
  }

  const themeConfig = getAntdThemeConfig(isDark);

  return (
    <StyleProvider layer>
      <ConfigProvider
        theme={{
          algorithm: isDark
            ? antdTheme.darkAlgorithm
            : antdTheme.defaultAlgorithm,
          ...themeConfig,
        }}
      >
        <AntdApp>
          {children}
        </AntdApp>
      </ConfigProvider>
    </StyleProvider>
  );
};

export default AntdConfigProvider;
