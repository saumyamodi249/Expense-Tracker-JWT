// src/themeProvider/theme.ts
export type ThemePreference = "light" | "dark" | "system";

export const THEME_STORAGE_KEY = "hexacoder-theme";
export const THEME_CHANGE_EVENT = "hexacoder-theme-change";
const ACCENT_STORAGE_KEY = "hexacoder-accent";
export const SYSTEM_THEME_QUERY = "(prefers-color-scheme: dark)";

export const DEFAULT_ACCENT = "charcoal";

interface AccentColorOption {
  name: string;
  id: string;
}

export const ACCENT_PALETTE: AccentColorOption[] = [
  { name: "Charcoal", id: "charcoal" },
  { name: "Blue", id: "blue" },
  { name: "Indigo", id: "indigo" },
  { name: "Purple", id: "purple" },
  { name: "Rose", id: "rose" },
  { name: "Crimson", id: "crimson" },
  { name: "Orange", id: "orange" },
  { name: "Amber", id: "amber" },
  { name: "Teal", id: "teal" },
  { name: "Green", id: "green" },
];

function resolveThemeColor(
  varName: string,
  isDark: boolean,
  fallback: string,
): string {
  if (typeof window === "undefined" || typeof document === "undefined") {
    return fallback;
  }
  const raw = getComputedStyle(document.documentElement)
    .getPropertyValue(varName)
    .trim();
  if (!raw) return fallback;
  const match = raw.match(/^light-dark\(\s*([^,]+)\s*,\s*([^)]+)\s*\)$/i);
  if (match) return (isDark ? match[2] : match[1]).trim();
  return raw;
}

export function getAntdThemeConfig(isDark?: boolean) {
  const dark = Boolean(isDark);
  const primaryColor = resolveThemeColor(
    "--theme-color-primary",
    dark,
    dark ? "#525a68" : "#2d3139",
  );

  return {
    token: {
      colorPrimary: primaryColor,
      colorTextBase: "var(--theme-color-font)",
      colorText: "var(--theme-color-font)",
      colorTextSecondary: "var(--theme-color-font-secondary)",
      colorTextTertiary: "var(--theme-color-font-tertiary)",
      colorTextQuaternary: "var(--theme-color-font-secondary)",
      colorTextPlaceholder: "var(--theme-color-font-secondary)",
      colorTextDescription: "var(--theme-color-font-secondary)",
      colorBgBase: "var(--theme-color-background)",
      colorBgLayout: "var(--theme-color-background)",
      colorBgContainer: "var(--theme-color-sidebar)",
      colorBgElevated: "var(--theme-color-modal-bg)",
      colorBorder: "var(--theme-color-border)",
      colorBorderSecondary: "var(--theme-color-border-secondary)",
      borderRadius: 16,
      fontFamily:
        "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    },
    components: {
      Modal: {
        contentBg: "var(--theme-color-modal-bg)",
        headerBg: "var(--theme-color-modal-bg)",
        titleColor: "var(--theme-color-font)",
        borderRadiusLG: 20,
      },
      Input: {
        colorBgContainer: "var(--theme-color-modal-input)",
        colorText: "var(--theme-color-font)",
        colorTextPlaceholder: "var(--theme-color-font-secondary)",
        colorBorder: "var(--theme-color-border)",
        activeBorderColor: "var(--theme-color-border)",
        hoverBorderColor: "var(--theme-color-border)",
        activeShadow: "none",
      },
      InputNumber: {
        colorBgContainer: "var(--theme-color-modal-input)",
        colorText: "var(--theme-color-font)",
        colorTextPlaceholder: "var(--theme-color-font-secondary)",
        colorBorder: "var(--theme-color-border)",
        activeBorderColor: "var(--theme-color-border)",
        hoverBorderColor: "var(--theme-color-border)",
        activeShadow: "none",
      },
      DatePicker: {
        colorBgContainer: "var(--theme-color-modal-input)",
        colorText: "var(--theme-color-font)",
        colorTextPlaceholder: "var(--theme-color-font-secondary)",
        colorBorder: "var(--theme-color-border)",
        activeBorderColor: "var(--theme-color-border)",
        hoverBorderColor: "var(--theme-color-border)",
        activeShadow: "none",
        controlHeight: 42,
        borderRadius: 12,
      },
      Segmented: {
        itemSelectedBg: "var(--theme-color-primary)",
        itemSelectedColor: "var(--theme-color-on-brand)",
      },
      Divider: {
        marginLG: 0,
        colorSplit: "var(--theme-color-border)",
      },
      Select: {
        colorBgContainer: "var(--theme-color-modal-input)",
        colorText: "var(--theme-color-font)",
        colorBorder: "var(--theme-color-border)",
        activeBorderColor: "var(--theme-color-border)",
        hoverBorderColor: "var(--theme-color-border)",
        activeOutlineColor: "transparent",
        colorIcon: "var(--theme-color-font-secondary)",
        optionSelectedBg: primaryColor,
        optionSelectedColor: "#ffffff",
        optionActiveBg: `${primaryColor}24`,
        colorBgElevated: "var(--theme-color-modal-bg)",
        controlHeight: 42,
        borderRadius: 12,
      },
      Tabs: {
        itemColor: "var(--theme-color-font-secondary)",
        itemSelectedColor: "var(--theme-color-font)",
        itemHoverColor: "var(--theme-color-primary)",
        itemActiveColor: "var(--theme-color-primary)",
        inkBarColor: "var(--theme-color-primary)",
        titleFontSize: 15,
      },
      Table: {
        colorBgContainer: "var(--theme-color-sidebar)",
        headerBg: "var(--theme-color-sidebar)",
        headerColor: "var(--theme-color-font-secondary)",
        headerSplitColor: "transparent",
        rowHoverBg:
          "color-mix(in srgb, var(--theme-color-primary) 8%, var(--theme-color-sidebar))",
        borderColor: "var(--theme-color-border)",
        colorText: "var(--theme-color-font)",
      },
      Pagination: {
        itemActiveBg: "var(--theme-color-sidebar)",
        colorPrimary: primaryColor,
        colorPrimaryHover: primaryColor,
        borderRadius: 8,
      },
    },
  };
}

function normalizeThemePreference(
  value: string | null | undefined,
): ThemePreference {
  return value === "light" || value === "dark" ? value : "system";
}

/** Reads the saved preference, falling back to the system theme. */
export function readStoredThemePreference(): ThemePreference {
  try {
    return normalizeThemePreference(localStorage.getItem(THEME_STORAGE_KEY));
  } catch {
    return "system";
  }
}

/** Returns the current preference from the document. Used only in the browser. */
export function getThemePreference(): ThemePreference {
  return normalizeThemePreference(document.documentElement.dataset.theme);
}

export function applyAccentColor(accentId: string): void {
  if (typeof document === "undefined" || !accentId) return;
  const root = document.documentElement;
  const isHex = /^#[0-9a-f]{6}$/i.test(accentId.trim());

  if (isHex) {
    const hex = accentId.trim().toLowerCase();
    root.dataset.accent = "custom";
    root.style.setProperty("--theme-color-primary", hex);
    root.style.setProperty("--theme-color-primary-hover", hex);
    try {
      localStorage.setItem(ACCENT_STORAGE_KEY, hex);
    } catch {
      // Ignore storage errors when localStorage is unavailable.
    }
    return;
  }

  const isValid = ACCENT_PALETTE.some((a) => a.id === accentId);
  const id = isValid ? accentId : DEFAULT_ACCENT;
  root.style.removeProperty("--theme-color-primary");
  root.style.removeProperty("--theme-color-primary-hover");
  root.dataset.accent = id;

  try {
    localStorage.setItem(ACCENT_STORAGE_KEY, id);
  } catch {
    // Ignore storage errors when localStorage is unavailable.
  }
}

/** Applies the preference, resolving system mode to the current device setting. */
export function applyThemePreference(preference: ThemePreference): void {
  const root = document.documentElement;
  const isDark =
    preference === "dark" ||
    (preference === "system" && window.matchMedia(SYSTEM_THEME_QUERY).matches);

  root.dataset.theme = preference;
  root.dataset.colorScheme = isDark ? "dark" : "light";
  root.classList.toggle("scheme-dark", isDark);
  root.classList.toggle("scheme-light", !isDark);
  root.classList.remove("scheme-light-dark");
}

/** Applies and saves a selection, then notifies theme controls on this page. */
export function setThemePreference(preference: ThemePreference): void {
  applyThemePreference(preference);

  try {
    localStorage.setItem(THEME_STORAGE_KEY, preference);
  } catch {
    // Theme switching still works when browser storage is unavailable.
  }

  window.dispatchEvent(new Event(THEME_CHANGE_EVENT));
}
