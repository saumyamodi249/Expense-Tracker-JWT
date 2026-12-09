import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type {
  AccountSettings,
  AppearanceSettings,
  ProfileTabKey,
} from "../types/profiletypes";
import { formatNameCase } from "../component/Profile/utils/profileCalculations";
import Currency from "../component/Profile/utils/Currency";
import { ACCENT_PALETTE } from "../themeProvider/theme";

interface ProfileStore {
  account: AccountSettings;
  appearance: AppearanceSettings;
  activeTab: ProfileTabKey;
  removeModalOpen: boolean;

  updateAccount: (data: Partial<AccountSettings>) => void;
  updateAppearance: (data: Partial<AppearanceSettings>) => void;
  setActiveTab: (tab: ProfileTabKey) => void;
  openRemoveModal: () => void;
  closeRemoveModal: () => void;
}

const normalizeCurrency = (value: unknown): string =>
  Currency.normalizeCurrencyCode(typeof value === "string" ? value : "");

const normalizeAccent = (value: unknown): string => {
  const raw = typeof value === "string" ? value.trim().toLowerCase() : "";
  if (/^#[0-9a-f]{6}$/i.test(raw)) return raw;
  if (ACCENT_PALETTE.some((item) => item.id === raw)) return raw;
  return "charcoal";
};

const defaultAccount: AccountSettings = {
  firstName: "",
  lastName: "",
  fullName: "",
  username: "",
  email: "",
  age: null,
  dateOfBirth: null,
  currency: "USD",
  timezone: "GMT+05:30",
  avatarUrl: null,
};

const defaultAppearance: AppearanceSettings = {
  theme: "dark",
  accent: "charcoal",
};

export const useProfileStore = create<ProfileStore>()(
  persist(
    (set) => ({
      account: defaultAccount,
      appearance: defaultAppearance,
      activeTab: "account",
      removeModalOpen: false,

      updateAccount: (data) =>
        set((state) => {
          const updated = { ...state.account, ...data };
          if (data.firstName !== undefined) {
            updated.firstName = formatNameCase(updated.firstName);
          }
          if (data.lastName !== undefined) {
            updated.lastName = formatNameCase(updated.lastName);
          }
          if (data.username !== undefined) {
            updated.username = formatNameCase(updated.username);
          }
          if (data.firstName !== undefined || data.lastName !== undefined) {
            updated.fullName = `${updated.firstName || ""} ${updated.lastName || ""}`.trim();
          }
          return { account: updated };
        }),

      updateAppearance: (data) =>
        set((state) => ({
          appearance: { ...state.appearance, ...data },
        })),

      setActiveTab: (activeTab) => set({ activeTab }),

      openRemoveModal: () => set({ removeModalOpen: true }),
      closeRemoveModal: () => set({ removeModalOpen: false }),
    }),
    {
      name: "expense-tracker-profile-settings",
      version: 3,
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        account: state.account,
        appearance: state.appearance,
        activeTab: state.activeTab,
      }),
      migrate: (persistedState: unknown) => {
        const state = (persistedState || {}) as {
          account?: Record<string, unknown>;
          appearance?: Record<string, unknown>;
          activeTab?: unknown;
        };
        const acc = state.account || {};
        const app = state.appearance || {};

        return {
          account: {
            firstName: String(acc.firstName || ""),
            lastName: String(acc.lastName || ""),
            fullName: String(acc.fullName || ""),
            username: String(acc.username || ""),
            email: String(acc.email || ""),
            age: typeof acc.age === "number" ? acc.age : null,
            dateOfBirth:
              typeof acc.dateOfBirth === "string" ? acc.dateOfBirth : null,
            currency: normalizeCurrency(acc.currency),
            timezone:
              typeof acc.timezone === "string" && acc.timezone
                ? acc.timezone
                : "GMT+05:30",
            avatarUrl:
              typeof acc.avatarUrl === "string" ? acc.avatarUrl : null,
          },
          appearance: {
            theme:
              app.theme === "light" ||
              app.theme === "dark" ||
              app.theme === "system"
                ? app.theme
                : "dark",
            accent: normalizeAccent(app.accent),
          },
          activeTab: state.activeTab === "appearance" ? "appearance" : "account",
        };
      },
      onRehydrateStorage: () => (state) => {
        if (state?.account) {
          const rawAcc = state.account as unknown as Record<string, unknown>;
          if (rawAcc.fullName && !state.account.firstName) {
            const parts = String(rawAcc.fullName).trim().split(/\s+/);
            state.account.firstName = parts[0] || "";
            state.account.lastName = parts.slice(1).join(" ") || "";
          }
          state.account.currency = normalizeCurrency(state.account.currency);
          state.account.username = formatNameCase(String(state.account.username || ""));
        }
        if (state?.appearance) {
          state.appearance.accent = normalizeAccent(state.appearance.accent);
        }
      },
    }
  )
);

export const syncProfileUser = (clerkUser: {
  id: string;
  firstName?: string | null;
  lastName?: string | null;
  fullName?: string | null;
  username?: string | null;
  email?: string | null;
  imageUrl?: string | null;
}) => {
  const nextName = `expense-tracker-profile-settings-${clerkUser.id}`;
  if (useProfileStore.persist.getOptions().name !== nextName) {
    useProfileStore.persist.setOptions({ name: nextName });

    const hasSavedData =
      typeof window !== "undefined" && Boolean(localStorage.getItem(nextName));

    if (!hasSavedData) {
      useProfileStore.setState({
        account: defaultAccount,
        appearance: defaultAppearance,
        activeTab: "account",
      });
    } else {
      useProfileStore.persist.rehydrate();
    }
  }

  const current = useProfileStore.getState().account;
  const fullParts = clerkUser.fullName
    ? clerkUser.fullName.trim().split(/\s+/)
    : [];

  const firstName =
    current.firstName ||
    clerkUser.firstName ||
    fullParts[0] ||
    "";
  const lastName =
    current.lastName ||
    clerkUser.lastName ||
    fullParts.slice(1).join(" ") ||
    "";
  const username = current.username || clerkUser.username || "";
  const email = current.email || clerkUser.email || "";
  const avatarUrl =
    clerkUser.imageUrl !== undefined
      ? (clerkUser.imageUrl ?? (current.avatarUrl?.startsWith("data:") ? current.avatarUrl : null))
      : current.avatarUrl;

  useProfileStore.getState().updateAccount({ firstName, lastName, username, email, avatarUrl });
};

export default useProfileStore;
